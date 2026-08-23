import JSZip from 'jszip';

/**
 * Universal client-side resume text extractor supporting DOCX, PDF, and TXT files.
 * Accurately extracts structured paragraphs, tables, headings, and lists in the browser.
 * 
 * @param {File|Blob} file - The uploaded resume file
 * @returns {Promise<string>} Extracted plaintext content
 */
export async function extractTextFromFile(file) {
  if (!file) return '';

  const fileName = (file.name || '').toLowerCase();
  const fileType = (file.type || '').toLowerCase();

  // 1. Plain Text formats (.txt, .rtf, text/*)
  if (fileName.endsWith('.txt') || fileType.startsWith('text/')) {
    try {
      const text = await file.text();
      return cleanExtractedText(text);
    } catch (e) {
      console.warn('Direct text read failed, falling back:', e);
    }
  }

  // 2. Microsoft Word DOCX formats (.docx, .docm, openxmlformats)
  if (
    fileName.endsWith('.docx') || 
    fileName.endsWith('.docm') ||
    fileType.includes('wordprocessingml') ||
    fileType.includes('officedocument')
  ) {
    try {
      const docxText = await extractTextFromDocx(file);
      if (docxText && docxText.trim().length > 10) {
        return cleanExtractedText(docxText);
      }
    } catch (docxErr) {
      console.warn('DOCX unzipping error:', docxErr);
    }
  }

  // 3. PDF formats (.pdf, application/pdf)
  if (fileName.endsWith('.pdf') || fileType.includes('pdf')) {
    try {
      const pdfText = await extractTextFromPdf(file);
      if (pdfText && pdfText.trim().length > 10) {
        return cleanExtractedText(pdfText);
      }
    } catch (pdfErr) {
      console.warn('PDF stream extraction error:', pdfErr);
    }
  }

  // 4. Fallback: Try DOCX first (many .doc files are modern docx), then PDF, then raw text
  try {
    const docxText = await extractTextFromDocx(file);
    if (docxText && docxText.trim().length > 20) {
      return cleanExtractedText(docxText);
    }
  } catch (e) {}

  try {
    const pdfText = await extractTextFromPdf(file);
    if (pdfText && pdfText.trim().length > 20) {
      return cleanExtractedText(pdfText);
    }
  } catch (e) {}

  try {
    const rawText = await file.text();
    return cleanExtractedText(extractReadableWordsFromRaw(rawText));
  } catch (e) {
    return '';
  }
}

/**
 * Unpacks DOCX (OpenXML ZIP container) and parses word/document.xml, headers, and footers.
 */
export async function extractTextFromDocx(file) {
  const zip = new JSZip();
  let zipContent;

  if (file instanceof ArrayBuffer || file instanceof Uint8Array) {
    zipContent = await zip.loadAsync(file);
  } else if (file && typeof file.arrayBuffer === 'function') {
    const arrayBuffer = await file.arrayBuffer();
    zipContent = await zip.loadAsync(arrayBuffer);
  } else {
    zipContent = await zip.loadAsync(file);
  }

  const textSections = [];

  // 1. Read Header XMLs (often contains candidate name, email, phone)
  const headerFiles = Object.keys(zipContent.files).filter(name => 
    name.startsWith('word/header') && name.endsWith('.xml')
  );
  for (const hName of headerFiles) {
    const hXml = await zipContent.files[hName].async('text');
    const hText = parseWordXml(hXml);
    if (hText.trim()) textSections.push(hText.trim());
  }

  // 2. Read Main Document Body (word/document.xml)
  const docFile = zipContent.file('word/document.xml');
  if (docFile) {
    const docXml = await docFile.async('text');
    const docText = parseWordXml(docXml);
    if (docText.trim()) textSections.push(docText.trim());
  }

  // 3. Read Footers and Footnotes
  const footerFiles = Object.keys(zipContent.files).filter(name => 
    (name.startsWith('word/footer') || name.startsWith('word/footnotes')) && name.endsWith('.xml')
  );
  for (const fName of footerFiles) {
    const fXml = await zipContent.files[fName].async('text');
    const fText = parseWordXml(fXml);
    if (fText.trim()) textSections.push(fText.trim());
  }

  return textSections.join('\n\n');
}

/**
 * Parses WordprocessingML XML strings into structured plaintext.
 * Extracts paragraphs (<w:p>), table rows (<w:tr>), table cells (<w:tc>), 
 * text runs (<w:t>), line breaks (<w:br/>, <w:cr/>), and tabs (<w:tab/>).
 */
export function parseWordXml(xmlString) {
  if (!xmlString) return '';

  // In browser environments with DOMParser
  if (typeof DOMParser !== 'undefined') {
    try {
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlString, 'text/xml');

      // Check for XML parse errors
      const parseError = xmlDoc.getElementsByTagName('parsererror');
      if (parseError.length === 0) {
        const paragraphs = xmlDoc.getElementsByTagName('w:p');
        const lines = [];

        for (let i = 0; i < paragraphs.length; i++) {
          const p = paragraphs[i];
          const textNodes = p.getElementsByTagName('w:t');
          let paragraphText = '';

          for (let j = 0; j < textNodes.length; j++) {
            paragraphText += textNodes[j].textContent;
          }

          if (paragraphText.trim()) {
            lines.push(paragraphText.trim());
          }
        }

        if (lines.length > 0) {
          return lines.join('\n');
        }
      }
    } catch (e) {
      console.warn('DOMParser failed on Word XML, falling back to regex parser:', e);
    }
  }

  // Regex-based OpenXML text extraction fallback (works in Node & all browsers)
  return xmlString
    // Replace paragraph and table row boundaries with newlines
    .replace(/<\/w:p>/gi, '\n')
    .replace(/<\/w:tr>/gi, '\n')
    .replace(/<\/w:tc>/gi, ' | ')
    .replace(/<w:tab[^>]*\/>/gi, '\t')
    .replace(/<w:br[^>]*\/>/gi, '\n')
    .replace(/<w:cr[^>]*\/>/gi, '\n')
    // Extract text content inside <w:t>...</w:t> tags
    .replace(/<w:t[^>]*>([\s\S]*?)<\/w:t>/gi, '$1')
    // Strip all other remaining XML tags
    .replace(/<[^>]+>/g, '')
    // Decode common XML entities
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

/**
 * Parses PDF text streams and string tokens from ArrayBuffer
 */
async function extractTextFromPdf(file) {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    
    // Decode Latin1 to preserve raw byte sequences
    const decoder = new TextDecoder('latin1');
    const pdfString = decoder.decode(bytes);

    let extractedChunks = [];

    // Method 1: Extract text in standard PDF text operators: (text) Tj
    const tjRegex = /\(([^)]+)\)\s*Tj/g;
    let match;
    while ((match = tjRegex.exec(pdfString)) !== null) {
      const decoded = decodePdfString(match[1]);
      if (decoded.trim()) {
        extractedChunks.push(decoded);
      }
    }

    // Method 2: Extract TJ array blocks: [ (text1) -120 (text2) ] TJ
    const arrayTjRegex = /\[([^\]]+)\]\s*TJ/g;
    while ((match = arrayTjRegex.exec(pdfString)) !== null) {
      const inner = match[1];
      const subStrings = inner.match(/\(([^)]+)\)/g);
      if (subStrings) {
        const line = subStrings.map(s => decodePdfString(s.slice(1, -1))).join('');
        if (line.trim()) {
          extractedChunks.push(line);
        }
      }
    }

    let extractedText = extractedChunks.join(' ');

    // Fallback: If minimal text extracted, extract readable alphanumeric word sequences
    if (extractedText.trim().length < 50) {
      const streamText = extractReadableWordsFromRaw(pdfString);
      if (streamText.length > extractedText.length) {
        extractedText = streamText;
      }
    }

    return cleanExtractedText(extractedText);
  } catch (err) {
    console.warn('PDF parsing error:', err);
    return '';
  }
}

/**
 * Decodes escaped PDF characters like \(, \), \\, \r, \n, \t
 */
function decodePdfString(str) {
  return str
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\(/g, '(')
    .replace(/\\\)/g, ')')
    .replace(/\\\\/g, '\\')
    .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)));
}

/**
 * Extracts continuous readable ASCII/alphanumeric words from unstructured binary strings
 */
function extractReadableWordsFromRaw(rawString) {
  const words = rawString.match(/[A-Za-z0-9+#./@_-]{2,}/g) || [];
  
  const pdfKeywords = new Set([
    'obj', 'endobj', 'stream', 'endstream', 'xref', 'trailer', 'startxref', 
    'flatedecode', 'type', 'pages', 'font', 'encoding', 'catalog', 'parent',
    'mediabox', 'resources', 'btest', 'length', 'filter', 'root', 'size'
  ]);

  const meaningfulWords = words.filter(w => !pdfKeywords.has(w.toLowerCase()) && w.length < 35);
  return meaningfulWords.join(' ');
}

/**
 * Cleans extracted text while preserving newlines and section layout
 */
function cleanExtractedText(text) {
  if (!text) return '';
  return text
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n')
    .trim();
}
