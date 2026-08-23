function Nf(e,t){for(var r=0;r<t.length;r++){const n=t[r];if(typeof n!="string"&&!Array.isArray(n)){for(const i in n)if(i!=="default"&&!(i in e)){const a=Object.getOwnPropertyDescriptor(n,i);a&&Object.defineProperty(e,i,a.get?a:{enumerable:!0,get:()=>n[i]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(i){if(i.ep)return;i.ep=!0;const a=r(i);fetch(i.href,a)}})();var oi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Dc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Oc={exports:{}},pa={},Fc={exports:{}},fe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ei=Symbol.for("react.element"),Ef=Symbol.for("react.portal"),zf=Symbol.for("react.fragment"),Pf=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),Tf=Symbol.for("react.provider"),Af=Symbol.for("react.context"),Mf=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),If=Symbol.for("react.memo"),Df=Symbol.for("react.lazy"),fo=Symbol.iterator;function Of(e){return e===null||typeof e!="object"?null:(e=fo&&e[fo]||e["@@iterator"],typeof e=="function"?e:null)}var Bc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Uc=Object.assign,Wc={};function sn(e,t,r){this.props=e,this.context=t,this.refs=Wc,this.updater=r||Bc}sn.prototype.isReactComponent={};sn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};sn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function $c(){}$c.prototype=sn.prototype;function ul(e,t,r){this.props=e,this.context=t,this.refs=Wc,this.updater=r||Bc}var dl=ul.prototype=new $c;dl.constructor=ul;Uc(dl,sn.prototype);dl.isPureReactComponent=!0;var po=Array.isArray,Hc=Object.prototype.hasOwnProperty,fl={current:null},Vc={key:!0,ref:!0,__self:!0,__source:!0};function Gc(e,t,r){var n,i={},a=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)Hc.call(t,n)&&!Vc.hasOwnProperty(n)&&(i[n]=t[n]);var o=arguments.length-2;if(o===1)i.children=r;else if(1<o){for(var c=Array(o),f=0;f<o;f++)c[f]=arguments[f+2];i.children=c}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)i[n]===void 0&&(i[n]=o[n]);return{$$typeof:ei,type:e,key:a,ref:s,props:i,_owner:fl.current}}function Ff(e,t){return{$$typeof:ei,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function pl(e){return typeof e=="object"&&e!==null&&e.$$typeof===ei}function Bf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var ho=/\/+/g;function La(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Bf(""+e.key):t.toString(36)}function Ni(e,t,r,n,i){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case ei:case Ef:s=!0}}if(s)return s=e,i=i(s),e=n===""?"."+La(s,0):n,po(i)?(r="",e!=null&&(r=e.replace(ho,"$&/")+"/"),Ni(i,t,r,"",function(f){return f})):i!=null&&(pl(i)&&(i=Ff(i,r+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(ho,"$&/")+"/")+e)),t.push(i)),1;if(s=0,n=n===""?".":n+":",po(e))for(var o=0;o<e.length;o++){a=e[o];var c=n+La(a,o);s+=Ni(a,t,r,c,i)}else if(c=Of(e),typeof c=="function")for(e=c.call(e),o=0;!(a=e.next()).done;)a=a.value,c=n+La(a,o++),s+=Ni(a,t,r,c,i);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function ci(e,t,r){if(e==null)return e;var n=[],i=0;return Ni(e,n,"","",function(a){return t.call(r,a,i++)}),n}function Uf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Qe={current:null},Ei={transition:null},Wf={ReactCurrentDispatcher:Qe,ReactCurrentBatchConfig:Ei,ReactCurrentOwner:fl};function Qc(){throw Error("act(...) is not supported in production builds of React.")}fe.Children={map:ci,forEach:function(e,t,r){ci(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return ci(e,function(){t++}),t},toArray:function(e){return ci(e,function(t){return t})||[]},only:function(e){if(!pl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};fe.Component=sn;fe.Fragment=zf;fe.Profiler=Rf;fe.PureComponent=ul;fe.StrictMode=Pf;fe.Suspense=Lf;fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wf;fe.act=Qc;fe.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Uc({},e.props),i=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=fl.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in t)Hc.call(t,c)&&!Vc.hasOwnProperty(c)&&(n[c]=t[c]===void 0&&o!==void 0?o[c]:t[c])}var c=arguments.length-2;if(c===1)n.children=r;else if(1<c){o=Array(c);for(var f=0;f<c;f++)o[f]=arguments[f+2];n.children=o}return{$$typeof:ei,type:e.type,key:i,ref:a,props:n,_owner:s}};fe.createContext=function(e){return e={$$typeof:Af,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Tf,_context:e},e.Consumer=e};fe.createElement=Gc;fe.createFactory=function(e){var t=Gc.bind(null,e);return t.type=e,t};fe.createRef=function(){return{current:null}};fe.forwardRef=function(e){return{$$typeof:Mf,render:e}};fe.isValidElement=pl;fe.lazy=function(e){return{$$typeof:Df,_payload:{_status:-1,_result:e},_init:Uf}};fe.memo=function(e,t){return{$$typeof:If,type:e,compare:t===void 0?null:t}};fe.startTransition=function(e){var t=Ei.transition;Ei.transition={};try{e()}finally{Ei.transition=t}};fe.unstable_act=Qc;fe.useCallback=function(e,t){return Qe.current.useCallback(e,t)};fe.useContext=function(e){return Qe.current.useContext(e)};fe.useDebugValue=function(){};fe.useDeferredValue=function(e){return Qe.current.useDeferredValue(e)};fe.useEffect=function(e,t){return Qe.current.useEffect(e,t)};fe.useId=function(){return Qe.current.useId()};fe.useImperativeHandle=function(e,t,r){return Qe.current.useImperativeHandle(e,t,r)};fe.useInsertionEffect=function(e,t){return Qe.current.useInsertionEffect(e,t)};fe.useLayoutEffect=function(e,t){return Qe.current.useLayoutEffect(e,t)};fe.useMemo=function(e,t){return Qe.current.useMemo(e,t)};fe.useReducer=function(e,t,r){return Qe.current.useReducer(e,t,r)};fe.useRef=function(e){return Qe.current.useRef(e)};fe.useState=function(e){return Qe.current.useState(e)};fe.useSyncExternalStore=function(e,t,r){return Qe.current.useSyncExternalStore(e,t,r)};fe.useTransition=function(){return Qe.current.useTransition()};fe.version="18.3.1";Fc.exports=fe;var G=Fc.exports;const Zc=Dc(G),$f=Nf({__proto__:null,default:Zc},[G]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hf=G,Vf=Symbol.for("react.element"),Gf=Symbol.for("react.fragment"),Qf=Object.prototype.hasOwnProperty,Zf=Hf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Kf={key:!0,ref:!0,__self:!0,__source:!0};function Kc(e,t,r){var n,i={},a=null,s=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)Qf.call(t,n)&&!Kf.hasOwnProperty(n)&&(i[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)i[n]===void 0&&(i[n]=t[n]);return{$$typeof:Vf,type:e,key:a,ref:s,props:i,_owner:Zf.current}}pa.Fragment=Gf;pa.jsx=Kc;pa.jsxs=Kc;Oc.exports=pa;var l=Oc.exports,us={},Jc={exports:{}},at={},Yc={exports:{}},qc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(Z,F){var z=Z.length;Z.push(F);e:for(;0<z;){var S=z-1>>>1,E=Z[S];if(0<i(E,F))Z[S]=F,Z[z]=E,z=S;else break e}}function r(Z){return Z.length===0?null:Z[0]}function n(Z){if(Z.length===0)return null;var F=Z[0],z=Z.pop();if(z!==F){Z[0]=z;e:for(var S=0,E=Z.length,K=E>>>1;S<K;){var H=2*(S+1)-1,W=Z[H],ie=H+1,re=Z[ie];if(0>i(W,z))ie<E&&0>i(re,W)?(Z[S]=re,Z[ie]=z,S=ie):(Z[S]=W,Z[H]=z,S=H);else if(ie<E&&0>i(re,z))Z[S]=re,Z[ie]=z,S=ie;else break e}}return F}function i(Z,F){var z=Z.sortIndex-F.sortIndex;return z!==0?z:Z.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var c=[],f=[],y=1,v=null,x=3,m=!1,k=!1,g=!1,b=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(Z){for(var F=r(f);F!==null;){if(F.callback===null)n(f);else if(F.startTime<=Z)n(f),F.sortIndex=F.expirationTime,t(c,F);else break;F=r(f)}}function j(Z){if(g=!1,h(Z),!k)if(r(c)!==null)k=!0,le(C);else{var F=r(f);F!==null&&Q(j,F.startTime-Z)}}function C(Z,F){k=!1,g&&(g=!1,u(M),M=-1),m=!0;var z=x;try{for(h(F),v=r(c);v!==null&&(!(v.expirationTime>F)||Z&&!ee());){var S=v.callback;if(typeof S=="function"){v.callback=null,x=v.priorityLevel;var E=S(v.expirationTime<=F);F=e.unstable_now(),typeof E=="function"?v.callback=E:v===r(c)&&n(c),h(F)}else n(c);v=r(c)}if(v!==null)var K=!0;else{var H=r(f);H!==null&&Q(j,H.startTime-F),K=!1}return K}finally{v=null,x=z,m=!1}}var T=!1,R=null,M=-1,I=5,D=-1;function ee(){return!(e.unstable_now()-D<I)}function P(){if(R!==null){var Z=e.unstable_now();D=Z;var F=!0;try{F=R(!0,Z)}finally{F?B():(T=!1,R=null)}}else T=!1}var B;if(typeof d=="function")B=function(){d(P)};else if(typeof MessageChannel<"u"){var w=new MessageChannel,$=w.port2;w.port1.onmessage=P,B=function(){$.postMessage(null)}}else B=function(){b(P,0)};function le(Z){R=Z,T||(T=!0,B())}function Q(Z,F){M=b(function(){Z(e.unstable_now())},F)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(Z){Z.callback=null},e.unstable_continueExecution=function(){k||m||(k=!0,le(C))},e.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<Z?Math.floor(1e3/Z):5},e.unstable_getCurrentPriorityLevel=function(){return x},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(Z){switch(x){case 1:case 2:case 3:var F=3;break;default:F=x}var z=x;x=F;try{return Z()}finally{x=z}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(Z,F){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var z=x;x=Z;try{return F()}finally{x=z}},e.unstable_scheduleCallback=function(Z,F,z){var S=e.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?S+z:S):z=S,Z){case 1:var E=-1;break;case 2:E=250;break;case 5:E=1073741823;break;case 4:E=1e4;break;default:E=5e3}return E=z+E,Z={id:y++,callback:F,priorityLevel:Z,startTime:z,expirationTime:E,sortIndex:-1},z>S?(Z.sortIndex=z,t(f,Z),r(c)===null&&Z===r(f)&&(g?(u(M),M=-1):g=!0,Q(j,z-S))):(Z.sortIndex=E,t(c,Z),k||m||(k=!0,le(C))),Z},e.unstable_shouldYield=ee,e.unstable_wrapCallback=function(Z){var F=x;return function(){var z=x;x=F;try{return Z.apply(this,arguments)}finally{x=z}}}})(qc);Yc.exports=qc;var Jf=Yc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yf=G,it=Jf;function Y(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Xc=new Set,Ln={};function jr(e,t){Jr(e,t),Jr(e+"Capture",t)}function Jr(e,t){for(Ln[e]=t,e=0;e<t.length;e++)Xc.add(t[e])}var Tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ds=Object.prototype.hasOwnProperty,qf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,mo={},go={};function Xf(e){return ds.call(go,e)?!0:ds.call(mo,e)?!1:qf.test(e)?go[e]=!0:(mo[e]=!0,!1)}function ep(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function tp(e,t,r,n){if(t===null||typeof t>"u"||ep(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ze(e,t,r,n,i,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=i,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var Oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Oe[e]=new Ze(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Oe[t]=new Ze(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Oe[e]=new Ze(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Oe[e]=new Ze(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Oe[e]=new Ze(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Oe[e]=new Ze(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Oe[e]=new Ze(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Oe[e]=new Ze(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Oe[e]=new Ze(e,5,!1,e.toLowerCase(),null,!1,!1)});var hl=/[\-:]([a-z])/g;function ml(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(hl,ml);Oe[t]=new Ze(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(hl,ml);Oe[t]=new Ze(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(hl,ml);Oe[t]=new Ze(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Oe[e]=new Ze(e,1,!1,e.toLowerCase(),null,!1,!1)});Oe.xlinkHref=new Ze("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Oe[e]=new Ze(e,1,!1,e.toLowerCase(),null,!0,!0)});function gl(e,t,r,n){var i=Oe.hasOwnProperty(t)?Oe[t]:null;(i!==null?i.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(tp(t,r,i,n)&&(r=null),n||i===null?Xf(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):i.mustUseProperty?e[i.propertyName]=r===null?i.type===3?!1:"":r:(t=i.attributeName,n=i.attributeNamespace,r===null?e.removeAttribute(t):(i=i.type,r=i===3||i===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var It=Yf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ui=Symbol.for("react.element"),Tr=Symbol.for("react.portal"),Ar=Symbol.for("react.fragment"),vl=Symbol.for("react.strict_mode"),fs=Symbol.for("react.profiler"),eu=Symbol.for("react.provider"),tu=Symbol.for("react.context"),yl=Symbol.for("react.forward_ref"),ps=Symbol.for("react.suspense"),hs=Symbol.for("react.suspense_list"),xl=Symbol.for("react.memo"),Ft=Symbol.for("react.lazy"),ru=Symbol.for("react.offscreen"),vo=Symbol.iterator;function fn(e){return e===null||typeof e!="object"?null:(e=vo&&e[vo]||e["@@iterator"],typeof e=="function"?e:null)}var Ce=Object.assign,Ia;function kn(e){if(Ia===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);Ia=t&&t[1]||""}return`
`+Ia+e}var Da=!1;function Oa(e,t){if(!e||Da)return"";Da=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var n=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){n=f}e.call(t.prototype)}else{try{throw Error()}catch(f){n=f}e()}}catch(f){if(f&&n&&typeof f.stack=="string"){for(var i=f.stack.split(`
`),a=n.stack.split(`
`),s=i.length-1,o=a.length-1;1<=s&&0<=o&&i[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(i[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||i[s]!==a[o]){var c=`
`+i[s].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=s&&0<=o);break}}}finally{Da=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?kn(e):""}function rp(e){switch(e.tag){case 5:return kn(e.type);case 16:return kn("Lazy");case 13:return kn("Suspense");case 19:return kn("SuspenseList");case 0:case 2:case 15:return e=Oa(e.type,!1),e;case 11:return e=Oa(e.type.render,!1),e;case 1:return e=Oa(e.type,!0),e;default:return""}}function ms(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ar:return"Fragment";case Tr:return"Portal";case fs:return"Profiler";case vl:return"StrictMode";case ps:return"Suspense";case hs:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case tu:return(e.displayName||"Context")+".Consumer";case eu:return(e._context.displayName||"Context")+".Provider";case yl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case xl:return t=e.displayName||null,t!==null?t:ms(e.type)||"Memo";case Ft:t=e._payload,e=e._init;try{return ms(e(t))}catch{}}return null}function np(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ms(t);case 8:return t===vl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function tr(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function nu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ip(e){var t=nu(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){n=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function di(e){e._valueTracker||(e._valueTracker=ip(e))}function iu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=nu(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Bi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function gs(e,t){var r=t.checked;return Ce({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function yo(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=tr(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function au(e,t){t=t.checked,t!=null&&gl(e,"checked",t,!1)}function vs(e,t){au(e,t);var r=tr(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ys(e,t.type,r):t.hasOwnProperty("defaultValue")&&ys(e,t.type,tr(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function xo(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function ys(e,t,r){(t!=="number"||Bi(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var bn=Array.isArray;function Hr(e,t,r,n){if(e=e.options,t){t={};for(var i=0;i<r.length;i++)t["$"+r[i]]=!0;for(r=0;r<e.length;r++)i=t.hasOwnProperty("$"+e[r].value),e[r].selected!==i&&(e[r].selected=i),i&&n&&(e[r].defaultSelected=!0)}else{for(r=""+tr(r),t=null,i=0;i<e.length;i++){if(e[i].value===r){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function xs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(Y(91));return Ce({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function wo(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(Y(92));if(bn(r)){if(1<r.length)throw Error(Y(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:tr(r)}}function su(e,t){var r=tr(t.value),n=tr(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function ko(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function lu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ws(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?lu(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var fi,ou=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,i){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(fi=fi||document.createElement("div"),fi.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=fi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function In(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var _n={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ap=["Webkit","ms","Moz","O"];Object.keys(_n).forEach(function(e){ap.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_n[t]=_n[e]})});function cu(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||_n.hasOwnProperty(e)&&_n[e]?(""+t).trim():t+"px"}function uu(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,i=cu(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,i):e[r]=i}}var sp=Ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ks(e,t){if(t){if(sp[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(Y(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(Y(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(Y(61))}if(t.style!=null&&typeof t.style!="object")throw Error(Y(62))}}function bs(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ss=null;function wl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var js=null,Vr=null,Gr=null;function bo(e){if(e=ni(e)){if(typeof js!="function")throw Error(Y(280));var t=e.stateNode;t&&(t=ya(t),js(e.stateNode,e.type,t))}}function du(e){Vr?Gr?Gr.push(e):Gr=[e]:Vr=e}function fu(){if(Vr){var e=Vr,t=Gr;if(Gr=Vr=null,bo(e),t)for(e=0;e<t.length;e++)bo(t[e])}}function pu(e,t){return e(t)}function hu(){}var Fa=!1;function mu(e,t,r){if(Fa)return e(t,r);Fa=!0;try{return pu(e,t,r)}finally{Fa=!1,(Vr!==null||Gr!==null)&&(hu(),fu())}}function Dn(e,t){var r=e.stateNode;if(r===null)return null;var n=ya(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(Y(231,t,typeof r));return r}var _s=!1;if(Tt)try{var pn={};Object.defineProperty(pn,"passive",{get:function(){_s=!0}}),window.addEventListener("test",pn,pn),window.removeEventListener("test",pn,pn)}catch{_s=!1}function lp(e,t,r,n,i,a,s,o,c){var f=Array.prototype.slice.call(arguments,3);try{t.apply(r,f)}catch(y){this.onError(y)}}var Cn=!1,Ui=null,Wi=!1,Cs=null,op={onError:function(e){Cn=!0,Ui=e}};function cp(e,t,r,n,i,a,s,o,c){Cn=!1,Ui=null,lp.apply(op,arguments)}function up(e,t,r,n,i,a,s,o,c){if(cp.apply(this,arguments),Cn){if(Cn){var f=Ui;Cn=!1,Ui=null}else throw Error(Y(198));Wi||(Wi=!0,Cs=f)}}function _r(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function gu(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function So(e){if(_r(e)!==e)throw Error(Y(188))}function dp(e){var t=e.alternate;if(!t){if(t=_r(e),t===null)throw Error(Y(188));return t!==e?null:e}for(var r=e,n=t;;){var i=r.return;if(i===null)break;var a=i.alternate;if(a===null){if(n=i.return,n!==null){r=n;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===r)return So(i),e;if(a===n)return So(i),t;a=a.sibling}throw Error(Y(188))}if(r.return!==n.return)r=i,n=a;else{for(var s=!1,o=i.child;o;){if(o===r){s=!0,r=i,n=a;break}if(o===n){s=!0,n=i,r=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===r){s=!0,r=a,n=i;break}if(o===n){s=!0,n=a,r=i;break}o=o.sibling}if(!s)throw Error(Y(189))}}if(r.alternate!==n)throw Error(Y(190))}if(r.tag!==3)throw Error(Y(188));return r.stateNode.current===r?e:t}function vu(e){return e=dp(e),e!==null?yu(e):null}function yu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=yu(e);if(t!==null)return t;e=e.sibling}return null}var xu=it.unstable_scheduleCallback,jo=it.unstable_cancelCallback,fp=it.unstable_shouldYield,pp=it.unstable_requestPaint,ze=it.unstable_now,hp=it.unstable_getCurrentPriorityLevel,kl=it.unstable_ImmediatePriority,wu=it.unstable_UserBlockingPriority,$i=it.unstable_NormalPriority,mp=it.unstable_LowPriority,ku=it.unstable_IdlePriority,ha=null,St=null;function gp(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(ha,e,void 0,(e.current.flags&128)===128)}catch{}}var vt=Math.clz32?Math.clz32:xp,vp=Math.log,yp=Math.LN2;function xp(e){return e>>>=0,e===0?32:31-(vp(e)/yp|0)|0}var pi=64,hi=4194304;function Sn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Hi(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,i=e.suspendedLanes,a=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~i;o!==0?n=Sn(o):(a&=s,a!==0&&(n=Sn(a)))}else s=r&~i,s!==0?n=Sn(s):a!==0&&(n=Sn(a));if(n===0)return 0;if(t!==0&&t!==n&&!(t&i)&&(i=n&-n,a=t&-t,i>=a||i===16&&(a&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-vt(t),i=1<<r,n|=e[r],t&=~i;return n}function wp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kp(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-vt(a),o=1<<s,c=i[s];c===-1?(!(o&r)||o&n)&&(i[s]=wp(o,t)):c<=t&&(e.expiredLanes|=o),a&=~o}}function Ns(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function bu(){var e=pi;return pi<<=1,!(pi&4194240)&&(pi=64),e}function Ba(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function ti(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-vt(t),e[t]=r}function bp(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var i=31-vt(r),a=1<<i;t[i]=0,n[i]=-1,e[i]=-1,r&=~a}}function bl(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-vt(r),i=1<<n;i&t|e[n]&t&&(e[n]|=t),r&=~i}}var ve=0;function Su(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var ju,Sl,_u,Cu,Nu,Es=!1,mi=[],Gt=null,Qt=null,Zt=null,On=new Map,Fn=new Map,Ut=[],Sp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _o(e,t){switch(e){case"focusin":case"focusout":Gt=null;break;case"dragenter":case"dragleave":Qt=null;break;case"mouseover":case"mouseout":Zt=null;break;case"pointerover":case"pointerout":On.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fn.delete(t.pointerId)}}function hn(e,t,r,n,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[i]},t!==null&&(t=ni(t),t!==null&&Sl(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function jp(e,t,r,n,i){switch(t){case"focusin":return Gt=hn(Gt,e,t,r,n,i),!0;case"dragenter":return Qt=hn(Qt,e,t,r,n,i),!0;case"mouseover":return Zt=hn(Zt,e,t,r,n,i),!0;case"pointerover":var a=i.pointerId;return On.set(a,hn(On.get(a)||null,e,t,r,n,i)),!0;case"gotpointercapture":return a=i.pointerId,Fn.set(a,hn(Fn.get(a)||null,e,t,r,n,i)),!0}return!1}function Eu(e){var t=fr(e.target);if(t!==null){var r=_r(t);if(r!==null){if(t=r.tag,t===13){if(t=gu(r),t!==null){e.blockedOn=t,Nu(e.priority,function(){_u(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=zs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);Ss=n,r.target.dispatchEvent(n),Ss=null}else return t=ni(r),t!==null&&Sl(t),e.blockedOn=r,!1;t.shift()}return!0}function Co(e,t,r){zi(e)&&r.delete(t)}function _p(){Es=!1,Gt!==null&&zi(Gt)&&(Gt=null),Qt!==null&&zi(Qt)&&(Qt=null),Zt!==null&&zi(Zt)&&(Zt=null),On.forEach(Co),Fn.forEach(Co)}function mn(e,t){e.blockedOn===t&&(e.blockedOn=null,Es||(Es=!0,it.unstable_scheduleCallback(it.unstable_NormalPriority,_p)))}function Bn(e){function t(i){return mn(i,e)}if(0<mi.length){mn(mi[0],e);for(var r=1;r<mi.length;r++){var n=mi[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Gt!==null&&mn(Gt,e),Qt!==null&&mn(Qt,e),Zt!==null&&mn(Zt,e),On.forEach(t),Fn.forEach(t),r=0;r<Ut.length;r++)n=Ut[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<Ut.length&&(r=Ut[0],r.blockedOn===null);)Eu(r),r.blockedOn===null&&Ut.shift()}var Qr=It.ReactCurrentBatchConfig,Vi=!0;function Cp(e,t,r,n){var i=ve,a=Qr.transition;Qr.transition=null;try{ve=1,jl(e,t,r,n)}finally{ve=i,Qr.transition=a}}function Np(e,t,r,n){var i=ve,a=Qr.transition;Qr.transition=null;try{ve=4,jl(e,t,r,n)}finally{ve=i,Qr.transition=a}}function jl(e,t,r,n){if(Vi){var i=zs(e,t,r,n);if(i===null)Ja(e,t,n,Gi,r),_o(e,n);else if(jp(i,e,t,r,n))n.stopPropagation();else if(_o(e,n),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=ni(i);if(a!==null&&ju(a),a=zs(e,t,r,n),a===null&&Ja(e,t,n,Gi,r),a===i)break;i=a}i!==null&&n.stopPropagation()}else Ja(e,t,n,null,r)}}var Gi=null;function zs(e,t,r,n){if(Gi=null,e=wl(n),e=fr(e),e!==null)if(t=_r(e),t===null)e=null;else if(r=t.tag,r===13){if(e=gu(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Gi=e,null}function zu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(hp()){case kl:return 1;case wu:return 4;case $i:case mp:return 16;case ku:return 536870912;default:return 16}default:return 16}}var $t=null,_l=null,Pi=null;function Pu(){if(Pi)return Pi;var e,t=_l,r=t.length,n,i="value"in $t?$t.value:$t.textContent,a=i.length;for(e=0;e<r&&t[e]===i[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===i[a-n];n++);return Pi=i.slice(e,1<n?1-n:void 0)}function Ri(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function gi(){return!0}function No(){return!1}function st(e){function t(r,n,i,a,s){this._reactName=r,this._targetInst=i,this.type=n,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?gi:No,this.isPropagationStopped=No,this}return Ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=gi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=gi)},persist:function(){},isPersistent:gi}),t}var ln={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cl=st(ln),ri=Ce({},ln,{view:0,detail:0}),Ep=st(ri),Ua,Wa,gn,ma=Ce({},ri,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gn&&(gn&&e.type==="mousemove"?(Ua=e.screenX-gn.screenX,Wa=e.screenY-gn.screenY):Wa=Ua=0,gn=e),Ua)},movementY:function(e){return"movementY"in e?e.movementY:Wa}}),Eo=st(ma),zp=Ce({},ma,{dataTransfer:0}),Pp=st(zp),Rp=Ce({},ri,{relatedTarget:0}),$a=st(Rp),Tp=Ce({},ln,{animationName:0,elapsedTime:0,pseudoElement:0}),Ap=st(Tp),Mp=Ce({},ln,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lp=st(Mp),Ip=Ce({},ln,{data:0}),zo=st(Ip),Dp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Op={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Fp[e])?!!t[e]:!1}function Nl(){return Bp}var Up=Ce({},ri,{key:function(e){if(e.key){var t=Dp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ri(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Op[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nl,charCode:function(e){return e.type==="keypress"?Ri(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ri(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Wp=st(Up),$p=Ce({},ma,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Po=st($p),Hp=Ce({},ri,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nl}),Vp=st(Hp),Gp=Ce({},ln,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qp=st(Gp),Zp=Ce({},ma,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Kp=st(Zp),Jp=[9,13,27,32],El=Tt&&"CompositionEvent"in window,Nn=null;Tt&&"documentMode"in document&&(Nn=document.documentMode);var Yp=Tt&&"TextEvent"in window&&!Nn,Ru=Tt&&(!El||Nn&&8<Nn&&11>=Nn),Ro=" ",To=!1;function Tu(e,t){switch(e){case"keyup":return Jp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Au(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mr=!1;function qp(e,t){switch(e){case"compositionend":return Au(t);case"keypress":return t.which!==32?null:(To=!0,Ro);case"textInput":return e=t.data,e===Ro&&To?null:e;default:return null}}function Xp(e,t){if(Mr)return e==="compositionend"||!El&&Tu(e,t)?(e=Pu(),Pi=_l=$t=null,Mr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ru&&t.locale!=="ko"?null:t.data;default:return null}}var eh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ao(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!eh[e.type]:t==="textarea"}function Mu(e,t,r,n){du(n),t=Qi(t,"onChange"),0<t.length&&(r=new Cl("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var En=null,Un=null;function th(e){Vu(e,0)}function ga(e){var t=Dr(e);if(iu(t))return e}function rh(e,t){if(e==="change")return t}var Lu=!1;if(Tt){var Ha;if(Tt){var Va="oninput"in document;if(!Va){var Mo=document.createElement("div");Mo.setAttribute("oninput","return;"),Va=typeof Mo.oninput=="function"}Ha=Va}else Ha=!1;Lu=Ha&&(!document.documentMode||9<document.documentMode)}function Lo(){En&&(En.detachEvent("onpropertychange",Iu),Un=En=null)}function Iu(e){if(e.propertyName==="value"&&ga(Un)){var t=[];Mu(t,Un,e,wl(e)),mu(th,t)}}function nh(e,t,r){e==="focusin"?(Lo(),En=t,Un=r,En.attachEvent("onpropertychange",Iu)):e==="focusout"&&Lo()}function ih(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ga(Un)}function ah(e,t){if(e==="click")return ga(t)}function sh(e,t){if(e==="input"||e==="change")return ga(t)}function lh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var xt=typeof Object.is=="function"?Object.is:lh;function Wn(e,t){if(xt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var i=r[n];if(!ds.call(t,i)||!xt(e[i],t[i]))return!1}return!0}function Io(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Do(e,t){var r=Io(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Io(r)}}function Du(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Du(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ou(){for(var e=window,t=Bi();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Bi(e.document)}return t}function zl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function oh(e){var t=Ou(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Du(r.ownerDocument.documentElement,r)){if(n!==null&&zl(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=r.textContent.length,a=Math.min(n.start,i);n=n.end===void 0?a:Math.min(n.end,i),!e.extend&&a>n&&(i=n,n=a,a=i),i=Do(r,a);var s=Do(r,n);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var ch=Tt&&"documentMode"in document&&11>=document.documentMode,Lr=null,Ps=null,zn=null,Rs=!1;function Oo(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;Rs||Lr==null||Lr!==Bi(n)||(n=Lr,"selectionStart"in n&&zl(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),zn&&Wn(zn,n)||(zn=n,n=Qi(Ps,"onSelect"),0<n.length&&(t=new Cl("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Lr)))}function vi(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Ir={animationend:vi("Animation","AnimationEnd"),animationiteration:vi("Animation","AnimationIteration"),animationstart:vi("Animation","AnimationStart"),transitionend:vi("Transition","TransitionEnd")},Ga={},Fu={};Tt&&(Fu=document.createElement("div").style,"AnimationEvent"in window||(delete Ir.animationend.animation,delete Ir.animationiteration.animation,delete Ir.animationstart.animation),"TransitionEvent"in window||delete Ir.transitionend.transition);function va(e){if(Ga[e])return Ga[e];if(!Ir[e])return e;var t=Ir[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Fu)return Ga[e]=t[r];return e}var Bu=va("animationend"),Uu=va("animationiteration"),Wu=va("animationstart"),$u=va("transitionend"),Hu=new Map,Fo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function nr(e,t){Hu.set(e,t),jr(t,[e])}for(var Qa=0;Qa<Fo.length;Qa++){var Za=Fo[Qa],uh=Za.toLowerCase(),dh=Za[0].toUpperCase()+Za.slice(1);nr(uh,"on"+dh)}nr(Bu,"onAnimationEnd");nr(Uu,"onAnimationIteration");nr(Wu,"onAnimationStart");nr("dblclick","onDoubleClick");nr("focusin","onFocus");nr("focusout","onBlur");nr($u,"onTransitionEnd");Jr("onMouseEnter",["mouseout","mouseover"]);Jr("onMouseLeave",["mouseout","mouseover"]);Jr("onPointerEnter",["pointerout","pointerover"]);Jr("onPointerLeave",["pointerout","pointerover"]);jr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jr("onBeforeInput",["compositionend","keypress","textInput","paste"]);jr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fh=new Set("cancel close invalid load scroll toggle".split(" ").concat(jn));function Bo(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,up(n,t,void 0,e),e.currentTarget=null}function Vu(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],i=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],c=o.instance,f=o.currentTarget;if(o=o.listener,c!==a&&i.isPropagationStopped())break e;Bo(i,o,f),a=c}else for(s=0;s<n.length;s++){if(o=n[s],c=o.instance,f=o.currentTarget,o=o.listener,c!==a&&i.isPropagationStopped())break e;Bo(i,o,f),a=c}}}if(Wi)throw e=Cs,Wi=!1,Cs=null,e}function we(e,t){var r=t[Is];r===void 0&&(r=t[Is]=new Set);var n=e+"__bubble";r.has(n)||(Gu(t,e,2,!1),r.add(n))}function Ka(e,t,r){var n=0;t&&(n|=4),Gu(r,e,n,t)}var yi="_reactListening"+Math.random().toString(36).slice(2);function $n(e){if(!e[yi]){e[yi]=!0,Xc.forEach(function(r){r!=="selectionchange"&&(fh.has(r)||Ka(r,!1,e),Ka(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[yi]||(t[yi]=!0,Ka("selectionchange",!1,t))}}function Gu(e,t,r,n){switch(zu(t)){case 1:var i=Cp;break;case 4:i=Np;break;default:i=jl}r=i.bind(null,t,r,e),i=void 0,!_s||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,r,{capture:!0,passive:i}):e.addEventListener(t,r,!0):i!==void 0?e.addEventListener(t,r,{passive:i}):e.addEventListener(t,r,!1)}function Ja(e,t,r,n,i){var a=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===i||o.nodeType===8&&o.parentNode===i)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&(c=s.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;s=s.return}for(;o!==null;){if(s=fr(o),s===null)return;if(c=s.tag,c===5||c===6){n=a=s;continue e}o=o.parentNode}}n=n.return}mu(function(){var f=a,y=wl(r),v=[];e:{var x=Hu.get(e);if(x!==void 0){var m=Cl,k=e;switch(e){case"keypress":if(Ri(r)===0)break e;case"keydown":case"keyup":m=Wp;break;case"focusin":k="focus",m=$a;break;case"focusout":k="blur",m=$a;break;case"beforeblur":case"afterblur":m=$a;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Eo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Pp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Vp;break;case Bu:case Uu:case Wu:m=Ap;break;case $u:m=Qp;break;case"scroll":m=Ep;break;case"wheel":m=Kp;break;case"copy":case"cut":case"paste":m=Lp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Po}var g=(t&4)!==0,b=!g&&e==="scroll",u=g?x!==null?x+"Capture":null:x;g=[];for(var d=f,h;d!==null;){h=d;var j=h.stateNode;if(h.tag===5&&j!==null&&(h=j,u!==null&&(j=Dn(d,u),j!=null&&g.push(Hn(d,j,h)))),b)break;d=d.return}0<g.length&&(x=new m(x,k,null,r,y),v.push({event:x,listeners:g}))}}if(!(t&7)){e:{if(x=e==="mouseover"||e==="pointerover",m=e==="mouseout"||e==="pointerout",x&&r!==Ss&&(k=r.relatedTarget||r.fromElement)&&(fr(k)||k[At]))break e;if((m||x)&&(x=y.window===y?y:(x=y.ownerDocument)?x.defaultView||x.parentWindow:window,m?(k=r.relatedTarget||r.toElement,m=f,k=k?fr(k):null,k!==null&&(b=_r(k),k!==b||k.tag!==5&&k.tag!==6)&&(k=null)):(m=null,k=f),m!==k)){if(g=Eo,j="onMouseLeave",u="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(g=Po,j="onPointerLeave",u="onPointerEnter",d="pointer"),b=m==null?x:Dr(m),h=k==null?x:Dr(k),x=new g(j,d+"leave",m,r,y),x.target=b,x.relatedTarget=h,j=null,fr(y)===f&&(g=new g(u,d+"enter",k,r,y),g.target=h,g.relatedTarget=b,j=g),b=j,m&&k)t:{for(g=m,u=k,d=0,h=g;h;h=zr(h))d++;for(h=0,j=u;j;j=zr(j))h++;for(;0<d-h;)g=zr(g),d--;for(;0<h-d;)u=zr(u),h--;for(;d--;){if(g===u||u!==null&&g===u.alternate)break t;g=zr(g),u=zr(u)}g=null}else g=null;m!==null&&Uo(v,x,m,g,!1),k!==null&&b!==null&&Uo(v,b,k,g,!0)}}e:{if(x=f?Dr(f):window,m=x.nodeName&&x.nodeName.toLowerCase(),m==="select"||m==="input"&&x.type==="file")var C=rh;else if(Ao(x))if(Lu)C=sh;else{C=ih;var T=nh}else(m=x.nodeName)&&m.toLowerCase()==="input"&&(x.type==="checkbox"||x.type==="radio")&&(C=ah);if(C&&(C=C(e,f))){Mu(v,C,r,y);break e}T&&T(e,x,f),e==="focusout"&&(T=x._wrapperState)&&T.controlled&&x.type==="number"&&ys(x,"number",x.value)}switch(T=f?Dr(f):window,e){case"focusin":(Ao(T)||T.contentEditable==="true")&&(Lr=T,Ps=f,zn=null);break;case"focusout":zn=Ps=Lr=null;break;case"mousedown":Rs=!0;break;case"contextmenu":case"mouseup":case"dragend":Rs=!1,Oo(v,r,y);break;case"selectionchange":if(ch)break;case"keydown":case"keyup":Oo(v,r,y)}var R;if(El)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Mr?Tu(e,r)&&(M="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(M="onCompositionStart");M&&(Ru&&r.locale!=="ko"&&(Mr||M!=="onCompositionStart"?M==="onCompositionEnd"&&Mr&&(R=Pu()):($t=y,_l="value"in $t?$t.value:$t.textContent,Mr=!0)),T=Qi(f,M),0<T.length&&(M=new zo(M,e,null,r,y),v.push({event:M,listeners:T}),R?M.data=R:(R=Au(r),R!==null&&(M.data=R)))),(R=Yp?qp(e,r):Xp(e,r))&&(f=Qi(f,"onBeforeInput"),0<f.length&&(y=new zo("onBeforeInput","beforeinput",null,r,y),v.push({event:y,listeners:f}),y.data=R))}Vu(v,t)})}function Hn(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Qi(e,t){for(var r=t+"Capture",n=[];e!==null;){var i=e,a=i.stateNode;i.tag===5&&a!==null&&(i=a,a=Dn(e,r),a!=null&&n.unshift(Hn(e,a,i)),a=Dn(e,t),a!=null&&n.push(Hn(e,a,i))),e=e.return}return n}function zr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Uo(e,t,r,n,i){for(var a=t._reactName,s=[];r!==null&&r!==n;){var o=r,c=o.alternate,f=o.stateNode;if(c!==null&&c===n)break;o.tag===5&&f!==null&&(o=f,i?(c=Dn(r,a),c!=null&&s.unshift(Hn(r,c,o))):i||(c=Dn(r,a),c!=null&&s.push(Hn(r,c,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var ph=/\r\n?/g,hh=/\u0000|\uFFFD/g;function Wo(e){return(typeof e=="string"?e:""+e).replace(ph,`
`).replace(hh,"")}function xi(e,t,r){if(t=Wo(t),Wo(e)!==t&&r)throw Error(Y(425))}function Zi(){}var Ts=null,As=null;function Ms(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ls=typeof setTimeout=="function"?setTimeout:void 0,mh=typeof clearTimeout=="function"?clearTimeout:void 0,$o=typeof Promise=="function"?Promise:void 0,gh=typeof queueMicrotask=="function"?queueMicrotask:typeof $o<"u"?function(e){return $o.resolve(null).then(e).catch(vh)}:Ls;function vh(e){setTimeout(function(){throw e})}function Ya(e,t){var r=t,n=0;do{var i=r.nextSibling;if(e.removeChild(r),i&&i.nodeType===8)if(r=i.data,r==="/$"){if(n===0){e.removeChild(i),Bn(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=i}while(r);Bn(t)}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ho(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var on=Math.random().toString(36).slice(2),bt="__reactFiber$"+on,Vn="__reactProps$"+on,At="__reactContainer$"+on,Is="__reactEvents$"+on,yh="__reactListeners$"+on,xh="__reactHandles$"+on;function fr(e){var t=e[bt];if(t)return t;for(var r=e.parentNode;r;){if(t=r[At]||r[bt]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Ho(e);e!==null;){if(r=e[bt])return r;e=Ho(e)}return t}e=r,r=e.parentNode}return null}function ni(e){return e=e[bt]||e[At],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Dr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(Y(33))}function ya(e){return e[Vn]||null}var Ds=[],Or=-1;function ir(e){return{current:e}}function ke(e){0>Or||(e.current=Ds[Or],Ds[Or]=null,Or--)}function xe(e,t){Or++,Ds[Or]=e.current,e.current=t}var rr={},$e=ir(rr),qe=ir(!1),yr=rr;function Yr(e,t){var r=e.type.contextTypes;if(!r)return rr;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var i={},a;for(a in r)i[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function Xe(e){return e=e.childContextTypes,e!=null}function Ki(){ke(qe),ke($e)}function Vo(e,t,r){if($e.current!==rr)throw Error(Y(168));xe($e,t),xe(qe,r)}function Qu(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var i in n)if(!(i in t))throw Error(Y(108,np(e)||"Unknown",i));return Ce({},r,n)}function Ji(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||rr,yr=$e.current,xe($e,e),xe(qe,qe.current),!0}function Go(e,t,r){var n=e.stateNode;if(!n)throw Error(Y(169));r?(e=Qu(e,t,yr),n.__reactInternalMemoizedMergedChildContext=e,ke(qe),ke($e),xe($e,e)):ke(qe),xe(qe,r)}var Nt=null,xa=!1,qa=!1;function Zu(e){Nt===null?Nt=[e]:Nt.push(e)}function wh(e){xa=!0,Zu(e)}function ar(){if(!qa&&Nt!==null){qa=!0;var e=0,t=ve;try{var r=Nt;for(ve=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Nt=null,xa=!1}catch(i){throw Nt!==null&&(Nt=Nt.slice(e+1)),xu(kl,ar),i}finally{ve=t,qa=!1}}return null}var Fr=[],Br=0,Yi=null,qi=0,lt=[],ot=0,xr=null,Et=1,zt="";function or(e,t){Fr[Br++]=qi,Fr[Br++]=Yi,Yi=e,qi=t}function Ku(e,t,r){lt[ot++]=Et,lt[ot++]=zt,lt[ot++]=xr,xr=e;var n=Et;e=zt;var i=32-vt(n)-1;n&=~(1<<i),r+=1;var a=32-vt(t)+i;if(30<a){var s=i-i%5;a=(n&(1<<s)-1).toString(32),n>>=s,i-=s,Et=1<<32-vt(t)+i|r<<i|n,zt=a+e}else Et=1<<a|r<<i|n,zt=e}function Pl(e){e.return!==null&&(or(e,1),Ku(e,1,0))}function Rl(e){for(;e===Yi;)Yi=Fr[--Br],Fr[Br]=null,qi=Fr[--Br],Fr[Br]=null;for(;e===xr;)xr=lt[--ot],lt[ot]=null,zt=lt[--ot],lt[ot]=null,Et=lt[--ot],lt[ot]=null}var nt=null,rt=null,be=!1,gt=null;function Ju(e,t){var r=ct(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Qo(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,nt=e,rt=Kt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,nt=e,rt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=xr!==null?{id:Et,overflow:zt}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=ct(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,nt=e,rt=null,!0):!1;default:return!1}}function Os(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Fs(e){if(be){var t=rt;if(t){var r=t;if(!Qo(e,t)){if(Os(e))throw Error(Y(418));t=Kt(r.nextSibling);var n=nt;t&&Qo(e,t)?Ju(n,r):(e.flags=e.flags&-4097|2,be=!1,nt=e)}}else{if(Os(e))throw Error(Y(418));e.flags=e.flags&-4097|2,be=!1,nt=e}}}function Zo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;nt=e}function wi(e){if(e!==nt)return!1;if(!be)return Zo(e),be=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ms(e.type,e.memoizedProps)),t&&(t=rt)){if(Os(e))throw Yu(),Error(Y(418));for(;t;)Ju(e,t),t=Kt(t.nextSibling)}if(Zo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){rt=Kt(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}rt=null}}else rt=nt?Kt(e.stateNode.nextSibling):null;return!0}function Yu(){for(var e=rt;e;)e=Kt(e.nextSibling)}function qr(){rt=nt=null,be=!1}function Tl(e){gt===null?gt=[e]:gt.push(e)}var kh=It.ReactCurrentBatchConfig;function vn(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(Y(309));var n=r.stateNode}if(!n)throw Error(Y(147,e));var i=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=i.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(Y(284));if(!r._owner)throw Error(Y(290,e))}return e}function ki(e,t){throw e=Object.prototype.toString.call(t),Error(Y(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ko(e){var t=e._init;return t(e._payload)}function qu(e){function t(u,d){if(e){var h=u.deletions;h===null?(u.deletions=[d],u.flags|=16):h.push(d)}}function r(u,d){if(!e)return null;for(;d!==null;)t(u,d),d=d.sibling;return null}function n(u,d){for(u=new Map;d!==null;)d.key!==null?u.set(d.key,d):u.set(d.index,d),d=d.sibling;return u}function i(u,d){return u=Xt(u,d),u.index=0,u.sibling=null,u}function a(u,d,h){return u.index=h,e?(h=u.alternate,h!==null?(h=h.index,h<d?(u.flags|=2,d):h):(u.flags|=2,d)):(u.flags|=1048576,d)}function s(u){return e&&u.alternate===null&&(u.flags|=2),u}function o(u,d,h,j){return d===null||d.tag!==6?(d=as(h,u.mode,j),d.return=u,d):(d=i(d,h),d.return=u,d)}function c(u,d,h,j){var C=h.type;return C===Ar?y(u,d,h.props.children,j,h.key):d!==null&&(d.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ft&&Ko(C)===d.type)?(j=i(d,h.props),j.ref=vn(u,d,h),j.return=u,j):(j=Oi(h.type,h.key,h.props,null,u.mode,j),j.ref=vn(u,d,h),j.return=u,j)}function f(u,d,h,j){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=ss(h,u.mode,j),d.return=u,d):(d=i(d,h.children||[]),d.return=u,d)}function y(u,d,h,j,C){return d===null||d.tag!==7?(d=vr(h,u.mode,j,C),d.return=u,d):(d=i(d,h),d.return=u,d)}function v(u,d,h){if(typeof d=="string"&&d!==""||typeof d=="number")return d=as(""+d,u.mode,h),d.return=u,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case ui:return h=Oi(d.type,d.key,d.props,null,u.mode,h),h.ref=vn(u,null,d),h.return=u,h;case Tr:return d=ss(d,u.mode,h),d.return=u,d;case Ft:var j=d._init;return v(u,j(d._payload),h)}if(bn(d)||fn(d))return d=vr(d,u.mode,h,null),d.return=u,d;ki(u,d)}return null}function x(u,d,h,j){var C=d!==null?d.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return C!==null?null:o(u,d,""+h,j);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case ui:return h.key===C?c(u,d,h,j):null;case Tr:return h.key===C?f(u,d,h,j):null;case Ft:return C=h._init,x(u,d,C(h._payload),j)}if(bn(h)||fn(h))return C!==null?null:y(u,d,h,j,null);ki(u,h)}return null}function m(u,d,h,j,C){if(typeof j=="string"&&j!==""||typeof j=="number")return u=u.get(h)||null,o(d,u,""+j,C);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case ui:return u=u.get(j.key===null?h:j.key)||null,c(d,u,j,C);case Tr:return u=u.get(j.key===null?h:j.key)||null,f(d,u,j,C);case Ft:var T=j._init;return m(u,d,h,T(j._payload),C)}if(bn(j)||fn(j))return u=u.get(h)||null,y(d,u,j,C,null);ki(d,j)}return null}function k(u,d,h,j){for(var C=null,T=null,R=d,M=d=0,I=null;R!==null&&M<h.length;M++){R.index>M?(I=R,R=null):I=R.sibling;var D=x(u,R,h[M],j);if(D===null){R===null&&(R=I);break}e&&R&&D.alternate===null&&t(u,R),d=a(D,d,M),T===null?C=D:T.sibling=D,T=D,R=I}if(M===h.length)return r(u,R),be&&or(u,M),C;if(R===null){for(;M<h.length;M++)R=v(u,h[M],j),R!==null&&(d=a(R,d,M),T===null?C=R:T.sibling=R,T=R);return be&&or(u,M),C}for(R=n(u,R);M<h.length;M++)I=m(R,u,M,h[M],j),I!==null&&(e&&I.alternate!==null&&R.delete(I.key===null?M:I.key),d=a(I,d,M),T===null?C=I:T.sibling=I,T=I);return e&&R.forEach(function(ee){return t(u,ee)}),be&&or(u,M),C}function g(u,d,h,j){var C=fn(h);if(typeof C!="function")throw Error(Y(150));if(h=C.call(h),h==null)throw Error(Y(151));for(var T=C=null,R=d,M=d=0,I=null,D=h.next();R!==null&&!D.done;M++,D=h.next()){R.index>M?(I=R,R=null):I=R.sibling;var ee=x(u,R,D.value,j);if(ee===null){R===null&&(R=I);break}e&&R&&ee.alternate===null&&t(u,R),d=a(ee,d,M),T===null?C=ee:T.sibling=ee,T=ee,R=I}if(D.done)return r(u,R),be&&or(u,M),C;if(R===null){for(;!D.done;M++,D=h.next())D=v(u,D.value,j),D!==null&&(d=a(D,d,M),T===null?C=D:T.sibling=D,T=D);return be&&or(u,M),C}for(R=n(u,R);!D.done;M++,D=h.next())D=m(R,u,M,D.value,j),D!==null&&(e&&D.alternate!==null&&R.delete(D.key===null?M:D.key),d=a(D,d,M),T===null?C=D:T.sibling=D,T=D);return e&&R.forEach(function(P){return t(u,P)}),be&&or(u,M),C}function b(u,d,h,j){if(typeof h=="object"&&h!==null&&h.type===Ar&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case ui:e:{for(var C=h.key,T=d;T!==null;){if(T.key===C){if(C=h.type,C===Ar){if(T.tag===7){r(u,T.sibling),d=i(T,h.props.children),d.return=u,u=d;break e}}else if(T.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ft&&Ko(C)===T.type){r(u,T.sibling),d=i(T,h.props),d.ref=vn(u,T,h),d.return=u,u=d;break e}r(u,T);break}else t(u,T);T=T.sibling}h.type===Ar?(d=vr(h.props.children,u.mode,j,h.key),d.return=u,u=d):(j=Oi(h.type,h.key,h.props,null,u.mode,j),j.ref=vn(u,d,h),j.return=u,u=j)}return s(u);case Tr:e:{for(T=h.key;d!==null;){if(d.key===T)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){r(u,d.sibling),d=i(d,h.children||[]),d.return=u,u=d;break e}else{r(u,d);break}else t(u,d);d=d.sibling}d=ss(h,u.mode,j),d.return=u,u=d}return s(u);case Ft:return T=h._init,b(u,d,T(h._payload),j)}if(bn(h))return k(u,d,h,j);if(fn(h))return g(u,d,h,j);ki(u,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,d!==null&&d.tag===6?(r(u,d.sibling),d=i(d,h),d.return=u,u=d):(r(u,d),d=as(h,u.mode,j),d.return=u,u=d),s(u)):r(u,d)}return b}var Xr=qu(!0),Xu=qu(!1),Xi=ir(null),ea=null,Ur=null,Al=null;function Ml(){Al=Ur=ea=null}function Ll(e){var t=Xi.current;ke(Xi),e._currentValue=t}function Bs(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Zr(e,t){ea=e,Al=Ur=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Ye=!0),e.firstContext=null)}function dt(e){var t=e._currentValue;if(Al!==e)if(e={context:e,memoizedValue:t,next:null},Ur===null){if(ea===null)throw Error(Y(308));Ur=e,ea.dependencies={lanes:0,firstContext:e}}else Ur=Ur.next=e;return t}var pr=null;function Il(e){pr===null?pr=[e]:pr.push(e)}function ed(e,t,r,n){var i=t.interleaved;return i===null?(r.next=r,Il(t)):(r.next=i.next,i.next=r),t.interleaved=r,Mt(e,n)}function Mt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Bt=!1;function Dl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function td(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Pt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,me&2){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,Mt(e,r)}return i=n.interleaved,i===null?(t.next=t,Il(n)):(t.next=i.next,i.next=t),n.interleaved=t,Mt(e,r)}function Ti(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,bl(e,r)}}function Jo(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var i=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?i=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?i=a=t:a=a.next=t}else i=a=t;r={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function ta(e,t,r,n){var i=e.updateQueue;Bt=!1;var a=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var c=o,f=c.next;c.next=null,s===null?a=f:s.next=f,s=c;var y=e.alternate;y!==null&&(y=y.updateQueue,o=y.lastBaseUpdate,o!==s&&(o===null?y.firstBaseUpdate=f:o.next=f,y.lastBaseUpdate=c))}if(a!==null){var v=i.baseState;s=0,y=f=c=null,o=a;do{var x=o.lane,m=o.eventTime;if((n&x)===x){y!==null&&(y=y.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var k=e,g=o;switch(x=t,m=r,g.tag){case 1:if(k=g.payload,typeof k=="function"){v=k.call(m,v,x);break e}v=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=g.payload,x=typeof k=="function"?k.call(m,v,x):k,x==null)break e;v=Ce({},v,x);break e;case 2:Bt=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,x=i.effects,x===null?i.effects=[o]:x.push(o))}else m={eventTime:m,lane:x,tag:o.tag,payload:o.payload,callback:o.callback,next:null},y===null?(f=y=m,c=v):y=y.next=m,s|=x;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;x=o,o=x.next,x.next=null,i.lastBaseUpdate=x,i.shared.pending=null}}while(!0);if(y===null&&(c=v),i.baseState=c,i.firstBaseUpdate=f,i.lastBaseUpdate=y,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else a===null&&(i.shared.lanes=0);kr|=s,e.lanes=s,e.memoizedState=v}}function Yo(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],i=n.callback;if(i!==null){if(n.callback=null,n=r,typeof i!="function")throw Error(Y(191,i));i.call(n)}}}var ii={},jt=ir(ii),Gn=ir(ii),Qn=ir(ii);function hr(e){if(e===ii)throw Error(Y(174));return e}function Ol(e,t){switch(xe(Qn,t),xe(Gn,e),xe(jt,ii),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ws(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ws(t,e)}ke(jt),xe(jt,t)}function en(){ke(jt),ke(Gn),ke(Qn)}function rd(e){hr(Qn.current);var t=hr(jt.current),r=ws(t,e.type);t!==r&&(xe(Gn,e),xe(jt,r))}function Fl(e){Gn.current===e&&(ke(jt),ke(Gn))}var je=ir(0);function ra(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Xa=[];function Bl(){for(var e=0;e<Xa.length;e++)Xa[e]._workInProgressVersionPrimary=null;Xa.length=0}var Ai=It.ReactCurrentDispatcher,es=It.ReactCurrentBatchConfig,wr=0,_e=null,Re=null,Me=null,na=!1,Pn=!1,Zn=0,bh=0;function Fe(){throw Error(Y(321))}function Ul(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!xt(e[r],t[r]))return!1;return!0}function Wl(e,t,r,n,i,a){if(wr=a,_e=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ai.current=e===null||e.memoizedState===null?Ch:Nh,e=r(n,i),Pn){a=0;do{if(Pn=!1,Zn=0,25<=a)throw Error(Y(301));a+=1,Me=Re=null,t.updateQueue=null,Ai.current=Eh,e=r(n,i)}while(Pn)}if(Ai.current=ia,t=Re!==null&&Re.next!==null,wr=0,Me=Re=_e=null,na=!1,t)throw Error(Y(300));return e}function $l(){var e=Zn!==0;return Zn=0,e}function kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?_e.memoizedState=Me=e:Me=Me.next=e,Me}function ft(){if(Re===null){var e=_e.alternate;e=e!==null?e.memoizedState:null}else e=Re.next;var t=Me===null?_e.memoizedState:Me.next;if(t!==null)Me=t,Re=e;else{if(e===null)throw Error(Y(310));Re=e,e={memoizedState:Re.memoizedState,baseState:Re.baseState,baseQueue:Re.baseQueue,queue:Re.queue,next:null},Me===null?_e.memoizedState=Me=e:Me=Me.next=e}return Me}function Kn(e,t){return typeof t=="function"?t(e):t}function ts(e){var t=ft(),r=t.queue;if(r===null)throw Error(Y(311));r.lastRenderedReducer=e;var n=Re,i=n.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}n.baseQueue=i=a,r.pending=null}if(i!==null){a=i.next,n=n.baseState;var o=s=null,c=null,f=a;do{var y=f.lane;if((wr&y)===y)c!==null&&(c=c.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),n=f.hasEagerState?f.eagerState:e(n,f.action);else{var v={lane:y,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};c===null?(o=c=v,s=n):c=c.next=v,_e.lanes|=y,kr|=y}f=f.next}while(f!==null&&f!==a);c===null?s=n:c.next=o,xt(n,t.memoizedState)||(Ye=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){i=e;do a=i.lane,_e.lanes|=a,kr|=a,i=i.next;while(i!==e)}else i===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function rs(e){var t=ft(),r=t.queue;if(r===null)throw Error(Y(311));r.lastRenderedReducer=e;var n=r.dispatch,i=r.pending,a=t.memoizedState;if(i!==null){r.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);xt(a,t.memoizedState)||(Ye=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function nd(){}function id(e,t){var r=_e,n=ft(),i=t(),a=!xt(n.memoizedState,i);if(a&&(n.memoizedState=i,Ye=!0),n=n.queue,Hl(ld.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||Me!==null&&Me.memoizedState.tag&1){if(r.flags|=2048,Jn(9,sd.bind(null,r,n,i,t),void 0,null),Le===null)throw Error(Y(349));wr&30||ad(r,t,i)}return i}function ad(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=_e.updateQueue,t===null?(t={lastEffect:null,stores:null},_e.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function sd(e,t,r,n){t.value=r,t.getSnapshot=n,od(t)&&cd(e)}function ld(e,t,r){return r(function(){od(t)&&cd(e)})}function od(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!xt(e,r)}catch{return!0}}function cd(e){var t=Mt(e,1);t!==null&&yt(t,e,1,-1)}function qo(e){var t=kt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Kn,lastRenderedState:e},t.queue=e,e=e.dispatch=_h.bind(null,_e,e),[t.memoizedState,e]}function Jn(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=_e.updateQueue,t===null?(t={lastEffect:null,stores:null},_e.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function ud(){return ft().memoizedState}function Mi(e,t,r,n){var i=kt();_e.flags|=e,i.memoizedState=Jn(1|t,r,void 0,n===void 0?null:n)}function wa(e,t,r,n){var i=ft();n=n===void 0?null:n;var a=void 0;if(Re!==null){var s=Re.memoizedState;if(a=s.destroy,n!==null&&Ul(n,s.deps)){i.memoizedState=Jn(t,r,a,n);return}}_e.flags|=e,i.memoizedState=Jn(1|t,r,a,n)}function Xo(e,t){return Mi(8390656,8,e,t)}function Hl(e,t){return wa(2048,8,e,t)}function dd(e,t){return wa(4,2,e,t)}function fd(e,t){return wa(4,4,e,t)}function pd(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hd(e,t,r){return r=r!=null?r.concat([e]):null,wa(4,4,pd.bind(null,t,e),r)}function Vl(){}function md(e,t){var r=ft();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Ul(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function gd(e,t){var r=ft();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&Ul(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function vd(e,t,r){return wr&21?(xt(r,t)||(r=bu(),_e.lanes|=r,kr|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Ye=!0),e.memoizedState=r)}function Sh(e,t){var r=ve;ve=r!==0&&4>r?r:4,e(!0);var n=es.transition;es.transition={};try{e(!1),t()}finally{ve=r,es.transition=n}}function yd(){return ft().memoizedState}function jh(e,t,r){var n=qt(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},xd(e))wd(t,r);else if(r=ed(e,t,r,n),r!==null){var i=Ge();yt(r,e,n,i),kd(r,t,n)}}function _h(e,t,r){var n=qt(e),i={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(xd(e))wd(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,r);if(i.hasEagerState=!0,i.eagerState=o,xt(o,s)){var c=t.interleaved;c===null?(i.next=i,Il(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}finally{}r=ed(e,t,i,n),r!==null&&(i=Ge(),yt(r,e,n,i),kd(r,t,n))}}function xd(e){var t=e.alternate;return e===_e||t!==null&&t===_e}function wd(e,t){Pn=na=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function kd(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,bl(e,r)}}var ia={readContext:dt,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useInsertionEffect:Fe,useLayoutEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useMutableSource:Fe,useSyncExternalStore:Fe,useId:Fe,unstable_isNewReconciler:!1},Ch={readContext:dt,useCallback:function(e,t){return kt().memoizedState=[e,t===void 0?null:t],e},useContext:dt,useEffect:Xo,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Mi(4194308,4,pd.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Mi(4194308,4,e,t)},useInsertionEffect:function(e,t){return Mi(4,2,e,t)},useMemo:function(e,t){var r=kt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=kt();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=jh.bind(null,_e,e),[n.memoizedState,e]},useRef:function(e){var t=kt();return e={current:e},t.memoizedState=e},useState:qo,useDebugValue:Vl,useDeferredValue:function(e){return kt().memoizedState=e},useTransition:function(){var e=qo(!1),t=e[0];return e=Sh.bind(null,e[1]),kt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=_e,i=kt();if(be){if(r===void 0)throw Error(Y(407));r=r()}else{if(r=t(),Le===null)throw Error(Y(349));wr&30||ad(n,t,r)}i.memoizedState=r;var a={value:r,getSnapshot:t};return i.queue=a,Xo(ld.bind(null,n,a,e),[e]),n.flags|=2048,Jn(9,sd.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=kt(),t=Le.identifierPrefix;if(be){var r=zt,n=Et;r=(n&~(1<<32-vt(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Zn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=bh++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Nh={readContext:dt,useCallback:md,useContext:dt,useEffect:Hl,useImperativeHandle:hd,useInsertionEffect:dd,useLayoutEffect:fd,useMemo:gd,useReducer:ts,useRef:ud,useState:function(){return ts(Kn)},useDebugValue:Vl,useDeferredValue:function(e){var t=ft();return vd(t,Re.memoizedState,e)},useTransition:function(){var e=ts(Kn)[0],t=ft().memoizedState;return[e,t]},useMutableSource:nd,useSyncExternalStore:id,useId:yd,unstable_isNewReconciler:!1},Eh={readContext:dt,useCallback:md,useContext:dt,useEffect:Hl,useImperativeHandle:hd,useInsertionEffect:dd,useLayoutEffect:fd,useMemo:gd,useReducer:rs,useRef:ud,useState:function(){return rs(Kn)},useDebugValue:Vl,useDeferredValue:function(e){var t=ft();return Re===null?t.memoizedState=e:vd(t,Re.memoizedState,e)},useTransition:function(){var e=rs(Kn)[0],t=ft().memoizedState;return[e,t]},useMutableSource:nd,useSyncExternalStore:id,useId:yd,unstable_isNewReconciler:!1};function ht(e,t){if(e&&e.defaultProps){t=Ce({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function Us(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:Ce({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ka={isMounted:function(e){return(e=e._reactInternals)?_r(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=Ge(),i=qt(e),a=Pt(n,i);a.payload=t,r!=null&&(a.callback=r),t=Jt(e,a,i),t!==null&&(yt(t,e,i,n),Ti(t,e,i))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=Ge(),i=qt(e),a=Pt(n,i);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=Jt(e,a,i),t!==null&&(yt(t,e,i,n),Ti(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=Ge(),n=qt(e),i=Pt(r,n);i.tag=2,t!=null&&(i.callback=t),t=Jt(e,i,n),t!==null&&(yt(t,e,n,r),Ti(t,e,n))}};function ec(e,t,r,n,i,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,s):t.prototype&&t.prototype.isPureReactComponent?!Wn(r,n)||!Wn(i,a):!0}function bd(e,t,r){var n=!1,i=rr,a=t.contextType;return typeof a=="object"&&a!==null?a=dt(a):(i=Xe(t)?yr:$e.current,n=t.contextTypes,a=(n=n!=null)?Yr(e,i):rr),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ka,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=a),t}function tc(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ka.enqueueReplaceState(t,t.state,null)}function Ws(e,t,r,n){var i=e.stateNode;i.props=r,i.state=e.memoizedState,i.refs={},Dl(e);var a=t.contextType;typeof a=="object"&&a!==null?i.context=dt(a):(a=Xe(t)?yr:$e.current,i.context=Yr(e,a)),i.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(Us(e,t,a,r),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&ka.enqueueReplaceState(i,i.state,null),ta(e,r,i,n),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function tn(e,t){try{var r="",n=t;do r+=rp(n),n=n.return;while(n);var i=r}catch(a){i=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:i,digest:null}}function ns(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function $s(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var zh=typeof WeakMap=="function"?WeakMap:Map;function Sd(e,t,r){r=Pt(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){sa||(sa=!0,Xs=n),$s(e,t)},r}function jd(e,t,r){r=Pt(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var i=t.value;r.payload=function(){return n(i)},r.callback=function(){$s(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){$s(e,t),typeof n!="function"&&(Yt===null?Yt=new Set([this]):Yt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function rc(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new zh;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(r)||(i.add(r),e=$h.bind(null,e,t,r),t.then(e,e))}function nc(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function ic(e,t,r,n,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=Pt(-1,1),t.tag=2,Jt(r,t,1))),r.lanes|=1),e)}var Ph=It.ReactCurrentOwner,Ye=!1;function Ve(e,t,r,n){t.child=e===null?Xu(t,null,r,n):Xr(t,e.child,r,n)}function ac(e,t,r,n,i){r=r.render;var a=t.ref;return Zr(t,i),n=Wl(e,t,r,n,a,i),r=$l(),e!==null&&!Ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Lt(e,t,i)):(be&&r&&Pl(t),t.flags|=1,Ve(e,t,n,i),t.child)}function sc(e,t,r,n,i){if(e===null){var a=r.type;return typeof a=="function"&&!Xl(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,_d(e,t,a,n,i)):(e=Oi(r.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&i)){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:Wn,r(s,n)&&e.ref===t.ref)return Lt(e,t,i)}return t.flags|=1,e=Xt(a,n),e.ref=t.ref,e.return=t,t.child=e}function _d(e,t,r,n,i){if(e!==null){var a=e.memoizedProps;if(Wn(a,n)&&e.ref===t.ref)if(Ye=!1,t.pendingProps=n=a,(e.lanes&i)!==0)e.flags&131072&&(Ye=!0);else return t.lanes=e.lanes,Lt(e,t,i)}return Hs(e,t,r,n,i)}function Cd(e,t,r){var n=t.pendingProps,i=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},xe($r,tt),tt|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,xe($r,tt),tt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,xe($r,tt),tt|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,xe($r,tt),tt|=n;return Ve(e,t,i,r),t.child}function Nd(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Hs(e,t,r,n,i){var a=Xe(r)?yr:$e.current;return a=Yr(t,a),Zr(t,i),r=Wl(e,t,r,n,a,i),n=$l(),e!==null&&!Ye?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,Lt(e,t,i)):(be&&n&&Pl(t),t.flags|=1,Ve(e,t,r,i),t.child)}function lc(e,t,r,n,i){if(Xe(r)){var a=!0;Ji(t)}else a=!1;if(Zr(t,i),t.stateNode===null)Li(e,t),bd(t,r,n),Ws(t,r,n,i),n=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var c=s.context,f=r.contextType;typeof f=="object"&&f!==null?f=dt(f):(f=Xe(r)?yr:$e.current,f=Yr(t,f));var y=r.getDerivedStateFromProps,v=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function";v||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==n||c!==f)&&tc(t,s,n,f),Bt=!1;var x=t.memoizedState;s.state=x,ta(t,n,s,i),c=t.memoizedState,o!==n||x!==c||qe.current||Bt?(typeof y=="function"&&(Us(t,r,y,n),c=t.memoizedState),(o=Bt||ec(t,r,o,n,x,c,f))?(v||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),s.props=n,s.state=c,s.context=f,n=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,td(e,t),o=t.memoizedProps,f=t.type===t.elementType?o:ht(t.type,o),s.props=f,v=t.pendingProps,x=s.context,c=r.contextType,typeof c=="object"&&c!==null?c=dt(c):(c=Xe(r)?yr:$e.current,c=Yr(t,c));var m=r.getDerivedStateFromProps;(y=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==v||x!==c)&&tc(t,s,n,c),Bt=!1,x=t.memoizedState,s.state=x,ta(t,n,s,i);var k=t.memoizedState;o!==v||x!==k||qe.current||Bt?(typeof m=="function"&&(Us(t,r,m,n),k=t.memoizedState),(f=Bt||ec(t,r,f,n,x,k,c)||!1)?(y||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,k,c),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,k,c)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=k),s.props=n,s.state=k,s.context=c,n=f):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),n=!1)}return Vs(e,t,r,n,a,i)}function Vs(e,t,r,n,i,a){Nd(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return i&&Go(t,r,!1),Lt(e,t,a);n=t.stateNode,Ph.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=Xr(t,e.child,null,a),t.child=Xr(t,null,o,a)):Ve(e,t,o,a),t.memoizedState=n.state,i&&Go(t,r,!0),t.child}function Ed(e){var t=e.stateNode;t.pendingContext?Vo(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Vo(e,t.context,!1),Ol(e,t.containerInfo)}function oc(e,t,r,n,i){return qr(),Tl(i),t.flags|=256,Ve(e,t,r,n),t.child}var Gs={dehydrated:null,treeContext:null,retryLane:0};function Qs(e){return{baseLanes:e,cachePool:null,transitions:null}}function zd(e,t,r){var n=t.pendingProps,i=je.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(i&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),xe(je,i&1),e===null)return Fs(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,a?(n=t.mode,a=t.child,s={mode:"hidden",children:s},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=ja(s,n,0,null),e=vr(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Qs(r),t.memoizedState=Gs,e):Gl(t,s));if(i=e.memoizedState,i!==null&&(o=i.dehydrated,o!==null))return Rh(e,t,s,n,o,i,r);if(a){a=n.fallback,s=t.mode,i=e.child,o=i.sibling;var c={mode:"hidden",children:n.children};return!(s&1)&&t.child!==i?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=Xt(i,c),n.subtreeFlags=i.subtreeFlags&14680064),o!==null?a=Xt(o,a):(a=vr(a,s,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,s=e.child.memoizedState,s=s===null?Qs(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~r,t.memoizedState=Gs,n}return a=e.child,e=a.sibling,n=Xt(a,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function Gl(e,t){return t=ja({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function bi(e,t,r,n){return n!==null&&Tl(n),Xr(t,e.child,null,r),e=Gl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Rh(e,t,r,n,i,a,s){if(r)return t.flags&256?(t.flags&=-257,n=ns(Error(Y(422))),bi(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,i=t.mode,n=ja({mode:"visible",children:n.children},i,0,null),a=vr(a,i,s,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,t.mode&1&&Xr(t,e.child,null,s),t.child.memoizedState=Qs(s),t.memoizedState=Gs,a);if(!(t.mode&1))return bi(e,t,s,null);if(i.data==="$!"){if(n=i.nextSibling&&i.nextSibling.dataset,n)var o=n.dgst;return n=o,a=Error(Y(419)),n=ns(a,n,void 0),bi(e,t,s,n)}if(o=(s&e.childLanes)!==0,Ye||o){if(n=Le,n!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(n.suspendedLanes|s)?0:i,i!==0&&i!==a.retryLane&&(a.retryLane=i,Mt(e,i),yt(n,e,i,-1))}return ql(),n=ns(Error(Y(421))),bi(e,t,s,n)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Hh.bind(null,e),i._reactRetry=t,null):(e=a.treeContext,rt=Kt(i.nextSibling),nt=t,be=!0,gt=null,e!==null&&(lt[ot++]=Et,lt[ot++]=zt,lt[ot++]=xr,Et=e.id,zt=e.overflow,xr=t),t=Gl(t,n.children),t.flags|=4096,t)}function cc(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Bs(e.return,t,r)}function is(e,t,r,n,i){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:i}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=i)}function Pd(e,t,r){var n=t.pendingProps,i=n.revealOrder,a=n.tail;if(Ve(e,t,n.children,r),n=je.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&cc(e,r,t);else if(e.tag===19)cc(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(xe(je,n),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(r=t.child,i=null;r!==null;)e=r.alternate,e!==null&&ra(e)===null&&(i=r),r=r.sibling;r=i,r===null?(i=t.child,t.child=null):(i=r.sibling,r.sibling=null),is(t,!1,i,r,a);break;case"backwards":for(r=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ra(e)===null){t.child=i;break}e=i.sibling,i.sibling=r,r=i,i=e}is(t,!0,r,null,a);break;case"together":is(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Li(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Lt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),kr|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(Y(153));if(t.child!==null){for(e=t.child,r=Xt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Xt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Th(e,t,r){switch(t.tag){case 3:Ed(t),qr();break;case 5:rd(t);break;case 1:Xe(t.type)&&Ji(t);break;case 4:Ol(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,i=t.memoizedProps.value;xe(Xi,n._currentValue),n._currentValue=i;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(xe(je,je.current&1),t.flags|=128,null):r&t.child.childLanes?zd(e,t,r):(xe(je,je.current&1),e=Lt(e,t,r),e!==null?e.sibling:null);xe(je,je.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Pd(e,t,r);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),xe(je,je.current),n)break;return null;case 22:case 23:return t.lanes=0,Cd(e,t,r)}return Lt(e,t,r)}var Rd,Zs,Td,Ad;Rd=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Zs=function(){};Td=function(e,t,r,n){var i=e.memoizedProps;if(i!==n){e=t.stateNode,hr(jt.current);var a=null;switch(r){case"input":i=gs(e,i),n=gs(e,n),a=[];break;case"select":i=Ce({},i,{value:void 0}),n=Ce({},n,{value:void 0}),a=[];break;case"textarea":i=xs(e,i),n=xs(e,n),a=[];break;default:typeof i.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Zi)}ks(r,n);var s;r=null;for(f in i)if(!n.hasOwnProperty(f)&&i.hasOwnProperty(f)&&i[f]!=null)if(f==="style"){var o=i[f];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(Ln.hasOwnProperty(f)?a||(a=[]):(a=a||[]).push(f,null));for(f in n){var c=n[f];if(o=i!=null?i[f]:void 0,n.hasOwnProperty(f)&&c!==o&&(c!=null||o!=null))if(f==="style")if(o){for(s in o)!o.hasOwnProperty(s)||c&&c.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in c)c.hasOwnProperty(s)&&o[s]!==c[s]&&(r||(r={}),r[s]=c[s])}else r||(a||(a=[]),a.push(f,r)),r=c;else f==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(a=a||[]).push(f,c)):f==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(f,""+c):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(Ln.hasOwnProperty(f)?(c!=null&&f==="onScroll"&&we("scroll",e),a||o===c||(a=[])):(a=a||[]).push(f,c))}r&&(a=a||[]).push("style",r);var f=a;(t.updateQueue=f)&&(t.flags|=4)}};Ad=function(e,t,r,n){r!==n&&(t.flags|=4)};function yn(e,t){if(!be)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Be(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags&14680064,n|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function Ah(e,t,r){var n=t.pendingProps;switch(Rl(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Be(t),null;case 1:return Xe(t.type)&&Ki(),Be(t),null;case 3:return n=t.stateNode,en(),ke(qe),ke($e),Bl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(wi(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,gt!==null&&(rl(gt),gt=null))),Zs(e,t),Be(t),null;case 5:Fl(t);var i=hr(Qn.current);if(r=t.type,e!==null&&t.stateNode!=null)Td(e,t,r,n,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(Y(166));return Be(t),null}if(e=hr(jt.current),wi(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[bt]=t,n[Vn]=a,e=(t.mode&1)!==0,r){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(i=0;i<jn.length;i++)we(jn[i],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":yo(n,a),we("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},we("invalid",n);break;case"textarea":wo(n,a),we("invalid",n)}ks(r,a),i=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?n.textContent!==o&&(a.suppressHydrationWarning!==!0&&xi(n.textContent,o,e),i=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&xi(n.textContent,o,e),i=["children",""+o]):Ln.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&we("scroll",n)}switch(r){case"input":di(n),xo(n,a,!0);break;case"textarea":di(n),ko(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Zi)}n=i,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=lu(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[bt]=t,e[Vn]=n,Rd(e,t,!1,!1),t.stateNode=e;e:{switch(s=bs(r,n),r){case"dialog":we("cancel",e),we("close",e),i=n;break;case"iframe":case"object":case"embed":we("load",e),i=n;break;case"video":case"audio":for(i=0;i<jn.length;i++)we(jn[i],e);i=n;break;case"source":we("error",e),i=n;break;case"img":case"image":case"link":we("error",e),we("load",e),i=n;break;case"details":we("toggle",e),i=n;break;case"input":yo(e,n),i=gs(e,n),we("invalid",e);break;case"option":i=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},i=Ce({},n,{value:void 0}),we("invalid",e);break;case"textarea":wo(e,n),i=xs(e,n),we("invalid",e);break;default:i=n}ks(r,i),o=i;for(a in o)if(o.hasOwnProperty(a)){var c=o[a];a==="style"?uu(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&ou(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&In(e,c):typeof c=="number"&&In(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Ln.hasOwnProperty(a)?c!=null&&a==="onScroll"&&we("scroll",e):c!=null&&gl(e,a,c,s))}switch(r){case"input":di(e),xo(e,n,!1);break;case"textarea":di(e),ko(e);break;case"option":n.value!=null&&e.setAttribute("value",""+tr(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?Hr(e,!!n.multiple,a,!1):n.defaultValue!=null&&Hr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=Zi)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Be(t),null;case 6:if(e&&t.stateNode!=null)Ad(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(Y(166));if(r=hr(Qn.current),hr(jt.current),wi(t)){if(n=t.stateNode,r=t.memoizedProps,n[bt]=t,(a=n.nodeValue!==r)&&(e=nt,e!==null))switch(e.tag){case 3:xi(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&xi(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[bt]=t,t.stateNode=n}return Be(t),null;case 13:if(ke(je),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(be&&rt!==null&&t.mode&1&&!(t.flags&128))Yu(),qr(),t.flags|=98560,a=!1;else if(a=wi(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(Y(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(Y(317));a[bt]=t}else qr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Be(t),a=!1}else gt!==null&&(rl(gt),gt=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||je.current&1?Ae===0&&(Ae=3):ql())),t.updateQueue!==null&&(t.flags|=4),Be(t),null);case 4:return en(),Zs(e,t),e===null&&$n(t.stateNode.containerInfo),Be(t),null;case 10:return Ll(t.type._context),Be(t),null;case 17:return Xe(t.type)&&Ki(),Be(t),null;case 19:if(ke(je),a=t.memoizedState,a===null)return Be(t),null;if(n=(t.flags&128)!==0,s=a.rendering,s===null)if(n)yn(a,!1);else{if(Ae!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=ra(e),s!==null){for(t.flags|=128,yn(a,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return xe(je,je.current&1|2),t.child}e=e.sibling}a.tail!==null&&ze()>rn&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304)}else{if(!n)if(e=ra(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),yn(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!be)return Be(t),null}else 2*ze()-a.renderingStartTime>rn&&r!==1073741824&&(t.flags|=128,n=!0,yn(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(r=a.last,r!==null?r.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ze(),t.sibling=null,r=je.current,xe(je,n?r&1|2:r&1),t):(Be(t),null);case 22:case 23:return Yl(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?tt&1073741824&&(Be(t),t.subtreeFlags&6&&(t.flags|=8192)):Be(t),null;case 24:return null;case 25:return null}throw Error(Y(156,t.tag))}function Mh(e,t){switch(Rl(t),t.tag){case 1:return Xe(t.type)&&Ki(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return en(),ke(qe),ke($e),Bl(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Fl(t),null;case 13:if(ke(je),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(Y(340));qr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ke(je),null;case 4:return en(),null;case 10:return Ll(t.type._context),null;case 22:case 23:return Yl(),null;case 24:return null;default:return null}}var Si=!1,Ue=!1,Lh=typeof WeakSet=="function"?WeakSet:Set,ae=null;function Wr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){Ne(e,t,n)}else r.current=null}function Ks(e,t,r){try{r()}catch(n){Ne(e,t,n)}}var uc=!1;function Ih(e,t){if(Ts=Vi,e=Ou(),zl(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var i=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,o=-1,c=-1,f=0,y=0,v=e,x=null;t:for(;;){for(var m;v!==r||i!==0&&v.nodeType!==3||(o=s+i),v!==a||n!==0&&v.nodeType!==3||(c=s+n),v.nodeType===3&&(s+=v.nodeValue.length),(m=v.firstChild)!==null;)x=v,v=m;for(;;){if(v===e)break t;if(x===r&&++f===i&&(o=s),x===a&&++y===n&&(c=s),(m=v.nextSibling)!==null)break;v=x,x=v.parentNode}v=m}r=o===-1||c===-1?null:{start:o,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(As={focusedElem:e,selectionRange:r},Vi=!1,ae=t;ae!==null;)if(t=ae,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,ae=e;else for(;ae!==null;){t=ae;try{var k=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var g=k.memoizedProps,b=k.memoizedState,u=t.stateNode,d=u.getSnapshotBeforeUpdate(t.elementType===t.type?g:ht(t.type,g),b);u.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Y(163))}}catch(j){Ne(t,t.return,j)}if(e=t.sibling,e!==null){e.return=t.return,ae=e;break}ae=t.return}return k=uc,uc=!1,k}function Rn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var i=n=n.next;do{if((i.tag&e)===e){var a=i.destroy;i.destroy=void 0,a!==void 0&&Ks(t,r,a)}i=i.next}while(i!==n)}}function ba(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Js(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Md(e){var t=e.alternate;t!==null&&(e.alternate=null,Md(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[bt],delete t[Vn],delete t[Is],delete t[yh],delete t[xh])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ld(e){return e.tag===5||e.tag===3||e.tag===4}function dc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ld(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ys(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Zi));else if(n!==4&&(e=e.child,e!==null))for(Ys(e,t,r),e=e.sibling;e!==null;)Ys(e,t,r),e=e.sibling}function qs(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(qs(e,t,r),e=e.sibling;e!==null;)qs(e,t,r),e=e.sibling}var Ie=null,mt=!1;function Ot(e,t,r){for(r=r.child;r!==null;)Id(e,t,r),r=r.sibling}function Id(e,t,r){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(ha,r)}catch{}switch(r.tag){case 5:Ue||Wr(r,t);case 6:var n=Ie,i=mt;Ie=null,Ot(e,t,r),Ie=n,mt=i,Ie!==null&&(mt?(e=Ie,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):Ie.removeChild(r.stateNode));break;case 18:Ie!==null&&(mt?(e=Ie,r=r.stateNode,e.nodeType===8?Ya(e.parentNode,r):e.nodeType===1&&Ya(e,r),Bn(e)):Ya(Ie,r.stateNode));break;case 4:n=Ie,i=mt,Ie=r.stateNode.containerInfo,mt=!0,Ot(e,t,r),Ie=n,mt=i;break;case 0:case 11:case 14:case 15:if(!Ue&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){i=n=n.next;do{var a=i,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&Ks(r,t,s),i=i.next}while(i!==n)}Ot(e,t,r);break;case 1:if(!Ue&&(Wr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){Ne(r,t,o)}Ot(e,t,r);break;case 21:Ot(e,t,r);break;case 22:r.mode&1?(Ue=(n=Ue)||r.memoizedState!==null,Ot(e,t,r),Ue=n):Ot(e,t,r);break;default:Ot(e,t,r)}}function fc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new Lh),t.forEach(function(n){var i=Vh.bind(null,e,n);r.has(n)||(r.add(n),n.then(i,i))})}}function pt(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var i=r[n];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:Ie=o.stateNode,mt=!1;break e;case 3:Ie=o.stateNode.containerInfo,mt=!0;break e;case 4:Ie=o.stateNode.containerInfo,mt=!0;break e}o=o.return}if(Ie===null)throw Error(Y(160));Id(a,s,i),Ie=null,mt=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(f){Ne(i,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Dd(t,e),t=t.sibling}function Dd(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(pt(t,e),wt(e),n&4){try{Rn(3,e,e.return),ba(3,e)}catch(g){Ne(e,e.return,g)}try{Rn(5,e,e.return)}catch(g){Ne(e,e.return,g)}}break;case 1:pt(t,e),wt(e),n&512&&r!==null&&Wr(r,r.return);break;case 5:if(pt(t,e),wt(e),n&512&&r!==null&&Wr(r,r.return),e.flags&32){var i=e.stateNode;try{In(i,"")}catch(g){Ne(e,e.return,g)}}if(n&4&&(i=e.stateNode,i!=null)){var a=e.memoizedProps,s=r!==null?r.memoizedProps:a,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&au(i,a),bs(o,s);var f=bs(o,a);for(s=0;s<c.length;s+=2){var y=c[s],v=c[s+1];y==="style"?uu(i,v):y==="dangerouslySetInnerHTML"?ou(i,v):y==="children"?In(i,v):gl(i,y,v,f)}switch(o){case"input":vs(i,a);break;case"textarea":su(i,a);break;case"select":var x=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!a.multiple;var m=a.value;m!=null?Hr(i,!!a.multiple,m,!1):x!==!!a.multiple&&(a.defaultValue!=null?Hr(i,!!a.multiple,a.defaultValue,!0):Hr(i,!!a.multiple,a.multiple?[]:"",!1))}i[Vn]=a}catch(g){Ne(e,e.return,g)}}break;case 6:if(pt(t,e),wt(e),n&4){if(e.stateNode===null)throw Error(Y(162));i=e.stateNode,a=e.memoizedProps;try{i.nodeValue=a}catch(g){Ne(e,e.return,g)}}break;case 3:if(pt(t,e),wt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Bn(t.containerInfo)}catch(g){Ne(e,e.return,g)}break;case 4:pt(t,e),wt(e);break;case 13:pt(t,e),wt(e),i=e.child,i.flags&8192&&(a=i.memoizedState!==null,i.stateNode.isHidden=a,!a||i.alternate!==null&&i.alternate.memoizedState!==null||(Kl=ze())),n&4&&fc(e);break;case 22:if(y=r!==null&&r.memoizedState!==null,e.mode&1?(Ue=(f=Ue)||y,pt(t,e),Ue=f):pt(t,e),wt(e),n&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!y&&e.mode&1)for(ae=e,y=e.child;y!==null;){for(v=ae=y;ae!==null;){switch(x=ae,m=x.child,x.tag){case 0:case 11:case 14:case 15:Rn(4,x,x.return);break;case 1:Wr(x,x.return);var k=x.stateNode;if(typeof k.componentWillUnmount=="function"){n=x,r=x.return;try{t=n,k.props=t.memoizedProps,k.state=t.memoizedState,k.componentWillUnmount()}catch(g){Ne(n,r,g)}}break;case 5:Wr(x,x.return);break;case 22:if(x.memoizedState!==null){hc(v);continue}}m!==null?(m.return=x,ae=m):hc(v)}y=y.sibling}e:for(y=null,v=e;;){if(v.tag===5){if(y===null){y=v;try{i=v.stateNode,f?(a=i.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=v.stateNode,c=v.memoizedProps.style,s=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=cu("display",s))}catch(g){Ne(e,e.return,g)}}}else if(v.tag===6){if(y===null)try{v.stateNode.nodeValue=f?"":v.memoizedProps}catch(g){Ne(e,e.return,g)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;y===v&&(y=null),v=v.return}y===v&&(y=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:pt(t,e),wt(e),n&4&&fc(e);break;case 21:break;default:pt(t,e),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Ld(r)){var n=r;break e}r=r.return}throw Error(Y(160))}switch(n.tag){case 5:var i=n.stateNode;n.flags&32&&(In(i,""),n.flags&=-33);var a=dc(e);qs(e,a,i);break;case 3:case 4:var s=n.stateNode.containerInfo,o=dc(e);Ys(e,o,s);break;default:throw Error(Y(161))}}catch(c){Ne(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Dh(e,t,r){ae=e,Od(e)}function Od(e,t,r){for(var n=(e.mode&1)!==0;ae!==null;){var i=ae,a=i.child;if(i.tag===22&&n){var s=i.memoizedState!==null||Si;if(!s){var o=i.alternate,c=o!==null&&o.memoizedState!==null||Ue;o=Si;var f=Ue;if(Si=s,(Ue=c)&&!f)for(ae=i;ae!==null;)s=ae,c=s.child,s.tag===22&&s.memoizedState!==null?mc(i):c!==null?(c.return=s,ae=c):mc(i);for(;a!==null;)ae=a,Od(a),a=a.sibling;ae=i,Si=o,Ue=f}pc(e)}else i.subtreeFlags&8772&&a!==null?(a.return=i,ae=a):pc(e)}}function pc(e){for(;ae!==null;){var t=ae;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ue||ba(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ue)if(r===null)n.componentDidMount();else{var i=t.elementType===t.type?r.memoizedProps:ht(t.type,r.memoizedProps);n.componentDidUpdate(i,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&Yo(t,a,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}Yo(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var y=f.memoizedState;if(y!==null){var v=y.dehydrated;v!==null&&Bn(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Y(163))}Ue||t.flags&512&&Js(t)}catch(x){Ne(t,t.return,x)}}if(t===e){ae=null;break}if(r=t.sibling,r!==null){r.return=t.return,ae=r;break}ae=t.return}}function hc(e){for(;ae!==null;){var t=ae;if(t===e){ae=null;break}var r=t.sibling;if(r!==null){r.return=t.return,ae=r;break}ae=t.return}}function mc(e){for(;ae!==null;){var t=ae;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{ba(4,t)}catch(c){Ne(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var i=t.return;try{n.componentDidMount()}catch(c){Ne(t,i,c)}}var a=t.return;try{Js(t)}catch(c){Ne(t,a,c)}break;case 5:var s=t.return;try{Js(t)}catch(c){Ne(t,s,c)}}}catch(c){Ne(t,t.return,c)}if(t===e){ae=null;break}var o=t.sibling;if(o!==null){o.return=t.return,ae=o;break}ae=t.return}}var Oh=Math.ceil,aa=It.ReactCurrentDispatcher,Ql=It.ReactCurrentOwner,ut=It.ReactCurrentBatchConfig,me=0,Le=null,Pe=null,De=0,tt=0,$r=ir(0),Ae=0,Yn=null,kr=0,Sa=0,Zl=0,Tn=null,Je=null,Kl=0,rn=1/0,Ct=null,sa=!1,Xs=null,Yt=null,ji=!1,Ht=null,la=0,An=0,el=null,Ii=-1,Di=0;function Ge(){return me&6?ze():Ii!==-1?Ii:Ii=ze()}function qt(e){return e.mode&1?me&2&&De!==0?De&-De:kh.transition!==null?(Di===0&&(Di=bu()),Di):(e=ve,e!==0||(e=window.event,e=e===void 0?16:zu(e.type)),e):1}function yt(e,t,r,n){if(50<An)throw An=0,el=null,Error(Y(185));ti(e,r,n),(!(me&2)||e!==Le)&&(e===Le&&(!(me&2)&&(Sa|=r),Ae===4&&Wt(e,De)),et(e,n),r===1&&me===0&&!(t.mode&1)&&(rn=ze()+500,xa&&ar()))}function et(e,t){var r=e.callbackNode;kp(e,t);var n=Hi(e,e===Le?De:0);if(n===0)r!==null&&jo(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&jo(r),t===1)e.tag===0?wh(gc.bind(null,e)):Zu(gc.bind(null,e)),gh(function(){!(me&6)&&ar()}),r=null;else{switch(Su(n)){case 1:r=kl;break;case 4:r=wu;break;case 16:r=$i;break;case 536870912:r=ku;break;default:r=$i}r=Gd(r,Fd.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Fd(e,t){if(Ii=-1,Di=0,me&6)throw Error(Y(327));var r=e.callbackNode;if(Kr()&&e.callbackNode!==r)return null;var n=Hi(e,e===Le?De:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=oa(e,n);else{t=n;var i=me;me|=2;var a=Ud();(Le!==e||De!==t)&&(Ct=null,rn=ze()+500,gr(e,t));do try{Uh();break}catch(o){Bd(e,o)}while(!0);Ml(),aa.current=a,me=i,Pe!==null?t=0:(Le=null,De=0,t=Ae)}if(t!==0){if(t===2&&(i=Ns(e),i!==0&&(n=i,t=tl(e,i))),t===1)throw r=Yn,gr(e,0),Wt(e,n),et(e,ze()),r;if(t===6)Wt(e,n);else{if(i=e.current.alternate,!(n&30)&&!Fh(i)&&(t=oa(e,n),t===2&&(a=Ns(e),a!==0&&(n=a,t=tl(e,a))),t===1))throw r=Yn,gr(e,0),Wt(e,n),et(e,ze()),r;switch(e.finishedWork=i,e.finishedLanes=n,t){case 0:case 1:throw Error(Y(345));case 2:cr(e,Je,Ct);break;case 3:if(Wt(e,n),(n&130023424)===n&&(t=Kl+500-ze(),10<t)){if(Hi(e,0)!==0)break;if(i=e.suspendedLanes,(i&n)!==n){Ge(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Ls(cr.bind(null,e,Je,Ct),t);break}cr(e,Je,Ct);break;case 4:if(Wt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,i=-1;0<n;){var s=31-vt(n);a=1<<s,s=t[s],s>i&&(i=s),n&=~a}if(n=i,n=ze()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*Oh(n/1960))-n,10<n){e.timeoutHandle=Ls(cr.bind(null,e,Je,Ct),n);break}cr(e,Je,Ct);break;case 5:cr(e,Je,Ct);break;default:throw Error(Y(329))}}}return et(e,ze()),e.callbackNode===r?Fd.bind(null,e):null}function tl(e,t){var r=Tn;return e.current.memoizedState.isDehydrated&&(gr(e,t).flags|=256),e=oa(e,t),e!==2&&(t=Je,Je=r,t!==null&&rl(t)),e}function rl(e){Je===null?Je=e:Je.push.apply(Je,e)}function Fh(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var i=r[n],a=i.getSnapshot;i=i.value;try{if(!xt(a(),i))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wt(e,t){for(t&=~Zl,t&=~Sa,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-vt(t),n=1<<r;e[r]=-1,t&=~n}}function gc(e){if(me&6)throw Error(Y(327));Kr();var t=Hi(e,0);if(!(t&1))return et(e,ze()),null;var r=oa(e,t);if(e.tag!==0&&r===2){var n=Ns(e);n!==0&&(t=n,r=tl(e,n))}if(r===1)throw r=Yn,gr(e,0),Wt(e,t),et(e,ze()),r;if(r===6)throw Error(Y(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,cr(e,Je,Ct),et(e,ze()),null}function Jl(e,t){var r=me;me|=1;try{return e(t)}finally{me=r,me===0&&(rn=ze()+500,xa&&ar())}}function br(e){Ht!==null&&Ht.tag===0&&!(me&6)&&Kr();var t=me;me|=1;var r=ut.transition,n=ve;try{if(ut.transition=null,ve=1,e)return e()}finally{ve=n,ut.transition=r,me=t,!(me&6)&&ar()}}function Yl(){tt=$r.current,ke($r)}function gr(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,mh(r)),Pe!==null)for(r=Pe.return;r!==null;){var n=r;switch(Rl(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Ki();break;case 3:en(),ke(qe),ke($e),Bl();break;case 5:Fl(n);break;case 4:en();break;case 13:ke(je);break;case 19:ke(je);break;case 10:Ll(n.type._context);break;case 22:case 23:Yl()}r=r.return}if(Le=e,Pe=e=Xt(e.current,null),De=tt=t,Ae=0,Yn=null,Zl=Sa=kr=0,Je=Tn=null,pr!==null){for(t=0;t<pr.length;t++)if(r=pr[t],n=r.interleaved,n!==null){r.interleaved=null;var i=n.next,a=r.pending;if(a!==null){var s=a.next;a.next=i,n.next=s}r.pending=n}pr=null}return e}function Bd(e,t){do{var r=Pe;try{if(Ml(),Ai.current=ia,na){for(var n=_e.memoizedState;n!==null;){var i=n.queue;i!==null&&(i.pending=null),n=n.next}na=!1}if(wr=0,Me=Re=_e=null,Pn=!1,Zn=0,Ql.current=null,r===null||r.return===null){Ae=1,Yn=t,Pe=null;break}e:{var a=e,s=r.return,o=r,c=t;if(t=De,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var f=c,y=o,v=y.tag;if(!(y.mode&1)&&(v===0||v===11||v===15)){var x=y.alternate;x?(y.updateQueue=x.updateQueue,y.memoizedState=x.memoizedState,y.lanes=x.lanes):(y.updateQueue=null,y.memoizedState=null)}var m=nc(s);if(m!==null){m.flags&=-257,ic(m,s,o,a,t),m.mode&1&&rc(a,f,t),t=m,c=f;var k=t.updateQueue;if(k===null){var g=new Set;g.add(c),t.updateQueue=g}else k.add(c);break e}else{if(!(t&1)){rc(a,f,t),ql();break e}c=Error(Y(426))}}else if(be&&o.mode&1){var b=nc(s);if(b!==null){!(b.flags&65536)&&(b.flags|=256),ic(b,s,o,a,t),Tl(tn(c,o));break e}}a=c=tn(c,o),Ae!==4&&(Ae=2),Tn===null?Tn=[a]:Tn.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var u=Sd(a,c,t);Jo(a,u);break e;case 1:o=c;var d=a.type,h=a.stateNode;if(!(a.flags&128)&&(typeof d.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Yt===null||!Yt.has(h)))){a.flags|=65536,t&=-t,a.lanes|=t;var j=jd(a,o,t);Jo(a,j);break e}}a=a.return}while(a!==null)}$d(r)}catch(C){t=C,Pe===r&&r!==null&&(Pe=r=r.return);continue}break}while(!0)}function Ud(){var e=aa.current;return aa.current=ia,e===null?ia:e}function ql(){(Ae===0||Ae===3||Ae===2)&&(Ae=4),Le===null||!(kr&268435455)&&!(Sa&268435455)||Wt(Le,De)}function oa(e,t){var r=me;me|=2;var n=Ud();(Le!==e||De!==t)&&(Ct=null,gr(e,t));do try{Bh();break}catch(i){Bd(e,i)}while(!0);if(Ml(),me=r,aa.current=n,Pe!==null)throw Error(Y(261));return Le=null,De=0,Ae}function Bh(){for(;Pe!==null;)Wd(Pe)}function Uh(){for(;Pe!==null&&!fp();)Wd(Pe)}function Wd(e){var t=Vd(e.alternate,e,tt);e.memoizedProps=e.pendingProps,t===null?$d(e):Pe=t,Ql.current=null}function $d(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=Mh(r,t),r!==null){r.flags&=32767,Pe=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ae=6,Pe=null;return}}else if(r=Ah(r,t,tt),r!==null){Pe=r;return}if(t=t.sibling,t!==null){Pe=t;return}Pe=t=e}while(t!==null);Ae===0&&(Ae=5)}function cr(e,t,r){var n=ve,i=ut.transition;try{ut.transition=null,ve=1,Wh(e,t,r,n)}finally{ut.transition=i,ve=n}return null}function Wh(e,t,r,n){do Kr();while(Ht!==null);if(me&6)throw Error(Y(327));r=e.finishedWork;var i=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(Y(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(bp(e,a),e===Le&&(Pe=Le=null,De=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||ji||(ji=!0,Gd($i,function(){return Kr(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=ut.transition,ut.transition=null;var s=ve;ve=1;var o=me;me|=4,Ql.current=null,Ih(e,r),Dd(r,e),oh(As),Vi=!!Ts,As=Ts=null,e.current=r,Dh(r),pp(),me=o,ve=s,ut.transition=a}else e.current=r;if(ji&&(ji=!1,Ht=e,la=i),a=e.pendingLanes,a===0&&(Yt=null),gp(r.stateNode),et(e,ze()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)i=t[r],n(i.value,{componentStack:i.stack,digest:i.digest});if(sa)throw sa=!1,e=Xs,Xs=null,e;return la&1&&e.tag!==0&&Kr(),a=e.pendingLanes,a&1?e===el?An++:(An=0,el=e):An=0,ar(),null}function Kr(){if(Ht!==null){var e=Su(la),t=ut.transition,r=ve;try{if(ut.transition=null,ve=16>e?16:e,Ht===null)var n=!1;else{if(e=Ht,Ht=null,la=0,me&6)throw Error(Y(331));var i=me;for(me|=4,ae=e.current;ae!==null;){var a=ae,s=a.child;if(ae.flags&16){var o=a.deletions;if(o!==null){for(var c=0;c<o.length;c++){var f=o[c];for(ae=f;ae!==null;){var y=ae;switch(y.tag){case 0:case 11:case 15:Rn(8,y,a)}var v=y.child;if(v!==null)v.return=y,ae=v;else for(;ae!==null;){y=ae;var x=y.sibling,m=y.return;if(Md(y),y===f){ae=null;break}if(x!==null){x.return=m,ae=x;break}ae=m}}}var k=a.alternate;if(k!==null){var g=k.child;if(g!==null){k.child=null;do{var b=g.sibling;g.sibling=null,g=b}while(g!==null)}}ae=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,ae=s;else e:for(;ae!==null;){if(a=ae,a.flags&2048)switch(a.tag){case 0:case 11:case 15:Rn(9,a,a.return)}var u=a.sibling;if(u!==null){u.return=a.return,ae=u;break e}ae=a.return}}var d=e.current;for(ae=d;ae!==null;){s=ae;var h=s.child;if(s.subtreeFlags&2064&&h!==null)h.return=s,ae=h;else e:for(s=d;ae!==null;){if(o=ae,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:ba(9,o)}}catch(C){Ne(o,o.return,C)}if(o===s){ae=null;break e}var j=o.sibling;if(j!==null){j.return=o.return,ae=j;break e}ae=o.return}}if(me=i,ar(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(ha,e)}catch{}n=!0}return n}finally{ve=r,ut.transition=t}}return!1}function vc(e,t,r){t=tn(r,t),t=Sd(e,t,1),e=Jt(e,t,1),t=Ge(),e!==null&&(ti(e,1,t),et(e,t))}function Ne(e,t,r){if(e.tag===3)vc(e,e,r);else for(;t!==null;){if(t.tag===3){vc(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Yt===null||!Yt.has(n))){e=tn(r,e),e=jd(t,e,1),t=Jt(t,e,1),e=Ge(),t!==null&&(ti(t,1,e),et(t,e));break}}t=t.return}}function $h(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=Ge(),e.pingedLanes|=e.suspendedLanes&r,Le===e&&(De&r)===r&&(Ae===4||Ae===3&&(De&130023424)===De&&500>ze()-Kl?gr(e,0):Zl|=r),et(e,t)}function Hd(e,t){t===0&&(e.mode&1?(t=hi,hi<<=1,!(hi&130023424)&&(hi=4194304)):t=1);var r=Ge();e=Mt(e,t),e!==null&&(ti(e,t,r),et(e,r))}function Hh(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Hd(e,r)}function Vh(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(r=i.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(Y(314))}n!==null&&n.delete(t),Hd(e,r)}var Vd;Vd=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||qe.current)Ye=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return Ye=!1,Th(e,t,r);Ye=!!(e.flags&131072)}else Ye=!1,be&&t.flags&1048576&&Ku(t,qi,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Li(e,t),e=t.pendingProps;var i=Yr(t,$e.current);Zr(t,r),i=Wl(null,t,n,e,i,r);var a=$l();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Xe(n)?(a=!0,Ji(t)):a=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Dl(t),i.updater=ka,t.stateNode=i,i._reactInternals=t,Ws(t,n,e,r),t=Vs(null,t,n,!0,a,r)):(t.tag=0,be&&a&&Pl(t),Ve(null,t,i,r),t=t.child),t;case 16:n=t.elementType;e:{switch(Li(e,t),e=t.pendingProps,i=n._init,n=i(n._payload),t.type=n,i=t.tag=Qh(n),e=ht(n,e),i){case 0:t=Hs(null,t,n,e,r);break e;case 1:t=lc(null,t,n,e,r);break e;case 11:t=ac(null,t,n,e,r);break e;case 14:t=sc(null,t,n,ht(n.type,e),r);break e}throw Error(Y(306,n,""))}return t;case 0:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ht(n,i),Hs(e,t,n,i,r);case 1:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ht(n,i),lc(e,t,n,i,r);case 3:e:{if(Ed(t),e===null)throw Error(Y(387));n=t.pendingProps,a=t.memoizedState,i=a.element,td(e,t),ta(t,n,null,r);var s=t.memoizedState;if(n=s.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){i=tn(Error(Y(423)),t),t=oc(e,t,n,r,i);break e}else if(n!==i){i=tn(Error(Y(424)),t),t=oc(e,t,n,r,i);break e}else for(rt=Kt(t.stateNode.containerInfo.firstChild),nt=t,be=!0,gt=null,r=Xu(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(qr(),n===i){t=Lt(e,t,r);break e}Ve(e,t,n,r)}t=t.child}return t;case 5:return rd(t),e===null&&Fs(t),n=t.type,i=t.pendingProps,a=e!==null?e.memoizedProps:null,s=i.children,Ms(n,i)?s=null:a!==null&&Ms(n,a)&&(t.flags|=32),Nd(e,t),Ve(e,t,s,r),t.child;case 6:return e===null&&Fs(t),null;case 13:return zd(e,t,r);case 4:return Ol(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Xr(t,null,n,r):Ve(e,t,n,r),t.child;case 11:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ht(n,i),ac(e,t,n,i,r);case 7:return Ve(e,t,t.pendingProps,r),t.child;case 8:return Ve(e,t,t.pendingProps.children,r),t.child;case 12:return Ve(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,i=t.pendingProps,a=t.memoizedProps,s=i.value,xe(Xi,n._currentValue),n._currentValue=s,a!==null)if(xt(a.value,s)){if(a.children===i.children&&!qe.current){t=Lt(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var c=o.firstContext;c!==null;){if(c.context===n){if(a.tag===1){c=Pt(-1,r&-r),c.tag=2;var f=a.updateQueue;if(f!==null){f=f.shared;var y=f.pending;y===null?c.next=c:(c.next=y.next,y.next=c),f.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),Bs(a.return,r,t),o.lanes|=r;break}c=c.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(Y(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),Bs(s,r,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Ve(e,t,i.children,r),t=t.child}return t;case 9:return i=t.type,n=t.pendingProps.children,Zr(t,r),i=dt(i),n=n(i),t.flags|=1,Ve(e,t,n,r),t.child;case 14:return n=t.type,i=ht(n,t.pendingProps),i=ht(n.type,i),sc(e,t,n,i,r);case 15:return _d(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,i=t.pendingProps,i=t.elementType===n?i:ht(n,i),Li(e,t),t.tag=1,Xe(n)?(e=!0,Ji(t)):e=!1,Zr(t,r),bd(t,n,i),Ws(t,n,i,r),Vs(null,t,n,!0,e,r);case 19:return Pd(e,t,r);case 22:return Cd(e,t,r)}throw Error(Y(156,t.tag))};function Gd(e,t){return xu(e,t)}function Gh(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ct(e,t,r,n){return new Gh(e,t,r,n)}function Xl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Qh(e){if(typeof e=="function")return Xl(e)?1:0;if(e!=null){if(e=e.$$typeof,e===yl)return 11;if(e===xl)return 14}return 2}function Xt(e,t){var r=e.alternate;return r===null?(r=ct(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Oi(e,t,r,n,i,a){var s=2;if(n=e,typeof e=="function")Xl(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Ar:return vr(r.children,i,a,t);case vl:s=8,i|=8;break;case fs:return e=ct(12,r,t,i|2),e.elementType=fs,e.lanes=a,e;case ps:return e=ct(13,r,t,i),e.elementType=ps,e.lanes=a,e;case hs:return e=ct(19,r,t,i),e.elementType=hs,e.lanes=a,e;case ru:return ja(r,i,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case eu:s=10;break e;case tu:s=9;break e;case yl:s=11;break e;case xl:s=14;break e;case Ft:s=16,n=null;break e}throw Error(Y(130,e==null?e:typeof e,""))}return t=ct(s,r,t,i),t.elementType=e,t.type=n,t.lanes=a,t}function vr(e,t,r,n){return e=ct(7,e,n,t),e.lanes=r,e}function ja(e,t,r,n){return e=ct(22,e,n,t),e.elementType=ru,e.lanes=r,e.stateNode={isHidden:!1},e}function as(e,t,r){return e=ct(6,e,null,t),e.lanes=r,e}function ss(e,t,r){return t=ct(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Zh(e,t,r,n,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ba(0),this.expirationTimes=Ba(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ba(0),this.identifierPrefix=n,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function eo(e,t,r,n,i,a,s,o,c){return e=new Zh(e,t,r,o,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=ct(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},Dl(a),e}function Kh(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Tr,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Qd(e){if(!e)return rr;e=e._reactInternals;e:{if(_r(e)!==e||e.tag!==1)throw Error(Y(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Xe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(Y(171))}if(e.tag===1){var r=e.type;if(Xe(r))return Qu(e,r,t)}return t}function Zd(e,t,r,n,i,a,s,o,c){return e=eo(r,n,!0,e,i,a,s,o,c),e.context=Qd(null),r=e.current,n=Ge(),i=qt(r),a=Pt(n,i),a.callback=t??null,Jt(r,a,i),e.current.lanes=i,ti(e,i,n),et(e,n),e}function _a(e,t,r,n){var i=t.current,a=Ge(),s=qt(i);return r=Qd(r),t.context===null?t.context=r:t.pendingContext=r,t=Pt(a,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Jt(i,t,s),e!==null&&(yt(e,i,s,a),Ti(e,i,s)),s}function ca(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function yc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function to(e,t){yc(e,t),(e=e.alternate)&&yc(e,t)}function Jh(){return null}var Kd=typeof reportError=="function"?reportError:function(e){console.error(e)};function ro(e){this._internalRoot=e}Ca.prototype.render=ro.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(Y(409));_a(e,t,null,null)};Ca.prototype.unmount=ro.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;br(function(){_a(null,e,null,null)}),t[At]=null}};function Ca(e){this._internalRoot=e}Ca.prototype.unstable_scheduleHydration=function(e){if(e){var t=Cu();e={blockedOn:null,target:e,priority:t};for(var r=0;r<Ut.length&&t!==0&&t<Ut[r].priority;r++);Ut.splice(r,0,e),r===0&&Eu(e)}};function no(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Na(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function xc(){}function Yh(e,t,r,n,i){if(i){if(typeof n=="function"){var a=n;n=function(){var f=ca(s);a.call(f)}}var s=Zd(t,n,e,0,null,!1,!1,"",xc);return e._reactRootContainer=s,e[At]=s.current,$n(e.nodeType===8?e.parentNode:e),br(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof n=="function"){var o=n;n=function(){var f=ca(c);o.call(f)}}var c=eo(e,0,!1,null,null,!1,!1,"",xc);return e._reactRootContainer=c,e[At]=c.current,$n(e.nodeType===8?e.parentNode:e),br(function(){_a(t,c,r,n)}),c}function Ea(e,t,r,n,i){var a=r._reactRootContainer;if(a){var s=a;if(typeof i=="function"){var o=i;i=function(){var c=ca(s);o.call(c)}}_a(t,s,e,i)}else s=Yh(r,t,e,i,n);return ca(s)}ju=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=Sn(t.pendingLanes);r!==0&&(bl(t,r|1),et(t,ze()),!(me&6)&&(rn=ze()+500,ar()))}break;case 13:br(function(){var n=Mt(e,1);if(n!==null){var i=Ge();yt(n,e,1,i)}}),to(e,1)}};Sl=function(e){if(e.tag===13){var t=Mt(e,134217728);if(t!==null){var r=Ge();yt(t,e,134217728,r)}to(e,134217728)}};_u=function(e){if(e.tag===13){var t=qt(e),r=Mt(e,t);if(r!==null){var n=Ge();yt(r,e,t,n)}to(e,t)}};Cu=function(){return ve};Nu=function(e,t){var r=ve;try{return ve=e,t()}finally{ve=r}};js=function(e,t,r){switch(t){case"input":if(vs(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var i=ya(n);if(!i)throw Error(Y(90));iu(n),vs(n,i)}}}break;case"textarea":su(e,r);break;case"select":t=r.value,t!=null&&Hr(e,!!r.multiple,t,!1)}};pu=Jl;hu=br;var qh={usingClientEntryPoint:!1,Events:[ni,Dr,ya,du,fu,Jl]},xn={findFiberByHostInstance:fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Xh={bundleType:xn.bundleType,version:xn.version,rendererPackageName:xn.rendererPackageName,rendererConfig:xn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:It.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=vu(e),e===null?null:e.stateNode},findFiberByHostInstance:xn.findFiberByHostInstance||Jh,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _i=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_i.isDisabled&&_i.supportsFiber)try{ha=_i.inject(Xh),St=_i}catch{}}at.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qh;at.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!no(t))throw Error(Y(200));return Kh(e,t,null,r)};at.createRoot=function(e,t){if(!no(e))throw Error(Y(299));var r=!1,n="",i=Kd;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=eo(e,1,!1,null,null,r,!1,n,i),e[At]=t.current,$n(e.nodeType===8?e.parentNode:e),new ro(t)};at.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(Y(188)):(e=Object.keys(e).join(","),Error(Y(268,e)));return e=vu(t),e=e===null?null:e.stateNode,e};at.flushSync=function(e){return br(e)};at.hydrate=function(e,t,r){if(!Na(t))throw Error(Y(200));return Ea(null,e,t,!0,r)};at.hydrateRoot=function(e,t,r){if(!no(e))throw Error(Y(405));var n=r!=null&&r.hydratedSources||null,i=!1,a="",s=Kd;if(r!=null&&(r.unstable_strictMode===!0&&(i=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=Zd(t,null,e,1,r??null,i,!1,a,s),e[At]=t.current,$n(e),n)for(e=0;e<n.length;e++)r=n[e],i=r._getVersion,i=i(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,i]:t.mutableSourceEagerHydrationData.push(r,i);return new Ca(t)};at.render=function(e,t,r){if(!Na(t))throw Error(Y(200));return Ea(null,e,t,!1,r)};at.unmountComponentAtNode=function(e){if(!Na(e))throw Error(Y(40));return e._reactRootContainer?(br(function(){Ea(null,null,e,!1,function(){e._reactRootContainer=null,e[At]=null})}),!0):!1};at.unstable_batchedUpdates=Jl;at.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!Na(r))throw Error(Y(200));if(e==null||e._reactInternals===void 0)throw Error(Y(38));return Ea(e,t,r,!1,n)};at.version="18.3.1-next-f1338f8080-20240426";function Jd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Jd)}catch(e){console.error(e)}}Jd(),Jc.exports=at;var em=Jc.exports,wc=em;us.createRoot=wc.createRoot,us.hydrateRoot=wc.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function qn(){return qn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},qn.apply(null,arguments)}var Vt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Vt||(Vt={}));const kc="popstate";function tm(e){e===void 0&&(e={});function t(n,i){let{pathname:a,search:s,hash:o}=n.location;return nl("",{pathname:a,search:s,hash:o},i.state&&i.state.usr||null,i.state&&i.state.key||"default")}function r(n,i){return typeof i=="string"?i:ua(i)}return nm(t,r,null,e)}function Ee(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function io(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function rm(){return Math.random().toString(36).substr(2,8)}function bc(e,t){return{usr:e.state,key:e.key,idx:t}}function nl(e,t,r,n){return r===void 0&&(r=null),qn({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?cn(t):t,{state:r,key:t&&t.key||n||rm()})}function ua(e){let{pathname:t="/",search:r="",hash:n=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),n&&n!=="#"&&(t+=n.charAt(0)==="#"?n:"#"+n),t}function cn(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let n=e.indexOf("?");n>=0&&(t.search=e.substr(n),e=e.substr(0,n)),e&&(t.pathname=e)}return t}function nm(e,t,r,n){n===void 0&&(n={});let{window:i=document.defaultView,v5Compat:a=!1}=n,s=i.history,o=Vt.Pop,c=null,f=y();f==null&&(f=0,s.replaceState(qn({},s.state,{idx:f}),""));function y(){return(s.state||{idx:null}).idx}function v(){o=Vt.Pop;let b=y(),u=b==null?null:b-f;f=b,c&&c({action:o,location:g.location,delta:u})}function x(b,u){o=Vt.Push;let d=nl(g.location,b,u);f=y()+1;let h=bc(d,f),j=g.createHref(d);try{s.pushState(h,"",j)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;i.location.assign(j)}a&&c&&c({action:o,location:g.location,delta:1})}function m(b,u){o=Vt.Replace;let d=nl(g.location,b,u);f=y();let h=bc(d,f),j=g.createHref(d);s.replaceState(h,"",j),a&&c&&c({action:o,location:g.location,delta:0})}function k(b){let u=i.location.origin!=="null"?i.location.origin:i.location.href,d=typeof b=="string"?b:ua(b);return d=d.replace(/ $/,"%20"),Ee(u,"No window.location.(origin|href) available to create URL for href: "+d),new URL(d,u)}let g={get action(){return o},get location(){return e(i,s)},listen(b){if(c)throw new Error("A history only accepts one active listener");return i.addEventListener(kc,v),c=b,()=>{i.removeEventListener(kc,v),c=null}},createHref(b){return t(i,b)},createURL:k,encodeLocation(b){let u=k(b);return{pathname:u.pathname,search:u.search,hash:u.hash}},push:x,replace:m,go(b){return s.go(b)}};return g}var Sc;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(Sc||(Sc={}));function im(e,t,r){return r===void 0&&(r="/"),am(e,t,r)}function am(e,t,r,n){let i=typeof t=="string"?cn(t):t,a=nn(i.pathname||"/",r);if(a==null)return null;let s=Yd(e);sm(s);let o=null,c=vm(a);for(let f=0;o==null&&f<s.length;++f)o=mm(s[f],c);return o}function Yd(e,t,r,n){t===void 0&&(t=[]),r===void 0&&(r=[]),n===void 0&&(n="");let i=(a,s,o)=>{let c={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:s,route:a};c.relativePath.startsWith("/")&&(Ee(c.relativePath.startsWith(n),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(n.length));let f=er([n,c.relativePath]),y=r.concat(c);a.children&&a.children.length>0&&(Ee(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+f+'".')),Yd(a.children,t,y,f)),!(a.path==null&&!a.index)&&t.push({path:f,score:pm(f,a.index),routesMeta:y})};return e.forEach((a,s)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))i(a,s);else for(let c of qd(a.path))i(a,s,c)}),t}function qd(e){let t=e.split("/");if(t.length===0)return[];let[r,...n]=t,i=r.endsWith("?"),a=r.replace(/\?$/,"");if(n.length===0)return i?[a,""]:[a];let s=qd(n.join("/")),o=[];return o.push(...s.map(c=>c===""?a:[a,c].join("/"))),i&&o.push(...s),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function sm(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:hm(t.routesMeta.map(n=>n.childrenIndex),r.routesMeta.map(n=>n.childrenIndex)))}const lm=/^:[\w-]+$/,om=3,cm=2,um=1,dm=10,fm=-2,jc=e=>e==="*";function pm(e,t){let r=e.split("/"),n=r.length;return r.some(jc)&&(n+=fm),t&&(n+=cm),r.filter(i=>!jc(i)).reduce((i,a)=>i+(lm.test(a)?om:a===""?um:dm),n)}function hm(e,t){return e.length===t.length&&e.slice(0,-1).every((n,i)=>n===t[i])?e[e.length-1]-t[t.length-1]:0}function mm(e,t,r){let{routesMeta:n}=e,i={},a="/",s=[];for(let o=0;o<n.length;++o){let c=n[o],f=o===n.length-1,y=a==="/"?t:t.slice(a.length)||"/",v=il({path:c.relativePath,caseSensitive:c.caseSensitive,end:f},y),x=c.route;if(!v)return null;Object.assign(i,v.params),s.push({params:i,pathname:er([a,v.pathname]),pathnameBase:bm(er([a,v.pathnameBase])),route:x}),v.pathnameBase!=="/"&&(a=er([a,v.pathnameBase]))}return s}function il(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,n]=gm(e.path,e.caseSensitive,e.end),i=t.match(r);if(!i)return null;let a=i[0],s=a.replace(/(.)\/+$/,"$1"),o=i.slice(1);return{params:n.reduce((f,y,v)=>{let{paramName:x,isOptional:m}=y;if(x==="*"){let g=o[v]||"";s=a.slice(0,a.length-g.length).replace(/(.)\/+$/,"$1")}const k=o[v];return m&&!k?f[x]=void 0:f[x]=(k||"").replace(/%2F/g,"/"),f},{}),pathname:a,pathnameBase:s,pattern:e}}function gm(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),io(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let n=[],i="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,o,c)=>(n.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(n.push({paramName:"*"}),i+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?i+="\\/*$":e!==""&&e!=="/"&&(i+="(?:(?=\\/|$))"),[new RegExp(i,t?void 0:"i"),n]}function vm(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return io(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function nn(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,n=e.charAt(r);return n&&n!=="/"?null:e.slice(r)||"/"}const ym=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,xm=e=>ym.test(e);function wm(e,t){t===void 0&&(t="/");let{pathname:r,search:n="",hash:i=""}=typeof e=="string"?cn(e):e,a;if(r)if(xm(r))a=r;else{if(r.includes("//")){let s=r;r=tf(r),io(!1,"Pathnames cannot have embedded double slashes - normalizing "+(s+" -> "+r))}r.startsWith("/")?a=_c(r.substring(1),"/"):a=_c(r,t)}else a=t;return{pathname:a,search:Sm(n),hash:jm(i)}}function _c(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(i=>{i===".."?r.length>1&&r.pop():i!=="."&&r.push(i)}),r.length>1?r.join("/"):"/"}function ls(e,t,r,n){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function km(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function Xd(e,t){let r=km(e);return t?r.map((n,i)=>i===r.length-1?n.pathname:n.pathnameBase):r.map(n=>n.pathnameBase)}function ef(e,t,r,n){n===void 0&&(n=!1);let i;typeof e=="string"?i=cn(e):(i=qn({},e),Ee(!i.pathname||!i.pathname.includes("?"),ls("?","pathname","search",i)),Ee(!i.pathname||!i.pathname.includes("#"),ls("#","pathname","hash",i)),Ee(!i.search||!i.search.includes("#"),ls("#","search","hash",i)));let a=e===""||i.pathname==="",s=a?"/":i.pathname,o;if(s==null)o=r;else{let v=t.length-1;if(!n&&s.startsWith("..")){let x=s.split("/");for(;x[0]==="..";)x.shift(),v-=1;i.pathname=x.join("/")}o=v>=0?t[v]:"/"}let c=wm(i,o),f=s&&s!=="/"&&s.endsWith("/"),y=(a||s===".")&&r.endsWith("/");return!c.pathname.endsWith("/")&&(f||y)&&(c.pathname+="/"),c}const tf=e=>e.replace(/\/\/+/g,"/"),er=e=>tf(e.join("/")),bm=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Sm=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,jm=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function _m(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const rf=["post","put","patch","delete"];new Set(rf);const Cm=["get",...rf];new Set(Cm);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Xn(){return Xn=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Xn.apply(null,arguments)}const za=G.createContext(null),nf=G.createContext(null),sr=G.createContext(null),Pa=G.createContext(null),Cr=G.createContext({outlet:null,matches:[],isDataRoute:!1}),af=G.createContext(null);function Nm(e,t){let{relative:r}=t===void 0?{}:t;ai()||Ee(!1);let{basename:n,navigator:i}=G.useContext(sr),{hash:a,pathname:s,search:o}=Ra(e,{relative:r}),c=s;return n!=="/"&&(c=s==="/"?n:er([n,s])),i.createHref({pathname:c,search:o,hash:a})}function ai(){return G.useContext(Pa)!=null}function Nr(){return ai()||Ee(!1),G.useContext(Pa).location}function sf(e){G.useContext(sr).static||G.useLayoutEffect(e)}function un(){let{isDataRoute:e}=G.useContext(Cr);return e?Bm():Em()}function Em(){ai()||Ee(!1);let e=G.useContext(za),{basename:t,future:r,navigator:n}=G.useContext(sr),{matches:i}=G.useContext(Cr),{pathname:a}=Nr(),s=JSON.stringify(Xd(i,r.v7_relativeSplatPath)),o=G.useRef(!1);return sf(()=>{o.current=!0}),G.useCallback(function(f,y){if(y===void 0&&(y={}),!o.current)return;if(typeof f=="number"){n.go(f);return}let v=ef(f,JSON.parse(s),a,y.relative==="path");e==null&&t!=="/"&&(v.pathname=v.pathname==="/"?t:er([t,v.pathname])),(y.replace?n.replace:n.push)(v,y.state,y)},[t,n,s,a,e])}function Ra(e,t){let{relative:r}=t===void 0?{}:t,{future:n}=G.useContext(sr),{matches:i}=G.useContext(Cr),{pathname:a}=Nr(),s=JSON.stringify(Xd(i,n.v7_relativeSplatPath));return G.useMemo(()=>ef(e,JSON.parse(s),a,r==="path"),[e,s,a,r])}function zm(e,t){return Pm(e,t)}function Pm(e,t,r,n){ai()||Ee(!1);let{navigator:i}=G.useContext(sr),{matches:a}=G.useContext(Cr),s=a[a.length-1],o=s?s.params:{};s&&s.pathname;let c=s?s.pathnameBase:"/";s&&s.route;let f=Nr(),y;if(t){var v;let b=typeof t=="string"?cn(t):t;c==="/"||(v=b.pathname)!=null&&v.startsWith(c)||Ee(!1),y=b}else y=f;let x=y.pathname||"/",m=x;if(c!=="/"){let b=c.replace(/^\//,"").split("/");m="/"+x.replace(/^\//,"").split("/").slice(b.length).join("/")}let k=im(e,{pathname:m}),g=Lm(k&&k.map(b=>Object.assign({},b,{params:Object.assign({},o,b.params),pathname:er([c,i.encodeLocation?i.encodeLocation(b.pathname).pathname:b.pathname]),pathnameBase:b.pathnameBase==="/"?c:er([c,i.encodeLocation?i.encodeLocation(b.pathnameBase).pathname:b.pathnameBase])})),a,r,n);return t&&g?G.createElement(Pa.Provider,{value:{location:Xn({pathname:"/",search:"",hash:"",state:null,key:"default"},y),navigationType:Vt.Pop}},g):g}function Rm(){let e=Fm(),t=_m(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,i={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return G.createElement(G.Fragment,null,G.createElement("h2",null,"Unexpected Application Error!"),G.createElement("h3",{style:{fontStyle:"italic"}},t),r?G.createElement("pre",{style:i},r):null,null)}const Tm=G.createElement(Rm,null);class Am extends G.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?G.createElement(Cr.Provider,{value:this.props.routeContext},G.createElement(af.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function Mm(e){let{routeContext:t,match:r,children:n}=e,i=G.useContext(za);return i&&i.static&&i.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(i.staticContext._deepestRenderedBoundaryId=r.route.id),G.createElement(Cr.Provider,{value:t},n)}function Lm(e,t,r,n){var i;if(t===void 0&&(t=[]),r===void 0&&(r=null),n===void 0&&(n=null),e==null){var a;if(!r)return null;if(r.errors)e=r.matches;else if((a=n)!=null&&a.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let s=e,o=(i=r)==null?void 0:i.errors;if(o!=null){let y=s.findIndex(v=>v.route.id&&(o==null?void 0:o[v.route.id])!==void 0);y>=0||Ee(!1),s=s.slice(0,Math.min(s.length,y+1))}let c=!1,f=-1;if(r&&n&&n.v7_partialHydration)for(let y=0;y<s.length;y++){let v=s[y];if((v.route.HydrateFallback||v.route.hydrateFallbackElement)&&(f=y),v.route.id){let{loaderData:x,errors:m}=r,k=v.route.loader&&x[v.route.id]===void 0&&(!m||m[v.route.id]===void 0);if(v.route.lazy||k){c=!0,f>=0?s=s.slice(0,f+1):s=[s[0]];break}}}return s.reduceRight((y,v,x)=>{let m,k=!1,g=null,b=null;r&&(m=o&&v.route.id?o[v.route.id]:void 0,g=v.route.errorElement||Tm,c&&(f<0&&x===0?(Um("route-fallback"),k=!0,b=null):f===x&&(k=!0,b=v.route.hydrateFallbackElement||null)));let u=t.concat(s.slice(0,x+1)),d=()=>{let h;return m?h=g:k?h=b:v.route.Component?h=G.createElement(v.route.Component,null):v.route.element?h=v.route.element:h=y,G.createElement(Mm,{match:v,routeContext:{outlet:y,matches:u,isDataRoute:r!=null},children:h})};return r&&(v.route.ErrorBoundary||v.route.errorElement||x===0)?G.createElement(Am,{location:r.location,revalidation:r.revalidation,component:g,error:m,children:d(),routeContext:{outlet:null,matches:u,isDataRoute:!0}}):d()},null)}var lf=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(lf||{}),of=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(of||{});function Im(e){let t=G.useContext(za);return t||Ee(!1),t}function Dm(e){let t=G.useContext(nf);return t||Ee(!1),t}function Om(e){let t=G.useContext(Cr);return t||Ee(!1),t}function cf(e){let t=Om(),r=t.matches[t.matches.length-1];return r.route.id||Ee(!1),r.route.id}function Fm(){var e;let t=G.useContext(af),r=Dm(),n=cf();return t!==void 0?t:(e=r.errors)==null?void 0:e[n]}function Bm(){let{router:e}=Im(lf.UseNavigateStable),t=cf(of.UseNavigateStable),r=G.useRef(!1);return sf(()=>{r.current=!0}),G.useCallback(function(i,a){a===void 0&&(a={}),r.current&&(typeof i=="number"?e.navigate(i):e.navigate(i,Xn({fromRouteId:t},a)))},[e,t])}const Cc={};function Um(e,t,r){Cc[e]||(Cc[e]=!0)}function Wm(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function ur(e){Ee(!1)}function $m(e){let{basename:t="/",children:r=null,location:n,navigationType:i=Vt.Pop,navigator:a,static:s=!1,future:o}=e;ai()&&Ee(!1);let c=t.replace(/^\/*/,"/"),f=G.useMemo(()=>({basename:c,navigator:a,static:s,future:Xn({v7_relativeSplatPath:!1},o)}),[c,o,a,s]);typeof n=="string"&&(n=cn(n));let{pathname:y="/",search:v="",hash:x="",state:m=null,key:k="default"}=n,g=G.useMemo(()=>{let b=nn(y,c);return b==null?null:{location:{pathname:b,search:v,hash:x,state:m,key:k},navigationType:i}},[c,y,v,x,m,k,i]);return g==null?null:G.createElement(sr.Provider,{value:f},G.createElement(Pa.Provider,{children:r,value:g}))}function Hm(e){let{children:t,location:r}=e;return zm(al(t),r)}new Promise(()=>{});function al(e,t){t===void 0&&(t=[]);let r=[];return G.Children.forEach(e,(n,i)=>{if(!G.isValidElement(n))return;let a=[...t,i];if(n.type===G.Fragment){r.push.apply(r,al(n.props.children,a));return}n.type!==ur&&Ee(!1),!n.props.index||!n.props.children||Ee(!1);let s={id:n.props.id||a.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(s.children=al(n.props.children,a)),r.push(s)}),r}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function da(){return da=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},da.apply(null,arguments)}function uf(e,t){if(e==null)return{};var r={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(t.indexOf(n)!==-1)continue;r[n]=e[n]}return r}function Vm(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Gm(e,t){return e.button===0&&(!t||t==="_self")&&!Vm(e)}function sl(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,r)=>{let n=e[r];return t.concat(Array.isArray(n)?n.map(i=>[r,i]):[[r,n]])},[]))}function Qm(e,t){let r=sl(e);return t&&t.forEach((n,i)=>{r.has(i)||t.getAll(i).forEach(a=>{r.append(i,a)})}),r}const Zm=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Km=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],Jm="6";try{window.__reactRouterVersion=Jm}catch{}const Ym=G.createContext({isTransitioning:!1}),qm="startTransition",Nc=$f[qm];function Xm(e){let{basename:t,children:r,future:n,window:i}=e,a=G.useRef();a.current==null&&(a.current=tm({window:i,v5Compat:!0}));let s=a.current,[o,c]=G.useState({action:s.action,location:s.location}),{v7_startTransition:f}=n||{},y=G.useCallback(v=>{f&&Nc?Nc(()=>c(v)):c(v)},[c,f]);return G.useLayoutEffect(()=>s.listen(y),[s,y]),G.useEffect(()=>Wm(n),[n]),G.createElement($m,{basename:t,children:r,location:o.location,navigationType:o.action,navigator:s,future:n})}const eg=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",tg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Te=G.forwardRef(function(t,r){let{onClick:n,relative:i,reloadDocument:a,replace:s,state:o,target:c,to:f,preventScrollReset:y,viewTransition:v}=t,x=uf(t,Zm),{basename:m}=G.useContext(sr),k,g=!1;if(typeof f=="string"&&tg.test(f)&&(k=f,eg))try{let h=new URL(window.location.href),j=f.startsWith("//")?new URL(h.protocol+f):new URL(f),C=nn(j.pathname,m);j.origin===h.origin&&C!=null?f=C+j.search+j.hash:g=!0}catch{}let b=Nm(f,{relative:i}),u=ng(f,{replace:s,state:o,target:c,preventScrollReset:y,relative:i,viewTransition:v});function d(h){n&&n(h),h.defaultPrevented||u(h)}return G.createElement("a",da({},x,{href:k||b,onClick:g||a?n:d,ref:r,target:c}))}),Ec=G.forwardRef(function(t,r){let{"aria-current":n="page",caseSensitive:i=!1,className:a="",end:s=!1,style:o,to:c,viewTransition:f,children:y}=t,v=uf(t,Km),x=Ra(c,{relative:v.relative}),m=Nr(),k=G.useContext(nf),{navigator:g,basename:b}=G.useContext(sr),u=k!=null&&ag(x)&&f===!0,d=g.encodeLocation?g.encodeLocation(x).pathname:x.pathname,h=m.pathname,j=k&&k.navigation&&k.navigation.location?k.navigation.location.pathname:null;i||(h=h.toLowerCase(),j=j?j.toLowerCase():null,d=d.toLowerCase()),j&&b&&(j=nn(j,b)||j);const C=d!=="/"&&d.endsWith("/")?d.length-1:d.length;let T=h===d||!s&&h.startsWith(d)&&h.charAt(C)==="/",R=j!=null&&(j===d||!s&&j.startsWith(d)&&j.charAt(d.length)==="/"),M={isActive:T,isPending:R,isTransitioning:u},I=T?n:void 0,D;typeof a=="function"?D=a(M):D=[a,T?"active":null,R?"pending":null,u?"transitioning":null].filter(Boolean).join(" ");let ee=typeof o=="function"?o(M):o;return G.createElement(Te,da({},v,{"aria-current":I,className:D,ref:r,style:ee,to:c,viewTransition:f}),typeof y=="function"?y(M):y)});var ll;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(ll||(ll={}));var zc;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(zc||(zc={}));function rg(e){let t=G.useContext(za);return t||Ee(!1),t}function ng(e,t){let{target:r,replace:n,state:i,preventScrollReset:a,relative:s,viewTransition:o}=t===void 0?{}:t,c=un(),f=Nr(),y=Ra(e,{relative:s});return G.useCallback(v=>{if(Gm(v,r)){v.preventDefault();let x=n!==void 0?n:ua(f)===ua(y);c(e,{replace:x,state:i,preventScrollReset:a,relative:s,viewTransition:o})}},[f,c,y,n,i,r,e,a,s,o])}function ig(e){let t=G.useRef(sl(e)),r=G.useRef(!1),n=Nr(),i=G.useMemo(()=>Qm(n.search,r.current?null:t.current),[n.search]),a=un(),s=G.useCallback((o,c)=>{const f=sl(typeof o=="function"?o(i):o);r.current=!0,a("?"+f,c)},[a,i]);return[i,s]}function ag(e,t){t===void 0&&(t={});let r=G.useContext(Ym);r==null&&Ee(!1);let{basename:n}=rg(ll.useViewTransitionState),i=Ra(e,{relative:t.relative});if(!r.isTransitioning)return!1;let a=nn(r.currentLocation.pathname,n)||r.currentLocation.pathname,s=nn(r.nextLocation.pathname,n)||r.nextLocation.pathname;return il(i.pathname,s)!=null||il(i.pathname,a)!=null}const Rr=[{id:"frontend-dev",role:"Frontend Engineer",name:"Alex Morgan",title:"Senior Frontend Engineer (React / TypeScript)",summary:"Frontend Engineer with 4+ years of experience building modern single-page applications using React, TypeScript, Redux, and Tailwind CSS. Passionate about UI performance and responsive design.",skills:["React","TypeScript","JavaScript","HTML5","CSS3","Redux Toolkit","Tailwind CSS","Next.js","REST APIs","Git","Webpack","Jest"],experience:[{role:"Frontend Engineer",company:"Vortex Digital",period:"2022 - Present",bullets:["Worked on customer dashboard using React and Redux Toolkit, improving page load by 28%.","Responsible for creating reusable UI component library used across 6 distinct apps.","Helped the backend team to integrate GraphQL APIs and handle complex client caching.","Handled bug fixes and maintained 85% test coverage using Jest and React Testing Library."]},{role:"Junior Web Developer",company:"Apex Code Studio",period:"2020 - 2022",bullets:["Assisted with developing client websites with React, HTML5, and SASS.","Participated in daily standups and agile sprint reviews."]}],education:"B.S. in Computer Science - University of Tech (2020)",certifications:["Meta Frontend Developer Professional Certificate"]},{id:"fullstack-dev",role:"Full Stack Engineer",name:"Jordan Lee",title:"Full Stack Software Engineer",summary:"Full Stack developer with expertise in Node.js, Express, React, PostgreSQL, and Docker. Experience designing scalable REST APIs and microservices architectures.",skills:["React","Node.js","Express.js","PostgreSQL","JavaScript","TypeScript","Docker","REST APIs","MongoDB","AWS","Redis","Git"],experience:[{role:"Full Stack Developer",company:"Nexus Cloud Systems",period:"2021 - Present",bullets:["Architected RESTful microservices in Node.js and TypeScript handling over 2M requests/day.","Spearheaded migration from monolithic database to PostgreSQL with Redis caching layer.","Collaborated with product teams to ship 14 core features within scheduled milestones."]}],education:"B.Tech in Information Technology (2021)",certifications:["AWS Certified Solutions Architect Associate"]},{id:"data-scientist",role:"Data Scientist / AI Engineer",name:"Dr. Priya Sharma",title:"Data Scientist & Machine Learning Specialist",summary:"Data Scientist with 3+ years of industry experience developing predictive ML models, NLP pipelines, and data analytics dashboards using Python, PyTorch, Scikit-learn, and SQL.",skills:["Python","Machine Learning","PyTorch","Scikit-learn","SQL","Pandas","NumPy","Data Visualization","NLP","TensorFlow","FastAPI","Docker"],experience:[{role:"Data Scientist",company:"Cognitive Insights AI",period:"2022 - Present",bullets:["Engineered predictive customer churn classification model boosting retention by 19%.","Trained transformer-based NLP models for automated ticket categorization.","Built real-time interactive analytical dashboards with Streamlit and SQL."]}],education:"M.S. in Data Science (2022)",certifications:["TensorFlow Developer Certificate","Deep Learning Specialization"]},{id:"product-manager",role:"Product Manager",name:"Marcus Vance",title:"Technical Product Manager",summary:"Data-driven Product Manager with experience leading cross-functional engineering and design squads to launch SaaS B2B platforms. Skilled in Agile, User Research, and A/B Testing.",skills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira","Data Analytics","Wireframing","Figma","Market Research"],experience:[{role:"Product Manager",company:"ScaleGrowth Tech",period:"2021 - Present",bullets:["Owned product roadmap for core onboarding funnel, increasing conversion by 34%.","Conducted 50+ customer discovery interviews to synthesize product requirement documents (PRDs)."]}],education:"B.A. in Economics & Business Administration",certifications:["Certified Scrum Product Owner (CSPO)"]}],df=[{weak:"worked on",replacements:["Architected","Engineered","Spearheaded","Pioneered"],explanation:"Passive phrase that fails to convey your specific role, technical depth, or measurable outcome."},{weak:"responsible for",replacements:["Orchestrated","Governed","Directed","Executed"],explanation:"Describes job duty rather than proactive leadership or concrete accomplishments."},{weak:"helped",replacements:["Facilitated","Accelerated","Collaborated to deliver","Championed"],explanation:"Diminishes your individual contribution and technical ownership."},{weak:"handled",replacements:["Resolved","Optimized","Administered","Managed"],explanation:"Vague term; replace with decisive verb depicting efficiency or resolution."},{weak:"assisted with",replacements:["Co-developed","Supported deployment of","Streamlined"],explanation:"Weak qualifier; focus on the impact of your support."},{weak:"participated in",replacements:["Contributed to","Co-authored","Drove alignment across"],explanation:"Shows passive attendance rather than active technical or strategic contribution."},{weak:"made",replacements:["Constructed","Formulated","Produced","Engineered"],explanation:"Overly generic word for professional software and engineering achievements."},{weak:"good at",replacements:["Proficient in","Expert in","Specialized in"],explanation:"Informal tone; use standardized professional proficiency terminology."}],mr={"Frontend Engineer":{coreSkills:["React","TypeScript","JavaScript","HTML5","CSS3","Next.js","Tailwind CSS","Redux","REST APIs","Git"],recommendedSkills:["Web Performance Optimization","GraphQL","CI/CD Pipelines","State Machines (XState)","Micro-frontends","Cypress / Playwright E2E Testing","Web Accessibility (WCAG / a11y)"],suitableRoles:["Senior Frontend Developer","Full Stack Engineer (Frontend-leaning)","UI/UX Engineer","Design Systems Engineer","React Specialist"]},"Full Stack Engineer":{coreSkills:["React","Node.js","Express.js","PostgreSQL","TypeScript","Docker","REST APIs","MongoDB","Git"],recommendedSkills:["GraphQL","Kubernetes","Redis Caching","Microservices","Kafka / Event-Driven Architecture","Cloud Architecture (AWS / GCP)","System Design"],suitableRoles:["Senior Full Stack Developer","Backend Engineer","Software Architect","Platform Engineer","Tech Lead"]},"Data Scientist":{coreSkills:["Python","Machine Learning","SQL","Scikit-learn","Pandas","NumPy","Data Visualization","Deep Learning"],recommendedSkills:["LLM Fine-tuning / LangChain","MLOps (MLflow, Kubeflow)","Vector Databases (Pinecone, Chroma)","BigQuery / Snowflake","Feature Engineering","Model Deployment via FastAPI / Docker"],suitableRoles:["Senior Data Scientist","AI/ML Engineer","Applied AI Scientist","Data Analytics Manager","Machine Learning Specialist"]},"Product Manager":{coreSkills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira","Data Analytics"],recommendedSkills:["Growth Hacking","AI Product Management","Product-Led Growth (PLG)","Fintech / SaaS Metrics (CAC, LTV, Retention)","Customer Journey Mapping"],suitableRoles:["Senior Technical Product Manager","Product Lead","Director of Product","Growth Product Manager","AI Product Strategist"]},"General Tech":{coreSkills:["JavaScript","Python","Git","Problem Solving","Communication","Agile Methodologies"],recommendedSkills:["Cloud Infrastructure (AWS/GCP/Azure)","Docker & Containers","Automated Testing","System Architecture","CI/CD Automation"],suitableRoles:["Software Engineer","Technical Consultant","Solutions Architect","Full Stack Developer"]}},sg=["React","TypeScript","JavaScript","HTML5","CSS3","Next.js","Redux","Redux Toolkit","Tailwind CSS","SASS","Webpack","Vite","Jest","Cypress","Playwright","GraphQL","Vue.js","Angular","Bootstrap","Web Performance Optimization","Micro-frontends","Node.js","Express.js","Python","Java","Spring Boot","C++","C#",".NET","Go","Golang","Rust","PHP","Ruby","Ruby on Rails","Django","Flask","FastAPI","REST APIs","gRPC","PostgreSQL","MongoDB","MySQL","Redis","SQL","SQLite","DynamoDB","Cassandra","Elasticsearch","Docker","Kubernetes","AWS","GCP","Azure","CI/CD","Git","Linux","Terraform","Microservices","Kafka","Nginx","Prometheus","Grafana","Machine Learning","Deep Learning","PyTorch","TensorFlow","Scikit-learn","Pandas","NumPy","Data Visualization","NLP","Computer Vision","Tableau","Power BI","BigQuery","Snowflake","Apache Spark","Airflow","LLM","LangChain","Vector Databases","Product Strategy","Agile","Scrum","Jira","Roadmapping","User Research","A/B Testing","Figma","Wireframing","Market Research","Design Systems","Web Accessibility"],lg=["architected","spearheaded","engineered","orchestrated","pioneered","implemented","developed","designed","optimized","accelerated","transformed","delivered","automated","built","scaled","streamlined","resolved","launched","championed","formulated","established","mentored","led","co-authored","supervised"];function os(e){if(typeof e=="object"&&e!==null&&e.skills&&Array.isArray(e.skills))return cg(e);const t=typeof e=="string"?e.trim():(e==null?void 0:e.text)||(e==null?void 0:e.name)||"";return t.split(/\s+/).filter(n=>n.length>1).length<25?{insufficientText:!0,candidateName:"Candidate",candidateTitle:"Resume Profile",detectedRole:"General Tech",summary:t||"Insufficient text could be extracted from this document.",atsScore:0,scoreBreakdown:{keywordMatch:{score:0,max:30,label:"Keyword Density"},actionImpact:{score:0,max:25,label:"Action & Impact Verbs"},structureFormat:{score:0,max:25,label:"Structure & Sections"},depthRelevance:{score:0,max:20,label:"Experience Depth"}},strengths:[],weakWords:[],missingKeywords:["React","TypeScript","Node.js","Python","SQL","Git"],existingSkills:[],recommendedSkills:["Core Programming","Data Structures","Cloud Fundamentals"],improvementSuggestions:[{id:"err-1",priority:"High",category:"Text Parsing",title:"Ensure resume contains readable text layers",description:"The uploaded file appears to be empty, password-protected, or a scanned image with no readable text. Please upload a standard text-based PDF or DOCX file.",completed:!1}],suitableJobRoles:["Software Engineer","Technical Consultant"],analyzedAt:new Date().toISOString()}:og(t)}function og(e){var S;const t=e.toLowerCase(),r=e.split(/\s+/).filter(E=>E.length>1),n=e.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/),i=e.match(/(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/),a=t.includes("linkedin.com")||t.includes("linkedin"),s=t.includes("github.com")||t.includes("github");let o="Candidate";const c=e.split(`
`).map(E=>E.trim()).filter(E=>E.length>2&&E.length<45);c.length>0&&!c[0].toLowerCase().includes("resume")&&!c[0].includes("@")&&(o=c[0].replace(/[^a-zA-Z\s.]/g,"").trim()||"Candidate");const f=/education|university|college|b\.?s|b\.?tech|bachelor|master|m\.?s|degree|diploma|gpa/i.test(e),y=/experience|employment|work history|career history|job history|professional experience/i.test(e),v=/skills|technical skills|competencies|technologies|proficiencies|tech stack/i.test(e),x=/projects|portfolio|personal projects|key achievements/i.test(e),m=/summary|profile|about me|objective|professional summary/i.test(e);let k=0;n&&(k+=4),(i||a||s)&&(k+=3),y&&(k+=7),v&&(k+=4),f&&(k+=4),(x||m)&&(k+=3),k=Math.min(25,Math.max(5,k));const g=new Set;sg.forEach(E=>{const K=E.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");new RegExp(`\\b${K}\\b`,"i").test(e)&&g.add(E)});const b=Array.from(g);let u="General Tech",d=-1;for(const[E,K]of Object.entries(mr)){const H=K.coreSkills.filter(W=>b.some(ie=>ie.toLowerCase()===W.toLowerCase())).length;H>d&&(d=H,u=E)}const h=mr[u]||mr["General Tech"],j=b.map(E=>E.toLowerCase()),C=h.coreSkills.filter(E=>!j.includes(E.toLowerCase())),T=h.recommendedSkills.filter(E=>!j.includes(E.toLowerCase())),R=Math.max(4,h.coreSkills.length),I=(h.coreSkills.filter(E=>j.includes(E.toLowerCase())).length+b.length*.1)/R,D=Math.min(30,Math.max(5,Math.round(I*28))),ee=[];df.forEach(E=>{new RegExp(`\\b${E.weak}\\b`,"gi").test(e)&&ee.push({id:`weak-${E.weak.replace(/\s+/g,"-")}`,weak:E.weak,replacements:E.replacements,explanation:E.explanation,contextSample:ff(e,E.weak)})});let P=0;lg.forEach(E=>{new RegExp(`\\b${E}\\b`,"i").test(t)&&P++});const w=(e.match(/(\d+%\s*|\$\s*\d+|\b\d+\+\s*|\b\d+M\b|\b\d+k\b|reduced\s+by|increased\s+by|improved\s+by)/gi)||[]).length;let $=10+P*1.5+w*2-ee.length*2;$=Math.min(25,Math.max(6,Math.round($)));const le=r.length;let Q=12;le>=250&&le<=950?Q+=5:le>100&&le<250?Q+=2:le>1200&&(Q+=1),n&&(i||a)&&(Q+=3),Q=Math.min(20,Math.max(5,Q));const Z=Math.min(98,Math.max(15,k+D+$+Q)),F=[];b.length>=6&&F.push({title:"Strong Technical Stack Coverage",description:`Detected ${b.length} relevant industry skills including ${b.slice(0,4).join(", ")}.`}),w>=2&&F.push({title:"Quantified Metric Achievements",description:`Includes ${w} quantified impact indicators (e.g. percentages, scale improvements) which ATS engines score favorably.`}),f&&y&&F.push({title:"Standard ATS Section Architecture",description:"Clear chronological structure with standard parseable Experience, Education, and Skills headers."}),P>=3&&F.push({title:"Proactive Action Verbs",description:"Contains assertive engineering action verbs demonstrating individual technical ownership."}),F.length===0&&F.push({title:"Baseline Document Parsed",description:"Content successfully processed through ATS normalization filters."});const z=[];return ee.length>0&&z.push({id:"sugg-weak-verbs",priority:"High",category:"Impact & Verbs",title:"Replace passive verbs with high-impact action verbs",description:`Found ${ee.length} passive phrases like "${ee.map(E=>E.weak).slice(0,2).join('", "')}". Replace with decisive verbs like "${((S=ee[0])==null?void 0:S.replacements[0])||"Spearheaded"}".`,completed:!1}),C.length>0&&z.push({id:"sugg-keywords",priority:"High",category:"Keywords",title:`Integrate ${C.slice(0,2).join(" & ")} into your skill matrix`,description:`Recruiters and ATS scanners for ${u} prioritize ${C.slice(0,3).join(", ")}. Adding verified proficiencies will raise your interview pass rate.`,completed:!1}),w<2&&z.push({id:"sugg-metrics",priority:"Medium",category:"Metrics",title:"Quantify bullet points with XYZ format",description:'Frame achievements as "Accomplished [X] as measured by [Y], by doing [Z]" to clearly demonstrate measurable business value.',completed:!1}),(!f||!y)&&z.push({id:"sugg-sections",priority:"High",category:"Structure",title:"Ensure standard Experience & Education sections",description:'ATS parsers look for explicit headers like "Experience", "Education", and "Skills" to categorize your profile.',completed:!1}),z.length<3&&z.push({id:"sugg-format",priority:"Low",category:"Formatting",title:"Maintain clean single-column layout",description:"Avoid multi-column tables, text boxes, or non-standard graphical bullets that can cause character misalignment in legacy ATS software.",completed:!0}),{candidateName:o,candidateTitle:`${u} Specialist`,detectedRole:u,summary:e.substring(0,260)+(e.length>260?"...":""),atsScore:Z,scoreBreakdown:{keywordMatch:{score:D,max:30,label:"Keyword Density"},actionImpact:{score:$,max:25,label:"Action & Impact Verbs"},structureFormat:{score:k,max:25,label:"Structure & Sections"},depthRelevance:{score:Q,max:20,label:"Formatting & Length"}},strengths:F,weakWords:ee,missingKeywords:C,existingSkills:b,recommendedSkills:T,improvementSuggestions:z,suitableJobRoles:h.suitableRoles||["Software Engineer","Full Stack Developer","Technical Lead"],analyzedAt:new Date().toISOString()}}function cg(e){var u;let t="General Tech";if(e.role&&mr[e.role])t=e.role;else for(const[d,h]of Object.entries(mr))if(h.coreSkills.filter(C=>e.skills.some(T=>T.toLowerCase()===C.toLowerCase())).length>=3){t=d;break}const r=mr[t]||mr["General Tech"],n=[...new Set(e.skills||[])],i=n.map(d=>d.toLowerCase()),a=r.coreSkills.filter(d=>!i.includes(d.toLowerCase())),s=r.recommendedSkills.filter(d=>!i.includes(d.toLowerCase())),o=[e.summary||"",...(e.experience||[]).flatMap(d=>d.bullets||[])].join(" "),c=[];df.forEach(d=>{new RegExp(`\\b${d.weak}\\b`,"gi").test(o)&&c.push({id:`weak-${d.weak.replace(/\s+/g,"-")}`,weak:d.weak,replacements:d.replacements,explanation:d.explanation,contextSample:ff(o,d.weak)})});const f=[];n.length>=8&&f.push({title:"Strong Technical Stack Breadth",description:`Your resume showcases ${n.length} key modern technical competencies with relevant industry keywords.`}),(o.match(/\d+%/g)||o.match(/\d+M/g)||o.match(/\d+\+/g))&&f.push({title:"Quantified Metric Achievements",description:"You have included measurable impact metrics (e.g., % performance gains, user scale) which ATS algorithms heavily favor."}),e.certifications&&e.certifications.length>0&&f.push({title:"Verified Professional Credentials",description:`Includes high-value certifications: ${e.certifications.join(", ")}.`}),f.length<3&&f.push({title:"Clear Career Progression & Structure",description:"Structured chronologically with standard ATS-parsable section headers and role titles."});const y=Math.min(1,n.length/Math.max(1,r.coreSkills.length)),v=Math.round(y*28),x=Math.max(14,25-c.length*2),m=e.education?23:18,k=Math.min(20,10+f.length*3),g=Math.min(98,Math.max(45,v+x+m+k)),b=[{id:"sugg-1",priority:"High",category:"Impact & Verbs",title:"Replace passive verbs with high-impact action verbs",description:`Found ${c.length} passive phrases like "${c.map(d=>d.weak).slice(0,2).join('", "')}". Use decisive verbs like "${((u=c[0])==null?void 0:u.replacements[0])||"Spearheaded"}".`,completed:!1},{id:"sugg-2",priority:"High",category:"Keywords",title:`Integrate ${a.slice(0,2).join(" & ")} into your skill matrix`,description:`ATS filters for ${t} specifically look for ${a.slice(0,3).join(", ")}.`,completed:!1},{id:"sugg-3",priority:"Medium",category:"Metrics",title:"Quantify bullet points with XYZ format",description:'Frame achievements as "Accomplished [X] as measured by [Y], by doing [Z]" to prove business ROI.',completed:!1},{id:"sugg-4",priority:"Low",category:"Formatting",title:"Maintain standard single-column ATS typography",description:"Avoid multi-column tables or non-standard glyphs that cause OCR misalignments in legacy enterprise ATS parsers.",completed:!0}];return{candidateName:e.name||"Candidate",candidateTitle:e.title||`${t} Specialist`,detectedRole:t,summary:e.summary,atsScore:g,scoreBreakdown:{keywordMatch:{score:v,max:30,label:"Keyword Density"},actionImpact:{score:x,max:25,label:"Action & Impact Verbs"},structureFormat:{score:m,max:25,label:"Structure & Formatting"},depthRelevance:{score:k,max:20,label:"Experience Depth"}},strengths:f,weakWords:c,missingKeywords:a,existingSkills:n,recommendedSkills:s,improvementSuggestions:b,suitableJobRoles:r.suitableRoles||["Software Engineer","Full Stack Developer","Technical Lead"],analyzedAt:new Date().toISOString()}}function ff(e,t){const r=e.toLowerCase().indexOf(t.toLowerCase());if(r===-1)return`...${t}...`;const n=Math.max(0,r-20),i=Math.min(e.length,r+t.length+30);return`...${e.slice(n,i)}...`}function Ci(e){throw new Error('Could not dynamically require "'+e+'". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.')}var pf={exports:{}};/*!

JSZip v3.10.1 - A JavaScript class for generating and reading zip files
<http://stuartk.com/jszip>

(c) 2009-2016 Stuart Knightley <stuart [at] stuartk.com>
Dual licenced under the MIT license or GPLv3. See https://raw.github.com/Stuk/jszip/main/LICENSE.markdown.

JSZip uses the library pako released under the MIT license :
https://github.com/nodeca/pako/blob/main/LICENSE
*/(function(e,t){(function(r){e.exports=r()})(function(){return function r(n,i,a){function s(f,y){if(!i[f]){if(!n[f]){var v=typeof Ci=="function"&&Ci;if(!y&&v)return v(f,!0);if(o)return o(f,!0);var x=new Error("Cannot find module '"+f+"'");throw x.code="MODULE_NOT_FOUND",x}var m=i[f]={exports:{}};n[f][0].call(m.exports,function(k){var g=n[f][1][k];return s(g||k)},m,m.exports,r,n,i,a)}return i[f].exports}for(var o=typeof Ci=="function"&&Ci,c=0;c<a.length;c++)s(a[c]);return s}({1:[function(r,n,i){var a=r("./utils"),s=r("./support"),o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";i.encode=function(c){for(var f,y,v,x,m,k,g,b=[],u=0,d=c.length,h=d,j=a.getTypeOf(c)!=="string";u<c.length;)h=d-u,v=j?(f=c[u++],y=u<d?c[u++]:0,u<d?c[u++]:0):(f=c.charCodeAt(u++),y=u<d?c.charCodeAt(u++):0,u<d?c.charCodeAt(u++):0),x=f>>2,m=(3&f)<<4|y>>4,k=1<h?(15&y)<<2|v>>6:64,g=2<h?63&v:64,b.push(o.charAt(x)+o.charAt(m)+o.charAt(k)+o.charAt(g));return b.join("")},i.decode=function(c){var f,y,v,x,m,k,g=0,b=0,u="data:";if(c.substr(0,u.length)===u)throw new Error("Invalid base64 input, it looks like a data url.");var d,h=3*(c=c.replace(/[^A-Za-z0-9+/=]/g,"")).length/4;if(c.charAt(c.length-1)===o.charAt(64)&&h--,c.charAt(c.length-2)===o.charAt(64)&&h--,h%1!=0)throw new Error("Invalid base64 input, bad content length.");for(d=s.uint8array?new Uint8Array(0|h):new Array(0|h);g<c.length;)f=o.indexOf(c.charAt(g++))<<2|(x=o.indexOf(c.charAt(g++)))>>4,y=(15&x)<<4|(m=o.indexOf(c.charAt(g++)))>>2,v=(3&m)<<6|(k=o.indexOf(c.charAt(g++))),d[b++]=f,m!==64&&(d[b++]=y),k!==64&&(d[b++]=v);return d}},{"./support":30,"./utils":32}],2:[function(r,n,i){var a=r("./external"),s=r("./stream/DataWorker"),o=r("./stream/Crc32Probe"),c=r("./stream/DataLengthProbe");function f(y,v,x,m,k){this.compressedSize=y,this.uncompressedSize=v,this.crc32=x,this.compression=m,this.compressedContent=k}f.prototype={getContentWorker:function(){var y=new s(a.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new c("data_length")),v=this;return y.on("end",function(){if(this.streamInfo.data_length!==v.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),y},getCompressedWorker:function(){return new s(a.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},f.createWorkerFrom=function(y,v,x){return y.pipe(new o).pipe(new c("uncompressedSize")).pipe(v.compressWorker(x)).pipe(new c("compressedSize")).withStreamInfo("compression",v)},n.exports=f},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(r,n,i){var a=r("./stream/GenericWorker");i.STORE={magic:"\0\0",compressWorker:function(){return new a("STORE compression")},uncompressWorker:function(){return new a("STORE decompression")}},i.DEFLATE=r("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(r,n,i){var a=r("./utils"),s=function(){for(var o,c=[],f=0;f<256;f++){o=f;for(var y=0;y<8;y++)o=1&o?3988292384^o>>>1:o>>>1;c[f]=o}return c}();n.exports=function(o,c){return o!==void 0&&o.length?a.getTypeOf(o)!=="string"?function(f,y,v,x){var m=s,k=x+v;f^=-1;for(var g=x;g<k;g++)f=f>>>8^m[255&(f^y[g])];return-1^f}(0|c,o,o.length,0):function(f,y,v,x){var m=s,k=x+v;f^=-1;for(var g=x;g<k;g++)f=f>>>8^m[255&(f^y.charCodeAt(g))];return-1^f}(0|c,o,o.length,0):0}},{"./utils":32}],5:[function(r,n,i){i.base64=!1,i.binary=!1,i.dir=!1,i.createFolders=!0,i.date=null,i.compression=null,i.compressionOptions=null,i.comment=null,i.unixPermissions=null,i.dosPermissions=null},{}],6:[function(r,n,i){var a=null;a=typeof Promise<"u"?Promise:r("lie"),n.exports={Promise:a}},{lie:37}],7:[function(r,n,i){var a=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",s=r("pako"),o=r("./utils"),c=r("./stream/GenericWorker"),f=a?"uint8array":"array";function y(v,x){c.call(this,"FlateWorker/"+v),this._pako=null,this._pakoAction=v,this._pakoOptions=x,this.meta={}}i.magic="\b\0",o.inherits(y,c),y.prototype.processChunk=function(v){this.meta=v.meta,this._pako===null&&this._createPako(),this._pako.push(o.transformTo(f,v.data),!1)},y.prototype.flush=function(){c.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},y.prototype.cleanUp=function(){c.prototype.cleanUp.call(this),this._pako=null},y.prototype._createPako=function(){this._pako=new s[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var v=this;this._pako.onData=function(x){v.push({data:x,meta:v.meta})}},i.compressWorker=function(v){return new y("Deflate",v)},i.uncompressWorker=function(){return new y("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(r,n,i){function a(m,k){var g,b="";for(g=0;g<k;g++)b+=String.fromCharCode(255&m),m>>>=8;return b}function s(m,k,g,b,u,d){var h,j,C=m.file,T=m.compression,R=d!==f.utf8encode,M=o.transformTo("string",d(C.name)),I=o.transformTo("string",f.utf8encode(C.name)),D=C.comment,ee=o.transformTo("string",d(D)),P=o.transformTo("string",f.utf8encode(D)),B=I.length!==C.name.length,w=P.length!==D.length,$="",le="",Q="",Z=C.dir,F=C.date,z={crc32:0,compressedSize:0,uncompressedSize:0};k&&!g||(z.crc32=m.crc32,z.compressedSize=m.compressedSize,z.uncompressedSize=m.uncompressedSize);var S=0;k&&(S|=8),R||!B&&!w||(S|=2048);var E=0,K=0;Z&&(E|=16),u==="UNIX"?(K=798,E|=function(W,ie){var re=W;return W||(re=ie?16893:33204),(65535&re)<<16}(C.unixPermissions,Z)):(K=20,E|=function(W){return 63&(W||0)}(C.dosPermissions)),h=F.getUTCHours(),h<<=6,h|=F.getUTCMinutes(),h<<=5,h|=F.getUTCSeconds()/2,j=F.getUTCFullYear()-1980,j<<=4,j|=F.getUTCMonth()+1,j<<=5,j|=F.getUTCDate(),B&&(le=a(1,1)+a(y(M),4)+I,$+="up"+a(le.length,2)+le),w&&(Q=a(1,1)+a(y(ee),4)+P,$+="uc"+a(Q.length,2)+Q);var H="";return H+=`
\0`,H+=a(S,2),H+=T.magic,H+=a(h,2),H+=a(j,2),H+=a(z.crc32,4),H+=a(z.compressedSize,4),H+=a(z.uncompressedSize,4),H+=a(M.length,2),H+=a($.length,2),{fileRecord:v.LOCAL_FILE_HEADER+H+M+$,dirRecord:v.CENTRAL_FILE_HEADER+a(K,2)+H+a(ee.length,2)+"\0\0\0\0"+a(E,4)+a(b,4)+M+$+ee}}var o=r("../utils"),c=r("../stream/GenericWorker"),f=r("../utf8"),y=r("../crc32"),v=r("../signature");function x(m,k,g,b){c.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=k,this.zipPlatform=g,this.encodeFileName=b,this.streamFiles=m,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}o.inherits(x,c),x.prototype.push=function(m){var k=m.meta.percent||0,g=this.entriesCount,b=this._sources.length;this.accumulate?this.contentBuffer.push(m):(this.bytesWritten+=m.data.length,c.prototype.push.call(this,{data:m.data,meta:{currentFile:this.currentFile,percent:g?(k+100*(g-b-1))/g:100}}))},x.prototype.openedSource=function(m){this.currentSourceOffset=this.bytesWritten,this.currentFile=m.file.name;var k=this.streamFiles&&!m.file.dir;if(k){var g=s(m,k,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:g.fileRecord,meta:{percent:0}})}else this.accumulate=!0},x.prototype.closedSource=function(m){this.accumulate=!1;var k=this.streamFiles&&!m.file.dir,g=s(m,k,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(g.dirRecord),k)this.push({data:function(b){return v.DATA_DESCRIPTOR+a(b.crc32,4)+a(b.compressedSize,4)+a(b.uncompressedSize,4)}(m),meta:{percent:100}});else for(this.push({data:g.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},x.prototype.flush=function(){for(var m=this.bytesWritten,k=0;k<this.dirRecords.length;k++)this.push({data:this.dirRecords[k],meta:{percent:100}});var g=this.bytesWritten-m,b=function(u,d,h,j,C){var T=o.transformTo("string",C(j));return v.CENTRAL_DIRECTORY_END+"\0\0\0\0"+a(u,2)+a(u,2)+a(d,4)+a(h,4)+a(T.length,2)+T}(this.dirRecords.length,g,m,this.zipComment,this.encodeFileName);this.push({data:b,meta:{percent:100}})},x.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},x.prototype.registerPrevious=function(m){this._sources.push(m);var k=this;return m.on("data",function(g){k.processChunk(g)}),m.on("end",function(){k.closedSource(k.previous.streamInfo),k._sources.length?k.prepareNextSource():k.end()}),m.on("error",function(g){k.error(g)}),this},x.prototype.resume=function(){return!!c.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},x.prototype.error=function(m){var k=this._sources;if(!c.prototype.error.call(this,m))return!1;for(var g=0;g<k.length;g++)try{k[g].error(m)}catch{}return!0},x.prototype.lock=function(){c.prototype.lock.call(this);for(var m=this._sources,k=0;k<m.length;k++)m[k].lock()},n.exports=x},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(r,n,i){var a=r("../compressions"),s=r("./ZipFileWorker");i.generateWorker=function(o,c,f){var y=new s(c.streamFiles,f,c.platform,c.encodeFileName),v=0;try{o.forEach(function(x,m){v++;var k=function(d,h){var j=d||h,C=a[j];if(!C)throw new Error(j+" is not a valid compression method !");return C}(m.options.compression,c.compression),g=m.options.compressionOptions||c.compressionOptions||{},b=m.dir,u=m.date;m._compressWorker(k,g).withStreamInfo("file",{name:x,dir:b,date:u,comment:m.comment||"",unixPermissions:m.unixPermissions,dosPermissions:m.dosPermissions}).pipe(y)}),y.entriesCount=v}catch(x){y.error(x)}return y}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(r,n,i){function a(){if(!(this instanceof a))return new a;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var s=new a;for(var o in this)typeof this[o]!="function"&&(s[o]=this[o]);return s}}(a.prototype=r("./object")).loadAsync=r("./load"),a.support=r("./support"),a.defaults=r("./defaults"),a.version="3.10.1",a.loadAsync=function(s,o){return new a().loadAsync(s,o)},a.external=r("./external"),n.exports=a},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(r,n,i){var a=r("./utils"),s=r("./external"),o=r("./utf8"),c=r("./zipEntries"),f=r("./stream/Crc32Probe"),y=r("./nodejsUtils");function v(x){return new s.Promise(function(m,k){var g=x.decompressed.getContentWorker().pipe(new f);g.on("error",function(b){k(b)}).on("end",function(){g.streamInfo.crc32!==x.decompressed.crc32?k(new Error("Corrupted zip : CRC32 mismatch")):m()}).resume()})}n.exports=function(x,m){var k=this;return m=a.extend(m||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:o.utf8decode}),y.isNode&&y.isStream(x)?s.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):a.prepareContent("the loaded zip file",x,!0,m.optimizedBinaryString,m.base64).then(function(g){var b=new c(m);return b.load(g),b}).then(function(g){var b=[s.Promise.resolve(g)],u=g.files;if(m.checkCRC32)for(var d=0;d<u.length;d++)b.push(v(u[d]));return s.Promise.all(b)}).then(function(g){for(var b=g.shift(),u=b.files,d=0;d<u.length;d++){var h=u[d],j=h.fileNameStr,C=a.resolve(h.fileNameStr);k.file(C,h.decompressed,{binary:!0,optimizedBinaryString:!0,date:h.date,dir:h.dir,comment:h.fileCommentStr.length?h.fileCommentStr:null,unixPermissions:h.unixPermissions,dosPermissions:h.dosPermissions,createFolders:m.createFolders}),h.dir||(k.file(C).unsafeOriginalName=j)}return b.zipComment.length&&(k.comment=b.zipComment),k})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(r,n,i){var a=r("../utils"),s=r("../stream/GenericWorker");function o(c,f){s.call(this,"Nodejs stream input adapter for "+c),this._upstreamEnded=!1,this._bindStream(f)}a.inherits(o,s),o.prototype._bindStream=function(c){var f=this;(this._stream=c).pause(),c.on("data",function(y){f.push({data:y,meta:{percent:0}})}).on("error",function(y){f.isPaused?this.generatedError=y:f.error(y)}).on("end",function(){f.isPaused?f._upstreamEnded=!0:f.end()})},o.prototype.pause=function(){return!!s.prototype.pause.call(this)&&(this._stream.pause(),!0)},o.prototype.resume=function(){return!!s.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},n.exports=o},{"../stream/GenericWorker":28,"../utils":32}],13:[function(r,n,i){var a=r("readable-stream").Readable;function s(o,c,f){a.call(this,c),this._helper=o;var y=this;o.on("data",function(v,x){y.push(v)||y._helper.pause(),f&&f(x)}).on("error",function(v){y.emit("error",v)}).on("end",function(){y.push(null)})}r("../utils").inherits(s,a),s.prototype._read=function(){this._helper.resume()},n.exports=s},{"../utils":32,"readable-stream":16}],14:[function(r,n,i){n.exports={isNode:typeof Buffer<"u",newBufferFrom:function(a,s){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(a,s);if(typeof a=="number")throw new Error('The "data" argument must not be a number');return new Buffer(a,s)},allocBuffer:function(a){if(Buffer.alloc)return Buffer.alloc(a);var s=new Buffer(a);return s.fill(0),s},isBuffer:function(a){return Buffer.isBuffer(a)},isStream:function(a){return a&&typeof a.on=="function"&&typeof a.pause=="function"&&typeof a.resume=="function"}}},{}],15:[function(r,n,i){function a(C,T,R){var M,I=o.getTypeOf(T),D=o.extend(R||{},y);D.date=D.date||new Date,D.compression!==null&&(D.compression=D.compression.toUpperCase()),typeof D.unixPermissions=="string"&&(D.unixPermissions=parseInt(D.unixPermissions,8)),D.unixPermissions&&16384&D.unixPermissions&&(D.dir=!0),D.dosPermissions&&16&D.dosPermissions&&(D.dir=!0),D.dir&&(C=u(C)),D.createFolders&&(M=b(C))&&d.call(this,M,!0);var ee=I==="string"&&D.binary===!1&&D.base64===!1;R&&R.binary!==void 0||(D.binary=!ee),(T instanceof v&&T.uncompressedSize===0||D.dir||!T||T.length===0)&&(D.base64=!1,D.binary=!0,T="",D.compression="STORE",I="string");var P=null;P=T instanceof v||T instanceof c?T:k.isNode&&k.isStream(T)?new g(C,T):o.prepareContent(C,T,D.binary,D.optimizedBinaryString,D.base64);var B=new x(C,P,D);this.files[C]=B}var s=r("./utf8"),o=r("./utils"),c=r("./stream/GenericWorker"),f=r("./stream/StreamHelper"),y=r("./defaults"),v=r("./compressedObject"),x=r("./zipObject"),m=r("./generate"),k=r("./nodejsUtils"),g=r("./nodejs/NodejsStreamInputAdapter"),b=function(C){C.slice(-1)==="/"&&(C=C.substring(0,C.length-1));var T=C.lastIndexOf("/");return 0<T?C.substring(0,T):""},u=function(C){return C.slice(-1)!=="/"&&(C+="/"),C},d=function(C,T){return T=T!==void 0?T:y.createFolders,C=u(C),this.files[C]||a.call(this,C,null,{dir:!0,createFolders:T}),this.files[C]};function h(C){return Object.prototype.toString.call(C)==="[object RegExp]"}var j={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(C){var T,R,M;for(T in this.files)M=this.files[T],(R=T.slice(this.root.length,T.length))&&T.slice(0,this.root.length)===this.root&&C(R,M)},filter:function(C){var T=[];return this.forEach(function(R,M){C(R,M)&&T.push(M)}),T},file:function(C,T,R){if(arguments.length!==1)return C=this.root+C,a.call(this,C,T,R),this;if(h(C)){var M=C;return this.filter(function(D,ee){return!ee.dir&&M.test(D)})}var I=this.files[this.root+C];return I&&!I.dir?I:null},folder:function(C){if(!C)return this;if(h(C))return this.filter(function(I,D){return D.dir&&C.test(I)});var T=this.root+C,R=d.call(this,T),M=this.clone();return M.root=R.name,M},remove:function(C){C=this.root+C;var T=this.files[C];if(T||(C.slice(-1)!=="/"&&(C+="/"),T=this.files[C]),T&&!T.dir)delete this.files[C];else for(var R=this.filter(function(I,D){return D.name.slice(0,C.length)===C}),M=0;M<R.length;M++)delete this.files[R[M].name];return this},generate:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(C){var T,R={};try{if((R=o.extend(C||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:s.utf8encode})).type=R.type.toLowerCase(),R.compression=R.compression.toUpperCase(),R.type==="binarystring"&&(R.type="string"),!R.type)throw new Error("No output type specified.");o.checkSupport(R.type),R.platform!=="darwin"&&R.platform!=="freebsd"&&R.platform!=="linux"&&R.platform!=="sunos"||(R.platform="UNIX"),R.platform==="win32"&&(R.platform="DOS");var M=R.comment||this.comment||"";T=m.generateWorker(this,R,M)}catch(I){(T=new c("error")).error(I)}return new f(T,R.type||"string",R.mimeType)},generateAsync:function(C,T){return this.generateInternalStream(C).accumulate(T)},generateNodeStream:function(C,T){return(C=C||{}).type||(C.type="nodebuffer"),this.generateInternalStream(C).toNodejsStream(T)}};n.exports=j},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(r,n,i){n.exports=r("stream")},{stream:void 0}],17:[function(r,n,i){var a=r("./DataReader");function s(o){a.call(this,o);for(var c=0;c<this.data.length;c++)o[c]=255&o[c]}r("../utils").inherits(s,a),s.prototype.byteAt=function(o){return this.data[this.zero+o]},s.prototype.lastIndexOfSignature=function(o){for(var c=o.charCodeAt(0),f=o.charCodeAt(1),y=o.charCodeAt(2),v=o.charCodeAt(3),x=this.length-4;0<=x;--x)if(this.data[x]===c&&this.data[x+1]===f&&this.data[x+2]===y&&this.data[x+3]===v)return x-this.zero;return-1},s.prototype.readAndCheckSignature=function(o){var c=o.charCodeAt(0),f=o.charCodeAt(1),y=o.charCodeAt(2),v=o.charCodeAt(3),x=this.readData(4);return c===x[0]&&f===x[1]&&y===x[2]&&v===x[3]},s.prototype.readData=function(o){if(this.checkOffset(o),o===0)return[];var c=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,c},n.exports=s},{"../utils":32,"./DataReader":18}],18:[function(r,n,i){var a=r("../utils");function s(o){this.data=o,this.length=o.length,this.index=0,this.zero=0}s.prototype={checkOffset:function(o){this.checkIndex(this.index+o)},checkIndex:function(o){if(this.length<this.zero+o||o<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+o+"). Corrupted zip ?")},setIndex:function(o){this.checkIndex(o),this.index=o},skip:function(o){this.setIndex(this.index+o)},byteAt:function(){},readInt:function(o){var c,f=0;for(this.checkOffset(o),c=this.index+o-1;c>=this.index;c--)f=(f<<8)+this.byteAt(c);return this.index+=o,f},readString:function(o){return a.transformTo("string",this.readData(o))},readData:function(){},lastIndexOfSignature:function(){},readAndCheckSignature:function(){},readDate:function(){var o=this.readInt(4);return new Date(Date.UTC(1980+(o>>25&127),(o>>21&15)-1,o>>16&31,o>>11&31,o>>5&63,(31&o)<<1))}},n.exports=s},{"../utils":32}],19:[function(r,n,i){var a=r("./Uint8ArrayReader");function s(o){a.call(this,o)}r("../utils").inherits(s,a),s.prototype.readData=function(o){this.checkOffset(o);var c=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,c},n.exports=s},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(r,n,i){var a=r("./DataReader");function s(o){a.call(this,o)}r("../utils").inherits(s,a),s.prototype.byteAt=function(o){return this.data.charCodeAt(this.zero+o)},s.prototype.lastIndexOfSignature=function(o){return this.data.lastIndexOf(o)-this.zero},s.prototype.readAndCheckSignature=function(o){return o===this.readData(4)},s.prototype.readData=function(o){this.checkOffset(o);var c=this.data.slice(this.zero+this.index,this.zero+this.index+o);return this.index+=o,c},n.exports=s},{"../utils":32,"./DataReader":18}],21:[function(r,n,i){var a=r("./ArrayReader");function s(o){a.call(this,o)}r("../utils").inherits(s,a),s.prototype.readData=function(o){if(this.checkOffset(o),o===0)return new Uint8Array(0);var c=this.data.subarray(this.zero+this.index,this.zero+this.index+o);return this.index+=o,c},n.exports=s},{"../utils":32,"./ArrayReader":17}],22:[function(r,n,i){var a=r("../utils"),s=r("../support"),o=r("./ArrayReader"),c=r("./StringReader"),f=r("./NodeBufferReader"),y=r("./Uint8ArrayReader");n.exports=function(v){var x=a.getTypeOf(v);return a.checkSupport(x),x!=="string"||s.uint8array?x==="nodebuffer"?new f(v):s.uint8array?new y(a.transformTo("uint8array",v)):new o(a.transformTo("array",v)):new c(v)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(r,n,i){i.LOCAL_FILE_HEADER="PK",i.CENTRAL_FILE_HEADER="PK",i.CENTRAL_DIRECTORY_END="PK",i.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",i.ZIP64_CENTRAL_DIRECTORY_END="PK",i.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(r,n,i){var a=r("./GenericWorker"),s=r("../utils");function o(c){a.call(this,"ConvertWorker to "+c),this.destType=c}s.inherits(o,a),o.prototype.processChunk=function(c){this.push({data:s.transformTo(this.destType,c.data),meta:c.meta})},n.exports=o},{"../utils":32,"./GenericWorker":28}],25:[function(r,n,i){var a=r("./GenericWorker"),s=r("../crc32");function o(){a.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}r("../utils").inherits(o,a),o.prototype.processChunk=function(c){this.streamInfo.crc32=s(c.data,this.streamInfo.crc32||0),this.push(c)},n.exports=o},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(r,n,i){var a=r("../utils"),s=r("./GenericWorker");function o(c){s.call(this,"DataLengthProbe for "+c),this.propName=c,this.withStreamInfo(c,0)}a.inherits(o,s),o.prototype.processChunk=function(c){if(c){var f=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=f+c.data.length}s.prototype.processChunk.call(this,c)},n.exports=o},{"../utils":32,"./GenericWorker":28}],27:[function(r,n,i){var a=r("../utils"),s=r("./GenericWorker");function o(c){s.call(this,"DataWorker");var f=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,c.then(function(y){f.dataIsReady=!0,f.data=y,f.max=y&&y.length||0,f.type=a.getTypeOf(y),f.isPaused||f._tickAndRepeat()},function(y){f.error(y)})}a.inherits(o,s),o.prototype.cleanUp=function(){s.prototype.cleanUp.call(this),this.data=null},o.prototype.resume=function(){return!!s.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,a.delay(this._tickAndRepeat,[],this)),!0)},o.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(a.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},o.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var c=null,f=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":c=this.data.substring(this.index,f);break;case"uint8array":c=this.data.subarray(this.index,f);break;case"array":case"nodebuffer":c=this.data.slice(this.index,f)}return this.index=f,this.push({data:c,meta:{percent:this.max?this.index/this.max*100:0}})},n.exports=o},{"../utils":32,"./GenericWorker":28}],28:[function(r,n,i){function a(s){this.name=s||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}a.prototype={push:function(s){this.emit("data",s)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(s){this.emit("error",s)}return!0},error:function(s){return!this.isFinished&&(this.isPaused?this.generatedError=s:(this.isFinished=!0,this.emit("error",s),this.previous&&this.previous.error(s),this.cleanUp()),!0)},on:function(s,o){return this._listeners[s].push(o),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(s,o){if(this._listeners[s])for(var c=0;c<this._listeners[s].length;c++)this._listeners[s][c].call(this,o)},pipe:function(s){return s.registerPrevious(this)},registerPrevious:function(s){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=s.streamInfo,this.mergeStreamInfo(),this.previous=s;var o=this;return s.on("data",function(c){o.processChunk(c)}),s.on("end",function(){o.end()}),s.on("error",function(c){o.error(c)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var s=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),s=!0),this.previous&&this.previous.resume(),!s},flush:function(){},processChunk:function(s){this.push(s)},withStreamInfo:function(s,o){return this.extraStreamInfo[s]=o,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var s in this.extraStreamInfo)Object.prototype.hasOwnProperty.call(this.extraStreamInfo,s)&&(this.streamInfo[s]=this.extraStreamInfo[s])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var s="Worker "+this.name;return this.previous?this.previous+" -> "+s:s}},n.exports=a},{}],29:[function(r,n,i){var a=r("../utils"),s=r("./ConvertWorker"),o=r("./GenericWorker"),c=r("../base64"),f=r("../support"),y=r("../external"),v=null;if(f.nodestream)try{v=r("../nodejs/NodejsStreamOutputAdapter")}catch{}function x(k,g){return new y.Promise(function(b,u){var d=[],h=k._internalType,j=k._outputType,C=k._mimeType;k.on("data",function(T,R){d.push(T),g&&g(R)}).on("error",function(T){d=[],u(T)}).on("end",function(){try{var T=function(R,M,I){switch(R){case"blob":return a.newBlob(a.transformTo("arraybuffer",M),I);case"base64":return c.encode(M);default:return a.transformTo(R,M)}}(j,function(R,M){var I,D=0,ee=null,P=0;for(I=0;I<M.length;I++)P+=M[I].length;switch(R){case"string":return M.join("");case"array":return Array.prototype.concat.apply([],M);case"uint8array":for(ee=new Uint8Array(P),I=0;I<M.length;I++)ee.set(M[I],D),D+=M[I].length;return ee;case"nodebuffer":return Buffer.concat(M);default:throw new Error("concat : unsupported type '"+R+"'")}}(h,d),C);b(T)}catch(R){u(R)}d=[]}).resume()})}function m(k,g,b){var u=g;switch(g){case"blob":case"arraybuffer":u="uint8array";break;case"base64":u="string"}try{this._internalType=u,this._outputType=g,this._mimeType=b,a.checkSupport(u),this._worker=k.pipe(new s(u)),k.lock()}catch(d){this._worker=new o("error"),this._worker.error(d)}}m.prototype={accumulate:function(k){return x(this,k)},on:function(k,g){var b=this;return k==="data"?this._worker.on(k,function(u){g.call(b,u.data,u.meta)}):this._worker.on(k,function(){a.delay(g,arguments,b)}),this},resume:function(){return a.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(k){if(a.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new v(this,{objectMode:this._outputType!=="nodebuffer"},k)}},n.exports=m},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(r,n,i){if(i.base64=!0,i.array=!0,i.string=!0,i.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",i.nodebuffer=typeof Buffer<"u",i.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")i.blob=!1;else{var a=new ArrayBuffer(0);try{i.blob=new Blob([a],{type:"application/zip"}).size===0}catch{try{var s=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);s.append(a),i.blob=s.getBlob("application/zip").size===0}catch{i.blob=!1}}}try{i.nodestream=!!r("readable-stream").Readable}catch{i.nodestream=!1}},{"readable-stream":16}],31:[function(r,n,i){for(var a=r("./utils"),s=r("./support"),o=r("./nodejsUtils"),c=r("./stream/GenericWorker"),f=new Array(256),y=0;y<256;y++)f[y]=252<=y?6:248<=y?5:240<=y?4:224<=y?3:192<=y?2:1;f[254]=f[254]=1;function v(){c.call(this,"utf-8 decode"),this.leftOver=null}function x(){c.call(this,"utf-8 encode")}i.utf8encode=function(m){return s.nodebuffer?o.newBufferFrom(m,"utf-8"):function(k){var g,b,u,d,h,j=k.length,C=0;for(d=0;d<j;d++)(64512&(b=k.charCodeAt(d)))==55296&&d+1<j&&(64512&(u=k.charCodeAt(d+1)))==56320&&(b=65536+(b-55296<<10)+(u-56320),d++),C+=b<128?1:b<2048?2:b<65536?3:4;for(g=s.uint8array?new Uint8Array(C):new Array(C),d=h=0;h<C;d++)(64512&(b=k.charCodeAt(d)))==55296&&d+1<j&&(64512&(u=k.charCodeAt(d+1)))==56320&&(b=65536+(b-55296<<10)+(u-56320),d++),b<128?g[h++]=b:(b<2048?g[h++]=192|b>>>6:(b<65536?g[h++]=224|b>>>12:(g[h++]=240|b>>>18,g[h++]=128|b>>>12&63),g[h++]=128|b>>>6&63),g[h++]=128|63&b);return g}(m)},i.utf8decode=function(m){return s.nodebuffer?a.transformTo("nodebuffer",m).toString("utf-8"):function(k){var g,b,u,d,h=k.length,j=new Array(2*h);for(g=b=0;g<h;)if((u=k[g++])<128)j[b++]=u;else if(4<(d=f[u]))j[b++]=65533,g+=d-1;else{for(u&=d===2?31:d===3?15:7;1<d&&g<h;)u=u<<6|63&k[g++],d--;1<d?j[b++]=65533:u<65536?j[b++]=u:(u-=65536,j[b++]=55296|u>>10&1023,j[b++]=56320|1023&u)}return j.length!==b&&(j.subarray?j=j.subarray(0,b):j.length=b),a.applyFromCharCode(j)}(m=a.transformTo(s.uint8array?"uint8array":"array",m))},a.inherits(v,c),v.prototype.processChunk=function(m){var k=a.transformTo(s.uint8array?"uint8array":"array",m.data);if(this.leftOver&&this.leftOver.length){if(s.uint8array){var g=k;(k=new Uint8Array(g.length+this.leftOver.length)).set(this.leftOver,0),k.set(g,this.leftOver.length)}else k=this.leftOver.concat(k);this.leftOver=null}var b=function(d,h){var j;for((h=h||d.length)>d.length&&(h=d.length),j=h-1;0<=j&&(192&d[j])==128;)j--;return j<0||j===0?h:j+f[d[j]]>h?j:h}(k),u=k;b!==k.length&&(s.uint8array?(u=k.subarray(0,b),this.leftOver=k.subarray(b,k.length)):(u=k.slice(0,b),this.leftOver=k.slice(b,k.length))),this.push({data:i.utf8decode(u),meta:m.meta})},v.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:i.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},i.Utf8DecodeWorker=v,a.inherits(x,c),x.prototype.processChunk=function(m){this.push({data:i.utf8encode(m.data),meta:m.meta})},i.Utf8EncodeWorker=x},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(r,n,i){var a=r("./support"),s=r("./base64"),o=r("./nodejsUtils"),c=r("./external");function f(g){return g}function y(g,b){for(var u=0;u<g.length;++u)b[u]=255&g.charCodeAt(u);return b}r("setimmediate"),i.newBlob=function(g,b){i.checkSupport("blob");try{return new Blob([g],{type:b})}catch{try{var u=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return u.append(g),u.getBlob(b)}catch{throw new Error("Bug : can't construct the Blob.")}}};var v={stringifyByChunk:function(g,b,u){var d=[],h=0,j=g.length;if(j<=u)return String.fromCharCode.apply(null,g);for(;h<j;)b==="array"||b==="nodebuffer"?d.push(String.fromCharCode.apply(null,g.slice(h,Math.min(h+u,j)))):d.push(String.fromCharCode.apply(null,g.subarray(h,Math.min(h+u,j)))),h+=u;return d.join("")},stringifyByChar:function(g){for(var b="",u=0;u<g.length;u++)b+=String.fromCharCode(g[u]);return b},applyCanBeUsed:{uint8array:function(){try{return a.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}}(),nodebuffer:function(){try{return a.nodebuffer&&String.fromCharCode.apply(null,o.allocBuffer(1)).length===1}catch{return!1}}()}};function x(g){var b=65536,u=i.getTypeOf(g),d=!0;if(u==="uint8array"?d=v.applyCanBeUsed.uint8array:u==="nodebuffer"&&(d=v.applyCanBeUsed.nodebuffer),d)for(;1<b;)try{return v.stringifyByChunk(g,u,b)}catch{b=Math.floor(b/2)}return v.stringifyByChar(g)}function m(g,b){for(var u=0;u<g.length;u++)b[u]=g[u];return b}i.applyFromCharCode=x;var k={};k.string={string:f,array:function(g){return y(g,new Array(g.length))},arraybuffer:function(g){return k.string.uint8array(g).buffer},uint8array:function(g){return y(g,new Uint8Array(g.length))},nodebuffer:function(g){return y(g,o.allocBuffer(g.length))}},k.array={string:x,array:f,arraybuffer:function(g){return new Uint8Array(g).buffer},uint8array:function(g){return new Uint8Array(g)},nodebuffer:function(g){return o.newBufferFrom(g)}},k.arraybuffer={string:function(g){return x(new Uint8Array(g))},array:function(g){return m(new Uint8Array(g),new Array(g.byteLength))},arraybuffer:f,uint8array:function(g){return new Uint8Array(g)},nodebuffer:function(g){return o.newBufferFrom(new Uint8Array(g))}},k.uint8array={string:x,array:function(g){return m(g,new Array(g.length))},arraybuffer:function(g){return g.buffer},uint8array:f,nodebuffer:function(g){return o.newBufferFrom(g)}},k.nodebuffer={string:x,array:function(g){return m(g,new Array(g.length))},arraybuffer:function(g){return k.nodebuffer.uint8array(g).buffer},uint8array:function(g){return m(g,new Uint8Array(g.length))},nodebuffer:f},i.transformTo=function(g,b){if(b=b||"",!g)return b;i.checkSupport(g);var u=i.getTypeOf(b);return k[u][g](b)},i.resolve=function(g){for(var b=g.split("/"),u=[],d=0;d<b.length;d++){var h=b[d];h==="."||h===""&&d!==0&&d!==b.length-1||(h===".."?u.pop():u.push(h))}return u.join("/")},i.getTypeOf=function(g){return typeof g=="string"?"string":Object.prototype.toString.call(g)==="[object Array]"?"array":a.nodebuffer&&o.isBuffer(g)?"nodebuffer":a.uint8array&&g instanceof Uint8Array?"uint8array":a.arraybuffer&&g instanceof ArrayBuffer?"arraybuffer":void 0},i.checkSupport=function(g){if(!a[g.toLowerCase()])throw new Error(g+" is not supported by this platform")},i.MAX_VALUE_16BITS=65535,i.MAX_VALUE_32BITS=-1,i.pretty=function(g){var b,u,d="";for(u=0;u<(g||"").length;u++)d+="\\x"+((b=g.charCodeAt(u))<16?"0":"")+b.toString(16).toUpperCase();return d},i.delay=function(g,b,u){setImmediate(function(){g.apply(u||null,b||[])})},i.inherits=function(g,b){function u(){}u.prototype=b.prototype,g.prototype=new u},i.extend=function(){var g,b,u={};for(g=0;g<arguments.length;g++)for(b in arguments[g])Object.prototype.hasOwnProperty.call(arguments[g],b)&&u[b]===void 0&&(u[b]=arguments[g][b]);return u},i.prepareContent=function(g,b,u,d,h){return c.Promise.resolve(b).then(function(j){return a.blob&&(j instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(j))!==-1)&&typeof FileReader<"u"?new c.Promise(function(C,T){var R=new FileReader;R.onload=function(M){C(M.target.result)},R.onerror=function(M){T(M.target.error)},R.readAsArrayBuffer(j)}):j}).then(function(j){var C=i.getTypeOf(j);return C?(C==="arraybuffer"?j=i.transformTo("uint8array",j):C==="string"&&(h?j=s.decode(j):u&&d!==!0&&(j=function(T){return y(T,a.uint8array?new Uint8Array(T.length):new Array(T.length))}(j))),j):c.Promise.reject(new Error("Can't read the data of '"+g+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,setimmediate:54}],33:[function(r,n,i){var a=r("./reader/readerFor"),s=r("./utils"),o=r("./signature"),c=r("./zipEntry"),f=r("./support");function y(v){this.files=[],this.loadOptions=v}y.prototype={checkSignature:function(v){if(!this.reader.readAndCheckSignature(v)){this.reader.index-=4;var x=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+s.pretty(x)+", expected "+s.pretty(v)+")")}},isSignature:function(v,x){var m=this.reader.index;this.reader.setIndex(v);var k=this.reader.readString(4)===x;return this.reader.setIndex(m),k},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var v=this.reader.readData(this.zipCommentLength),x=f.uint8array?"uint8array":"array",m=s.transformTo(x,v);this.zipComment=this.loadOptions.decodeFileName(m)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var v,x,m,k=this.zip64EndOfCentralSize-44;0<k;)v=this.reader.readInt(2),x=this.reader.readInt(4),m=this.reader.readData(x),this.zip64ExtensibleData[v]={id:v,length:x,value:m}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){var v,x;for(v=0;v<this.files.length;v++)x=this.files[v],this.reader.setIndex(x.localHeaderOffset),this.checkSignature(o.LOCAL_FILE_HEADER),x.readLocalPart(this.reader),x.handleUTF8(),x.processAttributes()},readCentralDir:function(){var v;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(o.CENTRAL_FILE_HEADER);)(v=new c({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(v);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var v=this.reader.lastIndexOfSignature(o.CENTRAL_DIRECTORY_END);if(v<0)throw this.isSignature(0,o.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(v);var x=v;if(this.checkSignature(o.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===s.MAX_VALUE_16BITS||this.diskWithCentralDirStart===s.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===s.MAX_VALUE_16BITS||this.centralDirRecords===s.MAX_VALUE_16BITS||this.centralDirSize===s.MAX_VALUE_32BITS||this.centralDirOffset===s.MAX_VALUE_32BITS){if(this.zip64=!0,(v=this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(v),this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,o.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var m=this.centralDirOffset+this.centralDirSize;this.zip64&&(m+=20,m+=12+this.zip64EndOfCentralSize);var k=x-m;if(0<k)this.isSignature(x,o.CENTRAL_FILE_HEADER)||(this.reader.zero=k);else if(k<0)throw new Error("Corrupted zip: missing "+Math.abs(k)+" bytes.")},prepareReader:function(v){this.reader=a(v)},load:function(v){this.prepareReader(v),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},n.exports=y},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utils":32,"./zipEntry":34}],34:[function(r,n,i){var a=r("./reader/readerFor"),s=r("./utils"),o=r("./compressedObject"),c=r("./crc32"),f=r("./utf8"),y=r("./compressions"),v=r("./support");function x(m,k){this.options=m,this.loadOptions=k}x.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(m){var k,g;if(m.skip(22),this.fileNameLength=m.readInt(2),g=m.readInt(2),this.fileName=m.readData(this.fileNameLength),m.skip(g),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((k=function(b){for(var u in y)if(Object.prototype.hasOwnProperty.call(y,u)&&y[u].magic===b)return y[u];return null}(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+s.pretty(this.compressionMethod)+" unknown (inner file : "+s.transformTo("string",this.fileName)+")");this.decompressed=new o(this.compressedSize,this.uncompressedSize,this.crc32,k,m.readData(this.compressedSize))},readCentralPart:function(m){this.versionMadeBy=m.readInt(2),m.skip(2),this.bitFlag=m.readInt(2),this.compressionMethod=m.readString(2),this.date=m.readDate(),this.crc32=m.readInt(4),this.compressedSize=m.readInt(4),this.uncompressedSize=m.readInt(4);var k=m.readInt(2);if(this.extraFieldsLength=m.readInt(2),this.fileCommentLength=m.readInt(2),this.diskNumberStart=m.readInt(2),this.internalFileAttributes=m.readInt(2),this.externalFileAttributes=m.readInt(4),this.localHeaderOffset=m.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");m.skip(k),this.readExtraFields(m),this.parseZIP64ExtraField(m),this.fileComment=m.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var m=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),m==0&&(this.dosPermissions=63&this.externalFileAttributes),m==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(){if(this.extraFields[1]){var m=a(this.extraFields[1].value);this.uncompressedSize===s.MAX_VALUE_32BITS&&(this.uncompressedSize=m.readInt(8)),this.compressedSize===s.MAX_VALUE_32BITS&&(this.compressedSize=m.readInt(8)),this.localHeaderOffset===s.MAX_VALUE_32BITS&&(this.localHeaderOffset=m.readInt(8)),this.diskNumberStart===s.MAX_VALUE_32BITS&&(this.diskNumberStart=m.readInt(4))}},readExtraFields:function(m){var k,g,b,u=m.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});m.index+4<u;)k=m.readInt(2),g=m.readInt(2),b=m.readData(g),this.extraFields[k]={id:k,length:g,value:b};m.setIndex(u)},handleUTF8:function(){var m=v.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=f.utf8decode(this.fileName),this.fileCommentStr=f.utf8decode(this.fileComment);else{var k=this.findExtraFieldUnicodePath();if(k!==null)this.fileNameStr=k;else{var g=s.transformTo(m,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(g)}var b=this.findExtraFieldUnicodeComment();if(b!==null)this.fileCommentStr=b;else{var u=s.transformTo(m,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(u)}}},findExtraFieldUnicodePath:function(){var m=this.extraFields[28789];if(m){var k=a(m.value);return k.readInt(1)!==1||c(this.fileName)!==k.readInt(4)?null:f.utf8decode(k.readData(m.length-5))}return null},findExtraFieldUnicodeComment:function(){var m=this.extraFields[25461];if(m){var k=a(m.value);return k.readInt(1)!==1||c(this.fileComment)!==k.readInt(4)?null:f.utf8decode(k.readData(m.length-5))}return null}},n.exports=x},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(r,n,i){function a(k,g,b){this.name=k,this.dir=b.dir,this.date=b.date,this.comment=b.comment,this.unixPermissions=b.unixPermissions,this.dosPermissions=b.dosPermissions,this._data=g,this._dataBinary=b.binary,this.options={compression:b.compression,compressionOptions:b.compressionOptions}}var s=r("./stream/StreamHelper"),o=r("./stream/DataWorker"),c=r("./utf8"),f=r("./compressedObject"),y=r("./stream/GenericWorker");a.prototype={internalStream:function(k){var g=null,b="string";try{if(!k)throw new Error("No output type specified.");var u=(b=k.toLowerCase())==="string"||b==="text";b!=="binarystring"&&b!=="text"||(b="string"),g=this._decompressWorker();var d=!this._dataBinary;d&&!u&&(g=g.pipe(new c.Utf8EncodeWorker)),!d&&u&&(g=g.pipe(new c.Utf8DecodeWorker))}catch(h){(g=new y("error")).error(h)}return new s(g,b,"")},async:function(k,g){return this.internalStream(k).accumulate(g)},nodeStream:function(k,g){return this.internalStream(k||"nodebuffer").toNodejsStream(g)},_compressWorker:function(k,g){if(this._data instanceof f&&this._data.compression.magic===k.magic)return this._data.getCompressedWorker();var b=this._decompressWorker();return this._dataBinary||(b=b.pipe(new c.Utf8EncodeWorker)),f.createWorkerFrom(b,k,g)},_decompressWorker:function(){return this._data instanceof f?this._data.getContentWorker():this._data instanceof y?this._data:new o(this._data)}};for(var v=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],x=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},m=0;m<v.length;m++)a.prototype[v[m]]=x;n.exports=a},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(r,n,i){(function(a){var s,o,c=a.MutationObserver||a.WebKitMutationObserver;if(c){var f=0,y=new c(k),v=a.document.createTextNode("");y.observe(v,{characterData:!0}),s=function(){v.data=f=++f%2}}else if(a.setImmediate||a.MessageChannel===void 0)s="document"in a&&"onreadystatechange"in a.document.createElement("script")?function(){var g=a.document.createElement("script");g.onreadystatechange=function(){k(),g.onreadystatechange=null,g.parentNode.removeChild(g),g=null},a.document.documentElement.appendChild(g)}:function(){setTimeout(k,0)};else{var x=new a.MessageChannel;x.port1.onmessage=k,s=function(){x.port2.postMessage(0)}}var m=[];function k(){var g,b;o=!0;for(var u=m.length;u;){for(b=m,m=[],g=-1;++g<u;)b[g]();u=m.length}o=!1}n.exports=function(g){m.push(g)!==1||o||s()}}).call(this,typeof oi<"u"?oi:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(r,n,i){var a=r("immediate");function s(){}var o={},c=["REJECTED"],f=["FULFILLED"],y=["PENDING"];function v(u){if(typeof u!="function")throw new TypeError("resolver must be a function");this.state=y,this.queue=[],this.outcome=void 0,u!==s&&g(this,u)}function x(u,d,h){this.promise=u,typeof d=="function"&&(this.onFulfilled=d,this.callFulfilled=this.otherCallFulfilled),typeof h=="function"&&(this.onRejected=h,this.callRejected=this.otherCallRejected)}function m(u,d,h){a(function(){var j;try{j=d(h)}catch(C){return o.reject(u,C)}j===u?o.reject(u,new TypeError("Cannot resolve promise with itself")):o.resolve(u,j)})}function k(u){var d=u&&u.then;if(u&&(typeof u=="object"||typeof u=="function")&&typeof d=="function")return function(){d.apply(u,arguments)}}function g(u,d){var h=!1;function j(R){h||(h=!0,o.reject(u,R))}function C(R){h||(h=!0,o.resolve(u,R))}var T=b(function(){d(C,j)});T.status==="error"&&j(T.value)}function b(u,d){var h={};try{h.value=u(d),h.status="success"}catch(j){h.status="error",h.value=j}return h}(n.exports=v).prototype.finally=function(u){if(typeof u!="function")return this;var d=this.constructor;return this.then(function(h){return d.resolve(u()).then(function(){return h})},function(h){return d.resolve(u()).then(function(){throw h})})},v.prototype.catch=function(u){return this.then(null,u)},v.prototype.then=function(u,d){if(typeof u!="function"&&this.state===f||typeof d!="function"&&this.state===c)return this;var h=new this.constructor(s);return this.state!==y?m(h,this.state===f?u:d,this.outcome):this.queue.push(new x(h,u,d)),h},x.prototype.callFulfilled=function(u){o.resolve(this.promise,u)},x.prototype.otherCallFulfilled=function(u){m(this.promise,this.onFulfilled,u)},x.prototype.callRejected=function(u){o.reject(this.promise,u)},x.prototype.otherCallRejected=function(u){m(this.promise,this.onRejected,u)},o.resolve=function(u,d){var h=b(k,d);if(h.status==="error")return o.reject(u,h.value);var j=h.value;if(j)g(u,j);else{u.state=f,u.outcome=d;for(var C=-1,T=u.queue.length;++C<T;)u.queue[C].callFulfilled(d)}return u},o.reject=function(u,d){u.state=c,u.outcome=d;for(var h=-1,j=u.queue.length;++h<j;)u.queue[h].callRejected(d);return u},v.resolve=function(u){return u instanceof this?u:o.resolve(new this(s),u)},v.reject=function(u){var d=new this(s);return o.reject(d,u)},v.all=function(u){var d=this;if(Object.prototype.toString.call(u)!=="[object Array]")return this.reject(new TypeError("must be an array"));var h=u.length,j=!1;if(!h)return this.resolve([]);for(var C=new Array(h),T=0,R=-1,M=new this(s);++R<h;)I(u[R],R);return M;function I(D,ee){d.resolve(D).then(function(P){C[ee]=P,++T!==h||j||(j=!0,o.resolve(M,C))},function(P){j||(j=!0,o.reject(M,P))})}},v.race=function(u){var d=this;if(Object.prototype.toString.call(u)!=="[object Array]")return this.reject(new TypeError("must be an array"));var h=u.length,j=!1;if(!h)return this.resolve([]);for(var C=-1,T=new this(s);++C<h;)R=u[C],d.resolve(R).then(function(M){j||(j=!0,o.resolve(T,M))},function(M){j||(j=!0,o.reject(T,M))});var R;return T}},{immediate:36}],38:[function(r,n,i){var a={};(0,r("./lib/utils/common").assign)(a,r("./lib/deflate"),r("./lib/inflate"),r("./lib/zlib/constants")),n.exports=a},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(r,n,i){var a=r("./zlib/deflate"),s=r("./utils/common"),o=r("./utils/strings"),c=r("./zlib/messages"),f=r("./zlib/zstream"),y=Object.prototype.toString,v=0,x=-1,m=0,k=8;function g(u){if(!(this instanceof g))return new g(u);this.options=s.assign({level:x,method:k,chunkSize:16384,windowBits:15,memLevel:8,strategy:m,to:""},u||{});var d=this.options;d.raw&&0<d.windowBits?d.windowBits=-d.windowBits:d.gzip&&0<d.windowBits&&d.windowBits<16&&(d.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new f,this.strm.avail_out=0;var h=a.deflateInit2(this.strm,d.level,d.method,d.windowBits,d.memLevel,d.strategy);if(h!==v)throw new Error(c[h]);if(d.header&&a.deflateSetHeader(this.strm,d.header),d.dictionary){var j;if(j=typeof d.dictionary=="string"?o.string2buf(d.dictionary):y.call(d.dictionary)==="[object ArrayBuffer]"?new Uint8Array(d.dictionary):d.dictionary,(h=a.deflateSetDictionary(this.strm,j))!==v)throw new Error(c[h]);this._dict_set=!0}}function b(u,d){var h=new g(d);if(h.push(u,!0),h.err)throw h.msg||c[h.err];return h.result}g.prototype.push=function(u,d){var h,j,C=this.strm,T=this.options.chunkSize;if(this.ended)return!1;j=d===~~d?d:d===!0?4:0,typeof u=="string"?C.input=o.string2buf(u):y.call(u)==="[object ArrayBuffer]"?C.input=new Uint8Array(u):C.input=u,C.next_in=0,C.avail_in=C.input.length;do{if(C.avail_out===0&&(C.output=new s.Buf8(T),C.next_out=0,C.avail_out=T),(h=a.deflate(C,j))!==1&&h!==v)return this.onEnd(h),!(this.ended=!0);C.avail_out!==0&&(C.avail_in!==0||j!==4&&j!==2)||(this.options.to==="string"?this.onData(o.buf2binstring(s.shrinkBuf(C.output,C.next_out))):this.onData(s.shrinkBuf(C.output,C.next_out)))}while((0<C.avail_in||C.avail_out===0)&&h!==1);return j===4?(h=a.deflateEnd(this.strm),this.onEnd(h),this.ended=!0,h===v):j!==2||(this.onEnd(v),!(C.avail_out=0))},g.prototype.onData=function(u){this.chunks.push(u)},g.prototype.onEnd=function(u){u===v&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=s.flattenChunks(this.chunks)),this.chunks=[],this.err=u,this.msg=this.strm.msg},i.Deflate=g,i.deflate=b,i.deflateRaw=function(u,d){return(d=d||{}).raw=!0,b(u,d)},i.gzip=function(u,d){return(d=d||{}).gzip=!0,b(u,d)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(r,n,i){var a=r("./zlib/inflate"),s=r("./utils/common"),o=r("./utils/strings"),c=r("./zlib/constants"),f=r("./zlib/messages"),y=r("./zlib/zstream"),v=r("./zlib/gzheader"),x=Object.prototype.toString;function m(g){if(!(this instanceof m))return new m(g);this.options=s.assign({chunkSize:16384,windowBits:0,to:""},g||{});var b=this.options;b.raw&&0<=b.windowBits&&b.windowBits<16&&(b.windowBits=-b.windowBits,b.windowBits===0&&(b.windowBits=-15)),!(0<=b.windowBits&&b.windowBits<16)||g&&g.windowBits||(b.windowBits+=32),15<b.windowBits&&b.windowBits<48&&!(15&b.windowBits)&&(b.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new y,this.strm.avail_out=0;var u=a.inflateInit2(this.strm,b.windowBits);if(u!==c.Z_OK)throw new Error(f[u]);this.header=new v,a.inflateGetHeader(this.strm,this.header)}function k(g,b){var u=new m(b);if(u.push(g,!0),u.err)throw u.msg||f[u.err];return u.result}m.prototype.push=function(g,b){var u,d,h,j,C,T,R=this.strm,M=this.options.chunkSize,I=this.options.dictionary,D=!1;if(this.ended)return!1;d=b===~~b?b:b===!0?c.Z_FINISH:c.Z_NO_FLUSH,typeof g=="string"?R.input=o.binstring2buf(g):x.call(g)==="[object ArrayBuffer]"?R.input=new Uint8Array(g):R.input=g,R.next_in=0,R.avail_in=R.input.length;do{if(R.avail_out===0&&(R.output=new s.Buf8(M),R.next_out=0,R.avail_out=M),(u=a.inflate(R,c.Z_NO_FLUSH))===c.Z_NEED_DICT&&I&&(T=typeof I=="string"?o.string2buf(I):x.call(I)==="[object ArrayBuffer]"?new Uint8Array(I):I,u=a.inflateSetDictionary(this.strm,T)),u===c.Z_BUF_ERROR&&D===!0&&(u=c.Z_OK,D=!1),u!==c.Z_STREAM_END&&u!==c.Z_OK)return this.onEnd(u),!(this.ended=!0);R.next_out&&(R.avail_out!==0&&u!==c.Z_STREAM_END&&(R.avail_in!==0||d!==c.Z_FINISH&&d!==c.Z_SYNC_FLUSH)||(this.options.to==="string"?(h=o.utf8border(R.output,R.next_out),j=R.next_out-h,C=o.buf2string(R.output,h),R.next_out=j,R.avail_out=M-j,j&&s.arraySet(R.output,R.output,h,j,0),this.onData(C)):this.onData(s.shrinkBuf(R.output,R.next_out)))),R.avail_in===0&&R.avail_out===0&&(D=!0)}while((0<R.avail_in||R.avail_out===0)&&u!==c.Z_STREAM_END);return u===c.Z_STREAM_END&&(d=c.Z_FINISH),d===c.Z_FINISH?(u=a.inflateEnd(this.strm),this.onEnd(u),this.ended=!0,u===c.Z_OK):d!==c.Z_SYNC_FLUSH||(this.onEnd(c.Z_OK),!(R.avail_out=0))},m.prototype.onData=function(g){this.chunks.push(g)},m.prototype.onEnd=function(g){g===c.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=s.flattenChunks(this.chunks)),this.chunks=[],this.err=g,this.msg=this.strm.msg},i.Inflate=m,i.inflate=k,i.inflateRaw=function(g,b){return(b=b||{}).raw=!0,k(g,b)},i.ungzip=k},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(r,n,i){var a=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";i.assign=function(c){for(var f=Array.prototype.slice.call(arguments,1);f.length;){var y=f.shift();if(y){if(typeof y!="object")throw new TypeError(y+"must be non-object");for(var v in y)y.hasOwnProperty(v)&&(c[v]=y[v])}}return c},i.shrinkBuf=function(c,f){return c.length===f?c:c.subarray?c.subarray(0,f):(c.length=f,c)};var s={arraySet:function(c,f,y,v,x){if(f.subarray&&c.subarray)c.set(f.subarray(y,y+v),x);else for(var m=0;m<v;m++)c[x+m]=f[y+m]},flattenChunks:function(c){var f,y,v,x,m,k;for(f=v=0,y=c.length;f<y;f++)v+=c[f].length;for(k=new Uint8Array(v),f=x=0,y=c.length;f<y;f++)m=c[f],k.set(m,x),x+=m.length;return k}},o={arraySet:function(c,f,y,v,x){for(var m=0;m<v;m++)c[x+m]=f[y+m]},flattenChunks:function(c){return[].concat.apply([],c)}};i.setTyped=function(c){c?(i.Buf8=Uint8Array,i.Buf16=Uint16Array,i.Buf32=Int32Array,i.assign(i,s)):(i.Buf8=Array,i.Buf16=Array,i.Buf32=Array,i.assign(i,o))},i.setTyped(a)},{}],42:[function(r,n,i){var a=r("./common"),s=!0,o=!0;try{String.fromCharCode.apply(null,[0])}catch{s=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{o=!1}for(var c=new a.Buf8(256),f=0;f<256;f++)c[f]=252<=f?6:248<=f?5:240<=f?4:224<=f?3:192<=f?2:1;function y(v,x){if(x<65537&&(v.subarray&&o||!v.subarray&&s))return String.fromCharCode.apply(null,a.shrinkBuf(v,x));for(var m="",k=0;k<x;k++)m+=String.fromCharCode(v[k]);return m}c[254]=c[254]=1,i.string2buf=function(v){var x,m,k,g,b,u=v.length,d=0;for(g=0;g<u;g++)(64512&(m=v.charCodeAt(g)))==55296&&g+1<u&&(64512&(k=v.charCodeAt(g+1)))==56320&&(m=65536+(m-55296<<10)+(k-56320),g++),d+=m<128?1:m<2048?2:m<65536?3:4;for(x=new a.Buf8(d),g=b=0;b<d;g++)(64512&(m=v.charCodeAt(g)))==55296&&g+1<u&&(64512&(k=v.charCodeAt(g+1)))==56320&&(m=65536+(m-55296<<10)+(k-56320),g++),m<128?x[b++]=m:(m<2048?x[b++]=192|m>>>6:(m<65536?x[b++]=224|m>>>12:(x[b++]=240|m>>>18,x[b++]=128|m>>>12&63),x[b++]=128|m>>>6&63),x[b++]=128|63&m);return x},i.buf2binstring=function(v){return y(v,v.length)},i.binstring2buf=function(v){for(var x=new a.Buf8(v.length),m=0,k=x.length;m<k;m++)x[m]=v.charCodeAt(m);return x},i.buf2string=function(v,x){var m,k,g,b,u=x||v.length,d=new Array(2*u);for(m=k=0;m<u;)if((g=v[m++])<128)d[k++]=g;else if(4<(b=c[g]))d[k++]=65533,m+=b-1;else{for(g&=b===2?31:b===3?15:7;1<b&&m<u;)g=g<<6|63&v[m++],b--;1<b?d[k++]=65533:g<65536?d[k++]=g:(g-=65536,d[k++]=55296|g>>10&1023,d[k++]=56320|1023&g)}return y(d,k)},i.utf8border=function(v,x){var m;for((x=x||v.length)>v.length&&(x=v.length),m=x-1;0<=m&&(192&v[m])==128;)m--;return m<0||m===0?x:m+c[v[m]]>x?m:x}},{"./common":41}],43:[function(r,n,i){n.exports=function(a,s,o,c){for(var f=65535&a|0,y=a>>>16&65535|0,v=0;o!==0;){for(o-=v=2e3<o?2e3:o;y=y+(f=f+s[c++]|0)|0,--v;);f%=65521,y%=65521}return f|y<<16|0}},{}],44:[function(r,n,i){n.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(r,n,i){var a=function(){for(var s,o=[],c=0;c<256;c++){s=c;for(var f=0;f<8;f++)s=1&s?3988292384^s>>>1:s>>>1;o[c]=s}return o}();n.exports=function(s,o,c,f){var y=a,v=f+c;s^=-1;for(var x=f;x<v;x++)s=s>>>8^y[255&(s^o[x])];return-1^s}},{}],46:[function(r,n,i){var a,s=r("../utils/common"),o=r("./trees"),c=r("./adler32"),f=r("./crc32"),y=r("./messages"),v=0,x=4,m=0,k=-2,g=-1,b=4,u=2,d=8,h=9,j=286,C=30,T=19,R=2*j+1,M=15,I=3,D=258,ee=D+I+1,P=42,B=113,w=1,$=2,le=3,Q=4;function Z(p,U){return p.msg=y[U],U}function F(p){return(p<<1)-(4<p?9:0)}function z(p){for(var U=p.length;0<=--U;)p[U]=0}function S(p){var U=p.state,O=U.pending;O>p.avail_out&&(O=p.avail_out),O!==0&&(s.arraySet(p.output,U.pending_buf,U.pending_out,O,p.next_out),p.next_out+=O,U.pending_out+=O,p.total_out+=O,p.avail_out-=O,U.pending-=O,U.pending===0&&(U.pending_out=0))}function E(p,U){o._tr_flush_block(p,0<=p.block_start?p.block_start:-1,p.strstart-p.block_start,U),p.block_start=p.strstart,S(p.strm)}function K(p,U){p.pending_buf[p.pending++]=U}function H(p,U){p.pending_buf[p.pending++]=U>>>8&255,p.pending_buf[p.pending++]=255&U}function W(p,U){var O,N,_=p.max_chain_length,A=p.strstart,V=p.prev_length,J=p.nice_match,L=p.strstart>p.w_size-ee?p.strstart-(p.w_size-ee):0,q=p.window,ne=p.w_mask,X=p.prev,oe=p.strstart+D,ye=q[A+V-1],pe=q[A+V];p.prev_length>=p.good_match&&(_>>=2),J>p.lookahead&&(J=p.lookahead);do if(q[(O=U)+V]===pe&&q[O+V-1]===ye&&q[O]===q[A]&&q[++O]===q[A+1]){A+=2,O++;do;while(q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&q[++A]===q[++O]&&A<oe);if(N=D-(oe-A),A=oe-D,V<N){if(p.match_start=U,J<=(V=N))break;ye=q[A+V-1],pe=q[A+V]}}while((U=X[U&ne])>L&&--_!=0);return V<=p.lookahead?V:p.lookahead}function ie(p){var U,O,N,_,A,V,J,L,q,ne,X=p.w_size;do{if(_=p.window_size-p.lookahead-p.strstart,p.strstart>=X+(X-ee)){for(s.arraySet(p.window,p.window,X,X,0),p.match_start-=X,p.strstart-=X,p.block_start-=X,U=O=p.hash_size;N=p.head[--U],p.head[U]=X<=N?N-X:0,--O;);for(U=O=X;N=p.prev[--U],p.prev[U]=X<=N?N-X:0,--O;);_+=X}if(p.strm.avail_in===0)break;if(V=p.strm,J=p.window,L=p.strstart+p.lookahead,q=_,ne=void 0,ne=V.avail_in,q<ne&&(ne=q),O=ne===0?0:(V.avail_in-=ne,s.arraySet(J,V.input,V.next_in,ne,L),V.state.wrap===1?V.adler=c(V.adler,J,ne,L):V.state.wrap===2&&(V.adler=f(V.adler,J,ne,L)),V.next_in+=ne,V.total_in+=ne,ne),p.lookahead+=O,p.lookahead+p.insert>=I)for(A=p.strstart-p.insert,p.ins_h=p.window[A],p.ins_h=(p.ins_h<<p.hash_shift^p.window[A+1])&p.hash_mask;p.insert&&(p.ins_h=(p.ins_h<<p.hash_shift^p.window[A+I-1])&p.hash_mask,p.prev[A&p.w_mask]=p.head[p.ins_h],p.head[p.ins_h]=A,A++,p.insert--,!(p.lookahead+p.insert<I)););}while(p.lookahead<ee&&p.strm.avail_in!==0)}function re(p,U){for(var O,N;;){if(p.lookahead<ee){if(ie(p),p.lookahead<ee&&U===v)return w;if(p.lookahead===0)break}if(O=0,p.lookahead>=I&&(p.ins_h=(p.ins_h<<p.hash_shift^p.window[p.strstart+I-1])&p.hash_mask,O=p.prev[p.strstart&p.w_mask]=p.head[p.ins_h],p.head[p.ins_h]=p.strstart),O!==0&&p.strstart-O<=p.w_size-ee&&(p.match_length=W(p,O)),p.match_length>=I)if(N=o._tr_tally(p,p.strstart-p.match_start,p.match_length-I),p.lookahead-=p.match_length,p.match_length<=p.max_lazy_match&&p.lookahead>=I){for(p.match_length--;p.strstart++,p.ins_h=(p.ins_h<<p.hash_shift^p.window[p.strstart+I-1])&p.hash_mask,O=p.prev[p.strstart&p.w_mask]=p.head[p.ins_h],p.head[p.ins_h]=p.strstart,--p.match_length!=0;);p.strstart++}else p.strstart+=p.match_length,p.match_length=0,p.ins_h=p.window[p.strstart],p.ins_h=(p.ins_h<<p.hash_shift^p.window[p.strstart+1])&p.hash_mask;else N=o._tr_tally(p,0,p.window[p.strstart]),p.lookahead--,p.strstart++;if(N&&(E(p,!1),p.strm.avail_out===0))return w}return p.insert=p.strstart<I-1?p.strstart:I-1,U===x?(E(p,!0),p.strm.avail_out===0?le:Q):p.last_lit&&(E(p,!1),p.strm.avail_out===0)?w:$}function te(p,U){for(var O,N,_;;){if(p.lookahead<ee){if(ie(p),p.lookahead<ee&&U===v)return w;if(p.lookahead===0)break}if(O=0,p.lookahead>=I&&(p.ins_h=(p.ins_h<<p.hash_shift^p.window[p.strstart+I-1])&p.hash_mask,O=p.prev[p.strstart&p.w_mask]=p.head[p.ins_h],p.head[p.ins_h]=p.strstart),p.prev_length=p.match_length,p.prev_match=p.match_start,p.match_length=I-1,O!==0&&p.prev_length<p.max_lazy_match&&p.strstart-O<=p.w_size-ee&&(p.match_length=W(p,O),p.match_length<=5&&(p.strategy===1||p.match_length===I&&4096<p.strstart-p.match_start)&&(p.match_length=I-1)),p.prev_length>=I&&p.match_length<=p.prev_length){for(_=p.strstart+p.lookahead-I,N=o._tr_tally(p,p.strstart-1-p.prev_match,p.prev_length-I),p.lookahead-=p.prev_length-1,p.prev_length-=2;++p.strstart<=_&&(p.ins_h=(p.ins_h<<p.hash_shift^p.window[p.strstart+I-1])&p.hash_mask,O=p.prev[p.strstart&p.w_mask]=p.head[p.ins_h],p.head[p.ins_h]=p.strstart),--p.prev_length!=0;);if(p.match_available=0,p.match_length=I-1,p.strstart++,N&&(E(p,!1),p.strm.avail_out===0))return w}else if(p.match_available){if((N=o._tr_tally(p,0,p.window[p.strstart-1]))&&E(p,!1),p.strstart++,p.lookahead--,p.strm.avail_out===0)return w}else p.match_available=1,p.strstart++,p.lookahead--}return p.match_available&&(N=o._tr_tally(p,0,p.window[p.strstart-1]),p.match_available=0),p.insert=p.strstart<I-1?p.strstart:I-1,U===x?(E(p,!0),p.strm.avail_out===0?le:Q):p.last_lit&&(E(p,!1),p.strm.avail_out===0)?w:$}function se(p,U,O,N,_){this.good_length=p,this.max_lazy=U,this.nice_length=O,this.max_chain=N,this.func=_}function ue(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=d,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new s.Buf16(2*R),this.dyn_dtree=new s.Buf16(2*(2*C+1)),this.bl_tree=new s.Buf16(2*(2*T+1)),z(this.dyn_ltree),z(this.dyn_dtree),z(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new s.Buf16(M+1),this.heap=new s.Buf16(2*j+1),z(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new s.Buf16(2*j+1),z(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function ce(p){var U;return p&&p.state?(p.total_in=p.total_out=0,p.data_type=u,(U=p.state).pending=0,U.pending_out=0,U.wrap<0&&(U.wrap=-U.wrap),U.status=U.wrap?P:B,p.adler=U.wrap===2?0:1,U.last_flush=v,o._tr_init(U),m):Z(p,k)}function he(p){var U=ce(p);return U===m&&function(O){O.window_size=2*O.w_size,z(O.head),O.max_lazy_match=a[O.level].max_lazy,O.good_match=a[O.level].good_length,O.nice_match=a[O.level].nice_length,O.max_chain_length=a[O.level].max_chain,O.strstart=0,O.block_start=0,O.lookahead=0,O.insert=0,O.match_length=O.prev_length=I-1,O.match_available=0,O.ins_h=0}(p.state),U}function ge(p,U,O,N,_,A){if(!p)return k;var V=1;if(U===g&&(U=6),N<0?(V=0,N=-N):15<N&&(V=2,N-=16),_<1||h<_||O!==d||N<8||15<N||U<0||9<U||A<0||b<A)return Z(p,k);N===8&&(N=9);var J=new ue;return(p.state=J).strm=p,J.wrap=V,J.gzhead=null,J.w_bits=N,J.w_size=1<<J.w_bits,J.w_mask=J.w_size-1,J.hash_bits=_+7,J.hash_size=1<<J.hash_bits,J.hash_mask=J.hash_size-1,J.hash_shift=~~((J.hash_bits+I-1)/I),J.window=new s.Buf8(2*J.w_size),J.head=new s.Buf16(J.hash_size),J.prev=new s.Buf16(J.w_size),J.lit_bufsize=1<<_+6,J.pending_buf_size=4*J.lit_bufsize,J.pending_buf=new s.Buf8(J.pending_buf_size),J.d_buf=1*J.lit_bufsize,J.l_buf=3*J.lit_bufsize,J.level=U,J.strategy=A,J.method=O,he(p)}a=[new se(0,0,0,0,function(p,U){var O=65535;for(O>p.pending_buf_size-5&&(O=p.pending_buf_size-5);;){if(p.lookahead<=1){if(ie(p),p.lookahead===0&&U===v)return w;if(p.lookahead===0)break}p.strstart+=p.lookahead,p.lookahead=0;var N=p.block_start+O;if((p.strstart===0||p.strstart>=N)&&(p.lookahead=p.strstart-N,p.strstart=N,E(p,!1),p.strm.avail_out===0)||p.strstart-p.block_start>=p.w_size-ee&&(E(p,!1),p.strm.avail_out===0))return w}return p.insert=0,U===x?(E(p,!0),p.strm.avail_out===0?le:Q):(p.strstart>p.block_start&&(E(p,!1),p.strm.avail_out),w)}),new se(4,4,8,4,re),new se(4,5,16,8,re),new se(4,6,32,32,re),new se(4,4,16,16,te),new se(8,16,32,32,te),new se(8,16,128,128,te),new se(8,32,128,256,te),new se(32,128,258,1024,te),new se(32,258,258,4096,te)],i.deflateInit=function(p,U){return ge(p,U,d,15,8,0)},i.deflateInit2=ge,i.deflateReset=he,i.deflateResetKeep=ce,i.deflateSetHeader=function(p,U){return p&&p.state?p.state.wrap!==2?k:(p.state.gzhead=U,m):k},i.deflate=function(p,U){var O,N,_,A;if(!p||!p.state||5<U||U<0)return p?Z(p,k):k;if(N=p.state,!p.output||!p.input&&p.avail_in!==0||N.status===666&&U!==x)return Z(p,p.avail_out===0?-5:k);if(N.strm=p,O=N.last_flush,N.last_flush=U,N.status===P)if(N.wrap===2)p.adler=0,K(N,31),K(N,139),K(N,8),N.gzhead?(K(N,(N.gzhead.text?1:0)+(N.gzhead.hcrc?2:0)+(N.gzhead.extra?4:0)+(N.gzhead.name?8:0)+(N.gzhead.comment?16:0)),K(N,255&N.gzhead.time),K(N,N.gzhead.time>>8&255),K(N,N.gzhead.time>>16&255),K(N,N.gzhead.time>>24&255),K(N,N.level===9?2:2<=N.strategy||N.level<2?4:0),K(N,255&N.gzhead.os),N.gzhead.extra&&N.gzhead.extra.length&&(K(N,255&N.gzhead.extra.length),K(N,N.gzhead.extra.length>>8&255)),N.gzhead.hcrc&&(p.adler=f(p.adler,N.pending_buf,N.pending,0)),N.gzindex=0,N.status=69):(K(N,0),K(N,0),K(N,0),K(N,0),K(N,0),K(N,N.level===9?2:2<=N.strategy||N.level<2?4:0),K(N,3),N.status=B);else{var V=d+(N.w_bits-8<<4)<<8;V|=(2<=N.strategy||N.level<2?0:N.level<6?1:N.level===6?2:3)<<6,N.strstart!==0&&(V|=32),V+=31-V%31,N.status=B,H(N,V),N.strstart!==0&&(H(N,p.adler>>>16),H(N,65535&p.adler)),p.adler=1}if(N.status===69)if(N.gzhead.extra){for(_=N.pending;N.gzindex<(65535&N.gzhead.extra.length)&&(N.pending!==N.pending_buf_size||(N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),S(p),_=N.pending,N.pending!==N.pending_buf_size));)K(N,255&N.gzhead.extra[N.gzindex]),N.gzindex++;N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),N.gzindex===N.gzhead.extra.length&&(N.gzindex=0,N.status=73)}else N.status=73;if(N.status===73)if(N.gzhead.name){_=N.pending;do{if(N.pending===N.pending_buf_size&&(N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),S(p),_=N.pending,N.pending===N.pending_buf_size)){A=1;break}A=N.gzindex<N.gzhead.name.length?255&N.gzhead.name.charCodeAt(N.gzindex++):0,K(N,A)}while(A!==0);N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),A===0&&(N.gzindex=0,N.status=91)}else N.status=91;if(N.status===91)if(N.gzhead.comment){_=N.pending;do{if(N.pending===N.pending_buf_size&&(N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),S(p),_=N.pending,N.pending===N.pending_buf_size)){A=1;break}A=N.gzindex<N.gzhead.comment.length?255&N.gzhead.comment.charCodeAt(N.gzindex++):0,K(N,A)}while(A!==0);N.gzhead.hcrc&&N.pending>_&&(p.adler=f(p.adler,N.pending_buf,N.pending-_,_)),A===0&&(N.status=103)}else N.status=103;if(N.status===103&&(N.gzhead.hcrc?(N.pending+2>N.pending_buf_size&&S(p),N.pending+2<=N.pending_buf_size&&(K(N,255&p.adler),K(N,p.adler>>8&255),p.adler=0,N.status=B)):N.status=B),N.pending!==0){if(S(p),p.avail_out===0)return N.last_flush=-1,m}else if(p.avail_in===0&&F(U)<=F(O)&&U!==x)return Z(p,-5);if(N.status===666&&p.avail_in!==0)return Z(p,-5);if(p.avail_in!==0||N.lookahead!==0||U!==v&&N.status!==666){var J=N.strategy===2?function(L,q){for(var ne;;){if(L.lookahead===0&&(ie(L),L.lookahead===0)){if(q===v)return w;break}if(L.match_length=0,ne=o._tr_tally(L,0,L.window[L.strstart]),L.lookahead--,L.strstart++,ne&&(E(L,!1),L.strm.avail_out===0))return w}return L.insert=0,q===x?(E(L,!0),L.strm.avail_out===0?le:Q):L.last_lit&&(E(L,!1),L.strm.avail_out===0)?w:$}(N,U):N.strategy===3?function(L,q){for(var ne,X,oe,ye,pe=L.window;;){if(L.lookahead<=D){if(ie(L),L.lookahead<=D&&q===v)return w;if(L.lookahead===0)break}if(L.match_length=0,L.lookahead>=I&&0<L.strstart&&(X=pe[oe=L.strstart-1])===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]){ye=L.strstart+D;do;while(X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&X===pe[++oe]&&oe<ye);L.match_length=D-(ye-oe),L.match_length>L.lookahead&&(L.match_length=L.lookahead)}if(L.match_length>=I?(ne=o._tr_tally(L,1,L.match_length-I),L.lookahead-=L.match_length,L.strstart+=L.match_length,L.match_length=0):(ne=o._tr_tally(L,0,L.window[L.strstart]),L.lookahead--,L.strstart++),ne&&(E(L,!1),L.strm.avail_out===0))return w}return L.insert=0,q===x?(E(L,!0),L.strm.avail_out===0?le:Q):L.last_lit&&(E(L,!1),L.strm.avail_out===0)?w:$}(N,U):a[N.level].func(N,U);if(J!==le&&J!==Q||(N.status=666),J===w||J===le)return p.avail_out===0&&(N.last_flush=-1),m;if(J===$&&(U===1?o._tr_align(N):U!==5&&(o._tr_stored_block(N,0,0,!1),U===3&&(z(N.head),N.lookahead===0&&(N.strstart=0,N.block_start=0,N.insert=0))),S(p),p.avail_out===0))return N.last_flush=-1,m}return U!==x?m:N.wrap<=0?1:(N.wrap===2?(K(N,255&p.adler),K(N,p.adler>>8&255),K(N,p.adler>>16&255),K(N,p.adler>>24&255),K(N,255&p.total_in),K(N,p.total_in>>8&255),K(N,p.total_in>>16&255),K(N,p.total_in>>24&255)):(H(N,p.adler>>>16),H(N,65535&p.adler)),S(p),0<N.wrap&&(N.wrap=-N.wrap),N.pending!==0?m:1)},i.deflateEnd=function(p){var U;return p&&p.state?(U=p.state.status)!==P&&U!==69&&U!==73&&U!==91&&U!==103&&U!==B&&U!==666?Z(p,k):(p.state=null,U===B?Z(p,-3):m):k},i.deflateSetDictionary=function(p,U){var O,N,_,A,V,J,L,q,ne=U.length;if(!p||!p.state||(A=(O=p.state).wrap)===2||A===1&&O.status!==P||O.lookahead)return k;for(A===1&&(p.adler=c(p.adler,U,ne,0)),O.wrap=0,ne>=O.w_size&&(A===0&&(z(O.head),O.strstart=0,O.block_start=0,O.insert=0),q=new s.Buf8(O.w_size),s.arraySet(q,U,ne-O.w_size,O.w_size,0),U=q,ne=O.w_size),V=p.avail_in,J=p.next_in,L=p.input,p.avail_in=ne,p.next_in=0,p.input=U,ie(O);O.lookahead>=I;){for(N=O.strstart,_=O.lookahead-(I-1);O.ins_h=(O.ins_h<<O.hash_shift^O.window[N+I-1])&O.hash_mask,O.prev[N&O.w_mask]=O.head[O.ins_h],O.head[O.ins_h]=N,N++,--_;);O.strstart=N,O.lookahead=I-1,ie(O)}return O.strstart+=O.lookahead,O.block_start=O.strstart,O.insert=O.lookahead,O.lookahead=0,O.match_length=O.prev_length=I-1,O.match_available=0,p.next_in=J,p.input=L,p.avail_in=V,O.wrap=A,m},i.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(r,n,i){n.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(r,n,i){n.exports=function(a,s){var o,c,f,y,v,x,m,k,g,b,u,d,h,j,C,T,R,M,I,D,ee,P,B,w,$;o=a.state,c=a.next_in,w=a.input,f=c+(a.avail_in-5),y=a.next_out,$=a.output,v=y-(s-a.avail_out),x=y+(a.avail_out-257),m=o.dmax,k=o.wsize,g=o.whave,b=o.wnext,u=o.window,d=o.hold,h=o.bits,j=o.lencode,C=o.distcode,T=(1<<o.lenbits)-1,R=(1<<o.distbits)-1;e:do{h<15&&(d+=w[c++]<<h,h+=8,d+=w[c++]<<h,h+=8),M=j[d&T];t:for(;;){if(d>>>=I=M>>>24,h-=I,(I=M>>>16&255)===0)$[y++]=65535&M;else{if(!(16&I)){if(!(64&I)){M=j[(65535&M)+(d&(1<<I)-1)];continue t}if(32&I){o.mode=12;break e}a.msg="invalid literal/length code",o.mode=30;break e}D=65535&M,(I&=15)&&(h<I&&(d+=w[c++]<<h,h+=8),D+=d&(1<<I)-1,d>>>=I,h-=I),h<15&&(d+=w[c++]<<h,h+=8,d+=w[c++]<<h,h+=8),M=C[d&R];r:for(;;){if(d>>>=I=M>>>24,h-=I,!(16&(I=M>>>16&255))){if(!(64&I)){M=C[(65535&M)+(d&(1<<I)-1)];continue r}a.msg="invalid distance code",o.mode=30;break e}if(ee=65535&M,h<(I&=15)&&(d+=w[c++]<<h,(h+=8)<I&&(d+=w[c++]<<h,h+=8)),m<(ee+=d&(1<<I)-1)){a.msg="invalid distance too far back",o.mode=30;break e}if(d>>>=I,h-=I,(I=y-v)<ee){if(g<(I=ee-I)&&o.sane){a.msg="invalid distance too far back",o.mode=30;break e}if(B=u,(P=0)===b){if(P+=k-I,I<D){for(D-=I;$[y++]=u[P++],--I;);P=y-ee,B=$}}else if(b<I){if(P+=k+b-I,(I-=b)<D){for(D-=I;$[y++]=u[P++],--I;);if(P=0,b<D){for(D-=I=b;$[y++]=u[P++],--I;);P=y-ee,B=$}}}else if(P+=b-I,I<D){for(D-=I;$[y++]=u[P++],--I;);P=y-ee,B=$}for(;2<D;)$[y++]=B[P++],$[y++]=B[P++],$[y++]=B[P++],D-=3;D&&($[y++]=B[P++],1<D&&($[y++]=B[P++]))}else{for(P=y-ee;$[y++]=$[P++],$[y++]=$[P++],$[y++]=$[P++],2<(D-=3););D&&($[y++]=$[P++],1<D&&($[y++]=$[P++]))}break}}break}}while(c<f&&y<x);c-=D=h>>3,d&=(1<<(h-=D<<3))-1,a.next_in=c,a.next_out=y,a.avail_in=c<f?f-c+5:5-(c-f),a.avail_out=y<x?x-y+257:257-(y-x),o.hold=d,o.bits=h}},{}],49:[function(r,n,i){var a=r("../utils/common"),s=r("./adler32"),o=r("./crc32"),c=r("./inffast"),f=r("./inftrees"),y=1,v=2,x=0,m=-2,k=1,g=852,b=592;function u(P){return(P>>>24&255)+(P>>>8&65280)+((65280&P)<<8)+((255&P)<<24)}function d(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new a.Buf16(320),this.work=new a.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function h(P){var B;return P&&P.state?(B=P.state,P.total_in=P.total_out=B.total=0,P.msg="",B.wrap&&(P.adler=1&B.wrap),B.mode=k,B.last=0,B.havedict=0,B.dmax=32768,B.head=null,B.hold=0,B.bits=0,B.lencode=B.lendyn=new a.Buf32(g),B.distcode=B.distdyn=new a.Buf32(b),B.sane=1,B.back=-1,x):m}function j(P){var B;return P&&P.state?((B=P.state).wsize=0,B.whave=0,B.wnext=0,h(P)):m}function C(P,B){var w,$;return P&&P.state?($=P.state,B<0?(w=0,B=-B):(w=1+(B>>4),B<48&&(B&=15)),B&&(B<8||15<B)?m:($.window!==null&&$.wbits!==B&&($.window=null),$.wrap=w,$.wbits=B,j(P))):m}function T(P,B){var w,$;return P?($=new d,(P.state=$).window=null,(w=C(P,B))!==x&&(P.state=null),w):m}var R,M,I=!0;function D(P){if(I){var B;for(R=new a.Buf32(512),M=new a.Buf32(32),B=0;B<144;)P.lens[B++]=8;for(;B<256;)P.lens[B++]=9;for(;B<280;)P.lens[B++]=7;for(;B<288;)P.lens[B++]=8;for(f(y,P.lens,0,288,R,0,P.work,{bits:9}),B=0;B<32;)P.lens[B++]=5;f(v,P.lens,0,32,M,0,P.work,{bits:5}),I=!1}P.lencode=R,P.lenbits=9,P.distcode=M,P.distbits=5}function ee(P,B,w,$){var le,Q=P.state;return Q.window===null&&(Q.wsize=1<<Q.wbits,Q.wnext=0,Q.whave=0,Q.window=new a.Buf8(Q.wsize)),$>=Q.wsize?(a.arraySet(Q.window,B,w-Q.wsize,Q.wsize,0),Q.wnext=0,Q.whave=Q.wsize):($<(le=Q.wsize-Q.wnext)&&(le=$),a.arraySet(Q.window,B,w-$,le,Q.wnext),($-=le)?(a.arraySet(Q.window,B,w-$,$,0),Q.wnext=$,Q.whave=Q.wsize):(Q.wnext+=le,Q.wnext===Q.wsize&&(Q.wnext=0),Q.whave<Q.wsize&&(Q.whave+=le))),0}i.inflateReset=j,i.inflateReset2=C,i.inflateResetKeep=h,i.inflateInit=function(P){return T(P,15)},i.inflateInit2=T,i.inflate=function(P,B){var w,$,le,Q,Z,F,z,S,E,K,H,W,ie,re,te,se,ue,ce,he,ge,p,U,O,N,_=0,A=new a.Buf8(4),V=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!P||!P.state||!P.output||!P.input&&P.avail_in!==0)return m;(w=P.state).mode===12&&(w.mode=13),Z=P.next_out,le=P.output,z=P.avail_out,Q=P.next_in,$=P.input,F=P.avail_in,S=w.hold,E=w.bits,K=F,H=z,U=x;e:for(;;)switch(w.mode){case k:if(w.wrap===0){w.mode=13;break}for(;E<16;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(2&w.wrap&&S===35615){A[w.check=0]=255&S,A[1]=S>>>8&255,w.check=o(w.check,A,2,0),E=S=0,w.mode=2;break}if(w.flags=0,w.head&&(w.head.done=!1),!(1&w.wrap)||(((255&S)<<8)+(S>>8))%31){P.msg="incorrect header check",w.mode=30;break}if((15&S)!=8){P.msg="unknown compression method",w.mode=30;break}if(E-=4,p=8+(15&(S>>>=4)),w.wbits===0)w.wbits=p;else if(p>w.wbits){P.msg="invalid window size",w.mode=30;break}w.dmax=1<<p,P.adler=w.check=1,w.mode=512&S?10:12,E=S=0;break;case 2:for(;E<16;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(w.flags=S,(255&w.flags)!=8){P.msg="unknown compression method",w.mode=30;break}if(57344&w.flags){P.msg="unknown header flags set",w.mode=30;break}w.head&&(w.head.text=S>>8&1),512&w.flags&&(A[0]=255&S,A[1]=S>>>8&255,w.check=o(w.check,A,2,0)),E=S=0,w.mode=3;case 3:for(;E<32;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.head&&(w.head.time=S),512&w.flags&&(A[0]=255&S,A[1]=S>>>8&255,A[2]=S>>>16&255,A[3]=S>>>24&255,w.check=o(w.check,A,4,0)),E=S=0,w.mode=4;case 4:for(;E<16;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.head&&(w.head.xflags=255&S,w.head.os=S>>8),512&w.flags&&(A[0]=255&S,A[1]=S>>>8&255,w.check=o(w.check,A,2,0)),E=S=0,w.mode=5;case 5:if(1024&w.flags){for(;E<16;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.length=S,w.head&&(w.head.extra_len=S),512&w.flags&&(A[0]=255&S,A[1]=S>>>8&255,w.check=o(w.check,A,2,0)),E=S=0}else w.head&&(w.head.extra=null);w.mode=6;case 6:if(1024&w.flags&&(F<(W=w.length)&&(W=F),W&&(w.head&&(p=w.head.extra_len-w.length,w.head.extra||(w.head.extra=new Array(w.head.extra_len)),a.arraySet(w.head.extra,$,Q,W,p)),512&w.flags&&(w.check=o(w.check,$,W,Q)),F-=W,Q+=W,w.length-=W),w.length))break e;w.length=0,w.mode=7;case 7:if(2048&w.flags){if(F===0)break e;for(W=0;p=$[Q+W++],w.head&&p&&w.length<65536&&(w.head.name+=String.fromCharCode(p)),p&&W<F;);if(512&w.flags&&(w.check=o(w.check,$,W,Q)),F-=W,Q+=W,p)break e}else w.head&&(w.head.name=null);w.length=0,w.mode=8;case 8:if(4096&w.flags){if(F===0)break e;for(W=0;p=$[Q+W++],w.head&&p&&w.length<65536&&(w.head.comment+=String.fromCharCode(p)),p&&W<F;);if(512&w.flags&&(w.check=o(w.check,$,W,Q)),F-=W,Q+=W,p)break e}else w.head&&(w.head.comment=null);w.mode=9;case 9:if(512&w.flags){for(;E<16;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(S!==(65535&w.check)){P.msg="header crc mismatch",w.mode=30;break}E=S=0}w.head&&(w.head.hcrc=w.flags>>9&1,w.head.done=!0),P.adler=w.check=0,w.mode=12;break;case 10:for(;E<32;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}P.adler=w.check=u(S),E=S=0,w.mode=11;case 11:if(w.havedict===0)return P.next_out=Z,P.avail_out=z,P.next_in=Q,P.avail_in=F,w.hold=S,w.bits=E,2;P.adler=w.check=1,w.mode=12;case 12:if(B===5||B===6)break e;case 13:if(w.last){S>>>=7&E,E-=7&E,w.mode=27;break}for(;E<3;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}switch(w.last=1&S,E-=1,3&(S>>>=1)){case 0:w.mode=14;break;case 1:if(D(w),w.mode=20,B!==6)break;S>>>=2,E-=2;break e;case 2:w.mode=17;break;case 3:P.msg="invalid block type",w.mode=30}S>>>=2,E-=2;break;case 14:for(S>>>=7&E,E-=7&E;E<32;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if((65535&S)!=(S>>>16^65535)){P.msg="invalid stored block lengths",w.mode=30;break}if(w.length=65535&S,E=S=0,w.mode=15,B===6)break e;case 15:w.mode=16;case 16:if(W=w.length){if(F<W&&(W=F),z<W&&(W=z),W===0)break e;a.arraySet(le,$,Q,W,Z),F-=W,Q+=W,z-=W,Z+=W,w.length-=W;break}w.mode=12;break;case 17:for(;E<14;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(w.nlen=257+(31&S),S>>>=5,E-=5,w.ndist=1+(31&S),S>>>=5,E-=5,w.ncode=4+(15&S),S>>>=4,E-=4,286<w.nlen||30<w.ndist){P.msg="too many length or distance symbols",w.mode=30;break}w.have=0,w.mode=18;case 18:for(;w.have<w.ncode;){for(;E<3;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.lens[V[w.have++]]=7&S,S>>>=3,E-=3}for(;w.have<19;)w.lens[V[w.have++]]=0;if(w.lencode=w.lendyn,w.lenbits=7,O={bits:w.lenbits},U=f(0,w.lens,0,19,w.lencode,0,w.work,O),w.lenbits=O.bits,U){P.msg="invalid code lengths set",w.mode=30;break}w.have=0,w.mode=19;case 19:for(;w.have<w.nlen+w.ndist;){for(;se=(_=w.lencode[S&(1<<w.lenbits)-1])>>>16&255,ue=65535&_,!((te=_>>>24)<=E);){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(ue<16)S>>>=te,E-=te,w.lens[w.have++]=ue;else{if(ue===16){for(N=te+2;E<N;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(S>>>=te,E-=te,w.have===0){P.msg="invalid bit length repeat",w.mode=30;break}p=w.lens[w.have-1],W=3+(3&S),S>>>=2,E-=2}else if(ue===17){for(N=te+3;E<N;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}E-=te,p=0,W=3+(7&(S>>>=te)),S>>>=3,E-=3}else{for(N=te+7;E<N;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}E-=te,p=0,W=11+(127&(S>>>=te)),S>>>=7,E-=7}if(w.have+W>w.nlen+w.ndist){P.msg="invalid bit length repeat",w.mode=30;break}for(;W--;)w.lens[w.have++]=p}}if(w.mode===30)break;if(w.lens[256]===0){P.msg="invalid code -- missing end-of-block",w.mode=30;break}if(w.lenbits=9,O={bits:w.lenbits},U=f(y,w.lens,0,w.nlen,w.lencode,0,w.work,O),w.lenbits=O.bits,U){P.msg="invalid literal/lengths set",w.mode=30;break}if(w.distbits=6,w.distcode=w.distdyn,O={bits:w.distbits},U=f(v,w.lens,w.nlen,w.ndist,w.distcode,0,w.work,O),w.distbits=O.bits,U){P.msg="invalid distances set",w.mode=30;break}if(w.mode=20,B===6)break e;case 20:w.mode=21;case 21:if(6<=F&&258<=z){P.next_out=Z,P.avail_out=z,P.next_in=Q,P.avail_in=F,w.hold=S,w.bits=E,c(P,H),Z=P.next_out,le=P.output,z=P.avail_out,Q=P.next_in,$=P.input,F=P.avail_in,S=w.hold,E=w.bits,w.mode===12&&(w.back=-1);break}for(w.back=0;se=(_=w.lencode[S&(1<<w.lenbits)-1])>>>16&255,ue=65535&_,!((te=_>>>24)<=E);){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(se&&!(240&se)){for(ce=te,he=se,ge=ue;se=(_=w.lencode[ge+((S&(1<<ce+he)-1)>>ce)])>>>16&255,ue=65535&_,!(ce+(te=_>>>24)<=E);){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}S>>>=ce,E-=ce,w.back+=ce}if(S>>>=te,E-=te,w.back+=te,w.length=ue,se===0){w.mode=26;break}if(32&se){w.back=-1,w.mode=12;break}if(64&se){P.msg="invalid literal/length code",w.mode=30;break}w.extra=15&se,w.mode=22;case 22:if(w.extra){for(N=w.extra;E<N;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.length+=S&(1<<w.extra)-1,S>>>=w.extra,E-=w.extra,w.back+=w.extra}w.was=w.length,w.mode=23;case 23:for(;se=(_=w.distcode[S&(1<<w.distbits)-1])>>>16&255,ue=65535&_,!((te=_>>>24)<=E);){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(!(240&se)){for(ce=te,he=se,ge=ue;se=(_=w.distcode[ge+((S&(1<<ce+he)-1)>>ce)])>>>16&255,ue=65535&_,!(ce+(te=_>>>24)<=E);){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}S>>>=ce,E-=ce,w.back+=ce}if(S>>>=te,E-=te,w.back+=te,64&se){P.msg="invalid distance code",w.mode=30;break}w.offset=ue,w.extra=15&se,w.mode=24;case 24:if(w.extra){for(N=w.extra;E<N;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}w.offset+=S&(1<<w.extra)-1,S>>>=w.extra,E-=w.extra,w.back+=w.extra}if(w.offset>w.dmax){P.msg="invalid distance too far back",w.mode=30;break}w.mode=25;case 25:if(z===0)break e;if(W=H-z,w.offset>W){if((W=w.offset-W)>w.whave&&w.sane){P.msg="invalid distance too far back",w.mode=30;break}ie=W>w.wnext?(W-=w.wnext,w.wsize-W):w.wnext-W,W>w.length&&(W=w.length),re=w.window}else re=le,ie=Z-w.offset,W=w.length;for(z<W&&(W=z),z-=W,w.length-=W;le[Z++]=re[ie++],--W;);w.length===0&&(w.mode=21);break;case 26:if(z===0)break e;le[Z++]=w.length,z--,w.mode=21;break;case 27:if(w.wrap){for(;E<32;){if(F===0)break e;F--,S|=$[Q++]<<E,E+=8}if(H-=z,P.total_out+=H,w.total+=H,H&&(P.adler=w.check=w.flags?o(w.check,le,H,Z-H):s(w.check,le,H,Z-H)),H=z,(w.flags?S:u(S))!==w.check){P.msg="incorrect data check",w.mode=30;break}E=S=0}w.mode=28;case 28:if(w.wrap&&w.flags){for(;E<32;){if(F===0)break e;F--,S+=$[Q++]<<E,E+=8}if(S!==(4294967295&w.total)){P.msg="incorrect length check",w.mode=30;break}E=S=0}w.mode=29;case 29:U=1;break e;case 30:U=-3;break e;case 31:return-4;case 32:default:return m}return P.next_out=Z,P.avail_out=z,P.next_in=Q,P.avail_in=F,w.hold=S,w.bits=E,(w.wsize||H!==P.avail_out&&w.mode<30&&(w.mode<27||B!==4))&&ee(P,P.output,P.next_out,H-P.avail_out)?(w.mode=31,-4):(K-=P.avail_in,H-=P.avail_out,P.total_in+=K,P.total_out+=H,w.total+=H,w.wrap&&H&&(P.adler=w.check=w.flags?o(w.check,le,H,P.next_out-H):s(w.check,le,H,P.next_out-H)),P.data_type=w.bits+(w.last?64:0)+(w.mode===12?128:0)+(w.mode===20||w.mode===15?256:0),(K==0&&H===0||B===4)&&U===x&&(U=-5),U)},i.inflateEnd=function(P){if(!P||!P.state)return m;var B=P.state;return B.window&&(B.window=null),P.state=null,x},i.inflateGetHeader=function(P,B){var w;return P&&P.state&&2&(w=P.state).wrap?((w.head=B).done=!1,x):m},i.inflateSetDictionary=function(P,B){var w,$=B.length;return P&&P.state?(w=P.state).wrap!==0&&w.mode!==11?m:w.mode===11&&s(1,B,$,0)!==w.check?-3:ee(P,B,$,$)?(w.mode=31,-4):(w.havedict=1,x):m},i.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(r,n,i){var a=r("../utils/common"),s=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],o=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],c=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],f=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];n.exports=function(y,v,x,m,k,g,b,u){var d,h,j,C,T,R,M,I,D,ee=u.bits,P=0,B=0,w=0,$=0,le=0,Q=0,Z=0,F=0,z=0,S=0,E=null,K=0,H=new a.Buf16(16),W=new a.Buf16(16),ie=null,re=0;for(P=0;P<=15;P++)H[P]=0;for(B=0;B<m;B++)H[v[x+B]]++;for(le=ee,$=15;1<=$&&H[$]===0;$--);if($<le&&(le=$),$===0)return k[g++]=20971520,k[g++]=20971520,u.bits=1,0;for(w=1;w<$&&H[w]===0;w++);for(le<w&&(le=w),P=F=1;P<=15;P++)if(F<<=1,(F-=H[P])<0)return-1;if(0<F&&(y===0||$!==1))return-1;for(W[1]=0,P=1;P<15;P++)W[P+1]=W[P]+H[P];for(B=0;B<m;B++)v[x+B]!==0&&(b[W[v[x+B]]++]=B);if(R=y===0?(E=ie=b,19):y===1?(E=s,K-=257,ie=o,re-=257,256):(E=c,ie=f,-1),P=w,T=g,Z=B=S=0,j=-1,C=(z=1<<(Q=le))-1,y===1&&852<z||y===2&&592<z)return 1;for(;;){for(M=P-Z,D=b[B]<R?(I=0,b[B]):b[B]>R?(I=ie[re+b[B]],E[K+b[B]]):(I=96,0),d=1<<P-Z,w=h=1<<Q;k[T+(S>>Z)+(h-=d)]=M<<24|I<<16|D|0,h!==0;);for(d=1<<P-1;S&d;)d>>=1;if(d!==0?(S&=d-1,S+=d):S=0,B++,--H[P]==0){if(P===$)break;P=v[x+b[B]]}if(le<P&&(S&C)!==j){for(Z===0&&(Z=le),T+=w,F=1<<(Q=P-Z);Q+Z<$&&!((F-=H[Q+Z])<=0);)Q++,F<<=1;if(z+=1<<Q,y===1&&852<z||y===2&&592<z)return 1;k[j=S&C]=le<<24|Q<<16|T-g|0}}return S!==0&&(k[T+S]=P-Z<<24|64<<16|0),u.bits=le,0}},{"../utils/common":41}],51:[function(r,n,i){n.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(r,n,i){var a=r("../utils/common"),s=0,o=1;function c(_){for(var A=_.length;0<=--A;)_[A]=0}var f=0,y=29,v=256,x=v+1+y,m=30,k=19,g=2*x+1,b=15,u=16,d=7,h=256,j=16,C=17,T=18,R=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],M=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],I=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],D=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],ee=new Array(2*(x+2));c(ee);var P=new Array(2*m);c(P);var B=new Array(512);c(B);var w=new Array(256);c(w);var $=new Array(y);c($);var le,Q,Z,F=new Array(m);function z(_,A,V,J,L){this.static_tree=_,this.extra_bits=A,this.extra_base=V,this.elems=J,this.max_length=L,this.has_stree=_&&_.length}function S(_,A){this.dyn_tree=_,this.max_code=0,this.stat_desc=A}function E(_){return _<256?B[_]:B[256+(_>>>7)]}function K(_,A){_.pending_buf[_.pending++]=255&A,_.pending_buf[_.pending++]=A>>>8&255}function H(_,A,V){_.bi_valid>u-V?(_.bi_buf|=A<<_.bi_valid&65535,K(_,_.bi_buf),_.bi_buf=A>>u-_.bi_valid,_.bi_valid+=V-u):(_.bi_buf|=A<<_.bi_valid&65535,_.bi_valid+=V)}function W(_,A,V){H(_,V[2*A],V[2*A+1])}function ie(_,A){for(var V=0;V|=1&_,_>>>=1,V<<=1,0<--A;);return V>>>1}function re(_,A,V){var J,L,q=new Array(b+1),ne=0;for(J=1;J<=b;J++)q[J]=ne=ne+V[J-1]<<1;for(L=0;L<=A;L++){var X=_[2*L+1];X!==0&&(_[2*L]=ie(q[X]++,X))}}function te(_){var A;for(A=0;A<x;A++)_.dyn_ltree[2*A]=0;for(A=0;A<m;A++)_.dyn_dtree[2*A]=0;for(A=0;A<k;A++)_.bl_tree[2*A]=0;_.dyn_ltree[2*h]=1,_.opt_len=_.static_len=0,_.last_lit=_.matches=0}function se(_){8<_.bi_valid?K(_,_.bi_buf):0<_.bi_valid&&(_.pending_buf[_.pending++]=_.bi_buf),_.bi_buf=0,_.bi_valid=0}function ue(_,A,V,J){var L=2*A,q=2*V;return _[L]<_[q]||_[L]===_[q]&&J[A]<=J[V]}function ce(_,A,V){for(var J=_.heap[V],L=V<<1;L<=_.heap_len&&(L<_.heap_len&&ue(A,_.heap[L+1],_.heap[L],_.depth)&&L++,!ue(A,J,_.heap[L],_.depth));)_.heap[V]=_.heap[L],V=L,L<<=1;_.heap[V]=J}function he(_,A,V){var J,L,q,ne,X=0;if(_.last_lit!==0)for(;J=_.pending_buf[_.d_buf+2*X]<<8|_.pending_buf[_.d_buf+2*X+1],L=_.pending_buf[_.l_buf+X],X++,J===0?W(_,L,A):(W(_,(q=w[L])+v+1,A),(ne=R[q])!==0&&H(_,L-=$[q],ne),W(_,q=E(--J),V),(ne=M[q])!==0&&H(_,J-=F[q],ne)),X<_.last_lit;);W(_,h,A)}function ge(_,A){var V,J,L,q=A.dyn_tree,ne=A.stat_desc.static_tree,X=A.stat_desc.has_stree,oe=A.stat_desc.elems,ye=-1;for(_.heap_len=0,_.heap_max=g,V=0;V<oe;V++)q[2*V]!==0?(_.heap[++_.heap_len]=ye=V,_.depth[V]=0):q[2*V+1]=0;for(;_.heap_len<2;)q[2*(L=_.heap[++_.heap_len]=ye<2?++ye:0)]=1,_.depth[L]=0,_.opt_len--,X&&(_.static_len-=ne[2*L+1]);for(A.max_code=ye,V=_.heap_len>>1;1<=V;V--)ce(_,q,V);for(L=oe;V=_.heap[1],_.heap[1]=_.heap[_.heap_len--],ce(_,q,1),J=_.heap[1],_.heap[--_.heap_max]=V,_.heap[--_.heap_max]=J,q[2*L]=q[2*V]+q[2*J],_.depth[L]=(_.depth[V]>=_.depth[J]?_.depth[V]:_.depth[J])+1,q[2*V+1]=q[2*J+1]=L,_.heap[1]=L++,ce(_,q,1),2<=_.heap_len;);_.heap[--_.heap_max]=_.heap[1],function(pe,He){var Dt,Ke,lr,Se,si,Ma,_t=He.dyn_tree,co=He.max_code,jf=He.stat_desc.static_tree,_f=He.stat_desc.has_stree,Cf=He.stat_desc.extra_bits,uo=He.stat_desc.extra_base,dn=He.stat_desc.max_length,li=0;for(Se=0;Se<=b;Se++)pe.bl_count[Se]=0;for(_t[2*pe.heap[pe.heap_max]+1]=0,Dt=pe.heap_max+1;Dt<g;Dt++)dn<(Se=_t[2*_t[2*(Ke=pe.heap[Dt])+1]+1]+1)&&(Se=dn,li++),_t[2*Ke+1]=Se,co<Ke||(pe.bl_count[Se]++,si=0,uo<=Ke&&(si=Cf[Ke-uo]),Ma=_t[2*Ke],pe.opt_len+=Ma*(Se+si),_f&&(pe.static_len+=Ma*(jf[2*Ke+1]+si)));if(li!==0){do{for(Se=dn-1;pe.bl_count[Se]===0;)Se--;pe.bl_count[Se]--,pe.bl_count[Se+1]+=2,pe.bl_count[dn]--,li-=2}while(0<li);for(Se=dn;Se!==0;Se--)for(Ke=pe.bl_count[Se];Ke!==0;)co<(lr=pe.heap[--Dt])||(_t[2*lr+1]!==Se&&(pe.opt_len+=(Se-_t[2*lr+1])*_t[2*lr],_t[2*lr+1]=Se),Ke--)}}(_,A),re(q,ye,_.bl_count)}function p(_,A,V){var J,L,q=-1,ne=A[1],X=0,oe=7,ye=4;for(ne===0&&(oe=138,ye=3),A[2*(V+1)+1]=65535,J=0;J<=V;J++)L=ne,ne=A[2*(J+1)+1],++X<oe&&L===ne||(X<ye?_.bl_tree[2*L]+=X:L!==0?(L!==q&&_.bl_tree[2*L]++,_.bl_tree[2*j]++):X<=10?_.bl_tree[2*C]++:_.bl_tree[2*T]++,q=L,ye=(X=0)===ne?(oe=138,3):L===ne?(oe=6,3):(oe=7,4))}function U(_,A,V){var J,L,q=-1,ne=A[1],X=0,oe=7,ye=4;for(ne===0&&(oe=138,ye=3),J=0;J<=V;J++)if(L=ne,ne=A[2*(J+1)+1],!(++X<oe&&L===ne)){if(X<ye)for(;W(_,L,_.bl_tree),--X!=0;);else L!==0?(L!==q&&(W(_,L,_.bl_tree),X--),W(_,j,_.bl_tree),H(_,X-3,2)):X<=10?(W(_,C,_.bl_tree),H(_,X-3,3)):(W(_,T,_.bl_tree),H(_,X-11,7));q=L,ye=(X=0)===ne?(oe=138,3):L===ne?(oe=6,3):(oe=7,4)}}c(F);var O=!1;function N(_,A,V,J){H(_,(f<<1)+(J?1:0),3),function(L,q,ne,X){se(L),K(L,ne),K(L,~ne),a.arraySet(L.pending_buf,L.window,q,ne,L.pending),L.pending+=ne}(_,A,V)}i._tr_init=function(_){O||(function(){var A,V,J,L,q,ne=new Array(b+1);for(L=J=0;L<y-1;L++)for($[L]=J,A=0;A<1<<R[L];A++)w[J++]=L;for(w[J-1]=L,L=q=0;L<16;L++)for(F[L]=q,A=0;A<1<<M[L];A++)B[q++]=L;for(q>>=7;L<m;L++)for(F[L]=q<<7,A=0;A<1<<M[L]-7;A++)B[256+q++]=L;for(V=0;V<=b;V++)ne[V]=0;for(A=0;A<=143;)ee[2*A+1]=8,A++,ne[8]++;for(;A<=255;)ee[2*A+1]=9,A++,ne[9]++;for(;A<=279;)ee[2*A+1]=7,A++,ne[7]++;for(;A<=287;)ee[2*A+1]=8,A++,ne[8]++;for(re(ee,x+1,ne),A=0;A<m;A++)P[2*A+1]=5,P[2*A]=ie(A,5);le=new z(ee,R,v+1,x,b),Q=new z(P,M,0,m,b),Z=new z(new Array(0),I,0,k,d)}(),O=!0),_.l_desc=new S(_.dyn_ltree,le),_.d_desc=new S(_.dyn_dtree,Q),_.bl_desc=new S(_.bl_tree,Z),_.bi_buf=0,_.bi_valid=0,te(_)},i._tr_stored_block=N,i._tr_flush_block=function(_,A,V,J){var L,q,ne=0;0<_.level?(_.strm.data_type===2&&(_.strm.data_type=function(X){var oe,ye=4093624447;for(oe=0;oe<=31;oe++,ye>>>=1)if(1&ye&&X.dyn_ltree[2*oe]!==0)return s;if(X.dyn_ltree[18]!==0||X.dyn_ltree[20]!==0||X.dyn_ltree[26]!==0)return o;for(oe=32;oe<v;oe++)if(X.dyn_ltree[2*oe]!==0)return o;return s}(_)),ge(_,_.l_desc),ge(_,_.d_desc),ne=function(X){var oe;for(p(X,X.dyn_ltree,X.l_desc.max_code),p(X,X.dyn_dtree,X.d_desc.max_code),ge(X,X.bl_desc),oe=k-1;3<=oe&&X.bl_tree[2*D[oe]+1]===0;oe--);return X.opt_len+=3*(oe+1)+5+5+4,oe}(_),L=_.opt_len+3+7>>>3,(q=_.static_len+3+7>>>3)<=L&&(L=q)):L=q=V+5,V+4<=L&&A!==-1?N(_,A,V,J):_.strategy===4||q===L?(H(_,2+(J?1:0),3),he(_,ee,P)):(H(_,4+(J?1:0),3),function(X,oe,ye,pe){var He;for(H(X,oe-257,5),H(X,ye-1,5),H(X,pe-4,4),He=0;He<pe;He++)H(X,X.bl_tree[2*D[He]+1],3);U(X,X.dyn_ltree,oe-1),U(X,X.dyn_dtree,ye-1)}(_,_.l_desc.max_code+1,_.d_desc.max_code+1,ne+1),he(_,_.dyn_ltree,_.dyn_dtree)),te(_),J&&se(_)},i._tr_tally=function(_,A,V){return _.pending_buf[_.d_buf+2*_.last_lit]=A>>>8&255,_.pending_buf[_.d_buf+2*_.last_lit+1]=255&A,_.pending_buf[_.l_buf+_.last_lit]=255&V,_.last_lit++,A===0?_.dyn_ltree[2*V]++:(_.matches++,A--,_.dyn_ltree[2*(w[V]+v+1)]++,_.dyn_dtree[2*E(A)]++),_.last_lit===_.lit_bufsize-1},i._tr_align=function(_){H(_,2,3),W(_,h,ee),function(A){A.bi_valid===16?(K(A,A.bi_buf),A.bi_buf=0,A.bi_valid=0):8<=A.bi_valid&&(A.pending_buf[A.pending++]=255&A.bi_buf,A.bi_buf>>=8,A.bi_valid-=8)}(_)}},{"../utils/common":41}],53:[function(r,n,i){n.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(r,n,i){(function(a){(function(s,o){if(!s.setImmediate){var c,f,y,v,x=1,m={},k=!1,g=s.document,b=Object.getPrototypeOf&&Object.getPrototypeOf(s);b=b&&b.setTimeout?b:s,c={}.toString.call(s.process)==="[object process]"?function(j){process.nextTick(function(){d(j)})}:function(){if(s.postMessage&&!s.importScripts){var j=!0,C=s.onmessage;return s.onmessage=function(){j=!1},s.postMessage("","*"),s.onmessage=C,j}}()?(v="setImmediate$"+Math.random()+"$",s.addEventListener?s.addEventListener("message",h,!1):s.attachEvent("onmessage",h),function(j){s.postMessage(v+j,"*")}):s.MessageChannel?((y=new MessageChannel).port1.onmessage=function(j){d(j.data)},function(j){y.port2.postMessage(j)}):g&&"onreadystatechange"in g.createElement("script")?(f=g.documentElement,function(j){var C=g.createElement("script");C.onreadystatechange=function(){d(j),C.onreadystatechange=null,f.removeChild(C),C=null},f.appendChild(C)}):function(j){setTimeout(d,0,j)},b.setImmediate=function(j){typeof j!="function"&&(j=new Function(""+j));for(var C=new Array(arguments.length-1),T=0;T<C.length;T++)C[T]=arguments[T+1];var R={callback:j,args:C};return m[x]=R,c(x),x++},b.clearImmediate=u}function u(j){delete m[j]}function d(j){if(k)setTimeout(d,0,j);else{var C=m[j];if(C){k=!0;try{(function(T){var R=T.callback,M=T.args;switch(M.length){case 0:R();break;case 1:R(M[0]);break;case 2:R(M[0],M[1]);break;case 3:R(M[0],M[1],M[2]);break;default:R.apply(o,M)}})(C)}finally{u(j),k=!1}}}}function h(j){j.source===s&&typeof j.data=="string"&&j.data.indexOf(v)===0&&d(+j.data.slice(v.length))}})(typeof self>"u"?a===void 0?this:a:self)}).call(this,typeof oi<"u"?oi:typeof self<"u"?self:typeof window<"u"?window:{})},{}]},{},[10])(10)})})(pf);var ug=pf.exports;const dg=Dc(ug);async function fg(e){if(!e)return"";const t=(e.name||"").toLowerCase(),r=(e.type||"").toLowerCase();if(t.endsWith(".txt")||r.startsWith("text/"))try{const n=await e.text();return dr(n)}catch(n){console.warn("Direct text read failed, falling back:",n)}if(t.endsWith(".docx")||t.endsWith(".docm")||r.includes("wordprocessingml")||r.includes("officedocument"))try{const n=await Pc(e);if(n&&n.trim().length>10)return dr(n)}catch(n){console.warn("DOCX unzipping error:",n)}if(t.endsWith(".pdf")||r.includes("pdf"))try{const n=await Rc(e);if(n&&n.trim().length>10)return dr(n)}catch(n){console.warn("PDF stream extraction error:",n)}try{const n=await Pc(e);if(n&&n.trim().length>20)return dr(n)}catch{}try{const n=await Rc(e);if(n&&n.trim().length>20)return dr(n)}catch{}try{const n=await e.text();return dr(hf(n))}catch{return""}}async function Pc(e){const t=new dg;let r;if(e instanceof ArrayBuffer||e instanceof Uint8Array)r=await t.loadAsync(e);else if(e&&typeof e.arrayBuffer=="function"){const o=await e.arrayBuffer();r=await t.loadAsync(o)}else r=await t.loadAsync(e);const n=[],i=Object.keys(r.files).filter(o=>o.startsWith("word/header")&&o.endsWith(".xml"));for(const o of i){const c=await r.files[o].async("text"),f=cs(c);f.trim()&&n.push(f.trim())}const a=r.file("word/document.xml");if(a){const o=await a.async("text"),c=cs(o);c.trim()&&n.push(c.trim())}const s=Object.keys(r.files).filter(o=>(o.startsWith("word/footer")||o.startsWith("word/footnotes"))&&o.endsWith(".xml"));for(const o of s){const c=await r.files[o].async("text"),f=cs(c);f.trim()&&n.push(f.trim())}return n.join(`

`)}function cs(e){if(!e)return"";if(typeof DOMParser<"u")try{const r=new DOMParser().parseFromString(e,"text/xml");if(r.getElementsByTagName("parsererror").length===0){const i=r.getElementsByTagName("w:p"),a=[];for(let s=0;s<i.length;s++){const c=i[s].getElementsByTagName("w:t");let f="";for(let y=0;y<c.length;y++)f+=c[y].textContent;f.trim()&&a.push(f.trim())}if(a.length>0)return a.join(`
`)}}catch(t){console.warn("DOMParser failed on Word XML, falling back to regex parser:",t)}return e.replace(/<\/w:p>/gi,`
`).replace(/<\/w:tr>/gi,`
`).replace(/<\/w:tc>/gi," | ").replace(/<w:tab[^>]*\/>/gi,"	").replace(/<w:br[^>]*\/>/gi,`
`).replace(/<w:cr[^>]*\/>/gi,`
`).replace(/<w:t[^>]*>([\s\S]*?)<\/w:t>/gi,"$1").replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/\n\s*\n+/g,`
`).trim()}async function Rc(e){try{const t=await e.arrayBuffer(),r=new Uint8Array(t),i=new TextDecoder("latin1").decode(r);let a=[];const s=/\(([^)]+)\)\s*Tj/g;let o;for(;(o=s.exec(i))!==null;){const y=Tc(o[1]);y.trim()&&a.push(y)}const c=/\[([^\]]+)\]\s*TJ/g;for(;(o=c.exec(i))!==null;){const v=o[1].match(/\(([^)]+)\)/g);if(v){const x=v.map(m=>Tc(m.slice(1,-1))).join("");x.trim()&&a.push(x)}}let f=a.join(" ");if(f.trim().length<50){const y=hf(i);y.length>f.length&&(f=y)}return dr(f)}catch(t){return console.warn("PDF parsing error:",t),""}}function Tc(e){return e.replace(/\\n/g,`
`).replace(/\\r/g,"\r").replace(/\\t/g,"	").replace(/\\\(/g,"(").replace(/\\\)/g,")").replace(/\\\\/g,"\\").replace(/\\([0-7]{1,3})/g,(t,r)=>String.fromCharCode(parseInt(r,8)))}function hf(e){const t=e.match(/[A-Za-z0-9+#./@_-]{2,}/g)||[],r=new Set(["obj","endobj","stream","endstream","xref","trailer","startxref","flatedecode","type","pages","font","encoding","catalog","parent","mediabox","resources","btest","length","filter","root","size"]);return t.filter(i=>!r.has(i.toLowerCase())&&i.length<35).join(" ")}function dr(e){return e?e.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g," ").replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,`

`).trim():""}const mf=G.createContext(null),Pr="career_sync_ai_state_v1";function pg({children:e}){const[t,r]=G.useState(()=>{const u=localStorage.getItem(Pr);if(u)try{return JSON.parse(u).activeResume||Rr[0]}catch(d){console.error("Error parsing stored resume state:",d)}return Rr[0]}),[n,i]=G.useState(()=>{const u=localStorage.getItem(Pr);if(u)try{return JSON.parse(u).uploadedFile||{name:"Alex_Morgan_Frontend_Resume.pdf",size:145200,type:"application/pdf"}}catch{}return{name:"Alex_Morgan_Frontend_Resume.pdf",size:145200,type:"application/pdf"}}),[a,s]=G.useState(()=>{const u=localStorage.getItem(Pr);if(u)try{const d=JSON.parse(u);if(d.analysisResult)return d.analysisResult}catch{}return os(Rr[0])}),[o,c]=G.useState(!1),[f,y]=G.useState(()=>{const u=localStorage.getItem(Pr);if(u)try{return JSON.parse(u).savedJobs||["job-1"]}catch{}return["job-1"]}),[v,x]=G.useState(()=>{const u=localStorage.getItem(Pr);if(u)try{return JSON.parse(u).completedTasks||["sugg-4"]}catch{}return["sugg-4"]});G.useEffect(()=>{try{const u={activeResume:t,uploadedFile:n,analysisResult:a,savedJobs:f,completedTasks:v};localStorage.setItem(Pr,JSON.stringify(u))}catch(u){console.warn("Could not persist to localStorage:",u)}},[t,n,a,f,v]);const m=u=>{const d=Rr.find(j=>j.id===u)||Rr[0];r(d),i({name:`${d.name.replace(/\s+/g,"_")}_Resume.pdf`,size:132e3+Math.floor(Math.random()*4e4),type:"application/pdf",isPreset:!0});const h=os(d);return s(h),h},k=async(u,d=null)=>{c(!0),i({name:u.name,size:u.size,type:u.type||"application/pdf",lastModified:u.lastModified}),await new Promise(C=>setTimeout(C,800));let h=d;!h&&u instanceof File&&(h=await fg(u));const j=os(h&&h.trim().length>0?h:u.name);return j&&!j.insufficientText&&r({id:`custom-${Date.now()}`,role:j.detectedRole,name:j.candidateName,title:j.candidateTitle,skills:j.existingSkills,summary:j.summary}),s(j),c(!1),j},g=u=>{y(d=>d.includes(u)?d.filter(h=>h!==u):[...d,u])},b=u=>{x(d=>d.includes(u)?d.filter(h=>h!==u):[...d,u])};return l.jsx(mf.Provider,{value:{activeResume:t,uploadedFile:n,analysisResult:a,isAnalyzing:o,savedJobs:f,completedTasks:v,loadPreset:m,processUploadedResume:k,toggleSaveJob:g,toggleTask:b,userSkills:(a==null?void 0:a.existingSkills)||(t==null?void 0:t.skills)||[]},children:e})}function Er(){const e=G.useContext(mf);if(!e)throw new Error("useResume must be used within a ResumeProvider");return e}/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hg=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),gf=(...e)=>e.filter((t,r,n)=>!!t&&n.indexOf(t)===r).join(" ");/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var mg={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=G.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:n,className:i="",children:a,iconNode:s,...o},c)=>G.createElement("svg",{ref:c,...mg,width:t,height:t,stroke:e,strokeWidth:n?Number(r)*24/Number(t):r,className:gf("lucide",i),...o},[...s.map(([f,y])=>G.createElement(f,y)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=(e,t)=>{const r=G.forwardRef(({className:n,...i},a)=>G.createElement(gg,{ref:a,iconNode:t,className:gf(`lucide-${hg(e)}`,n),...i}));return r.displayName=`${e}`,r};/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sr=de("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vg=de("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=de("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=de("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vf=de("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=de("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const an=de("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ol=de("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kg=de("ChartNoAxesColumn",[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ao=de("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fi=de("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ta=de("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mn=de("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yf=de("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ac=de("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cl=de("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=de("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=de("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xf=de("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=de("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jg=de("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _g=de("FileCheck",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=de("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wf=de("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const so=de("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cg=de("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=de("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eg=de("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zg=de("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kf=de("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pg=de("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bf=de("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const We=de("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rg=de("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sf=de("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=de("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=de("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lo=de("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=de("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);function Mg(){const[e,t]=G.useState(!1),{analysisResult:r,activeResume:n}=Er(),i=un(),a=[{name:"Home",path:"/",icon:We},{name:"Upload Resume",path:"/upload",icon:Rt},{name:"Resume Analysis",path:"/analysis",icon:ol,badge:r?`${r.atsScore}/100`:null},{name:"Recommended Jobs",path:"/jobs",icon:an},{name:"Career Insights",path:"/insights",icon:cl}];return l.jsxs("header",{className:"navbar-container",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"navbar-content",children:[l.jsxs(Te,{to:"/",className:"brand-logo",onClick:()=>t(!1),children:[l.jsx("div",{className:"brand-icon-wrapper",children:l.jsx(We,{className:"brand-icon",size:22})}),l.jsxs("div",{className:"brand-text-wrapper",children:[l.jsxs("span",{className:"brand-title",children:["Career Sync ",l.jsx("span",{className:"brand-accent",children:"AI"})]}),l.jsx("span",{className:"brand-subtitle",children:"Smart Career Navigator"})]})]}),l.jsx("nav",{className:"desktop-nav",children:a.map(s=>{const o=s.icon;return l.jsxs(Ec,{to:s.path,className:({isActive:c})=>`nav-link ${c?"active":""}`,children:[l.jsx(o,{size:16}),l.jsx("span",{children:s.name}),s.badge&&l.jsx("span",{className:"nav-score-badge",children:s.badge})]},s.path)})}),l.jsxs("div",{className:"navbar-actions",children:[l.jsxs("button",{onClick:()=>i("/upload"),className:"btn btn-primary btn-sm navbar-upload-btn",children:[l.jsx(Rt,{size:14}),l.jsx("span",{children:"Analyse Resume"})]}),l.jsx("button",{className:"mobile-menu-toggle",onClick:()=>t(!e),"aria-label":"Toggle Navigation Menu",children:e?l.jsx(lo,{size:24}):l.jsx(Eg,{size:24})})]})]}),e&&l.jsxs("div",{className:"mobile-nav-dropdown glass-card",children:[a.map(s=>{const o=s.icon;return l.jsxs(Ec,{to:s.path,className:({isActive:c})=>`mobile-nav-link ${c?"active":""}`,onClick:()=>t(!1),children:[l.jsxs("div",{className:"mobile-nav-link-left",children:[l.jsx(o,{size:18}),l.jsx("span",{children:s.name})]}),s.badge&&l.jsx("span",{className:"nav-score-badge",children:s.badge})]},s.path)}),l.jsx("div",{className:"mobile-menu-footer",children:l.jsxs("button",{onClick:()=>{t(!1),i("/upload")},className:"btn btn-primary btn-sm",style:{width:"100%"},children:[l.jsx(Rt,{size:14}),l.jsx("span",{children:"Upload New Resume"})]})})]})]}),l.jsx("style",{children:`
        .navbar-container {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(11, 15, 25, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid var(--border-subtle);
          padding: 0.85rem 0;
        }

        .navbar-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--text-light);
          text-decoration: none;
        }

        .brand-icon-wrapper {
          width: 38px;
          height: 38px;
          border-radius: var(--radius-md);
          background: var(--gradient-brand);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }

        .brand-text-wrapper {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          line-height: 1.1;
        }

        .brand-accent {
          background: var(--gradient-brand);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-subtitle {
          font-size: 0.68rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-weight: 600;
        }

        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.85rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          border-radius: var(--radius-md);
          transition: all 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.05);
        }

        .nav-link.active {
          color: #ffffff;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .nav-score-badge {
          background: var(--gradient-brand);
          color: #fff;
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-full);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          padding: 0.4rem;
        }

        .mobile-nav-dropdown {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-top: 0.75rem;
          padding: 1rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-size: 0.95rem;
          font-weight: 500;
        }

        .mobile-nav-link-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mobile-nav-link.active {
          background: rgba(99, 102, 241, 0.15);
          color: #ffffff;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .mobile-menu-footer {
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-subtle);
        }

        @media (max-width: 900px) {
          .desktop-nav {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
          .navbar-upload-btn {
            display: none;
          }
        }
      `})]})}function Lg(){return l.jsxs("footer",{className:"footer-container",children:[l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"footer-grid",children:[l.jsxs("div",{className:"footer-brand-col",children:[l.jsxs(Te,{to:"/",className:"brand-logo mb-3",children:[l.jsx("div",{className:"brand-icon-wrapper",children:l.jsx(We,{size:20})}),l.jsxs("span",{className:"brand-title",children:["Career Sync ",l.jsx("span",{className:"brand-accent",children:"AI"})]})]}),l.jsx("p",{className:"footer-tagline",children:"Empowering engineers and professionals with AI-driven ATS resume optimization, deterministic skill-gap detection, and intelligent job matching."}),l.jsxs("div",{className:"footer-badge-list",children:[l.jsxs("span",{className:"badge badge-indigo",children:[l.jsx(Aa,{size:12})," Local AI Engine"]}),l.jsxs("span",{className:"badge badge-emerald",children:[l.jsx(bf,{size:12})," 100% Privacy First"]})]})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h4",{className:"footer-heading",children:"Platform Modules"}),l.jsxs("ul",{className:"footer-links",children:[l.jsx("li",{children:l.jsx(Te,{to:"/upload",children:"Resume Upload & Parser"})}),l.jsx("li",{children:l.jsx(Te,{to:"/analysis",children:"ATS Score & Weak Word Fixer"})}),l.jsx("li",{children:l.jsx(Te,{to:"/jobs",children:"Skill-Matched Job Board"})}),l.jsx("li",{children:l.jsx(Te,{to:"/insights",children:"Career Growth Roadmap"})})]})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h4",{className:"footer-heading",children:"Key Features"}),l.jsxs("ul",{className:"footer-links",children:[l.jsx("li",{children:l.jsx("span",{children:"Real-time ATS Score Gauge"})}),l.jsx("li",{children:l.jsx("span",{children:"Action Verb Enhancer"})}),l.jsx("li",{children:l.jsx("span",{children:"Deterministic Match % Math"})}),l.jsx("li",{children:l.jsx("span",{children:"Skill Gap Identification"})})]})]}),l.jsxs("div",{className:"footer-col",children:[l.jsx("h4",{className:"footer-heading",children:"Target Roles"}),l.jsxs("ul",{className:"footer-links",children:[l.jsx("li",{children:l.jsx("span",{children:"Frontend & UI/UX Engineers"})}),l.jsx("li",{children:l.jsx("span",{children:"Full Stack & Backend Developers"})}),l.jsx("li",{children:l.jsx("span",{children:"Data Scientists & AI Engineers"})}),l.jsx("li",{children:l.jsx("span",{children:"Product & Engineering Managers"})})]})]})]}),l.jsxs("div",{className:"footer-bottom",children:[l.jsxs("p",{className:"copyright-text",children:["© ",new Date().getFullYear()," Career Sync AI. Designed for high-impact career navigation."]}),l.jsxs("div",{className:"footer-status-pill",children:[l.jsx("span",{className:"status-dot"}),l.jsx("span",{children:"All Systems Operational (MVP v1.0)"})]})]})]}),l.jsx("style",{children:`
        .footer-container {
          background: rgba(7, 10, 19, 0.95);
          border-top: 1px solid var(--border-subtle);
          padding: 3.5rem 0 2rem;
          margin-top: auto;
          position: relative;
          z-index: 10;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .footer-tagline {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 340px;
        }

        .footer-badge-list {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .footer-heading {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-light);
          margin-bottom: 1rem;
          letter-spacing: -0.01em;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .footer-links li a,
        .footer-links li span {
          font-size: 0.85rem;
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }

        .footer-links li a:hover {
          color: var(--accent-indigo-light);
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright-text {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .footer-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.3rem 0.75rem;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          color: #a7f3d0;
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--accent-emerald);
          box-shadow: 0 0 8px var(--accent-emerald);
        }

        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function Mc(){return un(),l.jsxs("div",{className:"home-clean-page",children:[l.jsx("section",{className:"clean-hero-section",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"clean-hero-content text-center",children:[l.jsxs("div",{className:"hero-pill-badge",children:[l.jsx(We,{size:14,className:"text-indigo"}),l.jsx("span",{children:"AI-Powered Career Intelligence"})]}),l.jsxs("h1",{className:"clean-hero-title",children:["Your Resume. Your Score. ",l.jsx("span",{className:"text-gradient",children:"Your Next Job."})]}),l.jsx("p",{className:"clean-hero-sub",children:"Career Sync AI analyzes your resume, identifies what to improve, and helps you discover relevant job opportunities."}),l.jsxs("div",{className:"hero-action-buttons",children:[l.jsxs(Te,{to:"/upload",className:"btn btn-primary btn-lg pulse-glow",children:[l.jsx(Rt,{size:18}),l.jsx("span",{children:"Upload My Resume"})]}),l.jsxs(Te,{to:"/upload",className:"btn btn-secondary btn-lg",children:[l.jsx(We,{size:18,className:"text-indigo"}),l.jsx("span",{children:"Try Demo"})]})]}),l.jsxs("div",{className:"trust-info-line",children:[l.jsx("span",{children:"Resume Analysis"}),l.jsx("span",{className:"dot-sep",children:"•"}),l.jsx("span",{children:"ATS Insights"}),l.jsx("span",{className:"dot-sep",children:"•"}),l.jsx("span",{children:"Smart Job Matching"})]})]})})}),l.jsx("section",{className:"workflow-visual-section",children:l.jsx("div",{className:"container",children:l.jsx("div",{className:"workflow-visual-card glass-card",children:l.jsxs("div",{className:"workflow-steps-horizontal",children:[l.jsxs("div",{className:"workflow-node",children:[l.jsx("div",{className:"node-icon-box",children:l.jsx(fa,{size:22,className:"text-indigo"})}),l.jsxs("div",{className:"node-text",children:[l.jsx("span",{className:"node-title",children:"Resume"}),l.jsx("span",{className:"node-desc",children:"Upload PDF / DOCX"})]})]}),l.jsxs("div",{className:"workflow-connector",children:[l.jsx("div",{className:"connector-line"}),l.jsx(Fi,{size:18,className:"connector-arrow"})]}),l.jsxs("div",{className:"workflow-node",children:[l.jsx("div",{className:"node-icon-box",children:l.jsx(Aa,{size:22,className:"text-cyan"})}),l.jsxs("div",{className:"node-text",children:[l.jsx("span",{className:"node-title",children:"AI Analysis"}),l.jsx("span",{className:"node-desc",children:"Parser & Action Verbs"})]})]}),l.jsxs("div",{className:"workflow-connector",children:[l.jsx("div",{className:"connector-line"}),l.jsx(Fi,{size:18,className:"connector-arrow"})]}),l.jsxs("div",{className:"workflow-node",children:[l.jsx("div",{className:"node-icon-box",children:l.jsx(ol,{size:22,className:"text-emerald"})}),l.jsxs("div",{className:"node-text",children:[l.jsx("span",{className:"node-title",children:"ATS Score"}),l.jsx("span",{className:"node-desc",children:"Diagnostics & Gaps"})]})]}),l.jsxs("div",{className:"workflow-connector",children:[l.jsx("div",{className:"connector-line"}),l.jsx(Fi,{size:18,className:"connector-arrow"})]}),l.jsxs("div",{className:"workflow-node",children:[l.jsx("div",{className:"node-icon-box",children:l.jsx(an,{size:22,className:"text-violet"})}),l.jsxs("div",{className:"node-text",children:[l.jsx("span",{className:"node-title",children:"Job Matching"}),l.jsx("span",{className:"node-desc",children:"Exact Skill Math %"})]})]})]})})})}),l.jsx("section",{className:"clean-features-section",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"grid-3",children:[l.jsxs("div",{className:"clean-feature-card glass-card",children:[l.jsx("div",{className:"feature-icon-wrapper bg-indigo-subtle",children:l.jsx(ol,{size:24,className:"text-indigo"})}),l.jsx("h3",{className:"feature-heading",children:"ATS Resume Analysis"}),l.jsx("p",{className:"feature-body",children:"Get an estimated ATS score and identify resume structure, keyword and content issues."})]}),l.jsxs("div",{className:"clean-feature-card glass-card",children:[l.jsx("div",{className:"feature-icon-wrapper bg-amber-subtle",children:l.jsx(Ag,{size:24,className:"text-amber"})}),l.jsx("h3",{className:"feature-heading",children:"Smart Resume Improvements"}),l.jsx("p",{className:"feature-body",children:"Find weak phrases, better professional alternatives, missing keywords and recommended skills."})]}),l.jsxs("div",{className:"clean-feature-card glass-card",children:[l.jsx("div",{className:"feature-icon-wrapper bg-emerald-subtle",children:l.jsx(an,{size:24,className:"text-emerald"})}),l.jsx("h3",{className:"feature-heading",children:"Personalized Job Matching"}),l.jsx("p",{className:"feature-body",children:"Discover relevant job opportunities based on your resume skills and career interests."})]})]})})}),l.jsx("section",{className:"clean-how-section",children:l.jsxs("div",{className:"container",children:[l.jsxs("div",{className:"clean-section-header text-center",children:[l.jsx("span",{className:"badge badge-indigo mb-2",children:"How It Works"}),l.jsx("h2",{className:"clean-section-title",children:"Three Steps to Career Advancement"})]}),l.jsxs("div",{className:"grid-3 mt-4",children:[l.jsxs("div",{className:"how-step-card glass-card",children:[l.jsx("div",{className:"step-num-badge",children:"01"}),l.jsx("h4",{className:"how-step-title",children:"Upload Resume"}),l.jsx("p",{className:"how-step-desc",children:"Upload your resume and let Career Sync AI analyse it."})]}),l.jsxs("div",{className:"how-step-card glass-card",children:[l.jsx("div",{className:"step-num-badge",children:"02"}),l.jsx("h4",{className:"how-step-title",children:"Improve Your Resume"}),l.jsx("p",{className:"how-step-desc",children:"Get ATS insights, keyword recommendations and better wording suggestions."})]}),l.jsxs("div",{className:"how-step-card glass-card",children:[l.jsx("div",{className:"step-num-badge",children:"03"}),l.jsx("h4",{className:"how-step-title",children:"Discover & Apply"}),l.jsx("p",{className:"how-step-desc",children:"Find matching job opportunities and apply through the original external job source."})]})]})]})}),l.jsx("section",{className:"clean-cta-section",children:l.jsx("div",{className:"container",children:l.jsxs("div",{className:"clean-cta-card glass-card text-center",children:[l.jsx("h2",{className:"cta-headline",children:"Ready to improve your resume?"}),l.jsx("p",{className:"cta-subheading",children:"Upload your resume and discover what you can improve."}),l.jsx("div",{className:"cta-btn-wrap",children:l.jsxs(Te,{to:"/upload",className:"btn btn-primary btn-lg pulse-glow",children:[l.jsx(Rt,{size:18}),l.jsx("span",{children:"Analyse My Resume"}),l.jsx(Sr,{size:16})]})})]})})}),l.jsx("style",{children:`
        .home-clean-page {
          display: flex;
          flex-direction: column;
          gap: 4.5rem;
          padding: 2.5rem 0 4rem;
        }

        /* Hero Section */
        .clean-hero-section {
          padding: 3rem 0 1rem;
        }

        .clean-hero-content {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }

        .hero-pill-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.3);
          color: #c7d2fe;
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.35rem 0.9rem;
          border-radius: var(--radius-full);
        }

        .clean-hero-title {
          font-size: 3.4rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.03em;
          color: #ffffff;
        }

        .clean-hero-sub {
          font-size: 1.15rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 640px;
        }

        .hero-action-buttons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-top: 0.5rem;
        }

        .trust-info-line {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          margin-top: 0.5rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .dot-sep {
          color: rgba(255, 255, 255, 0.2);
        }

        /* Workflow Visual Card */
        .workflow-visual-section {
          padding: 0;
        }

        .workflow-visual-card {
          max-width: 960px;
          margin: 0 auto;
          padding: 2.25rem 2rem;
          background: linear-gradient(180deg, rgba(26, 34, 52, 0.5) 0%, rgba(17, 24, 39, 0.8) 100%);
          border-color: rgba(99, 102, 241, 0.25);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4), 0 0 25px rgba(99, 102, 241, 0.1);
        }

        .workflow-steps-horizontal {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .workflow-node {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          flex: 1;
        }

        .node-icon-box {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .node-text {
          display: flex;
          flex-direction: column;
        }

        .node-title {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
        }

        .node-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .workflow-connector {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: rgba(99, 102, 241, 0.5);
          flex-shrink: 0;
          padding: 0 0.5rem;
        }

        .connector-line {
          width: 24px;
          height: 2px;
          background: linear-gradient(90deg, rgba(99, 102, 241, 0.2), rgba(99, 102, 241, 0.7));
        }

        .connector-arrow {
          margin-left: -4px;
        }

        /* Feature Cards */
        .clean-features-section {
          padding: 0;
        }

        .clean-feature-card {
          padding: 2.25rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          height: 100%;
        }

        .feature-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bg-indigo-subtle {
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
        }

        .bg-amber-subtle {
          background: rgba(245, 158, 11, 0.12);
          border: 1px solid rgba(245, 158, 11, 0.25);
        }

        .bg-emerald-subtle {
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .feature-heading {
          font-size: 1.15rem;
          color: #ffffff;
          font-weight: 700;
        }

        .feature-body {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* How It Works */
        .clean-section-header {
          margin-bottom: 2rem;
        }

        .clean-section-title {
          font-size: 2rem;
          color: #ffffff;
        }

        .how-step-card {
          padding: 2rem 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          height: 100%;
          position: relative;
        }

        .step-num-badge {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--accent-indigo-light);
          background: rgba(99, 102, 241, 0.1);
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-sm);
          width: fit-content;
        }

        .how-step-title {
          font-size: 1.15rem;
          color: #ffffff;
          font-weight: 700;
        }

        .how-step-desc {
          font-size: 0.885rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* Final CTA */
        .clean-cta-section {
          padding-top: 1rem;
        }

        .clean-cta-card {
          max-width: 840px;
          margin: 0 auto;
          padding: 3.5rem 2rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(17, 24, 39, 0.85) 100%);
          border-color: rgba(99, 102, 241, 0.3);
          box-shadow: 0 0 35px rgba(99, 102, 241, 0.15);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        .cta-headline {
          font-size: 2.25rem;
          color: #ffffff;
        }

        .cta-subheading {
          font-size: 1.05rem;
          color: var(--text-secondary);
          max-width: 520px;
        }

        .cta-btn-wrap {
          margin-top: 0.5rem;
        }

        .mt-4 { margin-top: 2rem; }

        @media (max-width: 900px) {
          .workflow-steps-horizontal {
            flex-direction: column;
            align-items: flex-start;
            gap: 1.25rem;
          }
          .workflow-connector {
            transform: rotate(90deg);
            margin-left: 1.25rem;
          }
          .clean-hero-title {
            font-size: 2.4rem;
          }
        }
      `})]})}function Ig({fileName:e="Resume.pdf"}){const[t,r]=G.useState(0),[n,i]=G.useState(12),a=[{label:"Parsing PDF document structure & text layers",icon:fa},{label:"Executing ATS scoring algorithm & passive verb detection",icon:Aa},{label:"Extracting skill matrix & identifying missing keywords",icon:kf},{label:"Computing deterministic job matching percentages",icon:bg}];return G.useEffect(()=>{const s=setInterval(()=>{r(c=>c<a.length-1?c+1:c)},450),o=setInterval(()=>{i(c=>c<98?c+Math.floor(Math.random()*8)+4:98)},120);return()=>{clearInterval(s),clearInterval(o)}},[]),l.jsxs("div",{className:"scanner-container glass-card",children:[l.jsxs("div",{className:"scanner-header",children:[l.jsxs("div",{className:"scanner-chip",children:[l.jsx(We,{size:16,className:"text-indigo"}),l.jsx("span",{children:"AI ATS Parser in Progress"})]}),l.jsxs("span",{className:"scanner-pct",children:[Math.min(100,n),"%"]})]}),l.jsx("div",{className:"scanner-visual",children:l.jsxs("div",{className:"document-sheet",children:[l.jsx("div",{className:"sheet-header-line"}),l.jsx("div",{className:"sheet-text-line",style:{width:"80%"}}),l.jsx("div",{className:"sheet-text-line",style:{width:"92%"}}),l.jsx("div",{className:"sheet-text-line",style:{width:"65%"}}),l.jsxs("div",{className:"sheet-grid-lines",children:[l.jsx("div",{className:"sheet-block",style:{width:"45%"}}),l.jsx("div",{className:"sheet-block",style:{width:"45%"}})]}),l.jsx("div",{className:"sheet-text-line",style:{width:"75%"}}),l.jsx("div",{className:"sheet-text-line",style:{width:"88%"}}),l.jsx("div",{className:"laser-bar"})]})}),l.jsxs("div",{className:"file-analyzing-pill",children:[l.jsx(fa,{size:15}),l.jsx("span",{children:e})]}),l.jsx("div",{className:"scanner-steps-list",children:a.map((s,o)=>{const c=o<t,f=o===t,y=s.icon;return l.jsxs("div",{className:`scanner-step-item ${c?"done":""} ${f?"current":""}`,children:[l.jsx("div",{className:"step-status-icon",children:c?l.jsx(Mn,{size:16,className:"text-emerald"}):l.jsx(y,{size:16,className:f?"text-indigo animate-spin-slow":"text-muted"})}),l.jsx("span",{className:"step-label",children:s.label})]},s.label)})}),l.jsx("style",{children:`
        .scanner-container {
          padding: 2.5rem 2rem;
          max-width: 580px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.75rem;
          box-shadow: 0 0 40px rgba(99, 102, 241, 0.2);
          border-color: rgba(99, 102, 241, 0.3);
        }

        .scanner-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .scanner-chip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-full);
          font-size: 0.8rem;
          font-weight: 600;
          color: #c7d2fe;
        }

        .scanner-pct {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          color: #ffffff;
        }

        .scanner-visual {
          width: 220px;
          height: 160px;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.6);
        }

        .document-sheet {
          width: 140px;
          height: 120px;
          background: #1e293b;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          position: relative;
        }

        .sheet-header-line {
          height: 8px;
          width: 60%;
          background: var(--accent-indigo);
          border-radius: 2px;
        }

        .sheet-text-line {
          height: 5px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 2px;
        }

        .sheet-grid-lines {
          display: flex;
          justify-content: space-between;
          gap: 6px;
          margin: 3px 0;
        }

        .sheet-block {
          height: 18px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 2px;
        }

        .laser-bar {
          position: absolute;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(90deg, transparent, #06b6d4, #6366f1, #d946ef, transparent);
          box-shadow: 0 0 12px #6366f1, 0 0 20px #06b6d4;
          animation: scanMotion 2s infinite ease-in-out;
        }

        @keyframes scanMotion {
          0% { top: 0%; opacity: 0.8; }
          50% { top: 96%; opacity: 1; }
          100% { top: 0%; opacity: 0.8; }
        }

        .file-analyzing-pill {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-md);
        }

        .scanner-steps-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
        }

        .scanner-step-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          transition: all 0.3s ease;
        }

        .scanner-step-item.current {
          color: #ffffff;
          font-weight: 500;
        }

        .scanner-step-item.done {
          color: #cbd5e1;
        }

        .step-status-icon {
          width: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `})]})}function Dg({onSelect:e}){const{activeResume:t,loadPreset:r}=Er(),n=a=>{switch(a){case"frontend-dev":return Ac;case"fullstack-dev":return so;case"data-scientist":return wg;case"product-manager":return kg;default:return Ac}},i=a=>{const s=r(a);e&&e(s)};return l.jsxs("div",{className:"preset-selector-container",children:[l.jsxs("div",{className:"preset-header-row",children:[l.jsxs("div",{className:"preset-title-wrap",children:[l.jsx(We,{size:16,className:"text-indigo"}),l.jsx("span",{className:"preset-title",children:"Or Test Instantly with Sample Resumes"})]}),l.jsx("span",{className:"preset-hint",children:"1-click demo"})]}),l.jsx("div",{className:"preset-grid",children:Rr.map(a=>{const s=(t==null?void 0:t.id)===a.id,o=n(a.id);return l.jsxs("button",{type:"button",className:`preset-card glass-card ${s?"selected":""}`,onClick:()=>i(a.id),children:[l.jsxs("div",{className:"preset-card-top",children:[l.jsx("div",{className:"preset-icon-wrap",children:l.jsx(o,{size:18})}),s&&l.jsxs("span",{className:"preset-active-check",children:[l.jsx(ao,{size:12})," Active"]})]}),l.jsxs("div",{className:"preset-info",children:[l.jsx("h4",{className:"preset-role-name",children:a.role}),l.jsx("p",{className:"preset-candidate-name",children:a.name}),l.jsxs("div",{className:"preset-skills-preview",children:[a.skills.slice(0,3).map(c=>l.jsx("span",{className:"preset-skill-pill",children:c},c)),a.skills.length>3&&l.jsxs("span",{className:"preset-skill-pill",children:["+",a.skills.length-3]})]})]})]},a.id)})}),l.jsx("style",{children:`
        .preset-selector-container {
          margin-top: 2rem;
          width: 100%;
        }

        .preset-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .preset-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .preset-title {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .preset-hint {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .preset-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .preset-card {
          background: rgba(17, 24, 39, 0.6);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 1rem;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .preset-card:hover {
          background: rgba(30, 41, 59, 0.7);
          border-color: rgba(99, 102, 241, 0.4);
          transform: translateY(-2px);
        }

        .preset-card.selected {
          border-color: var(--accent-indigo);
          background: rgba(99, 102, 241, 0.12);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.25);
        }

        .preset-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .preset-icon-wrap {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.08);
          color: var(--accent-indigo-light);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .preset-active-check {
          display: inline-flex;
          align-items: center;
          gap: 0.2rem;
          font-size: 0.7rem;
          font-weight: 700;
          color: #a7f3d0;
          background: rgba(16, 185, 129, 0.2);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-full);
        }

        .preset-role-name {
          font-size: 0.9rem;
          color: #ffffff;
          font-weight: 600;
          margin-bottom: 0.15rem;
        }

        .preset-candidate-name {
          font-size: 0.78rem;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .preset-skills-preview {
          display: flex;
          flex-wrap: wrap;
          gap: 0.3rem;
        }

        .preset-skill-pill {
          font-size: 0.68rem;
          background: rgba(255, 255, 255, 0.06);
          color: #cbd5e1;
          padding: 0.1rem 0.35rem;
          border-radius: 4px;
        }

        @media (max-width: 900px) {
          .preset-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 500px) {
          .preset-grid {
            grid-template-columns: 1fr;
          }
        }
      `})]})}function Og(){const e=un(),{uploadedFile:t,processUploadedResume:r,isAnalyzing:n}=Er(),[i,a]=G.useState(null),[s,o]=G.useState(""),[c,f]=G.useState(!1),y=G.useRef(null),v=h=>{if(o(""),!h)return;const j=[".pdf",".doc",".docx"],C=h.name.toLowerCase();if(!(j.some(R=>C.endsWith(R))||h.type==="application/pdf")){o("Please upload a valid PDF or DOCX file.");return}if(h.size>10*1024*1024){o("File size exceeds the 10MB limit. Please upload a smaller file.");return}a(h)},x=h=>{h.target.files&&h.target.files[0]&&v(h.target.files[0])},m=h=>{h.preventDefault(),f(!0)},k=h=>{h.preventDefault(),f(!1)},g=h=>{h.preventDefault(),f(!1),h.dataTransfer.files&&h.dataTransfer.files[0]&&v(h.dataTransfer.files[0])},b=async()=>{if(!i&&!t){o("Please select or upload a resume file first.");return}const h=i||{name:(t==null?void 0:t.name)||"Resume.pdf",size:(t==null?void 0:t.size)||15e4,type:"application/pdf"};await r(h),e("/analysis")},u=()=>{a(null),o(""),y.current&&(y.current.value="")};if(n)return l.jsx("div",{className:"page-wrapper container",children:l.jsx(Ig,{fileName:(i==null?void 0:i.name)||(t==null?void 0:t.name)||"Resume.pdf"})});const d=i||t;return l.jsxs("div",{className:"page-wrapper container",children:[l.jsxs("div",{className:"upload-page-content",children:[l.jsxs("div",{className:"section-header text-center",children:[l.jsxs("span",{className:"badge badge-indigo mb-2",children:[l.jsx(We,{size:14})," Resume Intelligence"]}),l.jsx("h1",{className:"section-title justify-center",children:"Upload Your Resume for AI Analysis"}),l.jsx("p",{className:"section-desc mx-auto",children:"Get an instant ATS score, detect weak verbs with strong replacements, identify missing technical keywords, and match with open job opportunities."})]}),l.jsxs("div",{className:"upload-box-wrapper glass-card",children:[l.jsxs("div",{className:`dropzone ${c?"dragover":""} ${d?"has-file":""}`,onDragOver:m,onDragLeave:k,onDrop:g,onClick:()=>{var h;return(h=y.current)==null?void 0:h.click()},children:[l.jsx("input",{type:"file",ref:y,onChange:x,accept:".pdf,.doc,.docx,application/pdf",className:"file-input-hidden"}),l.jsx("div",{className:"dropzone-icon-circle",children:l.jsx(Rt,{size:32})}),l.jsx("h3",{className:"dropzone-title",children:d?"Replace or Upload Another Resume":"Drag & Drop your resume here"}),l.jsxs("p",{className:"dropzone-sub",children:["Supports standard ",l.jsx("strong",{children:"PDF"})," and ",l.jsx("strong",{children:"DOCX"})," (Max 10MB)"]}),l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:h=>{var j;h.stopPropagation(),(j=y.current)==null||j.click()},children:[l.jsx(fa,{size:15}),l.jsx("span",{children:"Browse Files"})]})]}),s&&l.jsxs("div",{className:"error-alert",children:[l.jsx(Ta,{size:16}),l.jsx("span",{children:s})]}),d&&l.jsxs("div",{className:"selected-file-card glass-card",children:[l.jsxs("div",{className:"selected-file-info",children:[l.jsx("div",{className:"file-icon-wrap",children:l.jsx(_g,{size:22,className:"text-emerald"})}),l.jsxs("div",{children:[l.jsx("h4",{className:"selected-file-name",children:d.name}),l.jsxs("p",{className:"selected-file-size",children:[d.size?`${(d.size/1024).toFixed(1)} KB`:"142 KB"," • Ready for ATS scan"]})]})]}),l.jsxs("div",{className:"file-card-actions",children:[i&&l.jsx("button",{type:"button",className:"btn btn-secondary btn-icon",onClick:u,title:"Remove file",children:l.jsx(lo,{size:16})}),l.jsxs("button",{type:"button",className:"btn btn-primary btn-lg pulse-glow",onClick:b,children:[l.jsx(We,{size:18}),l.jsx("span",{children:"Analyse Resume"}),l.jsx(Sr,{size:16})]})]})]}),l.jsxs("div",{className:"privacy-pill-row",children:[l.jsx(bf,{size:14,className:"text-emerald"}),l.jsx("span",{children:"Files are parsed client-side in real-time. No personal information is permanently stored."})]})]}),l.jsx(Dg,{onSelect:()=>e("/analysis")})]}),l.jsx("style",{children:`
        .upload-page-content {
          max-width: 840px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .upload-box-wrapper {
          width: 100%;
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .dropzone {
          border: 2px dashed rgba(99, 102, 241, 0.35);
          background: rgba(15, 23, 42, 0.4);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1rem;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .dropzone:hover,
        .dropzone.dragover {
          border-color: var(--accent-indigo);
          background: rgba(99, 102, 241, 0.08);
          transform: translateY(-2px);
        }

        .dropzone.has-file {
          border-color: rgba(16, 185, 129, 0.4);
          padding: 2rem;
        }

        .file-input-hidden {
          display: none;
        }

        .dropzone-icon-circle {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-full);
          background: var(--gradient-brand);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.35);
        }

        .dropzone-title {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .dropzone-sub {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .error-alert {
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
        }

        .selected-file-card {
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-color: rgba(16, 185, 129, 0.3);
          background: rgba(16, 185, 129, 0.04);
          flex-wrap: wrap;
          gap: 1rem;
        }

        .selected-file-info {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .file-icon-wrap {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: rgba(16, 185, 129, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .selected-file-name {
          font-size: 1rem;
          color: #ffffff;
          font-weight: 600;
        }

        .selected-file-size {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .file-card-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .privacy-pill-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }

        @media (max-width: 650px) {
          .selected-file-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .file-card-actions {
            width: 100%;
            justify-content: space-between;
          }
        }
      `})]})}var oo={};(function e(t,r,n,i){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),s=typeof Path2D=="function"&&typeof DOMMatrix=="function",o=function(){if(!t.OffscreenCanvas)return!1;try{var z=new OffscreenCanvas(1,1),S=z.getContext("2d");S.fillRect(0,0,1,1);var E=z.transferToImageBitmap();S.createPattern(E,"no-repeat")}catch{return!1}return!0}();function c(){}function f(z){var S=r.exports.Promise,E=S!==void 0?S:t.Promise;return typeof E=="function"?new E(z):(z(c,c),null)}var y=function(z,S){return{transform:function(E){if(z)return E;if(S.has(E))return S.get(E);var K=new OffscreenCanvas(E.width,E.height),H=K.getContext("2d");return H.drawImage(E,0,0),S.set(E,K),K},clear:function(){S.clear()}}}(o,new Map),v=function(){var z=Math.floor(16.666666666666668),S,E,K={},H=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(S=function(W){var ie=Math.random();return K[ie]=requestAnimationFrame(function re(te){H===te||H+z-1<te?(H=te,delete K[ie],W()):K[ie]=requestAnimationFrame(re)}),ie},E=function(W){K[W]&&cancelAnimationFrame(K[W])}):(S=function(W){return setTimeout(W,z)},E=function(W){return clearTimeout(W)}),{frame:S,cancel:E}}(),x=function(){var z,S,E={};function K(H){function W(ie,re){H.postMessage({options:ie||{},callback:re})}H.init=function(re){var te=re.transferControlToOffscreen();H.postMessage({canvas:te},[te])},H.fire=function(re,te,se){if(S)return W(re,null),S;var ue=Math.random().toString(36).slice(2);return S=f(function(ce){function he(ge){ge.data.callback===ue&&(delete E[ue],H.removeEventListener("message",he),S=null,y.clear(),se(),ce())}H.addEventListener("message",he),W(re,ue),E[ue]=he.bind(null,{data:{callback:ue}})}),S},H.reset=function(){H.postMessage({reset:!0});for(var re in E)E[re](),delete E[re]}}return function(){if(z)return z;if(!n&&a){var H=["var CONFETTI, SIZE = {}, module = {};","("+e.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{z=new Worker(URL.createObjectURL(new Blob([H])))}catch(W){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",W),null}K(z)}return z}}(),m={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function k(z,S){return S?S(z):z}function g(z){return z!=null}function b(z,S,E){return k(z&&g(z[S])?z[S]:m[S],E)}function u(z){return z<0?0:Math.floor(z)}function d(z,S){return Math.floor(Math.random()*(S-z))+z}function h(z){return parseInt(z,16)}function j(z){return z.map(C)}function C(z){var S=String(z).replace(/[^0-9a-f]/gi,"");return S.length<6&&(S=S[0]+S[0]+S[1]+S[1]+S[2]+S[2]),{r:h(S.substring(0,2)),g:h(S.substring(2,4)),b:h(S.substring(4,6))}}function T(z){var S=b(z,"origin",Object);return S.x=b(S,"x",Number),S.y=b(S,"y",Number),S}function R(z){z.width=document.documentElement.clientWidth,z.height=document.documentElement.clientHeight}function M(z){var S=z.getBoundingClientRect();z.width=S.width,z.height=S.height}function I(z){var S=document.createElement("canvas");return S.style.position="fixed",S.style.top="0px",S.style.left="0px",S.style.pointerEvents="none",S.style.zIndex=z,S}function D(z,S,E,K,H,W,ie,re,te){z.save(),z.translate(S,E),z.rotate(W),z.scale(K,H),z.arc(0,0,1,ie,re,te),z.restore()}function ee(z){var S=z.angle*(Math.PI/180),E=z.spread*(Math.PI/180);return{x:z.x,y:z.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:z.startVelocity*.5+Math.random()*z.startVelocity,angle2D:-S+(.5*E-Math.random()*E),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:z.color,shape:z.shape,tick:0,totalTicks:z.ticks,decay:z.decay,drift:z.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:z.gravity*3,ovalScalar:.6,scalar:z.scalar,flat:z.flat}}function P(z,S){S.x+=Math.cos(S.angle2D)*S.velocity+S.drift,S.y+=Math.sin(S.angle2D)*S.velocity+S.gravity,S.velocity*=S.decay,S.flat?(S.wobble=0,S.wobbleX=S.x+10*S.scalar,S.wobbleY=S.y+10*S.scalar,S.tiltSin=0,S.tiltCos=0,S.random=1):(S.wobble+=S.wobbleSpeed,S.wobbleX=S.x+10*S.scalar*Math.cos(S.wobble),S.wobbleY=S.y+10*S.scalar*Math.sin(S.wobble),S.tiltAngle+=.1,S.tiltSin=Math.sin(S.tiltAngle),S.tiltCos=Math.cos(S.tiltAngle),S.random=Math.random()+2);var E=S.tick++/S.totalTicks,K=S.x+S.random*S.tiltCos,H=S.y+S.random*S.tiltSin,W=S.wobbleX+S.random*S.tiltCos,ie=S.wobbleY+S.random*S.tiltSin;if(z.fillStyle="rgba("+S.color.r+", "+S.color.g+", "+S.color.b+", "+(1-E)+")",z.beginPath(),s&&S.shape.type==="path"&&typeof S.shape.path=="string"&&Array.isArray(S.shape.matrix))z.fill(Q(S.shape.path,S.shape.matrix,S.x,S.y,Math.abs(W-K)*.1,Math.abs(ie-H)*.1,Math.PI/10*S.wobble));else if(S.shape.type==="bitmap"){var re=Math.PI/10*S.wobble,te=Math.abs(W-K)*.1,se=Math.abs(ie-H)*.1,ue=S.shape.bitmap.width*S.scalar,ce=S.shape.bitmap.height*S.scalar,he=new DOMMatrix([Math.cos(re)*te,Math.sin(re)*te,-Math.sin(re)*se,Math.cos(re)*se,S.x,S.y]);he.multiplySelf(new DOMMatrix(S.shape.matrix));var ge=z.createPattern(y.transform(S.shape.bitmap),"no-repeat");ge.setTransform(he),z.globalAlpha=1-E,z.fillStyle=ge,z.fillRect(S.x-ue/2,S.y-ce/2,ue,ce),z.globalAlpha=1}else if(S.shape==="circle")z.ellipse?z.ellipse(S.x,S.y,Math.abs(W-K)*S.ovalScalar,Math.abs(ie-H)*S.ovalScalar,Math.PI/10*S.wobble,0,2*Math.PI):D(z,S.x,S.y,Math.abs(W-K)*S.ovalScalar,Math.abs(ie-H)*S.ovalScalar,Math.PI/10*S.wobble,0,2*Math.PI);else if(S.shape==="star")for(var p=Math.PI/2*3,U=4*S.scalar,O=8*S.scalar,N=S.x,_=S.y,A=5,V=Math.PI/A;A--;)N=S.x+Math.cos(p)*O,_=S.y+Math.sin(p)*O,z.lineTo(N,_),p+=V,N=S.x+Math.cos(p)*U,_=S.y+Math.sin(p)*U,z.lineTo(N,_),p+=V;else z.moveTo(Math.floor(S.x),Math.floor(S.y)),z.lineTo(Math.floor(S.wobbleX),Math.floor(H)),z.lineTo(Math.floor(W),Math.floor(ie)),z.lineTo(Math.floor(K),Math.floor(S.wobbleY));return z.closePath(),z.fill(),S.tick<S.totalTicks}function B(z,S,E,K,H){var W=S.slice(),ie=z.getContext("2d"),re,te,se=f(function(ue){function ce(){re=te=null,ie.clearRect(0,0,K.width,K.height),y.clear(),H(),ue()}function he(){n&&!(K.width===i.width&&K.height===i.height)&&(K.width=z.width=i.width,K.height=z.height=i.height),!K.width&&!K.height&&(E(z),K.width=z.width,K.height=z.height),ie.clearRect(0,0,K.width,K.height),W=W.filter(function(ge){return P(ie,ge)}),W.length?re=v.frame(he):ce()}re=v.frame(he),te=ce});return{addFettis:function(ue){return W=W.concat(ue),se},canvas:z,promise:se,reset:function(){re&&v.cancel(re),te&&te()}}}function w(z,S){var E=!z,K=!!b(S||{},"resize"),H=!1,W=b(S,"disableForReducedMotion",Boolean),ie=a&&!!b(S||{},"useWorker"),re=ie?x():null,te=E?R:M,se=z&&re?!!z.__confetti_initialized:!1,ue=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,ce;function he(p,U,O){for(var N=b(p,"particleCount",u),_=b(p,"angle",Number),A=b(p,"spread",Number),V=b(p,"startVelocity",Number),J=b(p,"decay",Number),L=b(p,"gravity",Number),q=b(p,"drift",Number),ne=b(p,"colors",j),X=b(p,"ticks",Number),oe=b(p,"shapes"),ye=b(p,"scalar"),pe=!!b(p,"flat"),He=T(p),Dt=N,Ke=[],lr=z.width*He.x,Se=z.height*He.y;Dt--;)Ke.push(ee({x:lr,y:Se,angle:_,spread:A,startVelocity:V,color:ne[Dt%ne.length],shape:oe[d(0,oe.length)],ticks:X,decay:J,gravity:L,drift:q,scalar:ye,flat:pe}));return ce?ce.addFettis(Ke):(ce=B(z,Ke,te,U,O),ce.promise)}function ge(p){var U=W||b(p,"disableForReducedMotion",Boolean),O=b(p,"zIndex",Number);if(U&&ue)return f(function(V){V()});E&&ce?z=ce.canvas:E&&!z&&(z=I(O),document.body.appendChild(z)),K&&!se&&te(z);var N={width:z.width,height:z.height};re&&!se&&re.init(z),se=!0,re&&(z.__confetti_initialized=!0);function _(){if(re){var V={getBoundingClientRect:function(){if(!E)return z.getBoundingClientRect()}};te(V),re.postMessage({resize:{width:V.width,height:V.height}});return}N.width=N.height=null}function A(){ce=null,K&&(H=!1,t.removeEventListener("resize",_)),E&&z&&(document.body.contains(z)&&document.body.removeChild(z),z=null,se=!1)}return K&&!H&&(H=!0,t.addEventListener("resize",_,!1)),re?re.fire(p,N,A):he(p,N,A)}return ge.reset=function(){re&&re.reset(),ce&&ce.reset()},ge}var $;function le(){return $||($=w(null,{useWorker:!0,resize:!0})),$}function Q(z,S,E,K,H,W,ie){var re=new Path2D(z),te=new Path2D;te.addPath(re,new DOMMatrix(S));var se=new Path2D;return se.addPath(te,new DOMMatrix([Math.cos(ie)*H,Math.sin(ie)*H,-Math.sin(ie)*W,Math.cos(ie)*W,E,K])),se}function Z(z){if(!s)throw new Error("path confetti are not supported in this browser");var S,E;typeof z=="string"?S=z:(S=z.path,E=z.matrix);var K=new Path2D(S),H=document.createElement("canvas"),W=H.getContext("2d");if(!E){for(var ie=1e3,re=ie,te=ie,se=0,ue=0,ce,he,ge=0;ge<ie;ge+=2)for(var p=0;p<ie;p+=2)W.isPointInPath(K,ge,p,"nonzero")&&(re=Math.min(re,ge),te=Math.min(te,p),se=Math.max(se,ge),ue=Math.max(ue,p));ce=se-re,he=ue-te;var U=10,O=Math.min(U/ce,U/he);E=[O,0,0,O,-Math.round(ce/2+re)*O,-Math.round(he/2+te)*O]}return{type:"path",path:S,matrix:E}}function F(z){var S,E=1,K="#000000",H='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof z=="string"?S=z:(S=z.text,E="scalar"in z?z.scalar:E,H="fontFamily"in z?z.fontFamily:H,K="color"in z?z.color:K);var W=10*E,ie=""+W+"px "+H,re=new OffscreenCanvas(W,W),te=re.getContext("2d");te.font=ie;var se=te.measureText(S),ue=Math.ceil(se.actualBoundingBoxRight+se.actualBoundingBoxLeft),ce=Math.ceil(se.actualBoundingBoxAscent+se.actualBoundingBoxDescent),he=2,ge=se.actualBoundingBoxLeft+he,p=se.actualBoundingBoxAscent+he;ue+=he+he,ce+=he+he,re=new OffscreenCanvas(ue,ce),te=re.getContext("2d"),te.font=ie,te.fillStyle=K,te.fillText(S,ge,p);var U=1/E;return{type:"bitmap",bitmap:re.transferToImageBitmap(),matrix:[U,0,0,U,-ue*U/2,-ce*U/2]}}r.exports=function(){return le().apply(this,arguments)},r.exports.reset=function(){le().reset()},r.exports.create=w,r.exports.shapeFromPath=Z,r.exports.shapeFromText=F})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),oo,!1);const Fg=oo.exports;oo.exports.create;function Bg({score:e=75,breakdown:t={},size:r=220}){const[n,i]=G.useState(0);G.useEffect(()=>{let m=0;const g=e/(1200/16),b=setInterval(()=>{if(m+=g,m>=e){if(i(e),clearInterval(b),e>=80)try{Fg({particleCount:50,spread:60,origin:{y:.6}})}catch{}}else i(Math.round(m))},16);return()=>clearInterval(b)},[e]);const a=14,s=(r-a*2)/2,o=2*Math.PI*s,c=o-n/100*o;let f="emeraldGradient",y="Exceptional Match",v="Your resume is highly optimized for enterprise ATS screening algorithms.",x="badge-emerald";return e<60?(f="roseGradient",y="Needs Critical Revisions",v="Missing key industry keywords and contains weak passive verbs.",x="badge-rose"):e<75?(f="amberGradient",y="Moderate ATS Readiness",v="Solid foundation, but actionable refinements are needed to pass top filters.",x="badge-amber"):e<85&&(f="indigoGradient",y="Competitive ATS Profile",v="Well-structured with strong relevance to target market expectations.",x="badge-indigo"),l.jsxs("div",{className:"score-gauge-card glass-card",children:[l.jsxs("div",{className:"gauge-header",children:[l.jsxs("div",{className:"gauge-title-wrap",children:[l.jsx(yg,{className:"text-indigo",size:20}),l.jsx("h3",{children:"Overall ATS Score"})]}),l.jsx("span",{className:`badge ${x}`,children:y})]}),l.jsxs("div",{className:"gauge-body",children:[l.jsxs("div",{className:"svg-dial-wrap",style:{width:r,height:r},children:[l.jsxs("svg",{width:r,height:r,className:"score-dial-svg",children:[l.jsxs("defs",{children:[l.jsxs("linearGradient",{id:"emeraldGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[l.jsx("stop",{offset:"0%",stopColor:"#10b981"}),l.jsx("stop",{offset:"100%",stopColor:"#06b6d4"})]}),l.jsxs("linearGradient",{id:"indigoGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[l.jsx("stop",{offset:"0%",stopColor:"#6366f1"}),l.jsx("stop",{offset:"100%",stopColor:"#8b5cf6"})]}),l.jsxs("linearGradient",{id:"amberGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[l.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),l.jsx("stop",{offset:"100%",stopColor:"#d97706"})]}),l.jsxs("linearGradient",{id:"roseGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[l.jsx("stop",{offset:"0%",stopColor:"#ef4444"}),l.jsx("stop",{offset:"100%",stopColor:"#f43f5e"})]})]}),l.jsx("circle",{cx:r/2,cy:r/2,r:s,stroke:"rgba(255, 255, 255, 0.08)",strokeWidth:a,fill:"transparent"}),l.jsx("circle",{cx:r/2,cy:r/2,r:s,stroke:`url(#${f})`,strokeWidth:a,strokeDasharray:o,strokeDashoffset:c,strokeLinecap:"round",fill:"transparent",transform:`rotate(-90 ${r/2} ${r/2})`,style:{transition:"stroke-dashoffset 0.8s ease-out"}})]}),l.jsxs("div",{className:"gauge-center-content",children:[l.jsx("span",{className:"gauge-score-number",children:n}),l.jsx("span",{className:"gauge-score-max",children:"/ 100"})]})]}),l.jsxs("div",{className:"gauge-breakdown-panel",children:[l.jsx("p",{className:"gauge-desc-text",children:v}),l.jsx("div",{className:"breakdown-bars-list",children:Object.entries(t).map(([m,k])=>{const g=Math.round(k.score/k.max*100);return l.jsxs("div",{className:"breakdown-bar-item",children:[l.jsxs("div",{className:"bar-label-row",children:[l.jsx("span",{className:"bar-name",children:k.label}),l.jsxs("span",{className:"bar-score",children:[k.score," / ",k.max," (",g,"%)"]})]}),l.jsx("div",{className:"progress-track",children:l.jsx("div",{className:"progress-fill",style:{width:`${g}%`,background:g>=80?"var(--gradient-emerald)":g>=65?"var(--gradient-brand)":"var(--accent-amber)"}})})]},m)})})]})]}),l.jsx("style",{children:`
        .score-gauge-card {
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .gauge-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .gauge-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .gauge-body {
          display: flex;
          align-items: center;
          gap: 3rem;
        }

        .svg-dial-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .score-dial-svg {
          transform: rotate(0deg);
        }

        .gauge-center-content {
          position: absolute;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .gauge-score-number {
          font-family: var(--font-heading);
          font-size: 3.25rem;
          font-weight: 800;
          color: #ffffff;
          line-height: 1;
          letter-spacing: -0.03em;
        }

        .gauge-score-max {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 600;
        }

        .gauge-breakdown-panel {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .gauge-desc-text {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        .breakdown-bars-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .bar-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.825rem;
          margin-bottom: 0.35rem;
        }

        .bar-name {
          color: var(--text-primary);
          font-weight: 500;
        }

        .bar-score {
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.78rem;
        }

        .progress-track {
          width: 100%;
          height: 8px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @media (max-width: 768px) {
          .gauge-body {
            flex-direction: column;
            gap: 2rem;
          }
        }
      `})]})}function Ug({weakWords:e=[]}){const[t,r]=G.useState(null),n=(i,a)=>{navigator.clipboard.writeText(a),r(`${i}-${a}`),setTimeout(()=>r(null),2e3)};return!e||e.length===0?l.jsxs("div",{className:"glass-card p-4 text-center",children:[l.jsx(We,{className:"text-emerald mx-auto mb-2",size:28}),l.jsx("h4",{className:"text-white font-semibold",children:"Zero Weak Phrases Detected!"}),l.jsx("p",{className:"text-sm text-secondary",children:"Your resume demonstrates strong, assertive action verbs throughout."})]}):l.jsxs("div",{className:"weak-words-container glass-card",children:[l.jsxs("div",{className:"weak-words-header",children:[l.jsxs("div",{className:"weak-words-title-row",children:[l.jsx("div",{className:"warning-icon-wrap",children:l.jsx(Tg,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Weak Words & High-Impact Replacements"}),l.jsx("p",{className:"weak-words-subtitle",children:"Passive and vague verbs decrease ATS impact scores. Replace these identified phrases with authoritative action verbs:"})]})]}),l.jsxs("span",{className:"badge badge-amber",children:[e.length," Detected"]})]}),l.jsx("div",{className:"weak-words-list",children:e.map((i,a)=>l.jsxs("div",{className:"weak-word-item glass-card",children:[l.jsxs("div",{className:"weak-word-top-row",children:[l.jsxs("div",{className:"weak-word-phrase-badge",children:[l.jsx("span",{className:"weak-tag-label",children:"Weak Phrase"}),l.jsxs("span",{className:"weak-phrase-text",children:['"',i.weak,'"']})]}),l.jsx("div",{className:"arrow-divider",children:l.jsx(Sr,{size:16})}),l.jsxs("div",{className:"replacement-chips-wrap",children:[l.jsx("span",{className:"replacement-tag-label",children:"Recommended Power Verbs"}),l.jsx("div",{className:"chips-list",children:i.replacements.map(s=>{const o=t===`${i.id}-${s}`;return l.jsxs("button",{className:`replacement-chip ${o?"copied":""}`,onClick:()=>n(i.id,s),title:`Click to copy "${s}"`,children:[o?l.jsx(ao,{size:12}):l.jsx(We,{size:12}),l.jsx("span",{children:s})]},s)})})]})]}),l.jsxs("div",{className:"weak-word-details-row",children:[i.contextSample&&l.jsxs("div",{className:"context-snippet",children:[l.jsx("span",{className:"snippet-label",children:"Detected in resume:"}),l.jsxs("span",{className:"snippet-text",children:['"',i.contextSample,'"']})]}),l.jsxs("div",{className:"explanation-text",children:[l.jsx("span",{className:"info-dot",children:"💡"}),l.jsx("span",{children:i.explanation})]})]})]},i.id||a))}),l.jsx("style",{children:`
        .weak-words-container {
          padding: 1.75rem;
          margin-bottom: 2rem;
        }

        .weak-words-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
          gap: 1rem;
        }

        .weak-words-title-row {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .warning-icon-wrap {
          width: 34px;
          height: 34px;
          border-radius: var(--radius-md);
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .weak-words-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-top: 0.25rem;
        }

        .weak-words-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .weak-word-item {
          padding: 1.25rem;
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .weak-word-top-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .weak-word-phrase-badge {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .weak-tag-label,
        .replacement-tag-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .weak-phrase-text {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: #f87171;
          background: rgba(239, 68, 68, 0.1);
          padding: 0.25rem 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(239, 68, 68, 0.25);
          display: inline-block;
        }

        .arrow-divider {
          color: var(--text-muted);
        }

        .replacement-chips-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          flex: 1;
        }

        .chips-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .replacement-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #6ee7b7;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .replacement-chip:hover {
          background: rgba(16, 185, 129, 0.25);
          border-color: #10b981;
          transform: translateY(-1px);
        }

        .replacement-chip.copied {
          background: var(--accent-emerald);
          color: #ffffff;
        }

        .weak-word-details-row {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .context-snippet {
          font-size: 0.8rem;
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .snippet-label {
          color: var(--text-muted);
          font-weight: 500;
        }

        .snippet-text {
          color: #cbd5e1;
          font-style: italic;
        }

        .explanation-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
          display: flex;
          align-items: flex-start;
          gap: 0.4rem;
          line-height: 1.4;
        }

        @media (max-width: 650px) {
          .weak-word-top-row {
            flex-direction: column;
            align-items: flex-start;
          }
          .arrow-divider {
            display: none;
          }
        }
      `})]})}function Wg(){un();const{analysisResult:e,uploadedFile:t,completedTasks:r,toggleTask:n,loadPreset:i}=Er();if(!e)return l.jsx("div",{className:"page-wrapper container text-center",children:l.jsxs("div",{className:"glass-card p-5 max-w-lg mx-auto",children:[l.jsx(Rt,{className:"text-indigo mx-auto mb-3",size:40}),l.jsx("h2",{className:"text-white text-xl font-bold mb-2",children:"No Resume Analyzed Yet"}),l.jsx("p",{className:"text-secondary mb-4",children:"Please upload a resume or select a preset template to view your AI analysis report."}),l.jsx(Te,{to:"/upload",className:"btn btn-primary",children:l.jsx("span",{children:"Upload Resume"})})]})});if(e.insufficientText)return l.jsxs("div",{className:"page-wrapper container",children:[l.jsxs("div",{className:"insufficient-text-card glass-card text-center",children:[l.jsx("div",{className:"warning-big-icon",children:l.jsx(Ta,{size:44,className:"text-amber"})}),l.jsx("h2",{className:"text-white text-2xl font-bold mb-2",children:"Insufficient Text Detected in Document"}),l.jsxs("p",{className:"insufficient-sub text-secondary mb-4",children:["We could not extract readable text layers from ",l.jsxs("strong",{children:['"',(t==null?void 0:t.name)||"Uploaded File",'"']}),". This usually happens if the PDF is a scanned flattened image without OCR, password-protected, or blank."]}),l.jsxs("div",{className:"insufficient-tips glass-card mb-4 text-left",children:[l.jsxs("h4",{className:"text-white font-semibold text-sm mb-2 flex items-center gap-2",children:[l.jsx(We,{size:15,className:"text-indigo"}),"How to fix this for ATS screening:"]}),l.jsxs("ul",{className:"text-secondary text-sm space-y-1.5 list-disc pl-5",children:[l.jsxs("li",{children:["Export your resume directly from Microsoft Word, Google Docs, or Canva as standard ",l.jsx("strong",{children:"Text-based PDF"}),"."]}),l.jsx("li",{children:"Avoid taking a screenshot or photo of your printed resume."}),l.jsx("li",{children:"Or test the analyzer instantly using one of our sample profiles below."})]})]}),l.jsxs("div",{className:"insufficient-actions-row",children:[l.jsxs(Te,{to:"/upload",className:"btn btn-primary",children:[l.jsx(Rt,{size:16}),l.jsx("span",{children:"Upload New PDF / DOCX"})]}),l.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>{i("frontend-dev")},children:[l.jsx(We,{size:16}),l.jsx("span",{children:"Load Frontend Sample Demo"})]})]})]}),l.jsx("style",{children:`
          .insufficient-text-card {
            max-width: 680px;
            margin: 2rem auto;
            padding: 3rem 2.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .warning-big-icon {
            width: 72px;
            height: 72px;
            border-radius: var(--radius-full);
            background: rgba(245, 158, 11, 0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1.5rem;
            border: 1px solid rgba(245, 158, 11, 0.3);
          }
          .insufficient-sub {
            font-size: 0.95rem;
            line-height: 1.6;
            max-width: 540px;
          }
          .insufficient-tips {
            padding: 1.25rem 1.5rem;
            background: rgba(15, 23, 42, 0.6);
            width: 100%;
          }
          .insufficient-actions-row {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
          }
        `})]});const{candidateName:a,candidateTitle:s,detectedRole:o,atsScore:c,scoreBreakdown:f,strengths:y=[],weakWords:v=[],missingKeywords:x=[],existingSkills:m=[],recommendedSkills:k=[],improvementSuggestions:g=[],suitableJobRoles:b=[]}=e;return l.jsxs("div",{className:"page-wrapper container",children:[l.jsxs("div",{className:"analysis-profile-bar glass-card",children:[l.jsxs("div",{className:"profile-info-left",children:[l.jsx("div",{className:"profile-badge-avatar",children:a.substring(0,2).toUpperCase()}),l.jsxs("div",{children:[l.jsxs("div",{className:"profile-name-row",children:[l.jsx("h1",{className:"profile-name",children:a}),l.jsx("span",{className:"badge badge-indigo",children:o})]}),l.jsxs("p",{className:"profile-sub",children:[s," • Analyzed file: ",l.jsx("strong",{children:(t==null?void 0:t.name)||"Resume.pdf"})]})]})]}),l.jsxs("div",{className:"profile-actions-right",children:[l.jsxs(Te,{to:"/upload",className:"btn btn-secondary btn-sm",children:[l.jsx(Rt,{size:14}),l.jsx("span",{children:"Upload New Resume"})]}),l.jsxs(Te,{to:"/jobs",className:"btn btn-primary btn-sm",children:[l.jsx(an,{size:14}),l.jsx("span",{children:"Explore Matched Jobs"}),l.jsx(Sr,{size:14})]})]})]}),l.jsx(Bg,{score:c,breakdown:f}),l.jsxs("div",{className:"grid-2 mb-4",children:[l.jsxs("div",{className:"glass-card analysis-card",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-emerald",children:l.jsx(Mn,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Key Resume Strengths"}),l.jsx("p",{className:"card-header-sub",children:"Aspects where your resume excels in automated screenings"})]})]}),l.jsx("div",{className:"strengths-list",children:y.map((u,d)=>l.jsxs("div",{className:"strength-item",children:[l.jsx("div",{className:"strength-check",children:l.jsx(Mn,{size:16})}),l.jsxs("div",{children:[l.jsx("h4",{className:"strength-title",children:u.title}),l.jsx("p",{className:"strength-desc",children:u.description})]})]},d))})]}),l.jsxs("div",{className:"glass-card analysis-card",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-amber",children:l.jsx(Rg,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Missing Target Keywords"}),l.jsxs("p",{className:"card-header-sub",children:["Industry keywords expected by recruiters for ",o]})]})]}),l.jsx("p",{className:"keyword-card-explanation",children:"Adding these keywords to your projects or skills matrix can significantly raise your ATS pass rate:"}),l.jsx("div",{className:"skills-tag-wrap mb-4",children:x.length>0?x.map(u=>l.jsxs("span",{className:"skill-tag missing",children:["+ ",u]},u)):l.jsx("span",{className:"text-sm text-emerald",children:"Great job! All top core keywords are represented."})}),l.jsxs("div",{className:"keyword-tip-box",children:[l.jsx("span",{className:"tip-badge",children:"Pro Tip"}),l.jsx("p",{children:"Ensure added keywords appear naturally in context with real project outcomes rather than keyword stuffing."})]})]})]}),l.jsx(Ug,{weakWords:v}),l.jsxs("div",{className:"grid-3 mb-4",children:[l.jsxs("div",{className:"glass-card analysis-card",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-indigo",children:l.jsx(Aa,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Existing Skills"}),l.jsxs("span",{className:"card-header-sub",children:[m.length," Detected"]})]})]}),l.jsx("div",{className:"skills-tag-wrap",children:m.map(u=>l.jsxs("span",{className:"skill-tag matched",children:["✓ ",u]},u))})]}),l.jsxs("div",{className:"glass-card analysis-card",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-cyan",children:l.jsx(Sf,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Recommended Skills"}),l.jsx("span",{className:"card-header-sub",children:"High-ROI next skills"})]})]}),l.jsx("div",{className:"skills-tag-wrap",children:k.map(u=>l.jsxs("span",{className:"skill-tag recommended",children:["⭐ ",u]},u))})]}),l.jsxs("div",{className:"glass-card analysis-card",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-purple",children:l.jsx(an,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Suitable Job Roles"}),l.jsx("span",{className:"card-header-sub",children:"Optimal career alignment"})]})]}),l.jsx("div",{className:"suitable-roles-list",children:b.map(u=>l.jsxs(Te,{to:`/jobs?search=${encodeURIComponent(u.split(" ")[0])}`,className:"suitable-role-pill",children:[l.jsx("span",{children:u}),l.jsx(Fi,{size:14})]},u))})]})]}),l.jsxs("div",{className:"glass-card analysis-card mb-4",children:[l.jsxs("div",{className:"card-header-clean",children:[l.jsx("div",{className:"card-header-icon bg-indigo",children:l.jsx(Cg,{size:18})}),l.jsxs("div",{children:[l.jsx("h3",{children:"Prioritized Improvement Checklist"}),l.jsx("p",{className:"card-header-sub",children:"Actionable steps to reach a 95+ ATS score"})]})]}),l.jsx("div",{className:"checklist-items-grid",children:g.map(u=>{const d=r.includes(u.id);return l.jsx("div",{className:`checklist-item glass-card ${d?"is-completed":""}`,onClick:()=>n(u.id),children:l.jsxs("div",{className:"checklist-left",children:[l.jsx("div",{className:`checkbox-custom ${d?"checked":""}`,children:d&&l.jsx(Mn,{size:16,className:"text-white"})}),l.jsxs("div",{children:[l.jsxs("div",{className:"sugg-title-row",children:[l.jsx("h4",{className:`sugg-title ${d?"strikethrough":""}`,children:u.title}),l.jsxs("span",{className:`badge ${u.priority==="High"?"badge-rose":u.priority==="Medium"?"badge-amber":"badge-indigo"}`,children:[u.priority," Priority"]})]}),l.jsx("p",{className:"sugg-desc",children:u.description})]})]})},u.id)})})]}),l.jsxs("div",{className:"jobs-matched-banner glass-card",children:[l.jsxs("div",{className:"jobs-banner-left",children:[l.jsx(We,{className:"text-indigo",size:28}),l.jsxs("div",{children:[l.jsx("h3",{className:"text-white font-bold text-lg",children:"Ready to see matching job openings?"}),l.jsxs("p",{className:"text-secondary text-sm",children:["We dynamically matched your ",m.length," verified skills with current positions in our job index."]})]})]}),l.jsxs(Te,{to:"/jobs",className:"btn btn-primary btn-lg",children:[l.jsx("span",{children:"View Matched Jobs"}),l.jsx(Sr,{size:16})]})]}),l.jsx("style",{children:`
        .analysis-profile-bar {
          padding: 1.5rem 2rem;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .profile-info-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .profile-badge-avatar {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background: var(--gradient-brand);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.4);
        }

        .profile-name-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.2rem;
        }

        .profile-name {
          font-size: 1.35rem;
          color: #ffffff;
        }

        .profile-sub {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .profile-actions-right {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .analysis-card {
          padding: 1.75rem;
        }

        .card-header-clean {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .card-header-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .card-header-icon.bg-emerald {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .card-header-icon.bg-amber {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .card-header-icon.bg-indigo {
          background: rgba(99, 102, 241, 0.15);
          color: #818cf8;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .card-header-icon.bg-cyan {
          background: rgba(6, 182, 212, 0.15);
          color: #06b6d4;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .card-header-icon.bg-purple {
          background: rgba(168, 85, 247, 0.15);
          color: #c084fc;
          border: 1px solid rgba(168, 85, 247, 0.3);
        }

        .card-header-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .strengths-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .strength-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .strength-check {
          color: var(--accent-emerald);
          margin-top: 0.15rem;
          flex-shrink: 0;
        }

        .strength-title {
          font-size: 0.925rem;
          color: #ffffff;
          margin-bottom: 0.2rem;
        }

        .strength-desc {
          font-size: 0.825rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .keyword-card-explanation {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }

        .keyword-tip-box {
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: var(--radius-md);
          padding: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .tip-badge {
          font-size: 0.7rem;
          font-weight: 700;
          color: #a5b4fc;
          text-transform: uppercase;
        }

        .keyword-tip-box p {
          font-size: 0.8rem;
          color: #cbd5e1;
        }

        .suitable-roles-list {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .suitable-role-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          padding: 0.6rem 0.85rem;
          border-radius: var(--radius-md);
          color: #ffffff;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.2s ease;
        }

        .suitable-role-pill:hover {
          background: rgba(99, 102, 241, 0.15);
          border-color: rgba(99, 102, 241, 0.4);
          transform: translateX(3px);
        }

        .checklist-items-grid {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .checklist-item {
          padding: 1.15rem;
          background: rgba(15, 23, 42, 0.5);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .checklist-item:hover {
          border-color: rgba(99, 102, 241, 0.3);
          background: rgba(30, 41, 59, 0.5);
        }

        .checklist-item.is-completed {
          opacity: 0.65;
          background: rgba(16, 185, 129, 0.05);
          border-color: rgba(16, 185, 129, 0.2);
        }

        .checklist-left {
          display: flex;
          align-items: flex-start;
          gap: 0.85rem;
        }

        .checkbox-custom {
          width: 20px;
          height: 20px;
          border-radius: 4px;
          border: 2px solid var(--border-subtle);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 0.15rem;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .checkbox-custom.checked {
          background: var(--accent-emerald);
          border-color: var(--accent-emerald);
        }

        .sugg-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.3rem;
          flex-wrap: wrap;
        }

        .sugg-title {
          font-size: 0.95rem;
          color: #ffffff;
          font-weight: 600;
        }

        .sugg-title.strikethrough {
          text-decoration: line-through;
          color: var(--text-muted);
        }

        .sugg-desc {
          font-size: 0.825rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .jobs-matched-banner {
          padding: 1.75rem 2rem;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.12) 0%, rgba(17, 24, 39, 0.9) 100%);
          border-color: rgba(99, 102, 241, 0.3);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .jobs-banner-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .mb-4 {
          margin-bottom: 2rem;
        }

        @media (max-width: 768px) {
          .analysis-profile-bar {
            flex-direction: column;
            align-items: flex-start;
          }
          .profile-actions-right {
            width: 100%;
            justify-content: space-between;
          }
          .jobs-matched-banner {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `})]})}function $g(e,t,r,n){const i=(t||"").trim(),a=(n||"").replace(/\(.*\)/,"").trim();switch((e||"").toLowerCase()){case"linkedin":return`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(i+" "+r)}&location=${encodeURIComponent(a||"Remote")}`;case"indeed":return`https://www.indeed.com/jobs?q=${encodeURIComponent(i+" "+r)}&l=${encodeURIComponent(a||"Remote")}`;case"wellfound":return`https://wellfound.com/jobs?role=${encodeURIComponent(i)}`;case"google jobs":case"glassdoor":case"techcareers":default:return`https://www.google.com/search?q=${encodeURIComponent(i+" "+r+" jobs in "+(a||"Remote"))}&ibp=htl;jobs`}}const wn=[{id:"job-1",title:"Senior Frontend Engineer (React / TypeScript)",company:"Starlight AI Technologies",companyColor:"#6366f1",location:"Remote (US / Worldwide)",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $175,000 / yr",requiredSkills:["React","TypeScript","JavaScript","HTML5","CSS3","Redux Toolkit","REST APIs"],preferredSkills:["Next.js","Tailwind CSS","GraphQL","Jest","Web Performance Optimization"],description:"Build high-performance interactive interfaces for our enterprise generative AI analytics dashboard with React 18, TypeScript, and state management.",source:"LinkedIn",postedTime:"1 day ago",featured:!0},{id:"job-2",title:"Frontend Platform Developer",company:"CloudScale Systems",companyColor:"#06b6d4",location:"San Francisco, CA (Hybrid)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$135,000 - $160,000 / yr",requiredSkills:["React","TypeScript","Next.js","Tailwind CSS","Git","Webpack"],preferredSkills:["Micro-frontends","Cypress / Playwright E2E Testing","Design Systems","CI/CD Pipelines"],description:"Join our Design Systems squad to build reusable, accessible web components utilized by over 40 internal product squads.",source:"Indeed",postedTime:"2 days ago",featured:!1},{id:"job-3",title:"Full Stack Engineer (React + Node.js)",company:"Veloce Logistics Software",companyColor:"#10b981",location:"New York, NY (Hybrid)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$130,000 - $155,000 / yr",requiredSkills:["React","Node.js","Express.js","PostgreSQL","JavaScript","REST APIs"],preferredSkills:["TypeScript","Docker","Redis","AWS","Microservices"],description:"Help develop real-time fleet telematics, dispatch microservices, and reactive web portals for modern supply chain logistics.",source:"LinkedIn",postedTime:"Just now",featured:!0},{id:"job-4",title:"Backend Developer (Node.js / Microservices)",company:"Apex Cloud Matrix",companyColor:"#8b5cf6",location:"Austin, TX / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$145,000 - $180,000 / yr",requiredSkills:["Node.js","TypeScript","Express.js","PostgreSQL","Docker","REST APIs"],preferredSkills:["Redis","Kubernetes","GraphQL","AWS","Kafka / Event-Driven Architecture"],description:"Lead backend microservices design, high-concurrency API gateways, and distributed caching strategies.",source:"Indeed",postedTime:"3 days ago",featured:!0},{id:"job-5",title:"Python / Backend API Developer",company:"FinFlow Global Payments",companyColor:"#f59e0b",location:"Remote (Worldwide)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$125,000 - $155,000 / yr",requiredSkills:["Python","FastAPI","PostgreSQL","SQL","Docker","REST APIs","Git"],preferredSkills:["Redis","Celery","AWS","PyTest","Microservices"],description:"Design and deploy resilient payment gateways, ledger transaction engines, and webhook integrations with FastAPI and PostgreSQL.",source:"LinkedIn",postedTime:"1 day ago",featured:!1},{id:"job-6",title:"Java / Spring Boot Enterprise Developer",company:"OmniBank Financial Services",companyColor:"#ef4444",location:"Chicago, IL (Hybrid)",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $170,000 / yr",requiredSkills:["Java","Spring Boot","SQL","PostgreSQL","REST APIs","Git","Docker"],preferredSkills:["Microservices","Kafka / Event-Driven Architecture","Kubernetes","AWS","JUnit"],description:"Engineer high-throughput transactional backends, core banking APIs, and security compliance microservices using Java 21 and Spring Boot 3.",source:"Indeed",postedTime:"2 days ago",featured:!1},{id:"job-7",title:"Data Analyst & BI Specialist",company:"MarketPulse Analytics",companyColor:"#3b82f6",location:"Atlanta, GA / Remote",type:"Full-time",experienceLevel:"Mid-Level",salary:"$95,000 - $125,000 / yr",requiredSkills:["SQL","Python","Pandas","Data Visualization","Tableau","Excel"],preferredSkills:["Power BI","BigQuery / Snowflake","Statistics","A/B Testing"],description:"Transform complex multi-channel customer datasets into actionable executive BI dashboards and statistical cohort models.",source:"LinkedIn",postedTime:"3 days ago",featured:!1},{id:"job-8",title:"Data Scientist - Predictive Analytics & NLP",company:"NeuralPulse Health",companyColor:"#ec4899",location:"Boston, MA (Hybrid)",type:"Full-time",experienceLevel:"Senior",salary:"$150,000 - $185,000 / yr",requiredSkills:["Python","Machine Learning","SQL","PyTorch","Scikit-learn","Pandas","NLP"],preferredSkills:["LLM Fine-tuning / LangChain","FastAPI","Docker","MLOps (MLflow, Kubeflow)","Data Visualization"],description:"Build predictive clinical outcome classifiers, transformer-based medical entity extractors, and intelligent doctor assistance pipelines.",source:"LinkedIn",postedTime:"4 days ago",featured:!0},{id:"job-9",title:"AI / ML Engineer",company:"Synthetix Robotics",companyColor:"#f59e0b",location:"Remote",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$145,000 - $180,000 / yr",requiredSkills:["Python","Machine Learning","TensorFlow","PyTorch","FastAPI","Docker","SQL"],preferredSkills:["MLOps (MLflow, Kubeflow)","Vector Databases (Pinecone, Chroma)","Computer Vision","Git"],description:"Deploy real-time edge inference pipelines, optimize embedding models, and maintain our high-performance GPU cluster infrastructure.",source:"Indeed",postedTime:"1 day ago",featured:!0},{id:"job-10",title:"QA Automation & Test Engineer",company:"HyperQuality Labs",companyColor:"#14b8a6",location:"Remote (US / Canada)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$105,000 - $130,000 / yr",requiredSkills:["JavaScript","TypeScript","Cypress / Playwright E2E Testing","Jest","Git","REST APIs"],preferredSkills:["Selenium","CI/CD Pipelines","Docker","Performance Testing (k6)"],description:"Architect automated end-to-end testing suites, regression pipelines, and test coverage gates for our cloud SaaS platform.",source:"Indeed",postedTime:"Just now",featured:!1},{id:"job-11",title:"Software Developer (General & Cloud Systems)",company:"Nexus Infotech Solutions",companyColor:"#6366f1",location:"Seattle, WA (Hybrid)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$120,000 - $145,000 / yr",requiredSkills:["JavaScript","Python","Git","REST APIs","SQL","Docker"],preferredSkills:["AWS","TypeScript","CI/CD Pipelines","Automated Testing"],description:"Join a cross-functional squad building core cloud services, developer tooling, and automated deployment infrastructure.",source:"LinkedIn",postedTime:"2 days ago",featured:!1},{id:"job-12",title:"UI/UX & React Frontend Developer",company:"HyperCraft Studio",companyColor:"#06b6d4",location:"Remote (Worldwide)",type:"Contract / Full-time",experienceLevel:"Mid-Level",salary:"$110,000 - $135,000 / yr",requiredSkills:["React","JavaScript","HTML5","CSS3","Tailwind CSS","Git"],preferredSkills:["Figma","Web Accessibility (WCAG / a11y)","TypeScript","Next.js"],description:"Translate polished Figma design tokens into reactive, pixel-perfect frontend experiences with buttery smooth animations.",source:"Wellfound",postedTime:"Just now",featured:!1},{id:"job-13",title:"DevOps & Cloud Infrastructure Engineer",company:"TerraScale Cloud Systems",companyColor:"#10b981",location:"Austin, TX / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$150,000 - $185,000 / yr",requiredSkills:["Docker","Kubernetes","AWS","CI/CD Pipelines","Git","Linux"],preferredSkills:["Terraform","Python","Prometheus / Grafana","PostgreSQL"],description:"Manage zero-downtime Kubernetes deployments, multi-region AWS cloud architectures, and GitOps CI/CD release pipelines.",source:"LinkedIn",postedTime:"1 day ago",featured:!0},{id:"job-14",title:"Technical Product Manager (B2B SaaS)",company:"FlowMetrics Analytics",companyColor:"#3b82f6",location:"Seattle, WA / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $170,000 / yr",requiredSkills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira"],preferredSkills:["Product-Led Growth (PLG)","Data Analytics","Wireframing","Market Research"],description:"Define product vision and drive sprint cycles for our core user attribution engine and telemetry analytics suite.",source:"LinkedIn",postedTime:"5 days ago",featured:!1},{id:"job-15",title:"Junior Full Stack Web Developer",company:"BrightPath Digital",companyColor:"#8b5cf6",location:"Remote (US / India)",type:"Full-time",experienceLevel:"Junior / Entry",salary:"$75,000 - $95,000 / yr",requiredSkills:["JavaScript","HTML5","CSS3","React","Git","REST APIs"],preferredSkills:["Node.js","Tailwind CSS","SQL","TypeScript"],description:"Great entry-level opportunity for passionate developers to build customer portals, fix UI tickets, and learn modern full-stack development.",source:"Indeed",postedTime:"Just now",featured:!1},{id:"job-16",title:"Data Engineer (Big Data & ETL Pipelines)",company:"DataStream Technologies",companyColor:"#f59e0b",location:"Denver, CO (Hybrid)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$135,000 - $165,000 / yr",requiredSkills:["Python","SQL","PostgreSQL","Docker","Git","BigQuery / Snowflake"],preferredSkills:["Apache Spark","Airflow","Kafka / Event-Driven Architecture","AWS"],description:"Build automated data pipelines, schema migrations, and real-time streaming ETL workflows connecting to data warehouses.",source:"LinkedIn",postedTime:"2 days ago",featured:!1}].map(e=>({...e,applyUrl:$g(e.source,e.title,e.company,e.location)})),Lc=e=>{if(!e)return"";let t=e.trim().toLowerCase();return t==="react.js"||t==="reactjs"?"react":t==="node"||t==="nodejs"||t==="node.js"?"node.js":t==="express"||t==="expressjs"?"express.js":t==="ts"?"typescript":t==="js"?"javascript":t==="postgres"?"postgresql":t==="vue"||t==="vue.js"?"vue":t};function Hg(e=[],t){if(!t)return{matchPercentage:0,matchingSkills:[],missingSkills:[],matchTier:"Unknown",tierColor:"rose",badgeLabel:"No Data"};const r=(e||[]).map(Lc),n=new Set(r),i=t.requiredSkills||[],a=t.preferredSkills||[],s=j=>{const C=Lc(j);return n.has(C)?!0:r.some(T=>T.length>2&&C.includes(T)||C.length>2&&T.includes(C))},o=[],c=[];i.forEach(j=>{s(j)?o.push(j):c.push(j)});const f=[];a.forEach(j=>{s(j)&&f.push(j)});const y=Math.max(1,i.length),v=Math.max(1,a.length),x=o.length/y,m=f.length/v;let k=0;a.length>0?k=Math.round(x*80+m*20):k=Math.round(x*100);const g=Math.min(100,Math.max(0,k));let b="Upskill Match",u="cyan",d="Upskill Opportunity";g>=85?(b="Exceptional Match",u="emerald",d="Top Match"):g>=70?(b="Strong Match",u="indigo",d="Great Fit"):g>=50&&(b="Moderate Match",u="amber",d="Potential Fit");const h=Array.from(new Set([...o,...f]));return{jobId:t.id,matchPercentage:g,matchingSkills:h,missingSkills:c,matchingRequiredCount:o.length,totalRequiredCount:i.length,matchTier:b,tierColor:u,badgeLabel:d}}function Ic(e=[],t=[]){return t.map(r=>{const n=Hg(e,r);return{...r,...n}}).sort((r,n)=>n.matchPercentage-r.matchPercentage)}const Vg={async getRecommendedJobs(e=[],t={}){const{searchQuery:r="",location:n="all",source:i="all",minMatch:a=0,roleCategory:s="all",experienceLevel:o="all"}=t;await new Promise(f=>setTimeout(f,80));let c=Ic(e,wn);if(r.trim()){const f=r.toLowerCase();c=c.filter(y=>y.title.toLowerCase().includes(f)||y.company.toLowerCase().includes(f)||y.requiredSkills.some(v=>v.toLowerCase().includes(f))||y.preferredSkills&&y.preferredSkills.some(v=>v.toLowerCase().includes(f))||y.description.toLowerCase().includes(f))}return s!=="all"&&(c=c.filter(f=>{const y=f.title.toLowerCase(),v=(f.requiredSkills||[]).map(x=>x.toLowerCase());switch(s){case"frontend":return y.includes("frontend")||y.includes("ui/ux")||v.includes("react");case"backend":return y.includes("backend")||y.includes("node")||y.includes("spring")||y.includes("fastapi");case"fullstack":return y.includes("full stack")||y.includes("fullstack");case"python":return y.includes("python")||v.includes("python");case"java":return y.includes("java")||v.includes("java")||v.includes("spring boot");case"data-ai":return y.includes("data")||y.includes("ai")||y.includes("ml")||y.includes("machine learning");case"qa":return y.includes("qa")||y.includes("test")||y.includes("automation");case"devops":return y.includes("devops")||y.includes("cloud")||v.includes("kubernetes")||v.includes("aws");default:return!0}})),n!=="all"&&(n==="remote"?c=c.filter(f=>f.location.toLowerCase().includes("remote")):c=c.filter(f=>f.location.toLowerCase().includes(n.toLowerCase()))),i!=="all"&&(c=c.filter(f=>f.source.toLowerCase()===i.toLowerCase())),o!=="all"&&(c=c.filter(f=>f.experienceLevel.toLowerCase().includes(o.toLowerCase()))),a>0&&(c=c.filter(f=>f.matchPercentage>=a)),c},async getJobById(e,t=[]){const r=wn.find(i=>i.id===e);return r?Ic(t,[r])[0]:null},getFilterOptions(){const e=Array.from(new Set(wn.map(n=>n.location.split("(")[0].trim()))),t=Array.from(new Set(wn.map(n=>n.source))),r=Array.from(new Set(wn.map(n=>n.experienceLevel)));return{locations:e,sources:t,levels:r}}};function Gg({job:e}){const{savedJobs:t,toggleSaveJob:r}=Er(),n=t.includes(e.id),[i,a]=G.useState(!1),[s,o]=G.useState(!1),c=e.matchPercentage??50,f=e.matchingSkills||[],y=e.missingSkills||[];let v="badge-emerald";c<50?v="badge-cyan":c<70?v="badge-amber":c<85&&(v="badge-indigo");const x=()=>{navigator.clipboard.writeText(e.applyUrl||window.location.href),o(!0),setTimeout(()=>o(!1),2e3)};return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"job-card glass-card glass-card-interactive",children:[l.jsxs("div",{className:"job-card-top",children:[l.jsxs("div",{className:"job-card-company-info",children:[l.jsx("div",{className:"company-avatar",style:{backgroundColor:e.companyColor||"#6366f1"},children:e.company.substring(0,2).toUpperCase()}),l.jsxs("div",{children:[l.jsx("h3",{className:"job-title",children:e.title}),l.jsxs("div",{className:"company-sub-row",children:[l.jsx("span",{className:"company-name",children:e.company}),l.jsxs("span",{className:"job-source-pill",children:[l.jsx(wf,{size:11,className:"inline-mr"}),e.source]}),e.featured&&l.jsx("span",{className:"badge badge-cyan",children:"Featured"})]})]})]}),l.jsx("div",{className:"job-card-match-badge-wrap",children:l.jsxs("div",{className:`job-match-radial-pill ${e.tierColor||"indigo"}`,children:[l.jsx(We,{size:13}),l.jsxs("span",{className:"match-pct-text",children:[c,"%"]}),l.jsx("span",{className:"match-label-text",children:e.badgeLabel||"Match"})]})})]}),l.jsxs("div",{className:"job-meta-grid",children:[l.jsxs("div",{className:"job-meta-item",children:[l.jsx(Ng,{size:14,className:"meta-icon"}),l.jsx("span",{children:e.location})]}),l.jsxs("div",{className:"job-meta-item",children:[l.jsx(xf,{size:14,className:"meta-icon"}),l.jsx("span",{children:e.salary})]}),l.jsxs("div",{className:"job-meta-item",children:[l.jsx(so,{size:14,className:"meta-icon"}),l.jsx("span",{children:e.experienceLevel||"Mid-Level"})]}),l.jsxs("div",{className:"job-meta-item",children:[l.jsx(yf,{size:14,className:"meta-icon"}),l.jsx("span",{children:e.postedTime||"Recent"})]})]}),l.jsx("p",{className:"job-description-text",children:e.description}),l.jsxs("div",{className:"job-skills-breakdown",children:[l.jsxs("div",{className:"skills-group",children:[l.jsxs("div",{className:"skills-group-header",children:[l.jsx(Mn,{size:14,className:"text-emerald"}),l.jsxs("span",{className:"skills-group-title",children:["Matching Skills (",f.length,")"]})]}),l.jsxs("div",{className:"skills-tag-wrap",children:[f.length>0?f.slice(0,5).map(m=>l.jsxs("span",{className:"skill-tag matched",children:["✓ ",m]},m)):l.jsx("span",{className:"no-skills-muted",children:"No direct skill overlap detected"}),f.length>5&&l.jsxs("span",{className:"skill-tag matched",children:["+",f.length-5," more"]})]})]}),y.length>0&&l.jsxs("div",{className:"skills-group",children:[l.jsxs("div",{className:"skills-group-header",children:[l.jsx(Ta,{size:14,className:"text-amber"}),l.jsxs("span",{className:"skills-group-title",children:["Missing Skills (",y.length,")"]})]}),l.jsxs("div",{className:"skills-tag-wrap",children:[y.slice(0,4).map(m=>l.jsxs("span",{className:"skill-tag missing",children:["+ ",m]},m)),y.length>4&&l.jsxs("span",{className:"skill-tag missing",children:["+",y.length-4," more"]})]})]})]}),l.jsxs("div",{className:"job-card-actions",children:[l.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>a(!0),children:l.jsx("span",{children:"View Full Details"})}),l.jsxs("div",{className:"action-buttons-right",children:[l.jsx("button",{type:"button",className:`btn btn-secondary btn-icon ${n?"saved-active":""}`,onClick:()=>r(e.id),title:n?"Saved to Bookmarks":"Save Job","aria-label":"Save Job",children:l.jsx(vf,{size:16,fill:n?"#8b5cf6":"none",color:n?"#8b5cf6":"currentColor"})}),l.jsxs("a",{href:e.applyUrl,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary btn-sm apply-external-btn",title:`Opens live search on ${e.source} in a new tab`,children:[l.jsxs("span",{children:["Apply on ",e.source]}),l.jsx(vg,{size:15})]})]})]})]}),i&&l.jsx("div",{className:"modal-overlay",onClick:()=>a(!1),children:l.jsxs("div",{className:"modal-content",onClick:m=>m.stopPropagation(),children:[l.jsxs("div",{className:"modal-header",children:[l.jsxs("div",{className:"modal-header-left",children:[l.jsx("div",{className:"company-avatar",style:{backgroundColor:e.companyColor||"#6366f1"},children:e.company.substring(0,2).toUpperCase()}),l.jsxs("div",{children:[l.jsx("h2",{className:"modal-job-title",children:e.title}),l.jsxs("p",{className:"modal-company-name",children:[e.company," • ",e.location]})]})]}),l.jsx("button",{type:"button",className:"modal-close-btn",onClick:()=>a(!1),children:l.jsx(lo,{size:20})})]}),l.jsxs("div",{className:"modal-body-scroll",children:[l.jsxs("div",{className:"modal-match-summary glass-card",children:[l.jsxs("div",{className:"modal-match-score-row",children:[l.jsx("span",{className:"modal-match-label",children:"Resume Match Score:"}),l.jsxs("span",{className:`badge ${v}`,style:{fontSize:"0.85rem",padding:"0.35rem 0.75rem"},children:[c,"% • ",e.matchTier||"Match"]})]}),l.jsxs("p",{className:"modal-match-sub",children:["Calculated deterministically from ",f.length," overlapping technical competencies in your active resume."]})]}),l.jsxs("div",{className:"modal-section",children:[l.jsx("h4",{children:"Job Overview"}),l.jsx("p",{className:"modal-desc",children:e.description})]}),l.jsxs("div",{className:"modal-section",children:[l.jsx("h4",{children:"Compensation & Details"}),l.jsxs("div",{className:"modal-meta-chips",children:[l.jsxs("span",{className:"modal-chip",children:["💰 ",e.salary]}),l.jsxs("span",{className:"modal-chip",children:["📍 ",e.location]}),l.jsxs("span",{className:"modal-chip",children:["💼 ",e.type]}),l.jsxs("span",{className:"modal-chip",children:["🌐 Verified Source: ",e.source]})]})]}),l.jsxs("div",{className:"modal-section",children:[l.jsxs("h4",{children:["Required Competencies (",e.requiredSkills.length,")"]}),l.jsx("div",{className:"skills-tag-wrap mt-2",children:e.requiredSkills.map(m=>{const k=f.includes(m);return l.jsxs("span",{className:`skill-tag ${k?"matched":"missing"}`,children:[k?"✓ ":"✕ "," ",m]},m)})})]}),e.preferredSkills&&e.preferredSkills.length>0&&l.jsxs("div",{className:"modal-section",children:[l.jsxs("h4",{children:["Preferred / Bonus Skills (",e.preferredSkills.length,")"]}),l.jsx("div",{className:"skills-tag-wrap mt-2",children:e.preferredSkills.map(m=>{const k=f.includes(m);return l.jsxs("span",{className:`skill-tag ${k?"matched":"recommended"}`,children:[k?"✓ ":"+ "," ",m]},m)})})]}),l.jsxs("div",{className:"modal-tips-box",children:[l.jsx("h5",{children:"💡 External Application Destination:"}),l.jsxs("p",{children:["Clicking below opens live search results for ",l.jsxs("strong",{children:['"',e.title,'"']})," on ",l.jsx("strong",{children:e.source})," in a new browser tab."]})]})]}),l.jsxs("div",{className:"modal-footer",children:[l.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:x,children:[l.jsx(Pg,{size:14}),l.jsx("span",{children:s?"Link Copied!":"Share Destination"})]}),l.jsxs("a",{href:e.applyUrl,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary",children:[l.jsxs("span",{children:["Proceed to ",e.source," Application ↗"]}),l.jsx(jg,{size:16})]})]})]})}),l.jsx("style",{children:`
        .job-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          position: relative;
        }

        .job-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }

        .job-card-company-info {
          display: flex;
          align-items: center;
          gap: 0.9rem;
        }

        .company-avatar {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.95rem;
          color: #ffffff;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
          flex-shrink: 0;
        }

        .job-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.25;
        }

        .company-sub-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.25rem;
          flex-wrap: wrap;
        }

        .company-name {
          font-size: 0.875rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .job-source-pill {
          font-size: 0.725rem;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.05);
          padding: 0.1rem 0.45rem;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        .inline-mr {
          margin-right: 2px;
        }

        .job-card-match-badge-wrap {
          flex-shrink: 0;
        }

        .job-match-radial-pill {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-full);
          font-weight: 700;
        }

        .job-match-radial-pill.emerald {
          background: rgba(16, 185, 129, 0.15);
          color: #6ee7b7;
          border: 1px solid rgba(16, 185, 129, 0.4);
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.2);
        }

        .job-match-radial-pill.indigo {
          background: rgba(99, 102, 241, 0.15);
          color: #c7d2fe;
          border: 1px solid rgba(99, 102, 241, 0.4);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.2);
        }

        .job-match-radial-pill.amber {
          background: rgba(245, 158, 11, 0.15);
          color: #fde68a;
          border: 1px solid rgba(245, 158, 11, 0.4);
        }

        .job-match-radial-pill.cyan {
          background: rgba(6, 182, 212, 0.15);
          color: #67e8f9;
          border: 1px solid rgba(6, 182, 212, 0.4);
        }

        .job-match-radial-pill.rose {
          background: rgba(239, 68, 68, 0.15);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .match-pct-text {
          font-family: var(--font-heading);
          font-size: 1rem;
        }

        .match-label-text {
          font-size: 0.7rem;
          text-transform: uppercase;
          opacity: 0.9;
        }

        .job-meta-grid {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
          font-size: 0.825rem;
          color: var(--text-secondary);
        }

        .job-meta-item {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .meta-icon {
          color: var(--accent-indigo-light);
        }

        .job-description-text {
          font-size: 0.885rem;
          line-height: 1.55;
          color: #94a3b8;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .job-skills-breakdown {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.2);
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.04);
        }

        .skills-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .skills-group-header {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .skills-tag-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
        }

        .no-skills-muted {
          font-size: 0.775rem;
          color: var(--text-muted);
          font-style: italic;
        }

        .job-card-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 0.25rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .action-buttons-right {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .apply-external-btn {
          white-space: nowrap;
        }

        .saved-active {
          border-color: var(--accent-violet) !important;
          background: rgba(139, 92, 246, 0.15) !important;
        }

        /* Modal Styles */
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .modal-header-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .modal-job-title {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .modal-company-name {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .modal-close-btn {
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.4rem;
          border-radius: var(--radius-sm);
        }

        .modal-close-btn:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.08);
        }

        .modal-body-scroll {
          max-height: 60vh;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          padding-right: 0.5rem;
        }

        .modal-match-summary {
          padding: 1rem;
          border-radius: var(--radius-md);
        }

        .modal-match-score-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .modal-match-label {
          font-weight: 600;
          color: var(--text-primary);
          font-size: 0.9rem;
        }

        .modal-match-sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .modal-section h4 {
          font-size: 0.95rem;
          color: #ffffff;
          margin-bottom: 0.4rem;
        }

        .modal-desc {
          font-size: 0.875rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        .modal-meta-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .modal-chip {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.8rem;
          color: var(--text-primary);
        }

        .modal-tips-box {
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: var(--radius-md);
          padding: 0.9rem;
        }

        .modal-tips-box h5 {
          font-size: 0.85rem;
          color: #a5b4fc;
          margin-bottom: 0.25rem;
        }

        .modal-tips-box p {
          font-size: 0.8rem;
          color: #e0e7ff;
          line-height: 1.45;
        }

        .modal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 1.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-subtle);
        }
      `})]})}function Qg(){const[e,t]=ig(),r=e.get("search")||"",{analysisResult:n,userSkills:i,savedJobs:a}=Er(),[s,o]=G.useState([]),[c,f]=G.useState(!0),[y,v]=G.useState(r),[x,m]=G.useState("all"),[k,g]=G.useState("all"),[b,u]=G.useState("all"),[d,h]=G.useState(0),[j,C]=G.useState(!1),T=[{id:"all",label:"All Openings"},{id:"frontend",label:"Frontend"},{id:"backend",label:"Backend"},{id:"fullstack",label:"Full Stack"},{id:"python",label:"Python"},{id:"java",label:"Java"},{id:"data-ai",label:"Data & AI"},{id:"qa",label:"QA & Testing"},{id:"devops",label:"DevOps"}];G.useEffect(()=>{let D=!0;async function ee(){f(!0);const P=await Vg.getRecommendedJobs(i,{searchQuery:y,roleCategory:x,location:k,source:b,minMatch:d});if(!D)return;let B=P;j&&(B=B.filter(w=>a.includes(w.id))),o(B),f(!1)}return ee(),()=>{D=!1}},[i,y,x,k,b,d,j,a]);const R=D=>{D.preventDefault(),t(y?{search:y}:{})},M=()=>{v(""),m("all"),g("all"),u("all"),h(0),C(!1),t({})},I=s.filter(D=>D.matchPercentage>=70).length;return l.jsxs("div",{className:"page-wrapper container",children:[l.jsxs("div",{className:"jobs-header-section",children:[l.jsxs("div",{className:"jobs-header-left",children:[l.jsxs("span",{className:"badge badge-emerald mb-2",children:[l.jsx(We,{size:14})," AI Skill-Match Engine Active"]}),l.jsxs("h1",{className:"section-title",children:[l.jsx(an,{className:"text-indigo",size:28}),"Recommended Jobs"]}),l.jsxs("p",{className:"section-desc",children:["Showing ",l.jsxs("strong",{children:[s.length," tailored opportunities"]})," ranked by overlapping skill math against your ",i.length," extracted competencies."]})]}),l.jsxs("div",{className:"active-profile-card glass-card",children:[l.jsx("span",{className:"profile-active-label",children:"Active Candidate Profile:"}),l.jsxs("span",{className:"profile-active-name",children:[(n==null?void 0:n.candidateName)||"Active Resume"," (",(n==null?void 0:n.detectedRole)||"Software Profile",")"]}),l.jsxs("div",{className:"profile-active-meta",children:[l.jsxs("span",{className:"badge badge-indigo",children:[i.length," Verified Skills"]}),l.jsxs("span",{className:"badge badge-emerald",children:[I," Strong Matches (70%+)"]})]})]})]}),l.jsx("div",{className:"role-categories-bar",children:T.map(D=>l.jsx("button",{type:"button",className:`role-cat-chip ${x===D.id?"active":""}`,onClick:()=>m(D.id),children:l.jsx("span",{children:D.label})},D.id))}),l.jsxs("div",{className:"filter-controls-card glass-card",children:[l.jsxs("form",{onSubmit:R,className:"search-form-row",children:[l.jsxs("div",{className:"search-input-wrap",children:[l.jsx(kf,{size:18,className:"search-icon"}),l.jsx("input",{type:"text",placeholder:"Search by job title (e.g. Python, Frontend, Java), company, or skill...",value:y,onChange:D=>v(D.target.value),className:"search-input"}),y&&l.jsx("button",{type:"button",className:"search-clear-btn",onClick:()=>{v(""),t({})},children:"✕"})]}),l.jsx("button",{type:"submit",className:"btn btn-primary",children:l.jsx("span",{children:"Search"})})]}),l.jsxs("div",{className:"filter-dropdowns-row",children:[l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{className:"filter-label",children:"Match Quality Filter"}),l.jsxs("select",{value:d,onChange:D=>h(Number(D.target.value)),className:"filter-select",children:[l.jsx("option",{value:"0",children:"All Match Tiers (Show All)"}),l.jsx("option",{value:"80",children:"Top Match (80%+)"}),l.jsx("option",{value:"65",children:"Great Fit (65%+)"}),l.jsx("option",{value:"50",children:"Potential Fit (50%+)"})]})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{className:"filter-label",children:"Location / Work Mode"}),l.jsxs("select",{value:k,onChange:D=>g(D.target.value),className:"filter-select",children:[l.jsx("option",{value:"all",children:"All Locations"}),l.jsx("option",{value:"remote",children:"Remote Only"}),l.jsx("option",{value:"San Francisco",children:"San Francisco, CA"}),l.jsx("option",{value:"New York",children:"New York, NY"}),l.jsx("option",{value:"Austin",children:"Austin, TX"}),l.jsx("option",{value:"Seattle",children:"Seattle, WA"}),l.jsx("option",{value:"Boston",children:"Boston, MA"}),l.jsx("option",{value:"Chicago",children:"Chicago, IL"})]})]}),l.jsxs("div",{className:"filter-group",children:[l.jsx("label",{className:"filter-label",children:"Job Source Portal"}),l.jsxs("select",{value:b,onChange:D=>u(D.target.value),className:"filter-select",children:[l.jsx("option",{value:"all",children:"All Verified Portals"}),l.jsx("option",{value:"LinkedIn",children:"LinkedIn"}),l.jsx("option",{value:"Indeed",children:"Indeed"}),l.jsx("option",{value:"Wellfound",children:"Wellfound"})]})]}),l.jsxs("div",{className:"filter-group filter-toggle-group",children:[l.jsx("label",{className:"filter-label",children:"Bookmarks"}),l.jsxs("button",{type:"button",className:`filter-toggle-btn ${j?"active":""}`,onClick:()=>C(!j),children:[l.jsx(vf,{size:14,fill:j?"currentColor":"none"}),l.jsxs("span",{children:["Saved (",a.length,")"]})]})]}),l.jsxs("button",{type:"button",className:"filter-reset-btn",onClick:M,title:"Reset all filters",children:[l.jsx(zg,{size:14}),l.jsx("span",{children:"Reset"})]})]})]}),l.jsxs("div",{className:"results-count-bar",children:[l.jsxs("span",{className:"results-text",children:["Showing ",l.jsx("strong",{children:s.length})," matching positions (Ranked by Skill Match %)"]}),l.jsxs("div",{className:"results-sort-wrap",children:[l.jsx(wf,{size:14,className:"text-emerald"}),l.jsx("span",{className:"text-xs text-secondary",children:'All "Apply" buttons direct to live search destinations'})]})]}),c?l.jsxs("div",{className:"jobs-loading-wrap glass-card",children:[l.jsx("div",{className:"spinner-indigo"}),l.jsx("p",{className:"text-secondary text-sm",children:"Computing skill match intersections across open positions..."})]}):s.length>0?l.jsx("div",{className:"jobs-grid",children:s.map(D=>l.jsx(Gg,{job:D},D.id))}):l.jsxs("div",{className:"no-jobs-card glass-card text-center",children:[l.jsx(Ta,{size:40,className:"text-amber mx-auto mb-3"}),l.jsx("h3",{className:"text-white text-xl font-bold mb-2",children:"No Jobs Match Your Current Filters"}),l.jsx("p",{className:"text-secondary mb-4",children:"Try switching role category tabs, clearing search keywords, or resetting your filter criteria."}),l.jsx("button",{onClick:M,className:"btn btn-primary",children:l.jsx("span",{children:"Show All 16+ Jobs"})})]}),l.jsx("style",{children:`
        .jobs-header-section {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1.5rem;
        }

        .active-profile-card {
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          min-width: 260px;
        }

        .profile-active-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .profile-active-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: #ffffff;
          margin-bottom: 0.25rem;
        }

        .profile-active-meta {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .role-categories-bar {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          padding-bottom: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .role-cat-chip {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.45rem 0.9rem;
          border-radius: var(--radius-full);
          font-size: 0.825rem;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .role-cat-chip:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
          border-color: rgba(255, 255, 255, 0.2);
        }

        .role-cat-chip.active {
          background: rgba(99, 102, 241, 0.18);
          border-color: var(--accent-indigo);
          color: #ffffff;
          box-shadow: 0 0 12px rgba(99, 102, 241, 0.3);
        }

        .filter-controls-card {
          padding: 1.5rem;
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .search-form-row {
          display: flex;
          gap: 0.75rem;
        }

        .search-input-wrap {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 1rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem 0.75rem 2.75rem;
          color: #ffffff;
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.2s ease;
        }

        .search-input:focus {
          border-color: var(--accent-indigo);
          box-shadow: 0 0 10px rgba(99, 102, 241, 0.25);
        }

        .search-clear-btn {
          position: absolute;
          right: 0.75rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.9rem;
        }

        .filter-dropdowns-row {
          display: flex;
          align-items: flex-end;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          flex: 1;
          min-width: 140px;
        }

        .filter-label {
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        .filter-select {
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          color: #ffffff;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          outline: none;
          cursor: pointer;
        }

        .filter-select:focus {
          border-color: var(--accent-indigo);
        }

        .filter-toggle-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid var(--border-subtle);
          color: var(--text-secondary);
          padding: 0.55rem 0.85rem;
          border-radius: var(--radius-md);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          height: 38px;
        }

        .filter-toggle-btn.active {
          background: rgba(139, 92, 246, 0.15);
          color: #c084fc;
          border-color: rgba(139, 92, 246, 0.4);
        }

        .filter-reset-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          font-size: 0.825rem;
          padding: 0.55rem 0.75rem;
          cursor: pointer;
          transition: color 0.2s ease;
          height: 38px;
        }

        .filter-reset-btn:hover {
          color: var(--text-primary);
        }

        .results-count-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding: 0 0.5rem;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .results-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .results-sort-wrap {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .jobs-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .jobs-loading-wrap {
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }

        .spinner-indigo {
          width: 36px;
          height: 36px;
          border: 3px solid rgba(99, 102, 241, 0.2);
          border-top-color: var(--accent-indigo);
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .no-jobs-card {
          padding: 3.5rem 2rem;
        }

        @media (max-width: 900px) {
          .jobs-grid {
            grid-template-columns: 1fr;
          }
          .filter-dropdowns-row {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `})]})}function Zg(){const{analysisResult:e,completedTasks:t,toggleTask:r}=Er(),[n,i]=G.useState(!1);if(!e)return l.jsx("div",{className:"page-wrapper container text-center",children:l.jsxs("div",{className:"glass-card p-5 max-w-lg mx-auto",children:[l.jsx(cl,{className:"text-indigo mx-auto mb-3",size:40}),l.jsx("h2",{className:"text-white text-xl font-bold mb-2",children:"No Analysis Profile Available"}),l.jsx("p",{className:"text-secondary mb-4",children:"Please upload or analyze a resume to generate your personalized career insights."}),l.jsx(Te,{to:"/upload",className:"btn btn-primary",children:l.jsx("span",{children:"Upload Resume"})})]})});const{candidateName:a,detectedRole:s,atsScore:o,existingSkills:c=[],recommendedSkills:f=[],suitableJobRoles:y=[],improvementSuggestions:v=[]}=e,x=Math.max(1,v.length),m=t.length,k=m/x,g=Math.min(99,Math.round(o+(100-o)*k*.8)),b=[{role:y[0]||"Senior Engineer",salaryRange:"$145,000 - $185,000 / yr",demandLevel:"Very High (+24% YoY)",difficulty:"Moderate",keyGaps:f.slice(0,2),timeframe:"3 - 6 Months"},{role:y[1]||"Technical Lead / Architect",salaryRange:"$170,000 - $220,000 / yr",demandLevel:"High (+18% YoY)",difficulty:"Advanced",keyGaps:f.slice(1,4),timeframe:"6 - 12 Months"},{role:y[2]||"Engineering / Product Manager",salaryRange:"$160,000 - $210,000 / yr",demandLevel:"High (+15% YoY)",difficulty:"Leadership Focus",keyGaps:["Cross-functional Alignment","Roadmapping","Agile Governance"],timeframe:"6 - 18 Months"}],u=f.slice(0,4).map((h,j)=>({skill:h,level:j===0?"Essential":j===1?"High Impact":"Differentiating",hours:15+j*10,topics:["Core Architecture","Production Patterns","Hands-on Portfolio Project"],linkName:`Master ${h} for ${s}`})),d=()=>{const h=`CAREER SYNC AI - CAREER INSIGHTS REPORT
=======================================
Candidate: ${a}
Detected Role: ${s}
Current ATS Score: ${o}/100
Projected ATS Score: ${g}/100

EXISTING SKILLS:
${c.join(", ")}

RECOMMENDED HIGH-IMPACT SKILLS TO LEARN:
${f.join(", ")}

TARGET CAREER PATHS:
${b.map(R=>`- ${R.role}: ${R.salaryRange} (${R.demandLevel})`).join(`
`)}

ACTIONABLE IMPROVEMENT CHECKLIST:
${v.map(R=>`[${t.includes(R.id)?"X":" "}] ${R.title}: ${R.description}`).join(`
`)}
`,j=new Blob([h],{type:"text/plain;charset=utf-8"}),C=URL.createObjectURL(j),T=document.createElement("a");T.href=C,T.download=`${a.replace(/\s+/g,"_")}_Career_Sync_Report.txt`,T.click(),URL.revokeObjectURL(C),i(!0),setTimeout(()=>i(!1),2500)};return l.jsxs("div",{className:"page-wrapper container",children:[l.jsxs("div",{className:"insights-header-section",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"badge badge-cyan mb-2",children:[l.jsx(cl,{size:14})," Strategic Career Trajectory"]}),l.jsx("h1",{className:"section-title",children:"Career Insights & Growth Roadmap"}),l.jsx("p",{className:"section-desc",children:"Data-backed career paths, salary benchmarks, and targeted skill acquisition to propel your career forward."})]}),l.jsxs("button",{onClick:d,className:"btn btn-secondary btn-sm",children:[n?l.jsx(ao,{size:16,className:"text-emerald"}):l.jsx(Sg,{size:16}),l.jsx("span",{children:n?"Report Downloaded":"Export Career Plan"})]})]}),l.jsxs("div",{className:"score-projection-card glass-card mb-4",children:[l.jsxs("div",{className:"projection-left",children:[l.jsxs("div",{className:"projection-scores-row",children:[l.jsxs("div",{className:"score-box",children:[l.jsx("span",{className:"score-type",children:"Current ATS Score"}),l.jsx("span",{className:"score-digit current",children:o})]}),l.jsx("div",{className:"projection-arrow",children:l.jsx(Sr,{size:22})}),l.jsxs("div",{className:"score-box",children:[l.jsx("span",{className:"score-type",children:"Projected Potential"}),l.jsx("span",{className:"score-digit projected",children:g})]})]}),l.jsxs("p",{className:"projection-note",children:["Completing your ",l.jsxs("strong",{children:[v.length," action items"]})," will elevate your resume from the ",l.jsxs("strong",{children:[o,"th"]})," to the ",l.jsxs("strong",{children:[g,"th"]})," percentile of applicant pools."]})]}),l.jsxs("div",{className:"projection-right",children:[l.jsxs("div",{className:"tasks-progress-header",children:[l.jsx("span",{className:"tasks-progress-label",children:"Action Checklist Progress"}),l.jsxs("span",{className:"tasks-progress-val",children:[m," / ",x," Completed"]})]}),l.jsx("div",{className:"tasks-track",children:l.jsx("div",{className:"tasks-fill",style:{width:`${m/x*100}%`}})}),l.jsx(Te,{to:"/analysis",className:"btn btn-outline btn-sm mt-3",children:l.jsx("span",{children:"Update Checklist in Analysis"})})]})]}),l.jsxs("div",{className:"section-header-clean mb-3",children:[l.jsxs("h2",{className:"text-xl text-white font-bold flex items-center gap-2",children:[l.jsx(Sf,{className:"text-indigo",size:22}),"Recommended Next-Level Career Roles"]}),l.jsx("p",{className:"text-secondary text-sm",children:"High-probability career paths that leverage your current skill set with minimal upskilling requirements."})]}),l.jsx("div",{className:"grid-3 mb-4",children:b.map((h,j)=>l.jsxs("div",{className:"career-path-card glass-card",children:[l.jsxs("div",{className:"path-header",children:[l.jsxs("span",{className:"badge badge-indigo",children:["Path 0",j+1]}),l.jsx("span",{className:"badge badge-emerald",children:h.demandLevel})]}),l.jsx("h3",{className:"path-role-name",children:h.role}),l.jsxs("div",{className:"path-metrics-list",children:[l.jsxs("div",{className:"path-metric-row",children:[l.jsx(xf,{size:15,className:"text-emerald"}),l.jsx("span",{children:l.jsx("strong",{children:h.salaryRange})})]}),l.jsxs("div",{className:"path-metric-row",children:[l.jsx(yf,{size:15,className:"text-cyan"}),l.jsxs("span",{children:["Transition Timeframe: ",l.jsx("strong",{children:h.timeframe})]})]}),l.jsxs("div",{className:"path-metric-row",children:[l.jsx(so,{size:15,className:"text-amber"}),l.jsxs("span",{children:["Skill Difficulty: ",l.jsx("strong",{children:h.difficulty})]})]})]}),l.jsxs("div",{className:"path-gaps-box",children:[l.jsx("span",{className:"gaps-label",children:"Key Competency Gaps to Bridge:"}),l.jsx("div",{className:"skills-tag-wrap mt-1",children:h.keyGaps.map(C=>l.jsxs("span",{className:"skill-tag recommended",children:["+ ",C]},C))})]}),l.jsxs(Te,{to:`/jobs?search=${encodeURIComponent(h.role.split(" ")[0])}`,className:"btn btn-secondary btn-sm mt-auto",children:[l.jsxs("span",{children:["Explore ",h.role," Openings"]}),l.jsx(Sr,{size:14})]})]},h.role))}),l.jsxs("div",{className:"glass-card p-4 mb-4",children:[l.jsx("div",{className:"roadmap-header",children:l.jsxs("div",{className:"roadmap-title-wrap",children:[l.jsx(xg,{className:"text-cyan",size:22}),l.jsxs("div",{children:[l.jsx("h3",{children:"High-ROI Skills Acquisition Roadmap"}),l.jsxs("p",{className:"text-secondary text-sm",children:["Targeted technical proficiencies that maximize candidate interview callback rates for ",s," positions."]})]})]})}),l.jsx("div",{className:"roadmap-timeline",children:u.map((h,j)=>l.jsxs("div",{className:"roadmap-step-card glass-card",children:[l.jsxs("div",{className:"roadmap-step-left",children:[l.jsxs("div",{className:"roadmap-step-num",children:["Step ",j+1]}),l.jsx("h4",{className:"roadmap-skill-title",children:h.skill}),l.jsx("span",{className:"badge badge-cyan",children:h.level})]}),l.jsx("div",{className:"roadmap-step-details",children:l.jsxs("div",{className:"roadmap-topics-list",children:[l.jsx("span",{className:"topics-heading",children:"Core Milestones:"}),l.jsx("div",{className:"topics-pills",children:h.topics.map(C=>l.jsxs("span",{className:"topic-pill",children:["• ",C]},C))})]})}),l.jsxs("div",{className:"roadmap-step-right",children:[l.jsxs("span",{className:"roadmap-hours",children:["~",h.hours," hrs study"]}),l.jsx("span",{className:"badge badge-emerald",children:"High Job Demand"})]})]},h.skill))})]}),l.jsx("style",{children:`
        .insights-header-section {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .score-projection-card {
          padding: 2rem;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2.5rem;
          align-items: center;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(17, 24, 39, 0.85) 100%);
          border-color: rgba(99, 102, 241, 0.25);
        }

        .projection-scores-row {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 0.75rem;
        }

        .score-box {
          display: flex;
          flex-direction: column;
        }

        .score-type {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .score-digit {
          font-family: var(--font-heading);
          font-size: 2.75rem;
          font-weight: 800;
          line-height: 1;
        }

        .score-digit.current {
          color: #ffffff;
        }

        .score-digit.projected {
          background: var(--gradient-emerald);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .projection-arrow {
          color: var(--accent-indigo-light);
        }

        .projection-note {
          font-size: 0.885rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .projection-right {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.25);
          padding: 1.25rem;
          border-radius: var(--radius-md);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .tasks-progress-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.825rem;
        }

        .tasks-progress-label {
          color: #ffffff;
          font-weight: 600;
        }

        .tasks-progress-val {
          color: #6ee7b7;
          font-family: var(--font-mono);
        }

        .tasks-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .tasks-fill {
          height: 100%;
          background: var(--gradient-brand);
          border-radius: var(--radius-full);
          transition: width 0.6s ease;
        }

        .section-header-clean {
          margin-bottom: 1.5rem;
        }

        .career-path-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .path-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .path-role-name {
          font-size: 1.2rem;
          color: #ffffff;
        }

        .path-metrics-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.825rem;
          color: var(--text-secondary);
        }

        .path-metric-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .path-gaps-box {
          background: rgba(0, 0, 0, 0.2);
          padding: 0.85rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .gaps-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 600;
        }

        .roadmap-header {
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-subtle);
        }

        .roadmap-title-wrap {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }

        .roadmap-timeline {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .roadmap-step-card {
          padding: 1.25rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .roadmap-step-left {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          min-width: 180px;
        }

        .roadmap-step-num {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-transform: uppercase;
          font-weight: 700;
        }

        .roadmap-skill-title {
          font-size: 1.1rem;
          color: #ffffff;
        }

        .roadmap-step-details {
          flex: 1;
        }

        .topics-heading {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: block;
          margin-bottom: 0.25rem;
        }

        .topics-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .topic-pill {
          font-size: 0.8rem;
          color: #cbd5e1;
        }

        .roadmap-step-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.35rem;
        }

        .roadmap-hours {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-family: var(--font-mono);
        }

        .mb-3 { margin-bottom: 1.25rem; }
        .mb-4 { margin-bottom: 2rem; }

        @media (max-width: 800px) {
          .score-projection-card {
            grid-template-columns: 1fr;
          }
          .roadmap-step-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .roadmap-step-right {
            align-items: flex-start;
          }
        }
      `})]})}function Kg(){const{pathname:e}=Nr();return G.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"smooth"})},[e]),null}function Jg(){return l.jsx(pg,{children:l.jsxs(Xm,{children:[l.jsx(Kg,{}),l.jsx(Mg,{}),l.jsx("main",{style:{flex:1},children:l.jsxs(Hm,{children:[l.jsx(ur,{path:"/",element:l.jsx(Mc,{})}),l.jsx(ur,{path:"/upload",element:l.jsx(Og,{})}),l.jsx(ur,{path:"/analysis",element:l.jsx(Wg,{})}),l.jsx(ur,{path:"/jobs",element:l.jsx(Qg,{})}),l.jsx(ur,{path:"/insights",element:l.jsx(Zg,{})}),l.jsx(ur,{path:"*",element:l.jsx(Mc,{})})]})}),l.jsx(Lg,{})]})})}us.createRoot(document.getElementById("root")).render(l.jsx(Zc.StrictMode,{children:l.jsx(Jg,{})}));
