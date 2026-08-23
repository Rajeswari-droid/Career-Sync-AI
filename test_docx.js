import JSZip from 'jszip';
import { extractTextFromDocx, extractTextFromFile } from './src/utils/pdfParser.js';
import { analyzeResume } from './src/services/resumeAnalyzer.js';

async function createSampleDocx(candidateData) {
  const zip = new JSZip();

  // Create word/document.xml with WordprocessingML XML
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p>
      <w:r><w:t>${candidateData.name}</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>${candidateData.title}</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>Email: ${candidateData.email} | Phone: ${candidateData.phone} | Location: ${candidateData.location}</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>LinkedIn: ${candidateData.linkedin} | GitHub: ${candidateData.github}</w:t></w:r>
    </w:p>
    
    <w:p>
      <w:r><w:t>PROFESSIONAL SUMMARY</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>${candidateData.summary}</w:t></w:r>
    </w:p>
    
    <w:p>
      <w:r><w:t>TECHNICAL SKILLS</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>${candidateData.skills}</w:t></w:r>
    </w:p>
    
    <w:p>
      <w:r><w:t>WORK EXPERIENCE</w:t></w:r>
    </w:p>
    ${candidateData.experiences.map(exp => `
      <w:p>
        <w:r><w:t>${exp.role} at ${exp.company} (${exp.period})</w:t></w:r>
      </w:p>
      ${exp.bullets.map(b => `
        <w:p>
          <w:r><w:t>• ${b}</w:t></w:r>
        </w:p>
      `).join('')}
    `).join('')}
    
    <w:p>
      <w:r><w:t>EDUCATION</w:t></w:r>
    </w:p>
    <w:p>
      <w:r><w:t>${candidateData.education}</w:t></w:r>
    </w:p>
  </w:body>
</w:document>`;

  zip.file('word/document.xml', documentXml);
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="xml" ContentType="application/xml"/></Types>`);

  return await zip.generateAsync({ type: 'uint8array' });
}

async function runTests() {
  console.log('====================================================');
  console.log('TESTING DOCX, PDF, AND TXT RESUME TEXT EXTRACTION');
  console.log('====================================================\n');

  // Test 1: Simulating "Rajeswari.software.docx"
  const rajeswariDocxBytes = await createSampleDocx({
    name: 'Rajeswari S.',
    title: 'Senior Software Engineer & Java / Python Specialist',
    email: 'rajeswari.dev@gmail.com',
    phone: '+91 98765 43210',
    location: 'Puducherry, India',
    linkedin: 'linkedin.com/in/rajeswari-software',
    github: 'github.com/rajeswari-dev',
    summary: 'Dedicated Software Engineer with 5+ years of experience designing scalable backend architectures, RESTful APIs, and microservices using Java, Python, Spring Boot, PostgreSQL, and Docker.',
    skills: 'Java, Spring Boot, Python, PostgreSQL, REST APIs, Microservices, Docker, Kubernetes, AWS, Git, SQL, Redis, CI/CD',
    experiences: [
      {
        role: 'Senior Software Engineer',
        company: 'CloudSync Solutions',
        period: '2021 - Present',
        bullets: [
          'Architected high-throughput microservices handling 4M+ daily transactions with Java 21 and Spring Boot.',
          'Spearheaded migration from legacy monolithic MySQL database to PostgreSQL with Redis caching, reducing API response times by 38%.',
          'Engineered automated CI/CD deployment pipelines on AWS with Docker and Kubernetes.',
          'Mentored 6 junior software engineers and maintained 90% unit test coverage using JUnit and PyTest.'
        ]
      },
      {
        role: 'Software Developer',
        company: 'Apex Tech Enterprises',
        period: '2019 - 2021',
        bullets: [
          'Developed robust REST APIs and background queue processors with Python and FastAPI.',
          'Optimized SQL queries and database indexes, accelerating report generation by 25%.'
        ]
      }
    ],
    education: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering - Pondicherry University (2019)'
  });

  const docxFileMock = {
    name: 'Rajeswari.software.docx',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    arrayBuffer: async () => rajeswariDocxBytes.buffer
  };

  console.log('--- TEST 1: Parsing "Rajeswari.software.docx" ---');
  const extractedText = await extractTextFromFile(docxFileMock);
  const wordCount = extractedText.split(/\s+/).filter(w => w.length > 0).length;
  console.log(`Extracted Word Count: ${wordCount} words`);
  console.log(`Extracted Character Count: ${extractedText.length} chars`);
  console.log(`First 200 chars:\n"${extractedText.substring(0, 200)}..."\n`);

  const analysisResult = analyzeResume(extractedText);
  console.log(`Candidate Name: ${analysisResult.candidateName}`);
  console.log(`Detected Role Category: ${analysisResult.detectedRole}`);
  console.log(`ATS Score: ${analysisResult.atsScore} / 100`);
  console.log(`Score Breakdown:`, analysisResult.scoreBreakdown);
  console.log(`Skills Detected (${analysisResult.existingSkills.length}):`, analysisResult.existingSkills.join(', '));
  console.log(`Weak Words Detected: ${analysisResult.weakWords.length}`);
  console.log(`Insufficient Text Flag: ${analysisResult.insufficientText || false}`);

  console.log('\n----------------------------------------------------');

  // Test 2: Testing Plain Text Resume
  console.log('--- TEST 2: Parsing "Resume.txt" ---');
  const txtContent = `Michael Brown
Frontend Developer | michael.b@email.com | 555-0192 | Boston, MA
LinkedIn: linkedin.com/in/michaelbrown

SUMMARY
Frontend engineer with 3 years experience building responsive user interfaces with React, JavaScript, and HTML/CSS.

SKILLS
React, JavaScript, HTML5, CSS3, Tailwind CSS, Git, Webpack

EXPERIENCE
Frontend Developer | WebStudio (2021 - 2024)
- Developed responsive web pages in React.
- Improved site loading speed by 20%.

EDUCATION
B.S. in Information Systems - Boston University (2021)
`;

  const txtFileMock = {
    name: 'Michael_Brown_Resume.txt',
    type: 'text/plain',
    text: async () => txtContent
  };

  const extractedTxt = await extractTextFromFile(txtFileMock);
  const txtResult = analyzeResume(extractedTxt);
  console.log(`Candidate Name: ${txtResult.candidateName}`);
  console.log(`ATS Score: ${txtResult.atsScore} / 100`);
  console.log(`Score Breakdown:`, txtResult.scoreBreakdown);
  console.log(`Skills:`, txtResult.existingSkills.join(', '));

  console.log('\n----------------------------------------------------');

  // Comparison Check
  console.log('\n=== FINAL VERIFICATION SUMMARY ===');
  console.log(`Rajeswari.software.docx ATS Score : ${analysisResult.atsScore}/100 (Dynamic)`);
  console.log(`Michael_Brown_Resume.txt ATS Score: ${txtResult.atsScore}/100 (Dynamic)`);

  if (analysisResult.atsScore !== 86 && txtResult.atsScore !== 86 && analysisResult.atsScore !== txtResult.atsScore && wordCount > 100) {
    console.log(' SUCCESS: DOCX parsed perfectly! ATS scores are dynamic and distinct!');
  } else {
    console.error(' FAILED: Unexpected score results.');
  }
}

runTests();
