function lf(e,t){for(var r=0;r<t.length;r++){const n=t[r];if(typeof n!="string"&&!Array.isArray(n)){for(const l in n)if(l!=="default"&&!(l in e)){const a=Object.getOwnPropertyDescriptor(n,l);a&&Object.defineProperty(e,l,a.get?a:{enumerable:!0,get:()=>n[l]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))n(l);new MutationObserver(l=>{for(const a of l)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function r(l){const a={};return l.integrity&&(a.integrity=l.integrity),l.referrerPolicy&&(a.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?a.credentials="include":l.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(l){if(l.ep)return;l.ep=!0;const a=r(l);fetch(l.href,a)}})();function af(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var hc={exports:{}},Gl={},gc={exports:{}},U={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dn=Symbol.for("react.element"),sf=Symbol.for("react.portal"),of=Symbol.for("react.fragment"),cf=Symbol.for("react.strict_mode"),uf=Symbol.for("react.profiler"),df=Symbol.for("react.provider"),ff=Symbol.for("react.context"),pf=Symbol.for("react.forward_ref"),mf=Symbol.for("react.suspense"),hf=Symbol.for("react.memo"),gf=Symbol.for("react.lazy"),Qs=Symbol.iterator;function vf(e){return e===null||typeof e!="object"?null:(e=Qs&&e[Qs]||e["@@iterator"],typeof e=="function"?e:null)}var vc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yc=Object.assign,xc={};function Ur(e,t,r){this.props=e,this.context=t,this.refs=xc,this.updater=r||vc}Ur.prototype.isReactComponent={};Ur.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ur.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function wc(){}wc.prototype=Ur.prototype;function Bi(e,t,r){this.props=e,this.context=t,this.refs=xc,this.updater=r||vc}var Wi=Bi.prototype=new wc;Wi.constructor=Bi;yc(Wi,Ur.prototype);Wi.isPureReactComponent=!0;var Gs=Array.isArray,kc=Object.prototype.hasOwnProperty,Vi={current:null},Sc={key:!0,ref:!0,__self:!0,__source:!0};function jc(e,t,r){var n,l={},a=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(a=""+t.key),t)kc.call(t,n)&&!Sc.hasOwnProperty(n)&&(l[n]=t[n]);var o=arguments.length-2;if(o===1)l.children=r;else if(1<o){for(var c=Array(o),u=0;u<o;u++)c[u]=arguments[u+2];l.children=c}if(e&&e.defaultProps)for(n in o=e.defaultProps,o)l[n]===void 0&&(l[n]=o[n]);return{$$typeof:Dn,type:e,key:a,ref:s,props:l,_owner:Vi.current}}function yf(e,t){return{$$typeof:Dn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Hi(e){return typeof e=="object"&&e!==null&&e.$$typeof===Dn}function xf(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Js=/\/+/g;function ma(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xf(""+e.key):t.toString(36)}function sl(e,t,r,n,l){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(a){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Dn:case sf:s=!0}}if(s)return s=e,l=l(s),e=n===""?"."+ma(s,0):n,Gs(l)?(r="",e!=null&&(r=e.replace(Js,"$&/")+"/"),sl(l,t,r,"",function(u){return u})):l!=null&&(Hi(l)&&(l=yf(l,r+(!l.key||s&&s.key===l.key?"":(""+l.key).replace(Js,"$&/")+"/")+e)),t.push(l)),1;if(s=0,n=n===""?".":n+":",Gs(e))for(var o=0;o<e.length;o++){a=e[o];var c=n+ma(a,o);s+=sl(a,t,r,c,l)}else if(c=vf(e),typeof c=="function")for(e=c.call(e),o=0;!(a=e.next()).done;)a=a.value,c=n+ma(a,o++),s+=sl(a,t,r,c,l);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Wn(e,t,r){if(e==null)return e;var n=[],l=0;return sl(e,n,"","",function(a){return t.call(r,a,l++)}),n}function wf(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ne={current:null},ol={transition:null},kf={ReactCurrentDispatcher:Ne,ReactCurrentBatchConfig:ol,ReactCurrentOwner:Vi};function Nc(){throw Error("act(...) is not supported in production builds of React.")}U.Children={map:Wn,forEach:function(e,t,r){Wn(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return Wn(e,function(){t++}),t},toArray:function(e){return Wn(e,function(t){return t})||[]},only:function(e){if(!Hi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};U.Component=Ur;U.Fragment=of;U.Profiler=uf;U.PureComponent=Bi;U.StrictMode=cf;U.Suspense=mf;U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kf;U.act=Nc;U.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=yc({},e.props),l=e.key,a=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,s=Vi.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var o=e.type.defaultProps;for(c in t)kc.call(t,c)&&!Sc.hasOwnProperty(c)&&(n[c]=t[c]===void 0&&o!==void 0?o[c]:t[c])}var c=arguments.length-2;if(c===1)n.children=r;else if(1<c){o=Array(c);for(var u=0;u<c;u++)o[u]=arguments[u+2];n.children=o}return{$$typeof:Dn,type:e.type,key:l,ref:a,props:n,_owner:s}};U.createContext=function(e){return e={$$typeof:ff,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:df,_context:e},e.Consumer=e};U.createElement=jc;U.createFactory=function(e){var t=jc.bind(null,e);return t.type=e,t};U.createRef=function(){return{current:null}};U.forwardRef=function(e){return{$$typeof:pf,render:e}};U.isValidElement=Hi;U.lazy=function(e){return{$$typeof:gf,_payload:{_status:-1,_result:e},_init:wf}};U.memo=function(e,t){return{$$typeof:hf,type:e,compare:t===void 0?null:t}};U.startTransition=function(e){var t=ol.transition;ol.transition={};try{e()}finally{ol.transition=t}};U.unstable_act=Nc;U.useCallback=function(e,t){return Ne.current.useCallback(e,t)};U.useContext=function(e){return Ne.current.useContext(e)};U.useDebugValue=function(){};U.useDeferredValue=function(e){return Ne.current.useDeferredValue(e)};U.useEffect=function(e,t){return Ne.current.useEffect(e,t)};U.useId=function(){return Ne.current.useId()};U.useImperativeHandle=function(e,t,r){return Ne.current.useImperativeHandle(e,t,r)};U.useInsertionEffect=function(e,t){return Ne.current.useInsertionEffect(e,t)};U.useLayoutEffect=function(e,t){return Ne.current.useLayoutEffect(e,t)};U.useMemo=function(e,t){return Ne.current.useMemo(e,t)};U.useReducer=function(e,t,r){return Ne.current.useReducer(e,t,r)};U.useRef=function(e){return Ne.current.useRef(e)};U.useState=function(e){return Ne.current.useState(e)};U.useSyncExternalStore=function(e,t,r){return Ne.current.useSyncExternalStore(e,t,r)};U.useTransition=function(){return Ne.current.useTransition()};U.version="18.3.1";gc.exports=U;var N=gc.exports;const bc=af(N),Sf=lf({__proto__:null,default:bc},[N]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jf=N,Nf=Symbol.for("react.element"),bf=Symbol.for("react.fragment"),Cf=Object.prototype.hasOwnProperty,Ef=jf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Pf={key:!0,ref:!0,__self:!0,__source:!0};function Cc(e,t,r){var n,l={},a=null,s=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)Cf.call(t,n)&&!Pf.hasOwnProperty(n)&&(l[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)l[n]===void 0&&(l[n]=t[n]);return{$$typeof:Nf,type:e,key:a,ref:s,props:l,_owner:Ef.current}}Gl.Fragment=bf;Gl.jsx=Cc;Gl.jsxs=Cc;hc.exports=Gl;var i=hc.exports,Ba={},Ec={exports:{}},Fe={},Pc={exports:{}},zc={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(M,F){var y=M.length;M.push(F);e:for(;0<y;){var g=y-1>>>1,z=M[g];if(0<l(z,F))M[g]=F,M[y]=z,y=g;else break e}}function r(M){return M.length===0?null:M[0]}function n(M){if(M.length===0)return null;var F=M[0],y=M.pop();if(y!==F){M[0]=y;e:for(var g=0,z=M.length,_=z>>>1;g<_;){var I=2*(g+1)-1,O=M[I],D=I+1,A=M[D];if(0>l(O,y))D<z&&0>l(A,O)?(M[g]=A,M[D]=y,g=D):(M[g]=O,M[I]=y,g=I);else if(D<z&&0>l(A,y))M[g]=A,M[D]=y,g=D;else break e}}return F}function l(M,F){var y=M.sortIndex-F.sortIndex;return y!==0?y:M.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var s=Date,o=s.now();e.unstable_now=function(){return s.now()-o}}var c=[],u=[],m=1,h=null,v=3,w=!1,S=!1,j=!1,k=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(M){for(var F=r(u);F!==null;){if(F.callback===null)n(u);else if(F.startTime<=M)n(u),F.sortIndex=F.expirationTime,t(c,F);else break;F=r(u)}}function x(M){if(j=!1,f(M),!S)if(r(c)!==null)S=!0,dr(b);else{var F=r(u);F!==null&&Gr(x,F.startTime-M)}}function b(M,F){S=!1,j&&(j=!1,p(L),L=-1),w=!0;var y=v;try{for(f(F),h=r(c);h!==null&&(!(h.expirationTime>F)||M&&!pe());){var g=h.callback;if(typeof g=="function"){h.callback=null,v=h.priorityLevel;var z=g(h.expirationTime<=F);F=e.unstable_now(),typeof z=="function"?h.callback=z:h===r(c)&&n(c),f(F)}else n(c);h=r(c)}if(h!==null)var _=!0;else{var I=r(u);I!==null&&Gr(x,I.startTime-F),_=!1}return _}finally{h=null,v=y,w=!1}}var E=!1,P=null,L=-1,Q=5,T=-1;function pe(){return!(e.unstable_now()-T<Q)}function ot(){if(P!==null){var M=e.unstable_now();T=M;var F=!0;try{F=P(!0,M)}finally{F?Qe():(E=!1,P=null)}}else E=!1}var Qe;if(typeof d=="function")Qe=function(){d(ot)};else if(typeof MessageChannel<"u"){var Vt=new MessageChannel,Qr=Vt.port2;Vt.port1.onmessage=ot,Qe=function(){Qr.postMessage(null)}}else Qe=function(){k(ot,0)};function dr(M){P=M,E||(E=!0,Qe())}function Gr(M,F){L=k(function(){M(e.unstable_now())},F)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(M){M.callback=null},e.unstable_continueExecution=function(){S||w||(S=!0,dr(b))},e.unstable_forceFrameRate=function(M){0>M||125<M?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<M?Math.floor(1e3/M):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(M){switch(v){case 1:case 2:case 3:var F=3;break;default:F=v}var y=v;v=F;try{return M()}finally{v=y}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(M,F){switch(M){case 1:case 2:case 3:case 4:case 5:break;default:M=3}var y=v;v=M;try{return F()}finally{v=y}},e.unstable_scheduleCallback=function(M,F,y){var g=e.unstable_now();switch(typeof y=="object"&&y!==null?(y=y.delay,y=typeof y=="number"&&0<y?g+y:g):y=g,M){case 1:var z=-1;break;case 2:z=250;break;case 5:z=1073741823;break;case 4:z=1e4;break;default:z=5e3}return z=y+z,M={id:m++,callback:F,priorityLevel:M,startTime:y,expirationTime:z,sortIndex:-1},y>g?(M.sortIndex=y,t(u,M),r(c)===null&&M===r(u)&&(j?(p(L),L=-1):j=!0,Gr(x,y-g))):(M.sortIndex=z,t(c,M),S||w||(S=!0,dr(b))),M},e.unstable_shouldYield=pe,e.unstable_wrapCallback=function(M){var F=v;return function(){var y=v;v=F;try{return M.apply(this,arguments)}finally{v=y}}}})(zc);Pc.exports=zc;var zf=Pc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf=N,De=zf;function C(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Mc=new Set,yn={};function ir(e,t){Tr(e,t),Tr(e+"Capture",t)}function Tr(e,t){for(yn[e]=t,e=0;e<t.length;e++)Mc.add(t[e])}var ht=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wa=Object.prototype.hasOwnProperty,Rf=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Ks={},Ys={};function Tf(e){return Wa.call(Ys,e)?!0:Wa.call(Ks,e)?!1:Rf.test(e)?Ys[e]=!0:(Ks[e]=!0,!1)}function Lf(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Af(e,t,r,n){if(t===null||typeof t>"u"||Lf(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function be(e,t,r,n,l,a,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=l,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=s}var ve={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ve[e]=new be(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ve[t]=new be(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ve[e]=new be(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ve[e]=new be(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ve[e]=new be(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ve[e]=new be(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ve[e]=new be(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ve[e]=new be(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ve[e]=new be(e,5,!1,e.toLowerCase(),null,!1,!1)});var Qi=/[\-:]([a-z])/g;function Gi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Qi,Gi);ve[t]=new be(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Qi,Gi);ve[t]=new be(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Qi,Gi);ve[t]=new be(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ve[e]=new be(e,1,!1,e.toLowerCase(),null,!1,!1)});ve.xlinkHref=new be("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ve[e]=new be(e,1,!1,e.toLowerCase(),null,!0,!0)});function Ji(e,t,r,n){var l=ve.hasOwnProperty(t)?ve[t]:null;(l!==null?l.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Af(t,r,l,n)&&(r=null),n||l===null?Tf(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):l.mustUseProperty?e[l.propertyName]=r===null?l.type===3?!1:"":r:(t=l.attributeName,n=l.attributeNamespace,r===null?e.removeAttribute(t):(l=l.type,r=l===3||l===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var xt=Mf.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Vn=Symbol.for("react.element"),mr=Symbol.for("react.portal"),hr=Symbol.for("react.fragment"),Ki=Symbol.for("react.strict_mode"),Va=Symbol.for("react.profiler"),Rc=Symbol.for("react.provider"),Tc=Symbol.for("react.context"),Yi=Symbol.for("react.forward_ref"),Ha=Symbol.for("react.suspense"),Qa=Symbol.for("react.suspense_list"),qi=Symbol.for("react.memo"),kt=Symbol.for("react.lazy"),Lc=Symbol.for("react.offscreen"),qs=Symbol.iterator;function Jr(e){return e===null||typeof e!="object"?null:(e=qs&&e[qs]||e["@@iterator"],typeof e=="function"?e:null)}var te=Object.assign,ha;function nn(e){if(ha===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);ha=t&&t[1]||""}return`
`+ha+e}var ga=!1;function va(e,t){if(!e||ga)return"";ga=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var n=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){n=u}e.call(t.prototype)}else{try{throw Error()}catch(u){n=u}e()}}catch(u){if(u&&n&&typeof u.stack=="string"){for(var l=u.stack.split(`
`),a=n.stack.split(`
`),s=l.length-1,o=a.length-1;1<=s&&0<=o&&l[s]!==a[o];)o--;for(;1<=s&&0<=o;s--,o--)if(l[s]!==a[o]){if(s!==1||o!==1)do if(s--,o--,0>o||l[s]!==a[o]){var c=`
`+l[s].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=s&&0<=o);break}}}finally{ga=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?nn(e):""}function _f(e){switch(e.tag){case 5:return nn(e.type);case 16:return nn("Lazy");case 13:return nn("Suspense");case 19:return nn("SuspenseList");case 0:case 2:case 15:return e=va(e.type,!1),e;case 11:return e=va(e.type.render,!1),e;case 1:return e=va(e.type,!0),e;default:return""}}function Ga(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hr:return"Fragment";case mr:return"Portal";case Va:return"Profiler";case Ki:return"StrictMode";case Ha:return"Suspense";case Qa:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Tc:return(e.displayName||"Context")+".Consumer";case Rc:return(e._context.displayName||"Context")+".Provider";case Yi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case qi:return t=e.displayName||null,t!==null?t:Ga(e.type)||"Memo";case kt:t=e._payload,e=e._init;try{return Ga(e(t))}catch{}}return null}function If(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ga(t);case 8:return t===Ki?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Ft(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ac(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Df(e){var t=Ac(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(s){n=""+s,a.call(this,s)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Hn(e){e._valueTracker||(e._valueTracker=Df(e))}function _c(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=Ac(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function wl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ja(e,t){var r=t.checked;return te({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Xs(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=Ft(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ic(e,t){t=t.checked,t!=null&&Ji(e,"checked",t,!1)}function Ka(e,t){Ic(e,t);var r=Ft(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ya(e,t.type,r):t.hasOwnProperty("defaultValue")&&Ya(e,t.type,Ft(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Zs(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function Ya(e,t,r){(t!=="number"||wl(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var ln=Array.isArray;function Cr(e,t,r,n){if(e=e.options,t){t={};for(var l=0;l<r.length;l++)t["$"+r[l]]=!0;for(r=0;r<e.length;r++)l=t.hasOwnProperty("$"+e[r].value),e[r].selected!==l&&(e[r].selected=l),l&&n&&(e[r].defaultSelected=!0)}else{for(r=""+Ft(r),t=null,l=0;l<e.length;l++){if(e[l].value===r){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function qa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(C(91));return te({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function eo(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(C(92));if(ln(r)){if(1<r.length)throw Error(C(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:Ft(r)}}function Dc(e,t){var r=Ft(t.value),n=Ft(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function to(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Fc(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xa(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Fc(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Qn,Oc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,l){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Qn=Qn||document.createElement("div"),Qn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Qn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function xn(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var on={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ff=["Webkit","ms","Moz","O"];Object.keys(on).forEach(function(e){Ff.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),on[t]=on[e]})});function $c(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||on.hasOwnProperty(e)&&on[e]?(""+t).trim():t+"px"}function Uc(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,l=$c(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,l):e[r]=l}}var Of=te({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Za(e,t){if(t){if(Of[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(C(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(C(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(C(61))}if(t.style!=null&&typeof t.style!="object")throw Error(C(62))}}function ei(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ti=null;function Xi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ri=null,Er=null,Pr=null;function ro(e){if(e=$n(e)){if(typeof ri!="function")throw Error(C(280));var t=e.stateNode;t&&(t=Xl(t),ri(e.stateNode,e.type,t))}}function Bc(e){Er?Pr?Pr.push(e):Pr=[e]:Er=e}function Wc(){if(Er){var e=Er,t=Pr;if(Pr=Er=null,ro(e),t)for(e=0;e<t.length;e++)ro(t[e])}}function Vc(e,t){return e(t)}function Hc(){}var ya=!1;function Qc(e,t,r){if(ya)return e(t,r);ya=!0;try{return Vc(e,t,r)}finally{ya=!1,(Er!==null||Pr!==null)&&(Hc(),Wc())}}function wn(e,t){var r=e.stateNode;if(r===null)return null;var n=Xl(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(C(231,t,typeof r));return r}var ni=!1;if(ht)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){ni=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{ni=!1}function $f(e,t,r,n,l,a,s,o,c){var u=Array.prototype.slice.call(arguments,3);try{t.apply(r,u)}catch(m){this.onError(m)}}var cn=!1,kl=null,Sl=!1,li=null,Uf={onError:function(e){cn=!0,kl=e}};function Bf(e,t,r,n,l,a,s,o,c){cn=!1,kl=null,$f.apply(Uf,arguments)}function Wf(e,t,r,n,l,a,s,o,c){if(Bf.apply(this,arguments),cn){if(cn){var u=kl;cn=!1,kl=null}else throw Error(C(198));Sl||(Sl=!0,li=u)}}function sr(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function Gc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function no(e){if(sr(e)!==e)throw Error(C(188))}function Vf(e){var t=e.alternate;if(!t){if(t=sr(e),t===null)throw Error(C(188));return t!==e?null:e}for(var r=e,n=t;;){var l=r.return;if(l===null)break;var a=l.alternate;if(a===null){if(n=l.return,n!==null){r=n;continue}break}if(l.child===a.child){for(a=l.child;a;){if(a===r)return no(l),e;if(a===n)return no(l),t;a=a.sibling}throw Error(C(188))}if(r.return!==n.return)r=l,n=a;else{for(var s=!1,o=l.child;o;){if(o===r){s=!0,r=l,n=a;break}if(o===n){s=!0,n=l,r=a;break}o=o.sibling}if(!s){for(o=a.child;o;){if(o===r){s=!0,r=a,n=l;break}if(o===n){s=!0,n=a,r=l;break}o=o.sibling}if(!s)throw Error(C(189))}}if(r.alternate!==n)throw Error(C(190))}if(r.tag!==3)throw Error(C(188));return r.stateNode.current===r?e:t}function Jc(e){return e=Vf(e),e!==null?Kc(e):null}function Kc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Kc(e);if(t!==null)return t;e=e.sibling}return null}var Yc=De.unstable_scheduleCallback,lo=De.unstable_cancelCallback,Hf=De.unstable_shouldYield,Qf=De.unstable_requestPaint,ie=De.unstable_now,Gf=De.unstable_getCurrentPriorityLevel,Zi=De.unstable_ImmediatePriority,qc=De.unstable_UserBlockingPriority,jl=De.unstable_NormalPriority,Jf=De.unstable_LowPriority,Xc=De.unstable_IdlePriority,Jl=null,it=null;function Kf(e){if(it&&typeof it.onCommitFiberRoot=="function")try{it.onCommitFiberRoot(Jl,e,void 0,(e.current.flags&128)===128)}catch{}}var Ze=Math.clz32?Math.clz32:Xf,Yf=Math.log,qf=Math.LN2;function Xf(e){return e>>>=0,e===0?32:31-(Yf(e)/qf|0)|0}var Gn=64,Jn=4194304;function an(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Nl(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,l=e.suspendedLanes,a=e.pingedLanes,s=r&268435455;if(s!==0){var o=s&~l;o!==0?n=an(o):(a&=s,a!==0&&(n=an(a)))}else s=r&~l,s!==0?n=an(s):a!==0&&(n=an(a));if(n===0)return 0;if(t!==0&&t!==n&&!(t&l)&&(l=n&-n,a=t&-t,l>=a||l===16&&(a&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Ze(t),l=1<<r,n|=e[r],t&=~l;return n}function Zf(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ep(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,a=e.pendingLanes;0<a;){var s=31-Ze(a),o=1<<s,c=l[s];c===-1?(!(o&r)||o&n)&&(l[s]=Zf(o,t)):c<=t&&(e.expiredLanes|=o),a&=~o}}function ai(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Zc(){var e=Gn;return Gn<<=1,!(Gn&4194240)&&(Gn=64),e}function xa(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Fn(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Ze(t),e[t]=r}function tp(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var l=31-Ze(r),a=1<<l;t[l]=0,n[l]=-1,e[l]=-1,r&=~a}}function es(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Ze(r),l=1<<n;l&t|e[n]&t&&(e[n]|=t),r&=~l}}var H=0;function eu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var tu,ts,ru,nu,lu,ii=!1,Kn=[],Pt=null,zt=null,Mt=null,kn=new Map,Sn=new Map,jt=[],rp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ao(e,t){switch(e){case"focusin":case"focusout":Pt=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":Mt=null;break;case"pointerover":case"pointerout":kn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sn.delete(t.pointerId)}}function Yr(e,t,r,n,l,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[l]},t!==null&&(t=$n(t),t!==null&&ts(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function np(e,t,r,n,l){switch(t){case"focusin":return Pt=Yr(Pt,e,t,r,n,l),!0;case"dragenter":return zt=Yr(zt,e,t,r,n,l),!0;case"mouseover":return Mt=Yr(Mt,e,t,r,n,l),!0;case"pointerover":var a=l.pointerId;return kn.set(a,Yr(kn.get(a)||null,e,t,r,n,l)),!0;case"gotpointercapture":return a=l.pointerId,Sn.set(a,Yr(Sn.get(a)||null,e,t,r,n,l)),!0}return!1}function au(e){var t=Kt(e.target);if(t!==null){var r=sr(t);if(r!==null){if(t=r.tag,t===13){if(t=Gc(r),t!==null){e.blockedOn=t,lu(e.priority,function(){ru(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function cl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=si(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);ti=n,r.target.dispatchEvent(n),ti=null}else return t=$n(r),t!==null&&ts(t),e.blockedOn=r,!1;t.shift()}return!0}function io(e,t,r){cl(e)&&r.delete(t)}function lp(){ii=!1,Pt!==null&&cl(Pt)&&(Pt=null),zt!==null&&cl(zt)&&(zt=null),Mt!==null&&cl(Mt)&&(Mt=null),kn.forEach(io),Sn.forEach(io)}function qr(e,t){e.blockedOn===t&&(e.blockedOn=null,ii||(ii=!0,De.unstable_scheduleCallback(De.unstable_NormalPriority,lp)))}function jn(e){function t(l){return qr(l,e)}if(0<Kn.length){qr(Kn[0],e);for(var r=1;r<Kn.length;r++){var n=Kn[r];n.blockedOn===e&&(n.blockedOn=null)}}for(Pt!==null&&qr(Pt,e),zt!==null&&qr(zt,e),Mt!==null&&qr(Mt,e),kn.forEach(t),Sn.forEach(t),r=0;r<jt.length;r++)n=jt[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<jt.length&&(r=jt[0],r.blockedOn===null);)au(r),r.blockedOn===null&&jt.shift()}var zr=xt.ReactCurrentBatchConfig,bl=!0;function ap(e,t,r,n){var l=H,a=zr.transition;zr.transition=null;try{H=1,rs(e,t,r,n)}finally{H=l,zr.transition=a}}function ip(e,t,r,n){var l=H,a=zr.transition;zr.transition=null;try{H=4,rs(e,t,r,n)}finally{H=l,zr.transition=a}}function rs(e,t,r,n){if(bl){var l=si(e,t,r,n);if(l===null)za(e,t,n,Cl,r),ao(e,n);else if(np(l,e,t,r,n))n.stopPropagation();else if(ao(e,n),t&4&&-1<rp.indexOf(e)){for(;l!==null;){var a=$n(l);if(a!==null&&tu(a),a=si(e,t,r,n),a===null&&za(e,t,n,Cl,r),a===l)break;l=a}l!==null&&n.stopPropagation()}else za(e,t,n,null,r)}}var Cl=null;function si(e,t,r,n){if(Cl=null,e=Xi(n),e=Kt(e),e!==null)if(t=sr(e),t===null)e=null;else if(r=t.tag,r===13){if(e=Gc(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Cl=e,null}function iu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Gf()){case Zi:return 1;case qc:return 4;case jl:case Jf:return 16;case Xc:return 536870912;default:return 16}default:return 16}}var bt=null,ns=null,ul=null;function su(){if(ul)return ul;var e,t=ns,r=t.length,n,l="value"in bt?bt.value:bt.textContent,a=l.length;for(e=0;e<r&&t[e]===l[e];e++);var s=r-e;for(n=1;n<=s&&t[r-n]===l[a-n];n++);return ul=l.slice(e,1<n?1-n:void 0)}function dl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Yn(){return!0}function so(){return!1}function Oe(e){function t(r,n,l,a,s){this._reactName=r,this._targetInst=l,this.type=n,this.nativeEvent=a,this.target=s,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(r=e[o],this[o]=r?r(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Yn:so,this.isPropagationStopped=so,this}return te(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Yn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Yn)},persist:function(){},isPersistent:Yn}),t}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ls=Oe(Br),On=te({},Br,{view:0,detail:0}),sp=Oe(On),wa,ka,Xr,Kl=te({},On,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:as,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Xr&&(Xr&&e.type==="mousemove"?(wa=e.screenX-Xr.screenX,ka=e.screenY-Xr.screenY):ka=wa=0,Xr=e),wa)},movementY:function(e){return"movementY"in e?e.movementY:ka}}),oo=Oe(Kl),op=te({},Kl,{dataTransfer:0}),cp=Oe(op),up=te({},On,{relatedTarget:0}),Sa=Oe(up),dp=te({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),fp=Oe(dp),pp=te({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),mp=Oe(pp),hp=te({},Br,{data:0}),co=Oe(hp),gp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=yp[e])?!!t[e]:!1}function as(){return xp}var wp=te({},On,{key:function(e){if(e.key){var t=gp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=dl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?vp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:as,charCode:function(e){return e.type==="keypress"?dl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?dl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kp=Oe(wp),Sp=te({},Kl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),uo=Oe(Sp),jp=te({},On,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:as}),Np=Oe(jp),bp=te({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cp=Oe(bp),Ep=te({},Kl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pp=Oe(Ep),zp=[9,13,27,32],is=ht&&"CompositionEvent"in window,un=null;ht&&"documentMode"in document&&(un=document.documentMode);var Mp=ht&&"TextEvent"in window&&!un,ou=ht&&(!is||un&&8<un&&11>=un),fo=" ",po=!1;function cu(e,t){switch(e){case"keyup":return zp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function uu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function Rp(e,t){switch(e){case"compositionend":return uu(t);case"keypress":return t.which!==32?null:(po=!0,fo);case"textInput":return e=t.data,e===fo&&po?null:e;default:return null}}function Tp(e,t){if(gr)return e==="compositionend"||!is&&cu(e,t)?(e=su(),ul=ns=bt=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ou&&t.locale!=="ko"?null:t.data;default:return null}}var Lp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Lp[e.type]:t==="textarea"}function du(e,t,r,n){Bc(n),t=El(t,"onChange"),0<t.length&&(r=new ls("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var dn=null,Nn=null;function Ap(e){Su(e,0)}function Yl(e){var t=xr(e);if(_c(t))return e}function _p(e,t){if(e==="change")return t}var fu=!1;if(ht){var ja;if(ht){var Na="oninput"in document;if(!Na){var ho=document.createElement("div");ho.setAttribute("oninput","return;"),Na=typeof ho.oninput=="function"}ja=Na}else ja=!1;fu=ja&&(!document.documentMode||9<document.documentMode)}function go(){dn&&(dn.detachEvent("onpropertychange",pu),Nn=dn=null)}function pu(e){if(e.propertyName==="value"&&Yl(Nn)){var t=[];du(t,Nn,e,Xi(e)),Qc(Ap,t)}}function Ip(e,t,r){e==="focusin"?(go(),dn=t,Nn=r,dn.attachEvent("onpropertychange",pu)):e==="focusout"&&go()}function Dp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yl(Nn)}function Fp(e,t){if(e==="click")return Yl(t)}function Op(e,t){if(e==="input"||e==="change")return Yl(t)}function $p(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var tt=typeof Object.is=="function"?Object.is:$p;function bn(e,t){if(tt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var l=r[n];if(!Wa.call(t,l)||!tt(e[l],t[l]))return!1}return!0}function vo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function yo(e,t){var r=vo(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=vo(r)}}function mu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?mu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function hu(){for(var e=window,t=wl();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=wl(e.document)}return t}function ss(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Up(e){var t=hu(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&mu(r.ownerDocument.documentElement,r)){if(n!==null&&ss(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=r.textContent.length,a=Math.min(n.start,l);n=n.end===void 0?a:Math.min(n.end,l),!e.extend&&a>n&&(l=n,n=a,a=l),l=yo(r,a);var s=yo(r,n);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Bp=ht&&"documentMode"in document&&11>=document.documentMode,vr=null,oi=null,fn=null,ci=!1;function xo(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;ci||vr==null||vr!==wl(n)||(n=vr,"selectionStart"in n&&ss(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),fn&&bn(fn,n)||(fn=n,n=El(oi,"onSelect"),0<n.length&&(t=new ls("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=vr)))}function qn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var yr={animationend:qn("Animation","AnimationEnd"),animationiteration:qn("Animation","AnimationIteration"),animationstart:qn("Animation","AnimationStart"),transitionend:qn("Transition","TransitionEnd")},ba={},gu={};ht&&(gu=document.createElement("div").style,"AnimationEvent"in window||(delete yr.animationend.animation,delete yr.animationiteration.animation,delete yr.animationstart.animation),"TransitionEvent"in window||delete yr.transitionend.transition);function ql(e){if(ba[e])return ba[e];if(!yr[e])return e;var t=yr[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in gu)return ba[e]=t[r];return e}var vu=ql("animationend"),yu=ql("animationiteration"),xu=ql("animationstart"),wu=ql("transitionend"),ku=new Map,wo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $t(e,t){ku.set(e,t),ir(t,[e])}for(var Ca=0;Ca<wo.length;Ca++){var Ea=wo[Ca],Wp=Ea.toLowerCase(),Vp=Ea[0].toUpperCase()+Ea.slice(1);$t(Wp,"on"+Vp)}$t(vu,"onAnimationEnd");$t(yu,"onAnimationIteration");$t(xu,"onAnimationStart");$t("dblclick","onDoubleClick");$t("focusin","onFocus");$t("focusout","onBlur");$t(wu,"onTransitionEnd");Tr("onMouseEnter",["mouseout","mouseover"]);Tr("onMouseLeave",["mouseout","mouseover"]);Tr("onPointerEnter",["pointerout","pointerover"]);Tr("onPointerLeave",["pointerout","pointerover"]);ir("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ir("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ir("onBeforeInput",["compositionend","keypress","textInput","paste"]);ir("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ir("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ir("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hp=new Set("cancel close invalid load scroll toggle".split(" ").concat(sn));function ko(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,Wf(n,t,void 0,e),e.currentTarget=null}function Su(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],l=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var s=n.length-1;0<=s;s--){var o=n[s],c=o.instance,u=o.currentTarget;if(o=o.listener,c!==a&&l.isPropagationStopped())break e;ko(l,o,u),a=c}else for(s=0;s<n.length;s++){if(o=n[s],c=o.instance,u=o.currentTarget,o=o.listener,c!==a&&l.isPropagationStopped())break e;ko(l,o,u),a=c}}}if(Sl)throw e=li,Sl=!1,li=null,e}function Y(e,t){var r=t[mi];r===void 0&&(r=t[mi]=new Set);var n=e+"__bubble";r.has(n)||(ju(t,e,2,!1),r.add(n))}function Pa(e,t,r){var n=0;t&&(n|=4),ju(r,e,n,t)}var Xn="_reactListening"+Math.random().toString(36).slice(2);function Cn(e){if(!e[Xn]){e[Xn]=!0,Mc.forEach(function(r){r!=="selectionchange"&&(Hp.has(r)||Pa(r,!1,e),Pa(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Xn]||(t[Xn]=!0,Pa("selectionchange",!1,t))}}function ju(e,t,r,n){switch(iu(t)){case 1:var l=ap;break;case 4:l=ip;break;default:l=rs}r=l.bind(null,t,r,e),l=void 0,!ni||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,r,{capture:!0,passive:l}):e.addEventListener(t,r,!0):l!==void 0?e.addEventListener(t,r,{passive:l}):e.addEventListener(t,r,!1)}function za(e,t,r,n,l){var a=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===l||o.nodeType===8&&o.parentNode===l)break;if(s===4)for(s=n.return;s!==null;){var c=s.tag;if((c===3||c===4)&&(c=s.stateNode.containerInfo,c===l||c.nodeType===8&&c.parentNode===l))return;s=s.return}for(;o!==null;){if(s=Kt(o),s===null)return;if(c=s.tag,c===5||c===6){n=a=s;continue e}o=o.parentNode}}n=n.return}Qc(function(){var u=a,m=Xi(r),h=[];e:{var v=ku.get(e);if(v!==void 0){var w=ls,S=e;switch(e){case"keypress":if(dl(r)===0)break e;case"keydown":case"keyup":w=kp;break;case"focusin":S="focus",w=Sa;break;case"focusout":S="blur",w=Sa;break;case"beforeblur":case"afterblur":w=Sa;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=oo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=cp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Np;break;case vu:case yu:case xu:w=fp;break;case wu:w=Cp;break;case"scroll":w=sp;break;case"wheel":w=Pp;break;case"copy":case"cut":case"paste":w=mp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=uo}var j=(t&4)!==0,k=!j&&e==="scroll",p=j?v!==null?v+"Capture":null:v;j=[];for(var d=u,f;d!==null;){f=d;var x=f.stateNode;if(f.tag===5&&x!==null&&(f=x,p!==null&&(x=wn(d,p),x!=null&&j.push(En(d,x,f)))),k)break;d=d.return}0<j.length&&(v=new w(v,S,null,r,m),h.push({event:v,listeners:j}))}}if(!(t&7)){e:{if(v=e==="mouseover"||e==="pointerover",w=e==="mouseout"||e==="pointerout",v&&r!==ti&&(S=r.relatedTarget||r.fromElement)&&(Kt(S)||S[gt]))break e;if((w||v)&&(v=m.window===m?m:(v=m.ownerDocument)?v.defaultView||v.parentWindow:window,w?(S=r.relatedTarget||r.toElement,w=u,S=S?Kt(S):null,S!==null&&(k=sr(S),S!==k||S.tag!==5&&S.tag!==6)&&(S=null)):(w=null,S=u),w!==S)){if(j=oo,x="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(j=uo,x="onPointerLeave",p="onPointerEnter",d="pointer"),k=w==null?v:xr(w),f=S==null?v:xr(S),v=new j(x,d+"leave",w,r,m),v.target=k,v.relatedTarget=f,x=null,Kt(m)===u&&(j=new j(p,d+"enter",S,r,m),j.target=f,j.relatedTarget=k,x=j),k=x,w&&S)t:{for(j=w,p=S,d=0,f=j;f;f=fr(f))d++;for(f=0,x=p;x;x=fr(x))f++;for(;0<d-f;)j=fr(j),d--;for(;0<f-d;)p=fr(p),f--;for(;d--;){if(j===p||p!==null&&j===p.alternate)break t;j=fr(j),p=fr(p)}j=null}else j=null;w!==null&&So(h,v,w,j,!1),S!==null&&k!==null&&So(h,k,S,j,!0)}}e:{if(v=u?xr(u):window,w=v.nodeName&&v.nodeName.toLowerCase(),w==="select"||w==="input"&&v.type==="file")var b=_p;else if(mo(v))if(fu)b=Op;else{b=Dp;var E=Ip}else(w=v.nodeName)&&w.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(b=Fp);if(b&&(b=b(e,u))){du(h,b,r,m);break e}E&&E(e,v,u),e==="focusout"&&(E=v._wrapperState)&&E.controlled&&v.type==="number"&&Ya(v,"number",v.value)}switch(E=u?xr(u):window,e){case"focusin":(mo(E)||E.contentEditable==="true")&&(vr=E,oi=u,fn=null);break;case"focusout":fn=oi=vr=null;break;case"mousedown":ci=!0;break;case"contextmenu":case"mouseup":case"dragend":ci=!1,xo(h,r,m);break;case"selectionchange":if(Bp)break;case"keydown":case"keyup":xo(h,r,m)}var P;if(is)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else gr?cu(e,r)&&(L="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(L="onCompositionStart");L&&(ou&&r.locale!=="ko"&&(gr||L!=="onCompositionStart"?L==="onCompositionEnd"&&gr&&(P=su()):(bt=m,ns="value"in bt?bt.value:bt.textContent,gr=!0)),E=El(u,L),0<E.length&&(L=new co(L,e,null,r,m),h.push({event:L,listeners:E}),P?L.data=P:(P=uu(r),P!==null&&(L.data=P)))),(P=Mp?Rp(e,r):Tp(e,r))&&(u=El(u,"onBeforeInput"),0<u.length&&(m=new co("onBeforeInput","beforeinput",null,r,m),h.push({event:m,listeners:u}),m.data=P))}Su(h,t)})}function En(e,t,r){return{instance:e,listener:t,currentTarget:r}}function El(e,t){for(var r=t+"Capture",n=[];e!==null;){var l=e,a=l.stateNode;l.tag===5&&a!==null&&(l=a,a=wn(e,r),a!=null&&n.unshift(En(e,a,l)),a=wn(e,t),a!=null&&n.push(En(e,a,l))),e=e.return}return n}function fr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function So(e,t,r,n,l){for(var a=t._reactName,s=[];r!==null&&r!==n;){var o=r,c=o.alternate,u=o.stateNode;if(c!==null&&c===n)break;o.tag===5&&u!==null&&(o=u,l?(c=wn(r,a),c!=null&&s.unshift(En(r,c,o))):l||(c=wn(r,a),c!=null&&s.push(En(r,c,o)))),r=r.return}s.length!==0&&e.push({event:t,listeners:s})}var Qp=/\r\n?/g,Gp=/\u0000|\uFFFD/g;function jo(e){return(typeof e=="string"?e:""+e).replace(Qp,`
`).replace(Gp,"")}function Zn(e,t,r){if(t=jo(t),jo(e)!==t&&r)throw Error(C(425))}function Pl(){}var ui=null,di=null;function fi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var pi=typeof setTimeout=="function"?setTimeout:void 0,Jp=typeof clearTimeout=="function"?clearTimeout:void 0,No=typeof Promise=="function"?Promise:void 0,Kp=typeof queueMicrotask=="function"?queueMicrotask:typeof No<"u"?function(e){return No.resolve(null).then(e).catch(Yp)}:pi;function Yp(e){setTimeout(function(){throw e})}function Ma(e,t){var r=t,n=0;do{var l=r.nextSibling;if(e.removeChild(r),l&&l.nodeType===8)if(r=l.data,r==="/$"){if(n===0){e.removeChild(l),jn(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=l}while(r);jn(t)}function Rt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function bo(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var Wr=Math.random().toString(36).slice(2),at="__reactFiber$"+Wr,Pn="__reactProps$"+Wr,gt="__reactContainer$"+Wr,mi="__reactEvents$"+Wr,qp="__reactListeners$"+Wr,Xp="__reactHandles$"+Wr;function Kt(e){var t=e[at];if(t)return t;for(var r=e.parentNode;r;){if(t=r[gt]||r[at]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=bo(e);e!==null;){if(r=e[at])return r;e=bo(e)}return t}e=r,r=e.parentNode}return null}function $n(e){return e=e[at]||e[gt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function xr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(C(33))}function Xl(e){return e[Pn]||null}var hi=[],wr=-1;function Ut(e){return{current:e}}function q(e){0>wr||(e.current=hi[wr],hi[wr]=null,wr--)}function J(e,t){wr++,hi[wr]=e.current,e.current=t}var Ot={},ke=Ut(Ot),Me=Ut(!1),er=Ot;function Lr(e,t){var r=e.type.contextTypes;if(!r)return Ot;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var l={},a;for(a in r)l[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function Re(e){return e=e.childContextTypes,e!=null}function zl(){q(Me),q(ke)}function Co(e,t,r){if(ke.current!==Ot)throw Error(C(168));J(ke,t),J(Me,r)}function Nu(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var l in n)if(!(l in t))throw Error(C(108,If(e)||"Unknown",l));return te({},r,n)}function Ml(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ot,er=ke.current,J(ke,e),J(Me,Me.current),!0}function Eo(e,t,r){var n=e.stateNode;if(!n)throw Error(C(169));r?(e=Nu(e,t,er),n.__reactInternalMemoizedMergedChildContext=e,q(Me),q(ke),J(ke,e)):q(Me),J(Me,r)}var dt=null,Zl=!1,Ra=!1;function bu(e){dt===null?dt=[e]:dt.push(e)}function Zp(e){Zl=!0,bu(e)}function Bt(){if(!Ra&&dt!==null){Ra=!0;var e=0,t=H;try{var r=dt;for(H=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}dt=null,Zl=!1}catch(l){throw dt!==null&&(dt=dt.slice(e+1)),Yc(Zi,Bt),l}finally{H=t,Ra=!1}}return null}var kr=[],Sr=0,Rl=null,Tl=0,$e=[],Ue=0,tr=null,ft=1,pt="";function Qt(e,t){kr[Sr++]=Tl,kr[Sr++]=Rl,Rl=e,Tl=t}function Cu(e,t,r){$e[Ue++]=ft,$e[Ue++]=pt,$e[Ue++]=tr,tr=e;var n=ft;e=pt;var l=32-Ze(n)-1;n&=~(1<<l),r+=1;var a=32-Ze(t)+l;if(30<a){var s=l-l%5;a=(n&(1<<s)-1).toString(32),n>>=s,l-=s,ft=1<<32-Ze(t)+l|r<<l|n,pt=a+e}else ft=1<<a|r<<l|n,pt=e}function os(e){e.return!==null&&(Qt(e,1),Cu(e,1,0))}function cs(e){for(;e===Rl;)Rl=kr[--Sr],kr[Sr]=null,Tl=kr[--Sr],kr[Sr]=null;for(;e===tr;)tr=$e[--Ue],$e[Ue]=null,pt=$e[--Ue],$e[Ue]=null,ft=$e[--Ue],$e[Ue]=null}var Ie=null,_e=null,X=!1,Xe=null;function Eu(e,t){var r=Be(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function Po(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ie=e,_e=Rt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ie=e,_e=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=tr!==null?{id:ft,overflow:pt}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=Be(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,Ie=e,_e=null,!0):!1;default:return!1}}function gi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function vi(e){if(X){var t=_e;if(t){var r=t;if(!Po(e,t)){if(gi(e))throw Error(C(418));t=Rt(r.nextSibling);var n=Ie;t&&Po(e,t)?Eu(n,r):(e.flags=e.flags&-4097|2,X=!1,Ie=e)}}else{if(gi(e))throw Error(C(418));e.flags=e.flags&-4097|2,X=!1,Ie=e}}}function zo(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ie=e}function el(e){if(e!==Ie)return!1;if(!X)return zo(e),X=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!fi(e.type,e.memoizedProps)),t&&(t=_e)){if(gi(e))throw Pu(),Error(C(418));for(;t;)Eu(e,t),t=Rt(t.nextSibling)}if(zo(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){_e=Rt(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}_e=null}}else _e=Ie?Rt(e.stateNode.nextSibling):null;return!0}function Pu(){for(var e=_e;e;)e=Rt(e.nextSibling)}function Ar(){_e=Ie=null,X=!1}function us(e){Xe===null?Xe=[e]:Xe.push(e)}var em=xt.ReactCurrentBatchConfig;function Zr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(C(309));var n=r.stateNode}if(!n)throw Error(C(147,e));var l=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(s){var o=l.refs;s===null?delete o[a]:o[a]=s},t._stringRef=a,t)}if(typeof e!="string")throw Error(C(284));if(!r._owner)throw Error(C(290,e))}return e}function tl(e,t){throw e=Object.prototype.toString.call(t),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Mo(e){var t=e._init;return t(e._payload)}function zu(e){function t(p,d){if(e){var f=p.deletions;f===null?(p.deletions=[d],p.flags|=16):f.push(d)}}function r(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function n(p,d){for(p=new Map;d!==null;)d.key!==null?p.set(d.key,d):p.set(d.index,d),d=d.sibling;return p}function l(p,d){return p=_t(p,d),p.index=0,p.sibling=null,p}function a(p,d,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<d?(p.flags|=2,d):f):(p.flags|=2,d)):(p.flags|=1048576,d)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function o(p,d,f,x){return d===null||d.tag!==6?(d=Fa(f,p.mode,x),d.return=p,d):(d=l(d,f),d.return=p,d)}function c(p,d,f,x){var b=f.type;return b===hr?m(p,d,f.props.children,x,f.key):d!==null&&(d.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===kt&&Mo(b)===d.type)?(x=l(d,f.props),x.ref=Zr(p,d,f),x.return=p,x):(x=yl(f.type,f.key,f.props,null,p.mode,x),x.ref=Zr(p,d,f),x.return=p,x)}function u(p,d,f,x){return d===null||d.tag!==4||d.stateNode.containerInfo!==f.containerInfo||d.stateNode.implementation!==f.implementation?(d=Oa(f,p.mode,x),d.return=p,d):(d=l(d,f.children||[]),d.return=p,d)}function m(p,d,f,x,b){return d===null||d.tag!==7?(d=Zt(f,p.mode,x,b),d.return=p,d):(d=l(d,f),d.return=p,d)}function h(p,d,f){if(typeof d=="string"&&d!==""||typeof d=="number")return d=Fa(""+d,p.mode,f),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Vn:return f=yl(d.type,d.key,d.props,null,p.mode,f),f.ref=Zr(p,null,d),f.return=p,f;case mr:return d=Oa(d,p.mode,f),d.return=p,d;case kt:var x=d._init;return h(p,x(d._payload),f)}if(ln(d)||Jr(d))return d=Zt(d,p.mode,f,null),d.return=p,d;tl(p,d)}return null}function v(p,d,f,x){var b=d!==null?d.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return b!==null?null:o(p,d,""+f,x);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Vn:return f.key===b?c(p,d,f,x):null;case mr:return f.key===b?u(p,d,f,x):null;case kt:return b=f._init,v(p,d,b(f._payload),x)}if(ln(f)||Jr(f))return b!==null?null:m(p,d,f,x,null);tl(p,f)}return null}function w(p,d,f,x,b){if(typeof x=="string"&&x!==""||typeof x=="number")return p=p.get(f)||null,o(d,p,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Vn:return p=p.get(x.key===null?f:x.key)||null,c(d,p,x,b);case mr:return p=p.get(x.key===null?f:x.key)||null,u(d,p,x,b);case kt:var E=x._init;return w(p,d,f,E(x._payload),b)}if(ln(x)||Jr(x))return p=p.get(f)||null,m(d,p,x,b,null);tl(d,x)}return null}function S(p,d,f,x){for(var b=null,E=null,P=d,L=d=0,Q=null;P!==null&&L<f.length;L++){P.index>L?(Q=P,P=null):Q=P.sibling;var T=v(p,P,f[L],x);if(T===null){P===null&&(P=Q);break}e&&P&&T.alternate===null&&t(p,P),d=a(T,d,L),E===null?b=T:E.sibling=T,E=T,P=Q}if(L===f.length)return r(p,P),X&&Qt(p,L),b;if(P===null){for(;L<f.length;L++)P=h(p,f[L],x),P!==null&&(d=a(P,d,L),E===null?b=P:E.sibling=P,E=P);return X&&Qt(p,L),b}for(P=n(p,P);L<f.length;L++)Q=w(P,p,L,f[L],x),Q!==null&&(e&&Q.alternate!==null&&P.delete(Q.key===null?L:Q.key),d=a(Q,d,L),E===null?b=Q:E.sibling=Q,E=Q);return e&&P.forEach(function(pe){return t(p,pe)}),X&&Qt(p,L),b}function j(p,d,f,x){var b=Jr(f);if(typeof b!="function")throw Error(C(150));if(f=b.call(f),f==null)throw Error(C(151));for(var E=b=null,P=d,L=d=0,Q=null,T=f.next();P!==null&&!T.done;L++,T=f.next()){P.index>L?(Q=P,P=null):Q=P.sibling;var pe=v(p,P,T.value,x);if(pe===null){P===null&&(P=Q);break}e&&P&&pe.alternate===null&&t(p,P),d=a(pe,d,L),E===null?b=pe:E.sibling=pe,E=pe,P=Q}if(T.done)return r(p,P),X&&Qt(p,L),b;if(P===null){for(;!T.done;L++,T=f.next())T=h(p,T.value,x),T!==null&&(d=a(T,d,L),E===null?b=T:E.sibling=T,E=T);return X&&Qt(p,L),b}for(P=n(p,P);!T.done;L++,T=f.next())T=w(P,p,L,T.value,x),T!==null&&(e&&T.alternate!==null&&P.delete(T.key===null?L:T.key),d=a(T,d,L),E===null?b=T:E.sibling=T,E=T);return e&&P.forEach(function(ot){return t(p,ot)}),X&&Qt(p,L),b}function k(p,d,f,x){if(typeof f=="object"&&f!==null&&f.type===hr&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case Vn:e:{for(var b=f.key,E=d;E!==null;){if(E.key===b){if(b=f.type,b===hr){if(E.tag===7){r(p,E.sibling),d=l(E,f.props.children),d.return=p,p=d;break e}}else if(E.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===kt&&Mo(b)===E.type){r(p,E.sibling),d=l(E,f.props),d.ref=Zr(p,E,f),d.return=p,p=d;break e}r(p,E);break}else t(p,E);E=E.sibling}f.type===hr?(d=Zt(f.props.children,p.mode,x,f.key),d.return=p,p=d):(x=yl(f.type,f.key,f.props,null,p.mode,x),x.ref=Zr(p,d,f),x.return=p,p=x)}return s(p);case mr:e:{for(E=f.key;d!==null;){if(d.key===E)if(d.tag===4&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){r(p,d.sibling),d=l(d,f.children||[]),d.return=p,p=d;break e}else{r(p,d);break}else t(p,d);d=d.sibling}d=Oa(f,p.mode,x),d.return=p,p=d}return s(p);case kt:return E=f._init,k(p,d,E(f._payload),x)}if(ln(f))return S(p,d,f,x);if(Jr(f))return j(p,d,f,x);tl(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,d!==null&&d.tag===6?(r(p,d.sibling),d=l(d,f),d.return=p,p=d):(r(p,d),d=Fa(f,p.mode,x),d.return=p,p=d),s(p)):r(p,d)}return k}var _r=zu(!0),Mu=zu(!1),Ll=Ut(null),Al=null,jr=null,ds=null;function fs(){ds=jr=Al=null}function ps(e){var t=Ll.current;q(Ll),e._currentValue=t}function yi(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Mr(e,t){Al=e,ds=jr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ze=!0),e.firstContext=null)}function Ve(e){var t=e._currentValue;if(ds!==e)if(e={context:e,memoizedValue:t,next:null},jr===null){if(Al===null)throw Error(C(308));jr=e,Al.dependencies={lanes:0,firstContext:e}}else jr=jr.next=e;return t}var Yt=null;function ms(e){Yt===null?Yt=[e]:Yt.push(e)}function Ru(e,t,r,n){var l=t.interleaved;return l===null?(r.next=r,ms(t)):(r.next=l.next,l.next=r),t.interleaved=r,vt(e,n)}function vt(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var St=!1;function hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Tu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function mt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Tt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,V&2){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,vt(e,r)}return l=n.interleaved,l===null?(t.next=t,ms(n)):(t.next=l.next,l.next=t),n.interleaved=t,vt(e,r)}function fl(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,es(e,r)}}function Ro(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var l=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var s={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?l=a=s:a=a.next=s,r=r.next}while(r!==null);a===null?l=a=t:a=a.next=t}else l=a=t;r={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function _l(e,t,r,n){var l=e.updateQueue;St=!1;var a=l.firstBaseUpdate,s=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var c=o,u=c.next;c.next=null,s===null?a=u:s.next=u,s=c;var m=e.alternate;m!==null&&(m=m.updateQueue,o=m.lastBaseUpdate,o!==s&&(o===null?m.firstBaseUpdate=u:o.next=u,m.lastBaseUpdate=c))}if(a!==null){var h=l.baseState;s=0,m=u=c=null,o=a;do{var v=o.lane,w=o.eventTime;if((n&v)===v){m!==null&&(m=m.next={eventTime:w,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var S=e,j=o;switch(v=t,w=r,j.tag){case 1:if(S=j.payload,typeof S=="function"){h=S.call(w,h,v);break e}h=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=j.payload,v=typeof S=="function"?S.call(w,h,v):S,v==null)break e;h=te({},h,v);break e;case 2:St=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,v=l.effects,v===null?l.effects=[o]:v.push(o))}else w={eventTime:w,lane:v,tag:o.tag,payload:o.payload,callback:o.callback,next:null},m===null?(u=m=w,c=h):m=m.next=w,s|=v;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;v=o,o=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);if(m===null&&(c=h),l.baseState=c,l.firstBaseUpdate=u,l.lastBaseUpdate=m,t=l.shared.interleaved,t!==null){l=t;do s|=l.lane,l=l.next;while(l!==t)}else a===null&&(l.shared.lanes=0);nr|=s,e.lanes=s,e.memoizedState=h}}function To(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],l=n.callback;if(l!==null){if(n.callback=null,n=r,typeof l!="function")throw Error(C(191,l));l.call(n)}}}var Un={},st=Ut(Un),zn=Ut(Un),Mn=Ut(Un);function qt(e){if(e===Un)throw Error(C(174));return e}function gs(e,t){switch(J(Mn,t),J(zn,e),J(st,Un),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Xa(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Xa(t,e)}q(st),J(st,t)}function Ir(){q(st),q(zn),q(Mn)}function Lu(e){qt(Mn.current);var t=qt(st.current),r=Xa(t,e.type);t!==r&&(J(zn,e),J(st,r))}function vs(e){zn.current===e&&(q(st),q(zn))}var Z=Ut(0);function Il(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ta=[];function ys(){for(var e=0;e<Ta.length;e++)Ta[e]._workInProgressVersionPrimary=null;Ta.length=0}var pl=xt.ReactCurrentDispatcher,La=xt.ReactCurrentBatchConfig,rr=0,ee=null,oe=null,ue=null,Dl=!1,pn=!1,Rn=0,tm=0;function ye(){throw Error(C(321))}function xs(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!tt(e[r],t[r]))return!1;return!0}function ws(e,t,r,n,l,a){if(rr=a,ee=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,pl.current=e===null||e.memoizedState===null?am:im,e=r(n,l),pn){a=0;do{if(pn=!1,Rn=0,25<=a)throw Error(C(301));a+=1,ue=oe=null,t.updateQueue=null,pl.current=sm,e=r(n,l)}while(pn)}if(pl.current=Fl,t=oe!==null&&oe.next!==null,rr=0,ue=oe=ee=null,Dl=!1,t)throw Error(C(300));return e}function ks(){var e=Rn!==0;return Rn=0,e}function lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?ee.memoizedState=ue=e:ue=ue.next=e,ue}function He(){if(oe===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=oe.next;var t=ue===null?ee.memoizedState:ue.next;if(t!==null)ue=t,oe=e;else{if(e===null)throw Error(C(310));oe=e,e={memoizedState:oe.memoizedState,baseState:oe.baseState,baseQueue:oe.baseQueue,queue:oe.queue,next:null},ue===null?ee.memoizedState=ue=e:ue=ue.next=e}return ue}function Tn(e,t){return typeof t=="function"?t(e):t}function Aa(e){var t=He(),r=t.queue;if(r===null)throw Error(C(311));r.lastRenderedReducer=e;var n=oe,l=n.baseQueue,a=r.pending;if(a!==null){if(l!==null){var s=l.next;l.next=a.next,a.next=s}n.baseQueue=l=a,r.pending=null}if(l!==null){a=l.next,n=n.baseState;var o=s=null,c=null,u=a;do{var m=u.lane;if((rr&m)===m)c!==null&&(c=c.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),n=u.hasEagerState?u.eagerState:e(n,u.action);else{var h={lane:m,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};c===null?(o=c=h,s=n):c=c.next=h,ee.lanes|=m,nr|=m}u=u.next}while(u!==null&&u!==a);c===null?s=n:c.next=o,tt(n,t.memoizedState)||(ze=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){l=e;do a=l.lane,ee.lanes|=a,nr|=a,l=l.next;while(l!==e)}else l===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function _a(e){var t=He(),r=t.queue;if(r===null)throw Error(C(311));r.lastRenderedReducer=e;var n=r.dispatch,l=r.pending,a=t.memoizedState;if(l!==null){r.pending=null;var s=l=l.next;do a=e(a,s.action),s=s.next;while(s!==l);tt(a,t.memoizedState)||(ze=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function Au(){}function _u(e,t){var r=ee,n=He(),l=t(),a=!tt(n.memoizedState,l);if(a&&(n.memoizedState=l,ze=!0),n=n.queue,Ss(Fu.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||ue!==null&&ue.memoizedState.tag&1){if(r.flags|=2048,Ln(9,Du.bind(null,r,n,l,t),void 0,null),fe===null)throw Error(C(349));rr&30||Iu(r,t,l)}return l}function Iu(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=ee.updateQueue,t===null?(t={lastEffect:null,stores:null},ee.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Du(e,t,r,n){t.value=r,t.getSnapshot=n,Ou(t)&&$u(e)}function Fu(e,t,r){return r(function(){Ou(t)&&$u(e)})}function Ou(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!tt(e,r)}catch{return!0}}function $u(e){var t=vt(e,1);t!==null&&et(t,e,1,-1)}function Lo(e){var t=lt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Tn,lastRenderedState:e},t.queue=e,e=e.dispatch=lm.bind(null,ee,e),[t.memoizedState,e]}function Ln(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=ee.updateQueue,t===null?(t={lastEffect:null,stores:null},ee.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function Uu(){return He().memoizedState}function ml(e,t,r,n){var l=lt();ee.flags|=e,l.memoizedState=Ln(1|t,r,void 0,n===void 0?null:n)}function ea(e,t,r,n){var l=He();n=n===void 0?null:n;var a=void 0;if(oe!==null){var s=oe.memoizedState;if(a=s.destroy,n!==null&&xs(n,s.deps)){l.memoizedState=Ln(t,r,a,n);return}}ee.flags|=e,l.memoizedState=Ln(1|t,r,a,n)}function Ao(e,t){return ml(8390656,8,e,t)}function Ss(e,t){return ea(2048,8,e,t)}function Bu(e,t){return ea(4,2,e,t)}function Wu(e,t){return ea(4,4,e,t)}function Vu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Hu(e,t,r){return r=r!=null?r.concat([e]):null,ea(4,4,Vu.bind(null,t,e),r)}function js(){}function Qu(e,t){var r=He();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&xs(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function Gu(e,t){var r=He();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&xs(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function Ju(e,t,r){return rr&21?(tt(r,t)||(r=Zc(),ee.lanes|=r,nr|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ze=!0),e.memoizedState=r)}function rm(e,t){var r=H;H=r!==0&&4>r?r:4,e(!0);var n=La.transition;La.transition={};try{e(!1),t()}finally{H=r,La.transition=n}}function Ku(){return He().memoizedState}function nm(e,t,r){var n=At(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Yu(e))qu(t,r);else if(r=Ru(e,t,r,n),r!==null){var l=je();et(r,e,n,l),Xu(r,t,n)}}function lm(e,t,r){var n=At(e),l={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Yu(e))qu(t,l);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var s=t.lastRenderedState,o=a(s,r);if(l.hasEagerState=!0,l.eagerState=o,tt(o,s)){var c=t.interleaved;c===null?(l.next=l,ms(t)):(l.next=c.next,c.next=l),t.interleaved=l;return}}catch{}finally{}r=Ru(e,t,l,n),r!==null&&(l=je(),et(r,e,n,l),Xu(r,t,n))}}function Yu(e){var t=e.alternate;return e===ee||t!==null&&t===ee}function qu(e,t){pn=Dl=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function Xu(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,es(e,r)}}var Fl={readContext:Ve,useCallback:ye,useContext:ye,useEffect:ye,useImperativeHandle:ye,useInsertionEffect:ye,useLayoutEffect:ye,useMemo:ye,useReducer:ye,useRef:ye,useState:ye,useDebugValue:ye,useDeferredValue:ye,useTransition:ye,useMutableSource:ye,useSyncExternalStore:ye,useId:ye,unstable_isNewReconciler:!1},am={readContext:Ve,useCallback:function(e,t){return lt().memoizedState=[e,t===void 0?null:t],e},useContext:Ve,useEffect:Ao,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,ml(4194308,4,Vu.bind(null,t,e),r)},useLayoutEffect:function(e,t){return ml(4194308,4,e,t)},useInsertionEffect:function(e,t){return ml(4,2,e,t)},useMemo:function(e,t){var r=lt();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=lt();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=nm.bind(null,ee,e),[n.memoizedState,e]},useRef:function(e){var t=lt();return e={current:e},t.memoizedState=e},useState:Lo,useDebugValue:js,useDeferredValue:function(e){return lt().memoizedState=e},useTransition:function(){var e=Lo(!1),t=e[0];return e=rm.bind(null,e[1]),lt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=ee,l=lt();if(X){if(r===void 0)throw Error(C(407));r=r()}else{if(r=t(),fe===null)throw Error(C(349));rr&30||Iu(n,t,r)}l.memoizedState=r;var a={value:r,getSnapshot:t};return l.queue=a,Ao(Fu.bind(null,n,a,e),[e]),n.flags|=2048,Ln(9,Du.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=lt(),t=fe.identifierPrefix;if(X){var r=pt,n=ft;r=(n&~(1<<32-Ze(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Rn++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=tm++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},im={readContext:Ve,useCallback:Qu,useContext:Ve,useEffect:Ss,useImperativeHandle:Hu,useInsertionEffect:Bu,useLayoutEffect:Wu,useMemo:Gu,useReducer:Aa,useRef:Uu,useState:function(){return Aa(Tn)},useDebugValue:js,useDeferredValue:function(e){var t=He();return Ju(t,oe.memoizedState,e)},useTransition:function(){var e=Aa(Tn)[0],t=He().memoizedState;return[e,t]},useMutableSource:Au,useSyncExternalStore:_u,useId:Ku,unstable_isNewReconciler:!1},sm={readContext:Ve,useCallback:Qu,useContext:Ve,useEffect:Ss,useImperativeHandle:Hu,useInsertionEffect:Bu,useLayoutEffect:Wu,useMemo:Gu,useReducer:_a,useRef:Uu,useState:function(){return _a(Tn)},useDebugValue:js,useDeferredValue:function(e){var t=He();return oe===null?t.memoizedState=e:Ju(t,oe.memoizedState,e)},useTransition:function(){var e=_a(Tn)[0],t=He().memoizedState;return[e,t]},useMutableSource:Au,useSyncExternalStore:_u,useId:Ku,unstable_isNewReconciler:!1};function Ye(e,t){if(e&&e.defaultProps){t=te({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function xi(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:te({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ta={isMounted:function(e){return(e=e._reactInternals)?sr(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=je(),l=At(e),a=mt(n,l);a.payload=t,r!=null&&(a.callback=r),t=Tt(e,a,l),t!==null&&(et(t,e,l,n),fl(t,e,l))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=je(),l=At(e),a=mt(n,l);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=Tt(e,a,l),t!==null&&(et(t,e,l,n),fl(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=je(),n=At(e),l=mt(r,n);l.tag=2,t!=null&&(l.callback=t),t=Tt(e,l,n),t!==null&&(et(t,e,n,r),fl(t,e,n))}};function _o(e,t,r,n,l,a,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,s):t.prototype&&t.prototype.isPureReactComponent?!bn(r,n)||!bn(l,a):!0}function Zu(e,t,r){var n=!1,l=Ot,a=t.contextType;return typeof a=="object"&&a!==null?a=Ve(a):(l=Re(t)?er:ke.current,n=t.contextTypes,a=(n=n!=null)?Lr(e,l):Ot),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ta,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=a),t}function Io(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ta.enqueueReplaceState(t,t.state,null)}function wi(e,t,r,n){var l=e.stateNode;l.props=r,l.state=e.memoizedState,l.refs={},hs(e);var a=t.contextType;typeof a=="object"&&a!==null?l.context=Ve(a):(a=Re(t)?er:ke.current,l.context=Lr(e,a)),l.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(xi(e,t,a,r),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&ta.enqueueReplaceState(l,l.state,null),_l(e,r,l,n),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Dr(e,t){try{var r="",n=t;do r+=_f(n),n=n.return;while(n);var l=r}catch(a){l=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:l,digest:null}}function Ia(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function ki(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var om=typeof WeakMap=="function"?WeakMap:Map;function ed(e,t,r){r=mt(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){$l||($l=!0,Ri=n),ki(e,t)},r}function td(e,t,r){r=mt(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var l=t.value;r.payload=function(){return n(l)},r.callback=function(){ki(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){ki(e,t),typeof n!="function"&&(Lt===null?Lt=new Set([this]):Lt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),r}function Do(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new om;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(r)||(l.add(r),e=Sm.bind(null,e,t,r),t.then(e,e))}function Fo(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Oo(e,t,r,n,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=mt(-1,1),t.tag=2,Tt(r,t,1))),r.lanes|=1),e)}var cm=xt.ReactCurrentOwner,ze=!1;function Se(e,t,r,n){t.child=e===null?Mu(t,null,r,n):_r(t,e.child,r,n)}function $o(e,t,r,n,l){r=r.render;var a=t.ref;return Mr(t,l),n=ws(e,t,r,n,a,l),r=ks(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,yt(e,t,l)):(X&&r&&os(t),t.flags|=1,Se(e,t,n,l),t.child)}function Uo(e,t,r,n,l){if(e===null){var a=r.type;return typeof a=="function"&&!Rs(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,rd(e,t,a,n,l)):(e=yl(r.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&l)){var s=a.memoizedProps;if(r=r.compare,r=r!==null?r:bn,r(s,n)&&e.ref===t.ref)return yt(e,t,l)}return t.flags|=1,e=_t(a,n),e.ref=t.ref,e.return=t,t.child=e}function rd(e,t,r,n,l){if(e!==null){var a=e.memoizedProps;if(bn(a,n)&&e.ref===t.ref)if(ze=!1,t.pendingProps=n=a,(e.lanes&l)!==0)e.flags&131072&&(ze=!0);else return t.lanes=e.lanes,yt(e,t,l)}return Si(e,t,r,n,l)}function nd(e,t,r){var n=t.pendingProps,l=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},J(br,Ae),Ae|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,J(br,Ae),Ae|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,J(br,Ae),Ae|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,J(br,Ae),Ae|=n;return Se(e,t,l,r),t.child}function ld(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Si(e,t,r,n,l){var a=Re(r)?er:ke.current;return a=Lr(t,a),Mr(t,l),r=ws(e,t,r,n,a,l),n=ks(),e!==null&&!ze?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,yt(e,t,l)):(X&&n&&os(t),t.flags|=1,Se(e,t,r,l),t.child)}function Bo(e,t,r,n,l){if(Re(r)){var a=!0;Ml(t)}else a=!1;if(Mr(t,l),t.stateNode===null)hl(e,t),Zu(t,r,n),wi(t,r,n,l),n=!0;else if(e===null){var s=t.stateNode,o=t.memoizedProps;s.props=o;var c=s.context,u=r.contextType;typeof u=="object"&&u!==null?u=Ve(u):(u=Re(r)?er:ke.current,u=Lr(t,u));var m=r.getDerivedStateFromProps,h=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==n||c!==u)&&Io(t,s,n,u),St=!1;var v=t.memoizedState;s.state=v,_l(t,n,s,l),c=t.memoizedState,o!==n||v!==c||Me.current||St?(typeof m=="function"&&(xi(t,r,m,n),c=t.memoizedState),(o=St||_o(t,r,o,n,v,c,u))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),s.props=n,s.state=c,s.context=u,n=o):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,Tu(e,t),o=t.memoizedProps,u=t.type===t.elementType?o:Ye(t.type,o),s.props=u,h=t.pendingProps,v=s.context,c=r.contextType,typeof c=="object"&&c!==null?c=Ve(c):(c=Re(r)?er:ke.current,c=Lr(t,c));var w=r.getDerivedStateFromProps;(m=typeof w=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o!==h||v!==c)&&Io(t,s,n,c),St=!1,v=t.memoizedState,s.state=v,_l(t,n,s,l);var S=t.memoizedState;o!==h||v!==S||Me.current||St?(typeof w=="function"&&(xi(t,r,w,n),S=t.memoizedState),(u=St||_o(t,r,u,n,v,S,c)||!1)?(m||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,S,c),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,S,c)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=S),s.props=n,s.state=S,s.context=c,n=u):(typeof s.componentDidUpdate!="function"||o===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),n=!1)}return ji(e,t,r,n,a,l)}function ji(e,t,r,n,l,a){ld(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return l&&Eo(t,r,!1),yt(e,t,a);n=t.stateNode,cm.current=t;var o=s&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=_r(t,e.child,null,a),t.child=_r(t,null,o,a)):Se(e,t,o,a),t.memoizedState=n.state,l&&Eo(t,r,!0),t.child}function ad(e){var t=e.stateNode;t.pendingContext?Co(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Co(e,t.context,!1),gs(e,t.containerInfo)}function Wo(e,t,r,n,l){return Ar(),us(l),t.flags|=256,Se(e,t,r,n),t.child}var Ni={dehydrated:null,treeContext:null,retryLane:0};function bi(e){return{baseLanes:e,cachePool:null,transitions:null}}function id(e,t,r){var n=t.pendingProps,l=Z.current,a=!1,s=(t.flags&128)!==0,o;if((o=s)||(o=e!==null&&e.memoizedState===null?!1:(l&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),J(Z,l&1),e===null)return vi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,a?(n=t.mode,a=t.child,s={mode:"hidden",children:s},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=s):a=la(s,n,0,null),e=Zt(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=bi(r),t.memoizedState=Ni,e):Ns(t,s));if(l=e.memoizedState,l!==null&&(o=l.dehydrated,o!==null))return um(e,t,s,n,o,l,r);if(a){a=n.fallback,s=t.mode,l=e.child,o=l.sibling;var c={mode:"hidden",children:n.children};return!(s&1)&&t.child!==l?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=_t(l,c),n.subtreeFlags=l.subtreeFlags&14680064),o!==null?a=_t(o,a):(a=Zt(a,s,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,s=e.child.memoizedState,s=s===null?bi(r):{baseLanes:s.baseLanes|r,cachePool:null,transitions:s.transitions},a.memoizedState=s,a.childLanes=e.childLanes&~r,t.memoizedState=Ni,n}return a=e.child,e=a.sibling,n=_t(a,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function Ns(e,t){return t=la({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function rl(e,t,r,n){return n!==null&&us(n),_r(t,e.child,null,r),e=Ns(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function um(e,t,r,n,l,a,s){if(r)return t.flags&256?(t.flags&=-257,n=Ia(Error(C(422))),rl(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,l=t.mode,n=la({mode:"visible",children:n.children},l,0,null),a=Zt(a,l,s,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,t.mode&1&&_r(t,e.child,null,s),t.child.memoizedState=bi(s),t.memoizedState=Ni,a);if(!(t.mode&1))return rl(e,t,s,null);if(l.data==="$!"){if(n=l.nextSibling&&l.nextSibling.dataset,n)var o=n.dgst;return n=o,a=Error(C(419)),n=Ia(a,n,void 0),rl(e,t,s,n)}if(o=(s&e.childLanes)!==0,ze||o){if(n=fe,n!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(n.suspendedLanes|s)?0:l,l!==0&&l!==a.retryLane&&(a.retryLane=l,vt(e,l),et(n,e,l,-1))}return Ms(),n=Ia(Error(C(421))),rl(e,t,s,n)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=jm.bind(null,e),l._reactRetry=t,null):(e=a.treeContext,_e=Rt(l.nextSibling),Ie=t,X=!0,Xe=null,e!==null&&($e[Ue++]=ft,$e[Ue++]=pt,$e[Ue++]=tr,ft=e.id,pt=e.overflow,tr=t),t=Ns(t,n.children),t.flags|=4096,t)}function Vo(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),yi(e.return,t,r)}function Da(e,t,r,n,l){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:l}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=l)}function sd(e,t,r){var n=t.pendingProps,l=n.revealOrder,a=n.tail;if(Se(e,t,n.children,r),n=Z.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vo(e,r,t);else if(e.tag===19)Vo(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(J(Z,n),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(r=t.child,l=null;r!==null;)e=r.alternate,e!==null&&Il(e)===null&&(l=r),r=r.sibling;r=l,r===null?(l=t.child,t.child=null):(l=r.sibling,r.sibling=null),Da(t,!1,l,r,a);break;case"backwards":for(r=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Il(e)===null){t.child=l;break}e=l.sibling,l.sibling=r,r=l,l=e}Da(t,!0,r,null,a);break;case"together":Da(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function hl(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function yt(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),nr|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(C(153));if(t.child!==null){for(e=t.child,r=_t(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=_t(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function dm(e,t,r){switch(t.tag){case 3:ad(t),Ar();break;case 5:Lu(t);break;case 1:Re(t.type)&&Ml(t);break;case 4:gs(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,l=t.memoizedProps.value;J(Ll,n._currentValue),n._currentValue=l;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(J(Z,Z.current&1),t.flags|=128,null):r&t.child.childLanes?id(e,t,r):(J(Z,Z.current&1),e=yt(e,t,r),e!==null?e.sibling:null);J(Z,Z.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return sd(e,t,r);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),J(Z,Z.current),n)break;return null;case 22:case 23:return t.lanes=0,nd(e,t,r)}return yt(e,t,r)}var od,Ci,cd,ud;od=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Ci=function(){};cd=function(e,t,r,n){var l=e.memoizedProps;if(l!==n){e=t.stateNode,qt(st.current);var a=null;switch(r){case"input":l=Ja(e,l),n=Ja(e,n),a=[];break;case"select":l=te({},l,{value:void 0}),n=te({},n,{value:void 0}),a=[];break;case"textarea":l=qa(e,l),n=qa(e,n),a=[];break;default:typeof l.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Pl)}Za(r,n);var s;r=null;for(u in l)if(!n.hasOwnProperty(u)&&l.hasOwnProperty(u)&&l[u]!=null)if(u==="style"){var o=l[u];for(s in o)o.hasOwnProperty(s)&&(r||(r={}),r[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(yn.hasOwnProperty(u)?a||(a=[]):(a=a||[]).push(u,null));for(u in n){var c=n[u];if(o=l!=null?l[u]:void 0,n.hasOwnProperty(u)&&c!==o&&(c!=null||o!=null))if(u==="style")if(o){for(s in o)!o.hasOwnProperty(s)||c&&c.hasOwnProperty(s)||(r||(r={}),r[s]="");for(s in c)c.hasOwnProperty(s)&&o[s]!==c[s]&&(r||(r={}),r[s]=c[s])}else r||(a||(a=[]),a.push(u,r)),r=c;else u==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(a=a||[]).push(u,c)):u==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(u,""+c):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(yn.hasOwnProperty(u)?(c!=null&&u==="onScroll"&&Y("scroll",e),a||o===c||(a=[])):(a=a||[]).push(u,c))}r&&(a=a||[]).push("style",r);var u=a;(t.updateQueue=u)&&(t.flags|=4)}};ud=function(e,t,r,n){r!==n&&(t.flags|=4)};function en(e,t){if(!X)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function xe(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var l=e.child;l!==null;)r|=l.lanes|l.childLanes,n|=l.subtreeFlags&14680064,n|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)r|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function fm(e,t,r){var n=t.pendingProps;switch(cs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(t),null;case 1:return Re(t.type)&&zl(),xe(t),null;case 3:return n=t.stateNode,Ir(),q(Me),q(ke),ys(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(el(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Xe!==null&&(Ai(Xe),Xe=null))),Ci(e,t),xe(t),null;case 5:vs(t);var l=qt(Mn.current);if(r=t.type,e!==null&&t.stateNode!=null)cd(e,t,r,n,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(C(166));return xe(t),null}if(e=qt(st.current),el(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[at]=t,n[Pn]=a,e=(t.mode&1)!==0,r){case"dialog":Y("cancel",n),Y("close",n);break;case"iframe":case"object":case"embed":Y("load",n);break;case"video":case"audio":for(l=0;l<sn.length;l++)Y(sn[l],n);break;case"source":Y("error",n);break;case"img":case"image":case"link":Y("error",n),Y("load",n);break;case"details":Y("toggle",n);break;case"input":Xs(n,a),Y("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},Y("invalid",n);break;case"textarea":eo(n,a),Y("invalid",n)}Za(r,a),l=null;for(var s in a)if(a.hasOwnProperty(s)){var o=a[s];s==="children"?typeof o=="string"?n.textContent!==o&&(a.suppressHydrationWarning!==!0&&Zn(n.textContent,o,e),l=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&Zn(n.textContent,o,e),l=["children",""+o]):yn.hasOwnProperty(s)&&o!=null&&s==="onScroll"&&Y("scroll",n)}switch(r){case"input":Hn(n),Zs(n,a,!0);break;case"textarea":Hn(n),to(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Pl)}n=l,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Fc(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(r,{is:n.is}):(e=s.createElement(r),r==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,r),e[at]=t,e[Pn]=n,od(e,t,!1,!1),t.stateNode=e;e:{switch(s=ei(r,n),r){case"dialog":Y("cancel",e),Y("close",e),l=n;break;case"iframe":case"object":case"embed":Y("load",e),l=n;break;case"video":case"audio":for(l=0;l<sn.length;l++)Y(sn[l],e);l=n;break;case"source":Y("error",e),l=n;break;case"img":case"image":case"link":Y("error",e),Y("load",e),l=n;break;case"details":Y("toggle",e),l=n;break;case"input":Xs(e,n),l=Ja(e,n),Y("invalid",e);break;case"option":l=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},l=te({},n,{value:void 0}),Y("invalid",e);break;case"textarea":eo(e,n),l=qa(e,n),Y("invalid",e);break;default:l=n}Za(r,l),o=l;for(a in o)if(o.hasOwnProperty(a)){var c=o[a];a==="style"?Uc(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&Oc(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&xn(e,c):typeof c=="number"&&xn(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(yn.hasOwnProperty(a)?c!=null&&a==="onScroll"&&Y("scroll",e):c!=null&&Ji(e,a,c,s))}switch(r){case"input":Hn(e),Zs(e,n,!1);break;case"textarea":Hn(e),to(e);break;case"option":n.value!=null&&e.setAttribute("value",""+Ft(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?Cr(e,!!n.multiple,a,!1):n.defaultValue!=null&&Cr(e,!!n.multiple,n.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Pl)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return xe(t),null;case 6:if(e&&t.stateNode!=null)ud(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(C(166));if(r=qt(Mn.current),qt(st.current),el(t)){if(n=t.stateNode,r=t.memoizedProps,n[at]=t,(a=n.nodeValue!==r)&&(e=Ie,e!==null))switch(e.tag){case 3:Zn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Zn(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[at]=t,t.stateNode=n}return xe(t),null;case 13:if(q(Z),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(X&&_e!==null&&t.mode&1&&!(t.flags&128))Pu(),Ar(),t.flags|=98560,a=!1;else if(a=el(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(C(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(C(317));a[at]=t}else Ar(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;xe(t),a=!1}else Xe!==null&&(Ai(Xe),Xe=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||Z.current&1?ce===0&&(ce=3):Ms())),t.updateQueue!==null&&(t.flags|=4),xe(t),null);case 4:return Ir(),Ci(e,t),e===null&&Cn(t.stateNode.containerInfo),xe(t),null;case 10:return ps(t.type._context),xe(t),null;case 17:return Re(t.type)&&zl(),xe(t),null;case 19:if(q(Z),a=t.memoizedState,a===null)return xe(t),null;if(n=(t.flags&128)!==0,s=a.rendering,s===null)if(n)en(a,!1);else{if(ce!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Il(e),s!==null){for(t.flags|=128,en(a,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,s=a.alternate,s===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=s.childLanes,a.lanes=s.lanes,a.child=s.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=s.memoizedProps,a.memoizedState=s.memoizedState,a.updateQueue=s.updateQueue,a.type=s.type,e=s.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return J(Z,Z.current&1|2),t.child}e=e.sibling}a.tail!==null&&ie()>Fr&&(t.flags|=128,n=!0,en(a,!1),t.lanes=4194304)}else{if(!n)if(e=Il(s),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),en(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!X)return xe(t),null}else 2*ie()-a.renderingStartTime>Fr&&r!==1073741824&&(t.flags|=128,n=!0,en(a,!1),t.lanes=4194304);a.isBackwards?(s.sibling=t.child,t.child=s):(r=a.last,r!==null?r.sibling=s:t.child=s,a.last=s)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=ie(),t.sibling=null,r=Z.current,J(Z,n?r&1|2:r&1),t):(xe(t),null);case 22:case 23:return zs(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?Ae&1073741824&&(xe(t),t.subtreeFlags&6&&(t.flags|=8192)):xe(t),null;case 24:return null;case 25:return null}throw Error(C(156,t.tag))}function pm(e,t){switch(cs(t),t.tag){case 1:return Re(t.type)&&zl(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ir(),q(Me),q(ke),ys(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return vs(t),null;case 13:if(q(Z),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(C(340));Ar()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return q(Z),null;case 4:return Ir(),null;case 10:return ps(t.type._context),null;case 22:case 23:return zs(),null;case 24:return null;default:return null}}var nl=!1,we=!1,mm=typeof WeakSet=="function"?WeakSet:Set,R=null;function Nr(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){le(e,t,n)}else r.current=null}function Ei(e,t,r){try{r()}catch(n){le(e,t,n)}}var Ho=!1;function hm(e,t){if(ui=bl,e=hu(),ss(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var l=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var s=0,o=-1,c=-1,u=0,m=0,h=e,v=null;t:for(;;){for(var w;h!==r||l!==0&&h.nodeType!==3||(o=s+l),h!==a||n!==0&&h.nodeType!==3||(c=s+n),h.nodeType===3&&(s+=h.nodeValue.length),(w=h.firstChild)!==null;)v=h,h=w;for(;;){if(h===e)break t;if(v===r&&++u===l&&(o=s),v===a&&++m===n&&(c=s),(w=h.nextSibling)!==null)break;h=v,v=h.parentNode}h=w}r=o===-1||c===-1?null:{start:o,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(di={focusedElem:e,selectionRange:r},bl=!1,R=t;R!==null;)if(t=R,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,R=e;else for(;R!==null;){t=R;try{var S=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var j=S.memoizedProps,k=S.memoizedState,p=t.stateNode,d=p.getSnapshotBeforeUpdate(t.elementType===t.type?j:Ye(t.type,j),k);p.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(x){le(t,t.return,x)}if(e=t.sibling,e!==null){e.return=t.return,R=e;break}R=t.return}return S=Ho,Ho=!1,S}function mn(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var l=n=n.next;do{if((l.tag&e)===e){var a=l.destroy;l.destroy=void 0,a!==void 0&&Ei(t,r,a)}l=l.next}while(l!==n)}}function ra(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Pi(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function dd(e){var t=e.alternate;t!==null&&(e.alternate=null,dd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[at],delete t[Pn],delete t[mi],delete t[qp],delete t[Xp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function fd(e){return e.tag===5||e.tag===3||e.tag===4}function Qo(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||fd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zi(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Pl));else if(n!==4&&(e=e.child,e!==null))for(zi(e,t,r),e=e.sibling;e!==null;)zi(e,t,r),e=e.sibling}function Mi(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Mi(e,t,r),e=e.sibling;e!==null;)Mi(e,t,r),e=e.sibling}var he=null,qe=!1;function wt(e,t,r){for(r=r.child;r!==null;)pd(e,t,r),r=r.sibling}function pd(e,t,r){if(it&&typeof it.onCommitFiberUnmount=="function")try{it.onCommitFiberUnmount(Jl,r)}catch{}switch(r.tag){case 5:we||Nr(r,t);case 6:var n=he,l=qe;he=null,wt(e,t,r),he=n,qe=l,he!==null&&(qe?(e=he,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):he.removeChild(r.stateNode));break;case 18:he!==null&&(qe?(e=he,r=r.stateNode,e.nodeType===8?Ma(e.parentNode,r):e.nodeType===1&&Ma(e,r),jn(e)):Ma(he,r.stateNode));break;case 4:n=he,l=qe,he=r.stateNode.containerInfo,qe=!0,wt(e,t,r),he=n,qe=l;break;case 0:case 11:case 14:case 15:if(!we&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){l=n=n.next;do{var a=l,s=a.destroy;a=a.tag,s!==void 0&&(a&2||a&4)&&Ei(r,t,s),l=l.next}while(l!==n)}wt(e,t,r);break;case 1:if(!we&&(Nr(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(o){le(r,t,o)}wt(e,t,r);break;case 21:wt(e,t,r);break;case 22:r.mode&1?(we=(n=we)||r.memoizedState!==null,wt(e,t,r),we=n):wt(e,t,r);break;default:wt(e,t,r)}}function Go(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new mm),t.forEach(function(n){var l=Nm.bind(null,e,n);r.has(n)||(r.add(n),n.then(l,l))})}}function Ke(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var l=r[n];try{var a=e,s=t,o=s;e:for(;o!==null;){switch(o.tag){case 5:he=o.stateNode,qe=!1;break e;case 3:he=o.stateNode.containerInfo,qe=!0;break e;case 4:he=o.stateNode.containerInfo,qe=!0;break e}o=o.return}if(he===null)throw Error(C(160));pd(a,s,l),he=null,qe=!1;var c=l.alternate;c!==null&&(c.return=null),l.return=null}catch(u){le(l,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)md(t,e),t=t.sibling}function md(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ke(t,e),nt(e),n&4){try{mn(3,e,e.return),ra(3,e)}catch(j){le(e,e.return,j)}try{mn(5,e,e.return)}catch(j){le(e,e.return,j)}}break;case 1:Ke(t,e),nt(e),n&512&&r!==null&&Nr(r,r.return);break;case 5:if(Ke(t,e),nt(e),n&512&&r!==null&&Nr(r,r.return),e.flags&32){var l=e.stateNode;try{xn(l,"")}catch(j){le(e,e.return,j)}}if(n&4&&(l=e.stateNode,l!=null)){var a=e.memoizedProps,s=r!==null?r.memoizedProps:a,o=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&Ic(l,a),ei(o,s);var u=ei(o,a);for(s=0;s<c.length;s+=2){var m=c[s],h=c[s+1];m==="style"?Uc(l,h):m==="dangerouslySetInnerHTML"?Oc(l,h):m==="children"?xn(l,h):Ji(l,m,h,u)}switch(o){case"input":Ka(l,a);break;case"textarea":Dc(l,a);break;case"select":var v=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!a.multiple;var w=a.value;w!=null?Cr(l,!!a.multiple,w,!1):v!==!!a.multiple&&(a.defaultValue!=null?Cr(l,!!a.multiple,a.defaultValue,!0):Cr(l,!!a.multiple,a.multiple?[]:"",!1))}l[Pn]=a}catch(j){le(e,e.return,j)}}break;case 6:if(Ke(t,e),nt(e),n&4){if(e.stateNode===null)throw Error(C(162));l=e.stateNode,a=e.memoizedProps;try{l.nodeValue=a}catch(j){le(e,e.return,j)}}break;case 3:if(Ke(t,e),nt(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{jn(t.containerInfo)}catch(j){le(e,e.return,j)}break;case 4:Ke(t,e),nt(e);break;case 13:Ke(t,e),nt(e),l=e.child,l.flags&8192&&(a=l.memoizedState!==null,l.stateNode.isHidden=a,!a||l.alternate!==null&&l.alternate.memoizedState!==null||(Es=ie())),n&4&&Go(e);break;case 22:if(m=r!==null&&r.memoizedState!==null,e.mode&1?(we=(u=we)||m,Ke(t,e),we=u):Ke(t,e),nt(e),n&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!m&&e.mode&1)for(R=e,m=e.child;m!==null;){for(h=R=m;R!==null;){switch(v=R,w=v.child,v.tag){case 0:case 11:case 14:case 15:mn(4,v,v.return);break;case 1:Nr(v,v.return);var S=v.stateNode;if(typeof S.componentWillUnmount=="function"){n=v,r=v.return;try{t=n,S.props=t.memoizedProps,S.state=t.memoizedState,S.componentWillUnmount()}catch(j){le(n,r,j)}}break;case 5:Nr(v,v.return);break;case 22:if(v.memoizedState!==null){Ko(h);continue}}w!==null?(w.return=v,R=w):Ko(h)}m=m.sibling}e:for(m=null,h=e;;){if(h.tag===5){if(m===null){m=h;try{l=h.stateNode,u?(a=l.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=h.stateNode,c=h.memoizedProps.style,s=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=$c("display",s))}catch(j){le(e,e.return,j)}}}else if(h.tag===6){if(m===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(j){le(e,e.return,j)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;m===h&&(m=null),h=h.return}m===h&&(m=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ke(t,e),nt(e),n&4&&Go(e);break;case 21:break;default:Ke(t,e),nt(e)}}function nt(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(fd(r)){var n=r;break e}r=r.return}throw Error(C(160))}switch(n.tag){case 5:var l=n.stateNode;n.flags&32&&(xn(l,""),n.flags&=-33);var a=Qo(e);Mi(e,a,l);break;case 3:case 4:var s=n.stateNode.containerInfo,o=Qo(e);zi(e,o,s);break;default:throw Error(C(161))}}catch(c){le(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gm(e,t,r){R=e,hd(e)}function hd(e,t,r){for(var n=(e.mode&1)!==0;R!==null;){var l=R,a=l.child;if(l.tag===22&&n){var s=l.memoizedState!==null||nl;if(!s){var o=l.alternate,c=o!==null&&o.memoizedState!==null||we;o=nl;var u=we;if(nl=s,(we=c)&&!u)for(R=l;R!==null;)s=R,c=s.child,s.tag===22&&s.memoizedState!==null?Yo(l):c!==null?(c.return=s,R=c):Yo(l);for(;a!==null;)R=a,hd(a),a=a.sibling;R=l,nl=o,we=u}Jo(e)}else l.subtreeFlags&8772&&a!==null?(a.return=l,R=a):Jo(e)}}function Jo(e){for(;R!==null;){var t=R;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:we||ra(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!we)if(r===null)n.componentDidMount();else{var l=t.elementType===t.type?r.memoizedProps:Ye(t.type,r.memoizedProps);n.componentDidUpdate(l,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&To(t,a,n);break;case 3:var s=t.updateQueue;if(s!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}To(t,s,r)}break;case 5:var o=t.stateNode;if(r===null&&t.flags&4){r=o;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var m=u.memoizedState;if(m!==null){var h=m.dehydrated;h!==null&&jn(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}we||t.flags&512&&Pi(t)}catch(v){le(t,t.return,v)}}if(t===e){R=null;break}if(r=t.sibling,r!==null){r.return=t.return,R=r;break}R=t.return}}function Ko(e){for(;R!==null;){var t=R;if(t===e){R=null;break}var r=t.sibling;if(r!==null){r.return=t.return,R=r;break}R=t.return}}function Yo(e){for(;R!==null;){var t=R;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{ra(4,t)}catch(c){le(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var l=t.return;try{n.componentDidMount()}catch(c){le(t,l,c)}}var a=t.return;try{Pi(t)}catch(c){le(t,a,c)}break;case 5:var s=t.return;try{Pi(t)}catch(c){le(t,s,c)}}}catch(c){le(t,t.return,c)}if(t===e){R=null;break}var o=t.sibling;if(o!==null){o.return=t.return,R=o;break}R=t.return}}var vm=Math.ceil,Ol=xt.ReactCurrentDispatcher,bs=xt.ReactCurrentOwner,We=xt.ReactCurrentBatchConfig,V=0,fe=null,se=null,ge=0,Ae=0,br=Ut(0),ce=0,An=null,nr=0,na=0,Cs=0,hn=null,Pe=null,Es=0,Fr=1/0,ut=null,$l=!1,Ri=null,Lt=null,ll=!1,Ct=null,Ul=0,gn=0,Ti=null,gl=-1,vl=0;function je(){return V&6?ie():gl!==-1?gl:gl=ie()}function At(e){return e.mode&1?V&2&&ge!==0?ge&-ge:em.transition!==null?(vl===0&&(vl=Zc()),vl):(e=H,e!==0||(e=window.event,e=e===void 0?16:iu(e.type)),e):1}function et(e,t,r,n){if(50<gn)throw gn=0,Ti=null,Error(C(185));Fn(e,r,n),(!(V&2)||e!==fe)&&(e===fe&&(!(V&2)&&(na|=r),ce===4&&Nt(e,ge)),Te(e,n),r===1&&V===0&&!(t.mode&1)&&(Fr=ie()+500,Zl&&Bt()))}function Te(e,t){var r=e.callbackNode;ep(e,t);var n=Nl(e,e===fe?ge:0);if(n===0)r!==null&&lo(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&lo(r),t===1)e.tag===0?Zp(qo.bind(null,e)):bu(qo.bind(null,e)),Kp(function(){!(V&6)&&Bt()}),r=null;else{switch(eu(n)){case 1:r=Zi;break;case 4:r=qc;break;case 16:r=jl;break;case 536870912:r=Xc;break;default:r=jl}r=jd(r,gd.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function gd(e,t){if(gl=-1,vl=0,V&6)throw Error(C(327));var r=e.callbackNode;if(Rr()&&e.callbackNode!==r)return null;var n=Nl(e,e===fe?ge:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=Bl(e,n);else{t=n;var l=V;V|=2;var a=yd();(fe!==e||ge!==t)&&(ut=null,Fr=ie()+500,Xt(e,t));do try{wm();break}catch(o){vd(e,o)}while(!0);fs(),Ol.current=a,V=l,se!==null?t=0:(fe=null,ge=0,t=ce)}if(t!==0){if(t===2&&(l=ai(e),l!==0&&(n=l,t=Li(e,l))),t===1)throw r=An,Xt(e,0),Nt(e,n),Te(e,ie()),r;if(t===6)Nt(e,n);else{if(l=e.current.alternate,!(n&30)&&!ym(l)&&(t=Bl(e,n),t===2&&(a=ai(e),a!==0&&(n=a,t=Li(e,a))),t===1))throw r=An,Xt(e,0),Nt(e,n),Te(e,ie()),r;switch(e.finishedWork=l,e.finishedLanes=n,t){case 0:case 1:throw Error(C(345));case 2:Gt(e,Pe,ut);break;case 3:if(Nt(e,n),(n&130023424)===n&&(t=Es+500-ie(),10<t)){if(Nl(e,0)!==0)break;if(l=e.suspendedLanes,(l&n)!==n){je(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=pi(Gt.bind(null,e,Pe,ut),t);break}Gt(e,Pe,ut);break;case 4:if(Nt(e,n),(n&4194240)===n)break;for(t=e.eventTimes,l=-1;0<n;){var s=31-Ze(n);a=1<<s,s=t[s],s>l&&(l=s),n&=~a}if(n=l,n=ie()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*vm(n/1960))-n,10<n){e.timeoutHandle=pi(Gt.bind(null,e,Pe,ut),n);break}Gt(e,Pe,ut);break;case 5:Gt(e,Pe,ut);break;default:throw Error(C(329))}}}return Te(e,ie()),e.callbackNode===r?gd.bind(null,e):null}function Li(e,t){var r=hn;return e.current.memoizedState.isDehydrated&&(Xt(e,t).flags|=256),e=Bl(e,t),e!==2&&(t=Pe,Pe=r,t!==null&&Ai(t)),e}function Ai(e){Pe===null?Pe=e:Pe.push.apply(Pe,e)}function ym(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var l=r[n],a=l.getSnapshot;l=l.value;try{if(!tt(a(),l))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Nt(e,t){for(t&=~Cs,t&=~na,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Ze(t),n=1<<r;e[r]=-1,t&=~n}}function qo(e){if(V&6)throw Error(C(327));Rr();var t=Nl(e,0);if(!(t&1))return Te(e,ie()),null;var r=Bl(e,t);if(e.tag!==0&&r===2){var n=ai(e);n!==0&&(t=n,r=Li(e,n))}if(r===1)throw r=An,Xt(e,0),Nt(e,t),Te(e,ie()),r;if(r===6)throw Error(C(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Gt(e,Pe,ut),Te(e,ie()),null}function Ps(e,t){var r=V;V|=1;try{return e(t)}finally{V=r,V===0&&(Fr=ie()+500,Zl&&Bt())}}function lr(e){Ct!==null&&Ct.tag===0&&!(V&6)&&Rr();var t=V;V|=1;var r=We.transition,n=H;try{if(We.transition=null,H=1,e)return e()}finally{H=n,We.transition=r,V=t,!(V&6)&&Bt()}}function zs(){Ae=br.current,q(br)}function Xt(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,Jp(r)),se!==null)for(r=se.return;r!==null;){var n=r;switch(cs(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&zl();break;case 3:Ir(),q(Me),q(ke),ys();break;case 5:vs(n);break;case 4:Ir();break;case 13:q(Z);break;case 19:q(Z);break;case 10:ps(n.type._context);break;case 22:case 23:zs()}r=r.return}if(fe=e,se=e=_t(e.current,null),ge=Ae=t,ce=0,An=null,Cs=na=nr=0,Pe=hn=null,Yt!==null){for(t=0;t<Yt.length;t++)if(r=Yt[t],n=r.interleaved,n!==null){r.interleaved=null;var l=n.next,a=r.pending;if(a!==null){var s=a.next;a.next=l,n.next=s}r.pending=n}Yt=null}return e}function vd(e,t){do{var r=se;try{if(fs(),pl.current=Fl,Dl){for(var n=ee.memoizedState;n!==null;){var l=n.queue;l!==null&&(l.pending=null),n=n.next}Dl=!1}if(rr=0,ue=oe=ee=null,pn=!1,Rn=0,bs.current=null,r===null||r.return===null){ce=1,An=t,se=null;break}e:{var a=e,s=r.return,o=r,c=t;if(t=ge,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var u=c,m=o,h=m.tag;if(!(m.mode&1)&&(h===0||h===11||h===15)){var v=m.alternate;v?(m.updateQueue=v.updateQueue,m.memoizedState=v.memoizedState,m.lanes=v.lanes):(m.updateQueue=null,m.memoizedState=null)}var w=Fo(s);if(w!==null){w.flags&=-257,Oo(w,s,o,a,t),w.mode&1&&Do(a,u,t),t=w,c=u;var S=t.updateQueue;if(S===null){var j=new Set;j.add(c),t.updateQueue=j}else S.add(c);break e}else{if(!(t&1)){Do(a,u,t),Ms();break e}c=Error(C(426))}}else if(X&&o.mode&1){var k=Fo(s);if(k!==null){!(k.flags&65536)&&(k.flags|=256),Oo(k,s,o,a,t),us(Dr(c,o));break e}}a=c=Dr(c,o),ce!==4&&(ce=2),hn===null?hn=[a]:hn.push(a),a=s;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var p=ed(a,c,t);Ro(a,p);break e;case 1:o=c;var d=a.type,f=a.stateNode;if(!(a.flags&128)&&(typeof d.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Lt===null||!Lt.has(f)))){a.flags|=65536,t&=-t,a.lanes|=t;var x=td(a,o,t);Ro(a,x);break e}}a=a.return}while(a!==null)}wd(r)}catch(b){t=b,se===r&&r!==null&&(se=r=r.return);continue}break}while(!0)}function yd(){var e=Ol.current;return Ol.current=Fl,e===null?Fl:e}function Ms(){(ce===0||ce===3||ce===2)&&(ce=4),fe===null||!(nr&268435455)&&!(na&268435455)||Nt(fe,ge)}function Bl(e,t){var r=V;V|=2;var n=yd();(fe!==e||ge!==t)&&(ut=null,Xt(e,t));do try{xm();break}catch(l){vd(e,l)}while(!0);if(fs(),V=r,Ol.current=n,se!==null)throw Error(C(261));return fe=null,ge=0,ce}function xm(){for(;se!==null;)xd(se)}function wm(){for(;se!==null&&!Hf();)xd(se)}function xd(e){var t=Sd(e.alternate,e,Ae);e.memoizedProps=e.pendingProps,t===null?wd(e):se=t,bs.current=null}function wd(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=pm(r,t),r!==null){r.flags&=32767,se=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ce=6,se=null;return}}else if(r=fm(r,t,Ae),r!==null){se=r;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);ce===0&&(ce=5)}function Gt(e,t,r){var n=H,l=We.transition;try{We.transition=null,H=1,km(e,t,r,n)}finally{We.transition=l,H=n}return null}function km(e,t,r,n){do Rr();while(Ct!==null);if(V&6)throw Error(C(327));r=e.finishedWork;var l=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(C(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(tp(e,a),e===fe&&(se=fe=null,ge=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||ll||(ll=!0,jd(jl,function(){return Rr(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=We.transition,We.transition=null;var s=H;H=1;var o=V;V|=4,bs.current=null,hm(e,r),md(r,e),Up(di),bl=!!ui,di=ui=null,e.current=r,gm(r),Qf(),V=o,H=s,We.transition=a}else e.current=r;if(ll&&(ll=!1,Ct=e,Ul=l),a=e.pendingLanes,a===0&&(Lt=null),Kf(r.stateNode),Te(e,ie()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)l=t[r],n(l.value,{componentStack:l.stack,digest:l.digest});if($l)throw $l=!1,e=Ri,Ri=null,e;return Ul&1&&e.tag!==0&&Rr(),a=e.pendingLanes,a&1?e===Ti?gn++:(gn=0,Ti=e):gn=0,Bt(),null}function Rr(){if(Ct!==null){var e=eu(Ul),t=We.transition,r=H;try{if(We.transition=null,H=16>e?16:e,Ct===null)var n=!1;else{if(e=Ct,Ct=null,Ul=0,V&6)throw Error(C(331));var l=V;for(V|=4,R=e.current;R!==null;){var a=R,s=a.child;if(R.flags&16){var o=a.deletions;if(o!==null){for(var c=0;c<o.length;c++){var u=o[c];for(R=u;R!==null;){var m=R;switch(m.tag){case 0:case 11:case 15:mn(8,m,a)}var h=m.child;if(h!==null)h.return=m,R=h;else for(;R!==null;){m=R;var v=m.sibling,w=m.return;if(dd(m),m===u){R=null;break}if(v!==null){v.return=w,R=v;break}R=w}}}var S=a.alternate;if(S!==null){var j=S.child;if(j!==null){S.child=null;do{var k=j.sibling;j.sibling=null,j=k}while(j!==null)}}R=a}}if(a.subtreeFlags&2064&&s!==null)s.return=a,R=s;else e:for(;R!==null;){if(a=R,a.flags&2048)switch(a.tag){case 0:case 11:case 15:mn(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,R=p;break e}R=a.return}}var d=e.current;for(R=d;R!==null;){s=R;var f=s.child;if(s.subtreeFlags&2064&&f!==null)f.return=s,R=f;else e:for(s=d;R!==null;){if(o=R,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:ra(9,o)}}catch(b){le(o,o.return,b)}if(o===s){R=null;break e}var x=o.sibling;if(x!==null){x.return=o.return,R=x;break e}R=o.return}}if(V=l,Bt(),it&&typeof it.onPostCommitFiberRoot=="function")try{it.onPostCommitFiberRoot(Jl,e)}catch{}n=!0}return n}finally{H=r,We.transition=t}}return!1}function Xo(e,t,r){t=Dr(r,t),t=ed(e,t,1),e=Tt(e,t,1),t=je(),e!==null&&(Fn(e,1,t),Te(e,t))}function le(e,t,r){if(e.tag===3)Xo(e,e,r);else for(;t!==null;){if(t.tag===3){Xo(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Lt===null||!Lt.has(n))){e=Dr(r,e),e=td(t,e,1),t=Tt(t,e,1),e=je(),t!==null&&(Fn(t,1,e),Te(t,e));break}}t=t.return}}function Sm(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=je(),e.pingedLanes|=e.suspendedLanes&r,fe===e&&(ge&r)===r&&(ce===4||ce===3&&(ge&130023424)===ge&&500>ie()-Es?Xt(e,0):Cs|=r),Te(e,t)}function kd(e,t){t===0&&(e.mode&1?(t=Jn,Jn<<=1,!(Jn&130023424)&&(Jn=4194304)):t=1);var r=je();e=vt(e,t),e!==null&&(Fn(e,t,r),Te(e,r))}function jm(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),kd(e,r)}function Nm(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(r=l.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(C(314))}n!==null&&n.delete(t),kd(e,r)}var Sd;Sd=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||Me.current)ze=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return ze=!1,dm(e,t,r);ze=!!(e.flags&131072)}else ze=!1,X&&t.flags&1048576&&Cu(t,Tl,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;hl(e,t),e=t.pendingProps;var l=Lr(t,ke.current);Mr(t,r),l=ws(null,t,n,e,l,r);var a=ks();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Re(n)?(a=!0,Ml(t)):a=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,hs(t),l.updater=ta,t.stateNode=l,l._reactInternals=t,wi(t,n,e,r),t=ji(null,t,n,!0,a,r)):(t.tag=0,X&&a&&os(t),Se(null,t,l,r),t=t.child),t;case 16:n=t.elementType;e:{switch(hl(e,t),e=t.pendingProps,l=n._init,n=l(n._payload),t.type=n,l=t.tag=Cm(n),e=Ye(n,e),l){case 0:t=Si(null,t,n,e,r);break e;case 1:t=Bo(null,t,n,e,r);break e;case 11:t=$o(null,t,n,e,r);break e;case 14:t=Uo(null,t,n,Ye(n.type,e),r);break e}throw Error(C(306,n,""))}return t;case 0:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:Ye(n,l),Si(e,t,n,l,r);case 1:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:Ye(n,l),Bo(e,t,n,l,r);case 3:e:{if(ad(t),e===null)throw Error(C(387));n=t.pendingProps,a=t.memoizedState,l=a.element,Tu(e,t),_l(t,n,null,r);var s=t.memoizedState;if(n=s.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){l=Dr(Error(C(423)),t),t=Wo(e,t,n,r,l);break e}else if(n!==l){l=Dr(Error(C(424)),t),t=Wo(e,t,n,r,l);break e}else for(_e=Rt(t.stateNode.containerInfo.firstChild),Ie=t,X=!0,Xe=null,r=Mu(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Ar(),n===l){t=yt(e,t,r);break e}Se(e,t,n,r)}t=t.child}return t;case 5:return Lu(t),e===null&&vi(t),n=t.type,l=t.pendingProps,a=e!==null?e.memoizedProps:null,s=l.children,fi(n,l)?s=null:a!==null&&fi(n,a)&&(t.flags|=32),ld(e,t),Se(e,t,s,r),t.child;case 6:return e===null&&vi(t),null;case 13:return id(e,t,r);case 4:return gs(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=_r(t,null,n,r):Se(e,t,n,r),t.child;case 11:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:Ye(n,l),$o(e,t,n,l,r);case 7:return Se(e,t,t.pendingProps,r),t.child;case 8:return Se(e,t,t.pendingProps.children,r),t.child;case 12:return Se(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,l=t.pendingProps,a=t.memoizedProps,s=l.value,J(Ll,n._currentValue),n._currentValue=s,a!==null)if(tt(a.value,s)){if(a.children===l.children&&!Me.current){t=yt(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){s=a.child;for(var c=o.firstContext;c!==null;){if(c.context===n){if(a.tag===1){c=mt(-1,r&-r),c.tag=2;var u=a.updateQueue;if(u!==null){u=u.shared;var m=u.pending;m===null?c.next=c:(c.next=m.next,m.next=c),u.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),yi(a.return,r,t),o.lanes|=r;break}c=c.next}}else if(a.tag===10)s=a.type===t.type?null:a.child;else if(a.tag===18){if(s=a.return,s===null)throw Error(C(341));s.lanes|=r,o=s.alternate,o!==null&&(o.lanes|=r),yi(s,r,t),s=a.sibling}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===t){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}Se(e,t,l.children,r),t=t.child}return t;case 9:return l=t.type,n=t.pendingProps.children,Mr(t,r),l=Ve(l),n=n(l),t.flags|=1,Se(e,t,n,r),t.child;case 14:return n=t.type,l=Ye(n,t.pendingProps),l=Ye(n.type,l),Uo(e,t,n,l,r);case 15:return rd(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,l=t.pendingProps,l=t.elementType===n?l:Ye(n,l),hl(e,t),t.tag=1,Re(n)?(e=!0,Ml(t)):e=!1,Mr(t,r),Zu(t,n,l),wi(t,n,l,r),ji(null,t,n,!0,e,r);case 19:return sd(e,t,r);case 22:return nd(e,t,r)}throw Error(C(156,t.tag))};function jd(e,t){return Yc(e,t)}function bm(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Be(e,t,r,n){return new bm(e,t,r,n)}function Rs(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cm(e){if(typeof e=="function")return Rs(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Yi)return 11;if(e===qi)return 14}return 2}function _t(e,t){var r=e.alternate;return r===null?(r=Be(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function yl(e,t,r,n,l,a){var s=2;if(n=e,typeof e=="function")Rs(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case hr:return Zt(r.children,l,a,t);case Ki:s=8,l|=8;break;case Va:return e=Be(12,r,t,l|2),e.elementType=Va,e.lanes=a,e;case Ha:return e=Be(13,r,t,l),e.elementType=Ha,e.lanes=a,e;case Qa:return e=Be(19,r,t,l),e.elementType=Qa,e.lanes=a,e;case Lc:return la(r,l,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Rc:s=10;break e;case Tc:s=9;break e;case Yi:s=11;break e;case qi:s=14;break e;case kt:s=16,n=null;break e}throw Error(C(130,e==null?e:typeof e,""))}return t=Be(s,r,t,l),t.elementType=e,t.type=n,t.lanes=a,t}function Zt(e,t,r,n){return e=Be(7,e,n,t),e.lanes=r,e}function la(e,t,r,n){return e=Be(22,e,n,t),e.elementType=Lc,e.lanes=r,e.stateNode={isHidden:!1},e}function Fa(e,t,r){return e=Be(6,e,null,t),e.lanes=r,e}function Oa(e,t,r){return t=Be(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Em(e,t,r,n,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xa(0),this.expirationTimes=xa(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xa(0),this.identifierPrefix=n,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ts(e,t,r,n,l,a,s,o,c){return e=new Em(e,t,r,o,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=Be(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},hs(a),e}function Pm(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mr,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function Nd(e){if(!e)return Ot;e=e._reactInternals;e:{if(sr(e)!==e||e.tag!==1)throw Error(C(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Re(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(C(171))}if(e.tag===1){var r=e.type;if(Re(r))return Nu(e,r,t)}return t}function bd(e,t,r,n,l,a,s,o,c){return e=Ts(r,n,!0,e,l,a,s,o,c),e.context=Nd(null),r=e.current,n=je(),l=At(r),a=mt(n,l),a.callback=t??null,Tt(r,a,l),e.current.lanes=l,Fn(e,l,n),Te(e,n),e}function aa(e,t,r,n){var l=t.current,a=je(),s=At(l);return r=Nd(r),t.context===null?t.context=r:t.pendingContext=r,t=mt(a,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Tt(l,t,s),e!==null&&(et(e,l,s,a),fl(e,l,s)),s}function Wl(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Zo(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Ls(e,t){Zo(e,t),(e=e.alternate)&&Zo(e,t)}function zm(){return null}var Cd=typeof reportError=="function"?reportError:function(e){console.error(e)};function As(e){this._internalRoot=e}ia.prototype.render=As.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(C(409));aa(e,t,null,null)};ia.prototype.unmount=As.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;lr(function(){aa(null,e,null,null)}),t[gt]=null}};function ia(e){this._internalRoot=e}ia.prototype.unstable_scheduleHydration=function(e){if(e){var t=nu();e={blockedOn:null,target:e,priority:t};for(var r=0;r<jt.length&&t!==0&&t<jt[r].priority;r++);jt.splice(r,0,e),r===0&&au(e)}};function _s(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function sa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function ec(){}function Mm(e,t,r,n,l){if(l){if(typeof n=="function"){var a=n;n=function(){var u=Wl(s);a.call(u)}}var s=bd(t,n,e,0,null,!1,!1,"",ec);return e._reactRootContainer=s,e[gt]=s.current,Cn(e.nodeType===8?e.parentNode:e),lr(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof n=="function"){var o=n;n=function(){var u=Wl(c);o.call(u)}}var c=Ts(e,0,!1,null,null,!1,!1,"",ec);return e._reactRootContainer=c,e[gt]=c.current,Cn(e.nodeType===8?e.parentNode:e),lr(function(){aa(t,c,r,n)}),c}function oa(e,t,r,n,l){var a=r._reactRootContainer;if(a){var s=a;if(typeof l=="function"){var o=l;l=function(){var c=Wl(s);o.call(c)}}aa(t,s,e,l)}else s=Mm(r,t,e,l,n);return Wl(s)}tu=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=an(t.pendingLanes);r!==0&&(es(t,r|1),Te(t,ie()),!(V&6)&&(Fr=ie()+500,Bt()))}break;case 13:lr(function(){var n=vt(e,1);if(n!==null){var l=je();et(n,e,1,l)}}),Ls(e,1)}};ts=function(e){if(e.tag===13){var t=vt(e,134217728);if(t!==null){var r=je();et(t,e,134217728,r)}Ls(e,134217728)}};ru=function(e){if(e.tag===13){var t=At(e),r=vt(e,t);if(r!==null){var n=je();et(r,e,t,n)}Ls(e,t)}};nu=function(){return H};lu=function(e,t){var r=H;try{return H=e,t()}finally{H=r}};ri=function(e,t,r){switch(t){case"input":if(Ka(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var l=Xl(n);if(!l)throw Error(C(90));_c(n),Ka(n,l)}}}break;case"textarea":Dc(e,r);break;case"select":t=r.value,t!=null&&Cr(e,!!r.multiple,t,!1)}};Vc=Ps;Hc=lr;var Rm={usingClientEntryPoint:!1,Events:[$n,xr,Xl,Bc,Wc,Ps]},tn={findFiberByHostInstance:Kt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Tm={bundleType:tn.bundleType,version:tn.version,rendererPackageName:tn.rendererPackageName,rendererConfig:tn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Jc(e),e===null?null:e.stateNode},findFiberByHostInstance:tn.findFiberByHostInstance||zm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Jl=al.inject(Tm),it=al}catch{}}Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rm;Fe.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_s(t))throw Error(C(200));return Pm(e,t,null,r)};Fe.createRoot=function(e,t){if(!_s(e))throw Error(C(299));var r=!1,n="",l=Cd;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ts(e,1,!1,null,null,r,!1,n,l),e[gt]=t.current,Cn(e.nodeType===8?e.parentNode:e),new As(t)};Fe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=Jc(t),e=e===null?null:e.stateNode,e};Fe.flushSync=function(e){return lr(e)};Fe.hydrate=function(e,t,r){if(!sa(t))throw Error(C(200));return oa(null,e,t,!0,r)};Fe.hydrateRoot=function(e,t,r){if(!_s(e))throw Error(C(405));var n=r!=null&&r.hydratedSources||null,l=!1,a="",s=Cd;if(r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(s=r.onRecoverableError)),t=bd(t,null,e,1,r??null,l,!1,a,s),e[gt]=t.current,Cn(e),n)for(e=0;e<n.length;e++)r=n[e],l=r._getVersion,l=l(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,l]:t.mutableSourceEagerHydrationData.push(r,l);return new ia(t)};Fe.render=function(e,t,r){if(!sa(t))throw Error(C(200));return oa(null,e,t,!1,r)};Fe.unmountComponentAtNode=function(e){if(!sa(e))throw Error(C(40));return e._reactRootContainer?(lr(function(){oa(null,null,e,!1,function(){e._reactRootContainer=null,e[gt]=null})}),!0):!1};Fe.unstable_batchedUpdates=Ps;Fe.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!sa(r))throw Error(C(200));if(e==null||e._reactInternals===void 0)throw Error(C(38));return oa(e,t,r,!1,n)};Fe.version="18.3.1-next-f1338f8080-20240426";function Ed(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ed)}catch(e){console.error(e)}}Ed(),Ec.exports=Fe;var Lm=Ec.exports,tc=Lm;Ba.createRoot=tc.createRoot,Ba.hydrateRoot=tc.hydrateRoot;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _n(){return _n=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},_n.apply(null,arguments)}var Et;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Et||(Et={}));const rc="popstate";function Am(e){e===void 0&&(e={});function t(n,l){let{pathname:a,search:s,hash:o}=n.location;return _i("",{pathname:a,search:s,hash:o},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function r(n,l){return typeof l=="string"?l:Vl(l)}return Im(t,r,null,e)}function ae(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Is(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function _m(){return Math.random().toString(36).substr(2,8)}function nc(e,t){return{usr:e.state,key:e.key,idx:t}}function _i(e,t,r,n){return r===void 0&&(r=null),_n({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?Vr(t):t,{state:r,key:t&&t.key||n||_m()})}function Vl(e){let{pathname:t="/",search:r="",hash:n=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),n&&n!=="#"&&(t+=n.charAt(0)==="#"?n:"#"+n),t}function Vr(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let n=e.indexOf("?");n>=0&&(t.search=e.substr(n),e=e.substr(0,n)),e&&(t.pathname=e)}return t}function Im(e,t,r,n){n===void 0&&(n={});let{window:l=document.defaultView,v5Compat:a=!1}=n,s=l.history,o=Et.Pop,c=null,u=m();u==null&&(u=0,s.replaceState(_n({},s.state,{idx:u}),""));function m(){return(s.state||{idx:null}).idx}function h(){o=Et.Pop;let k=m(),p=k==null?null:k-u;u=k,c&&c({action:o,location:j.location,delta:p})}function v(k,p){o=Et.Push;let d=_i(j.location,k,p);u=m()+1;let f=nc(d,u),x=j.createHref(d);try{s.pushState(f,"",x)}catch(b){if(b instanceof DOMException&&b.name==="DataCloneError")throw b;l.location.assign(x)}a&&c&&c({action:o,location:j.location,delta:1})}function w(k,p){o=Et.Replace;let d=_i(j.location,k,p);u=m();let f=nc(d,u),x=j.createHref(d);s.replaceState(f,"",x),a&&c&&c({action:o,location:j.location,delta:0})}function S(k){let p=l.location.origin!=="null"?l.location.origin:l.location.href,d=typeof k=="string"?k:Vl(k);return d=d.replace(/ $/,"%20"),ae(p,"No window.location.(origin|href) available to create URL for href: "+d),new URL(d,p)}let j={get action(){return o},get location(){return e(l,s)},listen(k){if(c)throw new Error("A history only accepts one active listener");return l.addEventListener(rc,h),c=k,()=>{l.removeEventListener(rc,h),c=null}},createHref(k){return t(l,k)},createURL:S,encodeLocation(k){let p=S(k);return{pathname:p.pathname,search:p.search,hash:p.hash}},push:v,replace:w,go(k){return s.go(k)}};return j}var lc;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(lc||(lc={}));function Dm(e,t,r){return r===void 0&&(r="/"),Fm(e,t,r)}function Fm(e,t,r,n){let l=typeof t=="string"?Vr(t):t,a=Or(l.pathname||"/",r);if(a==null)return null;let s=Pd(e);Om(s);let o=null,c=Ym(a);for(let u=0;o==null&&u<s.length;++u)o=Jm(s[u],c);return o}function Pd(e,t,r,n){t===void 0&&(t=[]),r===void 0&&(r=[]),n===void 0&&(n="");let l=(a,s,o)=>{let c={relativePath:o===void 0?a.path||"":o,caseSensitive:a.caseSensitive===!0,childrenIndex:s,route:a};c.relativePath.startsWith("/")&&(ae(c.relativePath.startsWith(n),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(n.length));let u=It([n,c.relativePath]),m=r.concat(c);a.children&&a.children.length>0&&(ae(a.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),Pd(a.children,t,m,u)),!(a.path==null&&!a.index)&&t.push({path:u,score:Qm(u,a.index),routesMeta:m})};return e.forEach((a,s)=>{var o;if(a.path===""||!((o=a.path)!=null&&o.includes("?")))l(a,s);else for(let c of zd(a.path))l(a,s,c)}),t}function zd(e){let t=e.split("/");if(t.length===0)return[];let[r,...n]=t,l=r.endsWith("?"),a=r.replace(/\?$/,"");if(n.length===0)return l?[a,""]:[a];let s=zd(n.join("/")),o=[];return o.push(...s.map(c=>c===""?a:[a,c].join("/"))),l&&o.push(...s),o.map(c=>e.startsWith("/")&&c===""?"/":c)}function Om(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:Gm(t.routesMeta.map(n=>n.childrenIndex),r.routesMeta.map(n=>n.childrenIndex)))}const $m=/^:[\w-]+$/,Um=3,Bm=2,Wm=1,Vm=10,Hm=-2,ac=e=>e==="*";function Qm(e,t){let r=e.split("/"),n=r.length;return r.some(ac)&&(n+=Hm),t&&(n+=Bm),r.filter(l=>!ac(l)).reduce((l,a)=>l+($m.test(a)?Um:a===""?Wm:Vm),n)}function Gm(e,t){return e.length===t.length&&e.slice(0,-1).every((n,l)=>n===t[l])?e[e.length-1]-t[t.length-1]:0}function Jm(e,t,r){let{routesMeta:n}=e,l={},a="/",s=[];for(let o=0;o<n.length;++o){let c=n[o],u=o===n.length-1,m=a==="/"?t:t.slice(a.length)||"/",h=Ii({path:c.relativePath,caseSensitive:c.caseSensitive,end:u},m),v=c.route;if(!h)return null;Object.assign(l,h.params),s.push({params:l,pathname:It([a,h.pathname]),pathnameBase:th(It([a,h.pathnameBase])),route:v}),h.pathnameBase!=="/"&&(a=It([a,h.pathnameBase]))}return s}function Ii(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,n]=Km(e.path,e.caseSensitive,e.end),l=t.match(r);if(!l)return null;let a=l[0],s=a.replace(/(.)\/+$/,"$1"),o=l.slice(1);return{params:n.reduce((u,m,h)=>{let{paramName:v,isOptional:w}=m;if(v==="*"){let j=o[h]||"";s=a.slice(0,a.length-j.length).replace(/(.)\/+$/,"$1")}const S=o[h];return w&&!S?u[v]=void 0:u[v]=(S||"").replace(/%2F/g,"/"),u},{}),pathname:a,pathnameBase:s,pattern:e}}function Km(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),Is(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let n=[],l="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(s,o,c)=>(n.push({paramName:o,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(n.push({paramName:"*"}),l+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?l+="\\/*$":e!==""&&e!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,t?void 0:"i"),n]}function Ym(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Is(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function Or(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,n=e.charAt(r);return n&&n!=="/"?null:e.slice(r)||"/"}const qm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Xm=e=>qm.test(e);function Zm(e,t){t===void 0&&(t="/");let{pathname:r,search:n="",hash:l=""}=typeof e=="string"?Vr(e):e,a;if(r)if(Xm(r))a=r;else{if(r.includes("//")){let s=r;r=Td(r),Is(!1,"Pathnames cannot have embedded double slashes - normalizing "+(s+" -> "+r))}r.startsWith("/")?a=ic(r.substring(1),"/"):a=ic(r,t)}else a=t;return{pathname:a,search:rh(n),hash:nh(l)}}function ic(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(l=>{l===".."?r.length>1&&r.pop():l!=="."&&r.push(l)}),r.length>1?r.join("/"):"/"}function $a(e,t,r,n){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function eh(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function Md(e,t){let r=eh(e);return t?r.map((n,l)=>l===r.length-1?n.pathname:n.pathnameBase):r.map(n=>n.pathnameBase)}function Rd(e,t,r,n){n===void 0&&(n=!1);let l;typeof e=="string"?l=Vr(e):(l=_n({},e),ae(!l.pathname||!l.pathname.includes("?"),$a("?","pathname","search",l)),ae(!l.pathname||!l.pathname.includes("#"),$a("#","pathname","hash",l)),ae(!l.search||!l.search.includes("#"),$a("#","search","hash",l)));let a=e===""||l.pathname==="",s=a?"/":l.pathname,o;if(s==null)o=r;else{let h=t.length-1;if(!n&&s.startsWith("..")){let v=s.split("/");for(;v[0]==="..";)v.shift(),h-=1;l.pathname=v.join("/")}o=h>=0?t[h]:"/"}let c=Zm(l,o),u=s&&s!=="/"&&s.endsWith("/"),m=(a||s===".")&&r.endsWith("/");return!c.pathname.endsWith("/")&&(u||m)&&(c.pathname+="/"),c}const Td=e=>e.replace(/\/\/+/g,"/"),It=e=>Td(e.join("/")),th=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),rh=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,nh=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function lh(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Ld=["post","put","patch","delete"];new Set(Ld);const ah=["get",...Ld];new Set(ah);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function In(){return In=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},In.apply(null,arguments)}const ca=N.createContext(null),Ad=N.createContext(null),Wt=N.createContext(null),ua=N.createContext(null),or=N.createContext({outlet:null,matches:[],isDataRoute:!1}),_d=N.createContext(null);function ih(e,t){let{relative:r}=t===void 0?{}:t;Bn()||ae(!1);let{basename:n,navigator:l}=N.useContext(Wt),{hash:a,pathname:s,search:o}=da(e,{relative:r}),c=s;return n!=="/"&&(c=s==="/"?n:It([n,s])),l.createHref({pathname:c,search:o,hash:a})}function Bn(){return N.useContext(ua)!=null}function cr(){return Bn()||ae(!1),N.useContext(ua).location}function Id(e){N.useContext(Wt).static||N.useLayoutEffect(e)}function Hr(){let{isDataRoute:e}=N.useContext(or);return e?xh():sh()}function sh(){Bn()||ae(!1);let e=N.useContext(ca),{basename:t,future:r,navigator:n}=N.useContext(Wt),{matches:l}=N.useContext(or),{pathname:a}=cr(),s=JSON.stringify(Md(l,r.v7_relativeSplatPath)),o=N.useRef(!1);return Id(()=>{o.current=!0}),N.useCallback(function(u,m){if(m===void 0&&(m={}),!o.current)return;if(typeof u=="number"){n.go(u);return}let h=Rd(u,JSON.parse(s),a,m.relative==="path");e==null&&t!=="/"&&(h.pathname=h.pathname==="/"?t:It([t,h.pathname])),(m.replace?n.replace:n.push)(h,m.state,m)},[t,n,s,a,e])}function da(e,t){let{relative:r}=t===void 0?{}:t,{future:n}=N.useContext(Wt),{matches:l}=N.useContext(or),{pathname:a}=cr(),s=JSON.stringify(Md(l,n.v7_relativeSplatPath));return N.useMemo(()=>Rd(e,JSON.parse(s),a,r==="path"),[e,s,a,r])}function oh(e,t){return ch(e,t)}function ch(e,t,r,n){Bn()||ae(!1);let{navigator:l}=N.useContext(Wt),{matches:a}=N.useContext(or),s=a[a.length-1],o=s?s.params:{};s&&s.pathname;let c=s?s.pathnameBase:"/";s&&s.route;let u=cr(),m;if(t){var h;let k=typeof t=="string"?Vr(t):t;c==="/"||(h=k.pathname)!=null&&h.startsWith(c)||ae(!1),m=k}else m=u;let v=m.pathname||"/",w=v;if(c!=="/"){let k=c.replace(/^\//,"").split("/");w="/"+v.replace(/^\//,"").split("/").slice(k.length).join("/")}let S=Dm(e,{pathname:w}),j=mh(S&&S.map(k=>Object.assign({},k,{params:Object.assign({},o,k.params),pathname:It([c,l.encodeLocation?l.encodeLocation(k.pathname).pathname:k.pathname]),pathnameBase:k.pathnameBase==="/"?c:It([c,l.encodeLocation?l.encodeLocation(k.pathnameBase).pathname:k.pathnameBase])})),a,r,n);return t&&j?N.createElement(ua.Provider,{value:{location:In({pathname:"/",search:"",hash:"",state:null,key:"default"},m),navigationType:Et.Pop}},j):j}function uh(){let e=yh(),t=lh(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,l={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return N.createElement(N.Fragment,null,N.createElement("h2",null,"Unexpected Application Error!"),N.createElement("h3",{style:{fontStyle:"italic"}},t),r?N.createElement("pre",{style:l},r):null,null)}const dh=N.createElement(uh,null);class fh extends N.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?N.createElement(or.Provider,{value:this.props.routeContext},N.createElement(_d.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function ph(e){let{routeContext:t,match:r,children:n}=e,l=N.useContext(ca);return l&&l.static&&l.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(l.staticContext._deepestRenderedBoundaryId=r.route.id),N.createElement(or.Provider,{value:t},n)}function mh(e,t,r,n){var l;if(t===void 0&&(t=[]),r===void 0&&(r=null),n===void 0&&(n=null),e==null){var a;if(!r)return null;if(r.errors)e=r.matches;else if((a=n)!=null&&a.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let s=e,o=(l=r)==null?void 0:l.errors;if(o!=null){let m=s.findIndex(h=>h.route.id&&(o==null?void 0:o[h.route.id])!==void 0);m>=0||ae(!1),s=s.slice(0,Math.min(s.length,m+1))}let c=!1,u=-1;if(r&&n&&n.v7_partialHydration)for(let m=0;m<s.length;m++){let h=s[m];if((h.route.HydrateFallback||h.route.hydrateFallbackElement)&&(u=m),h.route.id){let{loaderData:v,errors:w}=r,S=h.route.loader&&v[h.route.id]===void 0&&(!w||w[h.route.id]===void 0);if(h.route.lazy||S){c=!0,u>=0?s=s.slice(0,u+1):s=[s[0]];break}}}return s.reduceRight((m,h,v)=>{let w,S=!1,j=null,k=null;r&&(w=o&&h.route.id?o[h.route.id]:void 0,j=h.route.errorElement||dh,c&&(u<0&&v===0?(wh("route-fallback"),S=!0,k=null):u===v&&(S=!0,k=h.route.hydrateFallbackElement||null)));let p=t.concat(s.slice(0,v+1)),d=()=>{let f;return w?f=j:S?f=k:h.route.Component?f=N.createElement(h.route.Component,null):h.route.element?f=h.route.element:f=m,N.createElement(ph,{match:h,routeContext:{outlet:m,matches:p,isDataRoute:r!=null},children:f})};return r&&(h.route.ErrorBoundary||h.route.errorElement||v===0)?N.createElement(fh,{location:r.location,revalidation:r.revalidation,component:j,error:w,children:d(),routeContext:{outlet:null,matches:p,isDataRoute:!0}}):d()},null)}var Dd=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(Dd||{}),Fd=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}(Fd||{});function hh(e){let t=N.useContext(ca);return t||ae(!1),t}function gh(e){let t=N.useContext(Ad);return t||ae(!1),t}function vh(e){let t=N.useContext(or);return t||ae(!1),t}function Od(e){let t=vh(),r=t.matches[t.matches.length-1];return r.route.id||ae(!1),r.route.id}function yh(){var e;let t=N.useContext(_d),r=gh(),n=Od();return t!==void 0?t:(e=r.errors)==null?void 0:e[n]}function xh(){let{router:e}=hh(Dd.UseNavigateStable),t=Od(Fd.UseNavigateStable),r=N.useRef(!1);return Id(()=>{r.current=!0}),N.useCallback(function(l,a){a===void 0&&(a={}),r.current&&(typeof l=="number"?e.navigate(l):e.navigate(l,In({fromRouteId:t},a)))},[e,t])}const sc={};function wh(e,t,r){sc[e]||(sc[e]=!0)}function kh(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function Jt(e){ae(!1)}function Sh(e){let{basename:t="/",children:r=null,location:n,navigationType:l=Et.Pop,navigator:a,static:s=!1,future:o}=e;Bn()&&ae(!1);let c=t.replace(/^\/*/,"/"),u=N.useMemo(()=>({basename:c,navigator:a,static:s,future:In({v7_relativeSplatPath:!1},o)}),[c,o,a,s]);typeof n=="string"&&(n=Vr(n));let{pathname:m="/",search:h="",hash:v="",state:w=null,key:S="default"}=n,j=N.useMemo(()=>{let k=Or(m,c);return k==null?null:{location:{pathname:k,search:h,hash:v,state:w,key:S},navigationType:l}},[c,m,h,v,w,S,l]);return j==null?null:N.createElement(Wt.Provider,{value:u},N.createElement(ua.Provider,{children:r,value:j}))}function jh(e){let{children:t,location:r}=e;return oh(Di(t),r)}new Promise(()=>{});function Di(e,t){t===void 0&&(t=[]);let r=[];return N.Children.forEach(e,(n,l)=>{if(!N.isValidElement(n))return;let a=[...t,l];if(n.type===N.Fragment){r.push.apply(r,Di(n.props.children,a));return}n.type!==Jt&&ae(!1),!n.props.index||!n.props.children||ae(!1);let s={id:n.props.id||a.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(s.children=Di(n.props.children,a)),r.push(s)}),r}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Hl(){return Hl=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},Hl.apply(null,arguments)}function $d(e,t){if(e==null)return{};var r={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(t.indexOf(n)!==-1)continue;r[n]=e[n]}return r}function Nh(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function bh(e,t){return e.button===0&&(!t||t==="_self")&&!Nh(e)}function Fi(e){return e===void 0&&(e=""),new URLSearchParams(typeof e=="string"||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,r)=>{let n=e[r];return t.concat(Array.isArray(n)?n.map(l=>[r,l]):[[r,n]])},[]))}function Ch(e,t){let r=Fi(e);return t&&t.forEach((n,l)=>{r.has(l)||t.getAll(l).forEach(a=>{r.append(l,a)})}),r}const Eh=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Ph=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],zh="6";try{window.__reactRouterVersion=zh}catch{}const Mh=N.createContext({isTransitioning:!1}),Rh="startTransition",oc=Sf[Rh];function Th(e){let{basename:t,children:r,future:n,window:l}=e,a=N.useRef();a.current==null&&(a.current=Am({window:l,v5Compat:!0}));let s=a.current,[o,c]=N.useState({action:s.action,location:s.location}),{v7_startTransition:u}=n||{},m=N.useCallback(h=>{u&&oc?oc(()=>c(h)):c(h)},[c,u]);return N.useLayoutEffect(()=>s.listen(m),[s,m]),N.useEffect(()=>kh(n),[n]),N.createElement(Sh,{basename:t,children:r,location:o.location,navigationType:o.action,navigator:s,future:n})}const Lh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Ah=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,de=N.forwardRef(function(t,r){let{onClick:n,relative:l,reloadDocument:a,replace:s,state:o,target:c,to:u,preventScrollReset:m,viewTransition:h}=t,v=$d(t,Eh),{basename:w}=N.useContext(Wt),S,j=!1;if(typeof u=="string"&&Ah.test(u)&&(S=u,Lh))try{let f=new URL(window.location.href),x=u.startsWith("//")?new URL(f.protocol+u):new URL(u),b=Or(x.pathname,w);x.origin===f.origin&&b!=null?u=b+x.search+x.hash:j=!0}catch{}let k=ih(u,{relative:l}),p=Ih(u,{replace:s,state:o,target:c,preventScrollReset:m,relative:l,viewTransition:h});function d(f){n&&n(f),f.defaultPrevented||p(f)}return N.createElement("a",Hl({},v,{href:S||k,onClick:j||a?n:d,ref:r,target:c}))}),cc=N.forwardRef(function(t,r){let{"aria-current":n="page",caseSensitive:l=!1,className:a="",end:s=!1,style:o,to:c,viewTransition:u,children:m}=t,h=$d(t,Ph),v=da(c,{relative:h.relative}),w=cr(),S=N.useContext(Ad),{navigator:j,basename:k}=N.useContext(Wt),p=S!=null&&Fh(v)&&u===!0,d=j.encodeLocation?j.encodeLocation(v).pathname:v.pathname,f=w.pathname,x=S&&S.navigation&&S.navigation.location?S.navigation.location.pathname:null;l||(f=f.toLowerCase(),x=x?x.toLowerCase():null,d=d.toLowerCase()),x&&k&&(x=Or(x,k)||x);const b=d!=="/"&&d.endsWith("/")?d.length-1:d.length;let E=f===d||!s&&f.startsWith(d)&&f.charAt(b)==="/",P=x!=null&&(x===d||!s&&x.startsWith(d)&&x.charAt(d.length)==="/"),L={isActive:E,isPending:P,isTransitioning:p},Q=E?n:void 0,T;typeof a=="function"?T=a(L):T=[a,E?"active":null,P?"pending":null,p?"transitioning":null].filter(Boolean).join(" ");let pe=typeof o=="function"?o(L):o;return N.createElement(de,Hl({},h,{"aria-current":Q,className:T,ref:r,style:pe,to:c,viewTransition:u}),typeof m=="function"?m(L):m)});var Oi;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Oi||(Oi={}));var uc;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(uc||(uc={}));function _h(e){let t=N.useContext(ca);return t||ae(!1),t}function Ih(e,t){let{target:r,replace:n,state:l,preventScrollReset:a,relative:s,viewTransition:o}=t===void 0?{}:t,c=Hr(),u=cr(),m=da(e,{relative:s});return N.useCallback(h=>{if(bh(h,r)){h.preventDefault();let v=n!==void 0?n:Vl(u)===Vl(m);c(e,{replace:v,state:l,preventScrollReset:a,relative:s,viewTransition:o})}},[u,c,m,n,l,r,e,a,s,o])}function Dh(e){let t=N.useRef(Fi(e)),r=N.useRef(!1),n=cr(),l=N.useMemo(()=>Ch(n.search,r.current?null:t.current),[n.search]),a=Hr(),s=N.useCallback((o,c)=>{const u=Fi(typeof o=="function"?o(l):o);r.current=!0,a("?"+u,c)},[a,l]);return[l,s]}function Fh(e,t){t===void 0&&(t={});let r=N.useContext(Mh);r==null&&ae(!1);let{basename:n}=_h(Oi.useViewTransitionState),l=da(e,{relative:t.relative});if(!r.isTransitioning)return!1;let a=Or(r.currentLocation.pathname,n)||r.currentLocation.pathname,s=Or(r.nextLocation.pathname,n)||r.nextLocation.pathname;return Ii(l.pathname,s)!=null||Ii(l.pathname,a)!=null}const Ee=[{id:"frontend-dev",role:"Frontend Engineer",name:"Alex Morgan",title:"Senior Frontend Engineer (React / TypeScript)",summary:"Frontend Engineer with 4+ years of experience building modern single-page applications using React, TypeScript, Redux, and Tailwind CSS. Passionate about UI performance and responsive design.",skills:["React","TypeScript","JavaScript","HTML5","CSS3","Redux Toolkit","Tailwind CSS","Next.js","REST APIs","Git","Webpack","Jest"],experience:[{role:"Frontend Engineer",company:"Vortex Digital",period:"2022 - Present",bullets:["Worked on customer dashboard using React and Redux Toolkit, improving page load by 28%.","Responsible for creating reusable UI component library used across 6 distinct apps.","Helped the backend team to integrate GraphQL APIs and handle complex client caching.","Handled bug fixes and maintained 85% test coverage using Jest and React Testing Library."]},{role:"Junior Web Developer",company:"Apex Code Studio",period:"2020 - 2022",bullets:["Assisted with developing client websites with React, HTML5, and SASS.","Participated in daily standups and agile sprint reviews."]}],education:"B.S. in Computer Science - University of Tech (2020)",certifications:["Meta Frontend Developer Professional Certificate"]},{id:"fullstack-dev",role:"Full Stack Engineer",name:"Jordan Lee",title:"Full Stack Software Engineer",summary:"Full Stack developer with expertise in Node.js, Express, React, PostgreSQL, and Docker. Experience designing scalable REST APIs and microservices architectures.",skills:["React","Node.js","Express.js","PostgreSQL","JavaScript","TypeScript","Docker","REST APIs","MongoDB","AWS","Redis","Git"],experience:[{role:"Full Stack Developer",company:"Nexus Cloud Systems",period:"2021 - Present",bullets:["Architected RESTful microservices in Node.js and TypeScript handling over 2M requests/day.","Spearheaded migration from monolithic database to PostgreSQL with Redis caching layer.","Collaborated with product teams to ship 14 core features within scheduled milestones."]}],education:"B.Tech in Information Technology (2021)",certifications:["AWS Certified Solutions Architect Associate"]},{id:"data-scientist",role:"Data Scientist / AI Engineer",name:"Dr. Priya Sharma",title:"Data Scientist & Machine Learning Specialist",summary:"Data Scientist with 3+ years of industry experience developing predictive ML models, NLP pipelines, and data analytics dashboards using Python, PyTorch, Scikit-learn, and SQL.",skills:["Python","Machine Learning","PyTorch","Scikit-learn","SQL","Pandas","NumPy","Data Visualization","NLP","TensorFlow","FastAPI","Docker"],experience:[{role:"Data Scientist",company:"Cognitive Insights AI",period:"2022 - Present",bullets:["Engineered predictive customer churn classification model boosting retention by 19%.","Trained transformer-based NLP models for automated ticket categorization.","Built real-time interactive analytical dashboards with Streamlit and SQL."]}],education:"M.S. in Data Science (2022)",certifications:["TensorFlow Developer Certificate","Deep Learning Specialization"]},{id:"product-manager",role:"Product Manager",name:"Marcus Vance",title:"Technical Product Manager",summary:"Data-driven Product Manager with experience leading cross-functional engineering and design squads to launch SaaS B2B platforms. Skilled in Agile, User Research, and A/B Testing.",skills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira","Data Analytics","Wireframing","Figma","Market Research"],experience:[{role:"Product Manager",company:"ScaleGrowth Tech",period:"2021 - Present",bullets:["Owned product roadmap for core onboarding funnel, increasing conversion by 34%.","Conducted 50+ customer discovery interviews to synthesize product requirement documents (PRDs)."]}],education:"B.A. in Economics & Business Administration",certifications:["Certified Scrum Product Owner (CSPO)"]}],Oh=[{weak:"worked on",replacements:["Architected","Engineered","Spearheaded","Pioneered"],explanation:"Passive phrase that fails to convey your specific role, technical depth, or measurable outcome."},{weak:"responsible for",replacements:["Orchestrated","Governed","Directed","Executed"],explanation:"Describes job duty rather than proactive leadership or concrete accomplishments."},{weak:"helped",replacements:["Facilitated","Accelerated","Collaborated to deliver","Championed"],explanation:"Diminishes your individual contribution and technical ownership."},{weak:"handled",replacements:["Resolved","Optimized","Administered","Managed"],explanation:"Vague term; replace with decisive verb depicting efficiency or resolution."},{weak:"assisted with",replacements:["Co-developed","Supported deployment of","Streamlined"],explanation:"Weak qualifier; focus on the impact of your support."},{weak:"participated in",replacements:["Contributed to","Co-authored","Drove alignment across"],explanation:"Shows passive attendance rather than active technical or strategic contribution."},{weak:"made",replacements:["Constructed","Formulated","Produced","Engineered"],explanation:"Overly generic word for professional software and engineering achievements."},{weak:"good at",replacements:["Proficient in","Expert in","Specialized in"],explanation:"Informal tone; use standardized professional proficiency terminology."}],il={"Frontend Engineer":{coreSkills:["React","TypeScript","JavaScript","HTML5","CSS3","Next.js","Tailwind CSS","Redux","REST APIs","Git"],recommendedSkills:["Web Performance Optimization","GraphQL","CI/CD Pipelines","State Machines (XState)","Micro-frontends","Cypress / Playwright E2E Testing","Web Accessibility (WCAG / a11y)"],suitableRoles:["Senior Frontend Developer","Full Stack Engineer (Frontend-leaning)","UI/UX Engineer","Design Systems Engineer","React Specialist"]},"Full Stack Engineer":{coreSkills:["React","Node.js","Express.js","PostgreSQL","TypeScript","Docker","REST APIs","MongoDB","Git"],recommendedSkills:["GraphQL","Kubernetes","Redis Caching","Microservices","Kafka / Event-Driven Architecture","Cloud Architecture (AWS / GCP)","System Design"],suitableRoles:["Senior Full Stack Developer","Backend Engineer","Software Architect","Platform Engineer","Tech Lead"]},"Data Scientist":{coreSkills:["Python","Machine Learning","SQL","Scikit-learn","Pandas","NumPy","Data Visualization","Deep Learning"],recommendedSkills:["LLM Fine-tuning / LangChain","MLOps (MLflow, Kubeflow)","Vector Databases (Pinecone, Chroma)","BigQuery / Snowflake","Feature Engineering","Model Deployment via FastAPI / Docker"],suitableRoles:["Senior Data Scientist","AI/ML Engineer","Applied AI Scientist","Data Analytics Manager","Machine Learning Specialist"]},"Product Manager":{coreSkills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira","Data Analytics"],recommendedSkills:["Growth Hacking","AI Product Management","Product-Led Growth (PLG)","Fintech / SaaS Metrics (CAC, LTV, Retention)","Customer Journey Mapping"],suitableRoles:["Senior Technical Product Manager","Product Lead","Director of Product","Growth Product Manager","AI Product Strategist"]},"General Tech":{coreSkills:["JavaScript","Python","Git","Problem Solving","Communication","Agile Methodologies"],recommendedSkills:["Cloud Infrastructure (AWS/GCP/Azure)","Docker & Containers","Automated Testing","System Architecture","CI/CD Automation"],suitableRoles:["Software Engineer","Technical Consultant","Solutions Architect","Full Stack Developer"]}};function Ua(e){var d;let t=e;if(typeof e=="string"||!e.skills){const x=(typeof e=="string"?e:(e==null?void 0:e.name)||"").toLowerCase();x.includes("data")||x.includes("python")||x.includes("machine learning")||x.includes("ml")?t=Ee.find(b=>b.id==="data-scientist")||Ee[0]:x.includes("full")||x.includes("backend")||x.includes("node")||x.includes("sql")?t=Ee.find(b=>b.id==="fullstack-dev")||Ee[0]:x.includes("product")||x.includes("agile")||x.includes("scrum")||x.includes("roadmap")?t=Ee.find(b=>b.id==="product-manager")||Ee[0]:t=Ee.find(b=>b.id==="frontend-dev")||Ee[0]}let r="General Tech";if(t.role&&il[t.role])r=t.role;else for(const[f,x]of Object.entries(il))if(x.coreSkills.filter(E=>t.skills.some(P=>P.toLowerCase()===E.toLowerCase())).length>=3){r=f;break}const n=il[r]||il["General Tech"],l=[...new Set(t.skills||[])],a=l.map(f=>f.toLowerCase()),s=n.coreSkills.filter(f=>!a.includes(f.toLowerCase())),o=n.recommendedSkills.filter(f=>!a.includes(f.toLowerCase())),c=[t.summary||"",...(t.experience||[]).flatMap(f=>f.bullets||[])].join(" "),u=[];Oh.forEach(f=>{new RegExp(`\\b${f.weak}\\b`,"gi").test(c)&&u.push({id:`weak-${f.weak.replace(/\s+/g,"-")}`,weak:f.weak,replacements:f.replacements,explanation:f.explanation,contextSample:$h(c,f.weak)})}),u.length===0&&u.push({id:"weak-worked-on",weak:"worked on",replacements:["Architected","Engineered","Spearheaded"],explanation:"Passive tone diminishes the scope of your actual engineering ownership.",contextSample:"Worked on customer dashboard using React..."},{id:"weak-helped",weak:"helped",replacements:["Accelerated","Collaborated to deliver","Championed"],explanation:"Fails to quantify your personal impact or technical lead.",contextSample:"Helped the backend team to integrate GraphQL APIs..."});const m=[];l.length>=8&&m.push({title:"Strong Technical Stack Breadth",description:`Your resume showcases ${l.length} key modern technical competencies with relevant industry keywords.`}),(c.match(/\d+%/g)||c.match(/\d+M/g)||c.match(/\d+\+/g))&&m.push({title:"Quantified Metric Achievements",description:"You have included measurable impact metrics (e.g., % performance gains, user scale) which ATS algorithms heavily favor."}),t.certifications&&t.certifications.length>0&&m.push({title:"Verified Professional Credentials",description:`Includes high-value certifications: ${t.certifications.join(", ")}.`}),m.length<3&&m.push({title:"Clear Career Progression & Structure",description:"Structured chronologically with standard ATS-parsable section headers and role titles."});const h=Math.min(1,l.length/Math.max(1,n.coreSkills.length)),v=Math.round(h*30),w=Math.max(15,25-u.length*2),S=22,j=Math.min(20,10+m.length*3),k=Math.min(98,Math.max(45,v+w+S+j)),p=[{id:"sugg-1",priority:"High",category:"Impact & Verbs",title:"Replace passive verbs with high-impact action verbs",description:`Found ${u.length} passive phrases like "${u.map(f=>f.weak).slice(0,2).join('", "')}". Use decisive verbs like "${((d=u[0])==null?void 0:d.replacements[0])||"Spearheaded"}" to elevate your authority.`,completed:!1},{id:"sugg-2",priority:"High",category:"Keywords",title:`Integrate ${s.slice(0,2).join(" & ")} into your skill matrix`,description:`ATS filters for ${r} specifically look for ${s.slice(0,3).join(", ")}. Adding these can increase your pass rate by up to 35%.`,completed:!1},{id:"sugg-3",priority:"Medium",category:"Metrics",title:"Quantify bullet points with XYZ format",description:'Frame achievements as "Accomplished [X] as measured by [Y], by doing [Z]" to prove business ROI.',completed:!1},{id:"sugg-4",priority:"Low",category:"Formatting",title:"Maintain standard single-column ATS typography",description:"Avoid multi-column tables or non-standard glyphs that cause OCR misalignments in legacy enterprise ATS parsers.",completed:!0}];return{candidateName:t.name||"Candidate",candidateTitle:t.title||`${r} Specialist`,detectedRole:r,summary:t.summary,atsScore:k,scoreBreakdown:{keywordMatch:{score:v,max:30,label:"Keyword Density"},actionImpact:{score:w,max:25,label:"Action & Impact Verbs"},structureFormat:{score:S,max:25,label:"Structure & Formatting"},depthRelevance:{score:j,max:20,label:"Experience Depth"}},strengths:m,weakWords:u,missingKeywords:s,existingSkills:l,recommendedSkills:o,improvementSuggestions:p,suitableJobRoles:n.suitableRoles||["Software Engineer","Full Stack Developer","Technical Lead"],analyzedAt:new Date().toISOString()}}function $h(e,t){const r=e.toLowerCase().indexOf(t.toLowerCase());if(r===-1)return`...${t}...`;const n=Math.max(0,r-20),l=Math.min(e.length,r+t.length+30);return`...${e.slice(n,l)}...`}const Ud=N.createContext(null),pr="career_sync_ai_state_v1";function Uh({children:e}){const[t,r]=N.useState(()=>{const p=localStorage.getItem(pr);if(p)try{return JSON.parse(p).activeResume||Ee[0]}catch(d){console.error("Error parsing stored resume state:",d)}return Ee[0]}),[n,l]=N.useState(()=>{const p=localStorage.getItem(pr);if(p)try{return JSON.parse(p).uploadedFile||{name:"Alex_Morgan_Frontend_Resume.pdf",size:145200,type:"application/pdf"}}catch{}return{name:"Alex_Morgan_Frontend_Resume.pdf",size:145200,type:"application/pdf"}}),[a,s]=N.useState(()=>{const p=localStorage.getItem(pr);if(p)try{const d=JSON.parse(p);if(d.analysisResult)return d.analysisResult}catch{}return Ua(Ee[0])}),[o,c]=N.useState(!1),[u,m]=N.useState(()=>{const p=localStorage.getItem(pr);if(p)try{return JSON.parse(p).savedJobs||["job-1"]}catch{}return["job-1"]}),[h,v]=N.useState(()=>{const p=localStorage.getItem(pr);if(p)try{return JSON.parse(p).completedTasks||["sugg-4"]}catch{}return["sugg-4"]});N.useEffect(()=>{try{const p={activeResume:t,uploadedFile:n,analysisResult:a,savedJobs:u,completedTasks:h};localStorage.setItem(pr,JSON.stringify(p))}catch(p){console.warn("Could not persist to localStorage:",p)}},[t,n,a,u,h]);const w=p=>{const d=Ee.find(x=>x.id===p)||Ee[0];r(d),l({name:`${d.name.replace(/\s+/g,"_")}_Resume.pdf`,size:132e3+Math.floor(Math.random()*4e4),type:"application/pdf",isPreset:!0});const f=Ua(d);return s(f),f},S=async(p,d=null)=>{c(!0),l({name:p.name,size:p.size,type:p.type||"application/pdf",lastModified:p.lastModified}),await new Promise(x=>setTimeout(x,2e3));const f=Ua(d||p.name);return s(f),c(!1),f},j=p=>{m(d=>d.includes(p)?d.filter(f=>f!==p):[...d,p])},k=p=>{v(d=>d.includes(p)?d.filter(f=>f!==p):[...d,p])};return i.jsx(Ud.Provider,{value:{activeResume:t,uploadedFile:n,analysisResult:a,isAnalyzing:o,savedJobs:u,completedTasks:h,loadPreset:w,processUploadedResume:S,toggleSaveJob:j,toggleTask:k,userSkills:(a==null?void 0:a.existingSkills)||(t==null?void 0:t.skills)||[]},children:e})}function ur(){const e=N.useContext(Ud);if(!e)throw new Error("useResume must be used within a ResumeProvider");return e}/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Bd=(...e)=>e.filter((t,r,n)=>!!t&&n.indexOf(t)===r).join(" ");/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=N.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:n,className:l="",children:a,iconNode:s,...o},c)=>N.createElement("svg",{ref:c,...Wh,width:t,height:t,stroke:e,strokeWidth:n?Number(r)*24/Number(t):r,className:Bd("lucide",l),...o},[...s.map(([u,m])=>N.createElement(u,m)),...Array.isArray(a)?a:[a]]));/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=(e,t)=>{const r=N.forwardRef(({className:n,...l},a)=>N.createElement(Vh,{ref:a,iconNode:t,className:Bd(`lucide-${Bh(e)}`,n),...l}));return r.displayName=`${e}`,r};/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ar=$("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=$("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=$("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=$("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wd=$("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=$("Brain",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",key:"ep3f8r"}],["path",{d:"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4",key:"1p4c4q"}],["path",{d:"M17.599 6.5a3 3 0 0 0 .399-1.375",key:"tmeiqw"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M19.938 10.5a4 4 0 0 1 .585.396",key:"1qfode"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M19.967 17.484A4 4 0 0 1 18 18",key:"159ez6"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $r=$("Briefcase",[["path",{d:"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",key:"jecpp"}],["rect",{width:"20",height:"14",x:"2",y:"6",rx:"2",key:"i6l2r4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $i=$("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=$("ChartNoAxesColumn",[["line",{x1:"18",x2:"18",y1:"20",y2:"10",key:"1xfpm4"}],["line",{x1:"12",x2:"12",y1:"20",y2:"4",key:"be30l9"}],["line",{x1:"6",x2:"6",y1:"20",y2:"14",key:"1r4le6"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ds=$("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xl=$("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fs=$("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vn=$("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vd=$("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dc=$("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ui=$("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fa=$("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=$("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=$("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=$("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=$("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=$("FileCheck",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ql=$("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=$("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Os=$("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=$("ListChecks",[["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}],["path",{d:"M13 6h8",key:"15sg57"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 18h8",key:"oe0vm4"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=$("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=$("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=$("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=$("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lg=$("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=$("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Le=$("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=$("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=$("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ig=$("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dt=$("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $s=$("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.441.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=$("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]);function og(){const[e,t]=N.useState(!1),{analysisResult:r,activeResume:n}=ur(),l=Hr(),a=[{name:"Home",path:"/",icon:Le},{name:"Upload Resume",path:"/upload",icon:Dt},{name:"Resume Analysis",path:"/analysis",icon:$i,badge:r?`${r.atsScore}/100`:null},{name:"Recommended Jobs",path:"/jobs",icon:$r},{name:"Career Insights",path:"/insights",icon:Ui}];return i.jsxs("header",{className:"navbar-container",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"navbar-content",children:[i.jsxs(de,{to:"/",className:"brand-logo",onClick:()=>t(!1),children:[i.jsx("div",{className:"brand-icon-wrapper",children:i.jsx(Le,{className:"brand-icon",size:22})}),i.jsxs("div",{className:"brand-text-wrapper",children:[i.jsxs("span",{className:"brand-title",children:["Career Sync ",i.jsx("span",{className:"brand-accent",children:"AI"})]}),i.jsx("span",{className:"brand-subtitle",children:"Smart Career Navigator"})]})]}),i.jsx("nav",{className:"desktop-nav",children:a.map(s=>{const o=s.icon;return i.jsxs(cc,{to:s.path,className:({isActive:c})=>`nav-link ${c?"active":""}`,children:[i.jsx(o,{size:16}),i.jsx("span",{children:s.name}),s.badge&&i.jsx("span",{className:"nav-score-badge",children:s.badge})]},s.path)})}),i.jsxs("div",{className:"navbar-actions",children:[i.jsxs("button",{onClick:()=>l("/upload"),className:"btn btn-primary btn-sm navbar-upload-btn",children:[i.jsx(Dt,{size:14}),i.jsx("span",{children:"Analyse Resume"})]}),i.jsx("button",{className:"mobile-menu-toggle",onClick:()=>t(!e),"aria-label":"Toggle Navigation Menu",children:e?i.jsx($s,{size:24}):i.jsx(rg,{size:24})})]})]}),e&&i.jsxs("div",{className:"mobile-nav-dropdown glass-card",children:[a.map(s=>{const o=s.icon;return i.jsxs(cc,{to:s.path,className:({isActive:c})=>`mobile-nav-link ${c?"active":""}`,onClick:()=>t(!1),children:[i.jsxs("div",{className:"mobile-nav-link-left",children:[i.jsx(o,{size:18}),i.jsx("span",{children:s.name})]}),s.badge&&i.jsx("span",{className:"nav-score-badge",children:s.badge})]},s.path)}),i.jsx("div",{className:"mobile-menu-footer",children:i.jsxs("button",{onClick:()=>{t(!1),l("/upload")},className:"btn btn-primary btn-sm",style:{width:"100%"},children:[i.jsx(Dt,{size:14}),i.jsx("span",{children:"Upload New Resume"})]})})]})]}),i.jsx("style",{children:`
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
      `})]})}function cg(){return i.jsxs("footer",{className:"footer-container",children:[i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"footer-grid",children:[i.jsxs("div",{className:"footer-brand-col",children:[i.jsxs(de,{to:"/",className:"brand-logo mb-3",children:[i.jsx("div",{className:"brand-icon-wrapper",children:i.jsx(Le,{size:20})}),i.jsxs("span",{className:"brand-title",children:["Career Sync ",i.jsx("span",{className:"brand-accent",children:"AI"})]})]}),i.jsx("p",{className:"footer-tagline",children:"Empowering engineers and professionals with AI-driven ATS resume optimization, deterministic skill-gap detection, and intelligent job matching."}),i.jsxs("div",{className:"footer-badge-list",children:[i.jsxs("span",{className:"badge badge-indigo",children:[i.jsx(fa,{size:12})," Local AI Engine"]}),i.jsxs("span",{className:"badge badge-emerald",children:[i.jsx(Jd,{size:12})," 100% Privacy First"]})]})]}),i.jsxs("div",{className:"footer-col",children:[i.jsx("h4",{className:"footer-heading",children:"Platform Modules"}),i.jsxs("ul",{className:"footer-links",children:[i.jsx("li",{children:i.jsx(de,{to:"/upload",children:"Resume Upload & Parser"})}),i.jsx("li",{children:i.jsx(de,{to:"/analysis",children:"ATS Score & Weak Word Fixer"})}),i.jsx("li",{children:i.jsx(de,{to:"/jobs",children:"Skill-Matched Job Board"})}),i.jsx("li",{children:i.jsx(de,{to:"/insights",children:"Career Growth Roadmap"})})]})]}),i.jsxs("div",{className:"footer-col",children:[i.jsx("h4",{className:"footer-heading",children:"Key Features"}),i.jsxs("ul",{className:"footer-links",children:[i.jsx("li",{children:i.jsx("span",{children:"Real-time ATS Score Gauge"})}),i.jsx("li",{children:i.jsx("span",{children:"Action Verb Enhancer"})}),i.jsx("li",{children:i.jsx("span",{children:"Deterministic Match % Math"})}),i.jsx("li",{children:i.jsx("span",{children:"Skill Gap Identification"})})]})]}),i.jsxs("div",{className:"footer-col",children:[i.jsx("h4",{className:"footer-heading",children:"Target Roles"}),i.jsxs("ul",{className:"footer-links",children:[i.jsx("li",{children:i.jsx("span",{children:"Frontend & UI/UX Engineers"})}),i.jsx("li",{children:i.jsx("span",{children:"Full Stack & Backend Developers"})}),i.jsx("li",{children:i.jsx("span",{children:"Data Scientists & AI Engineers"})}),i.jsx("li",{children:i.jsx("span",{children:"Product & Engineering Managers"})})]})]})]}),i.jsxs("div",{className:"footer-bottom",children:[i.jsxs("p",{className:"copyright-text",children:["© ",new Date().getFullYear()," Career Sync AI. Designed for high-impact career navigation."]}),i.jsxs("div",{className:"footer-status-pill",children:[i.jsx("span",{className:"status-dot"}),i.jsx("span",{children:"All Systems Operational (MVP v1.0)"})]})]})]}),i.jsx("style",{children:`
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
      `})]})}function fc(){return Hr(),i.jsxs("div",{className:"home-clean-page",children:[i.jsx("section",{className:"clean-hero-section",children:i.jsx("div",{className:"container",children:i.jsxs("div",{className:"clean-hero-content text-center",children:[i.jsxs("div",{className:"hero-pill-badge",children:[i.jsx(Le,{size:14,className:"text-indigo"}),i.jsx("span",{children:"AI-Powered Career Intelligence"})]}),i.jsxs("h1",{className:"clean-hero-title",children:["Your Resume. Your Score. ",i.jsx("span",{className:"text-gradient",children:"Your Next Job."})]}),i.jsx("p",{className:"clean-hero-sub",children:"Career Sync AI analyzes your resume, identifies what to improve, and helps you discover relevant job opportunities."}),i.jsxs("div",{className:"hero-action-buttons",children:[i.jsxs(de,{to:"/upload",className:"btn btn-primary btn-lg pulse-glow",children:[i.jsx(Dt,{size:18}),i.jsx("span",{children:"Upload My Resume"})]}),i.jsxs(de,{to:"/upload",className:"btn btn-secondary btn-lg",children:[i.jsx(Le,{size:18,className:"text-indigo"}),i.jsx("span",{children:"Try Demo"})]})]}),i.jsxs("div",{className:"trust-info-line",children:[i.jsx("span",{children:"Resume Analysis"}),i.jsx("span",{className:"dot-sep",children:"•"}),i.jsx("span",{children:"ATS Insights"}),i.jsx("span",{className:"dot-sep",children:"•"}),i.jsx("span",{children:"Smart Job Matching"})]})]})})}),i.jsx("section",{className:"workflow-visual-section",children:i.jsx("div",{className:"container",children:i.jsx("div",{className:"workflow-visual-card glass-card",children:i.jsxs("div",{className:"workflow-steps-horizontal",children:[i.jsxs("div",{className:"workflow-node",children:[i.jsx("div",{className:"node-icon-box",children:i.jsx(Ql,{size:22,className:"text-indigo"})}),i.jsxs("div",{className:"node-text",children:[i.jsx("span",{className:"node-title",children:"Resume"}),i.jsx("span",{className:"node-desc",children:"Upload PDF / DOCX"})]})]}),i.jsxs("div",{className:"workflow-connector",children:[i.jsx("div",{className:"connector-line"}),i.jsx(xl,{size:18,className:"connector-arrow"})]}),i.jsxs("div",{className:"workflow-node",children:[i.jsx("div",{className:"node-icon-box",children:i.jsx(fa,{size:22,className:"text-cyan"})}),i.jsxs("div",{className:"node-text",children:[i.jsx("span",{className:"node-title",children:"AI Analysis"}),i.jsx("span",{className:"node-desc",children:"Parser & Action Verbs"})]})]}),i.jsxs("div",{className:"workflow-connector",children:[i.jsx("div",{className:"connector-line"}),i.jsx(xl,{size:18,className:"connector-arrow"})]}),i.jsxs("div",{className:"workflow-node",children:[i.jsx("div",{className:"node-icon-box",children:i.jsx($i,{size:22,className:"text-emerald"})}),i.jsxs("div",{className:"node-text",children:[i.jsx("span",{className:"node-title",children:"ATS Score"}),i.jsx("span",{className:"node-desc",children:"Diagnostics & Gaps"})]})]}),i.jsxs("div",{className:"workflow-connector",children:[i.jsx("div",{className:"connector-line"}),i.jsx(xl,{size:18,className:"connector-arrow"})]}),i.jsxs("div",{className:"workflow-node",children:[i.jsx("div",{className:"node-icon-box",children:i.jsx($r,{size:22,className:"text-violet"})}),i.jsxs("div",{className:"node-text",children:[i.jsx("span",{className:"node-title",children:"Job Matching"}),i.jsx("span",{className:"node-desc",children:"Exact Skill Math %"})]})]})]})})})}),i.jsx("section",{className:"clean-features-section",children:i.jsx("div",{className:"container",children:i.jsxs("div",{className:"grid-3",children:[i.jsxs("div",{className:"clean-feature-card glass-card",children:[i.jsx("div",{className:"feature-icon-wrapper bg-indigo-subtle",children:i.jsx($i,{size:24,className:"text-indigo"})}),i.jsx("h3",{className:"feature-heading",children:"ATS Resume Analysis"}),i.jsx("p",{className:"feature-body",children:"Get an estimated ATS score and identify resume structure, keyword and content issues."})]}),i.jsxs("div",{className:"clean-feature-card glass-card",children:[i.jsx("div",{className:"feature-icon-wrapper bg-amber-subtle",children:i.jsx(sg,{size:24,className:"text-amber"})}),i.jsx("h3",{className:"feature-heading",children:"Smart Resume Improvements"}),i.jsx("p",{className:"feature-body",children:"Find weak phrases, better professional alternatives, missing keywords and recommended skills."})]}),i.jsxs("div",{className:"clean-feature-card glass-card",children:[i.jsx("div",{className:"feature-icon-wrapper bg-emerald-subtle",children:i.jsx($r,{size:24,className:"text-emerald"})}),i.jsx("h3",{className:"feature-heading",children:"Personalized Job Matching"}),i.jsx("p",{className:"feature-body",children:"Discover relevant job opportunities based on your resume skills and career interests."})]})]})})}),i.jsx("section",{className:"clean-how-section",children:i.jsxs("div",{className:"container",children:[i.jsxs("div",{className:"clean-section-header text-center",children:[i.jsx("span",{className:"badge badge-indigo mb-2",children:"How It Works"}),i.jsx("h2",{className:"clean-section-title",children:"Three Steps to Career Advancement"})]}),i.jsxs("div",{className:"grid-3 mt-4",children:[i.jsxs("div",{className:"how-step-card glass-card",children:[i.jsx("div",{className:"step-num-badge",children:"01"}),i.jsx("h4",{className:"how-step-title",children:"Upload Resume"}),i.jsx("p",{className:"how-step-desc",children:"Upload your resume and let Career Sync AI analyse it."})]}),i.jsxs("div",{className:"how-step-card glass-card",children:[i.jsx("div",{className:"step-num-badge",children:"02"}),i.jsx("h4",{className:"how-step-title",children:"Improve Your Resume"}),i.jsx("p",{className:"how-step-desc",children:"Get ATS insights, keyword recommendations and better wording suggestions."})]}),i.jsxs("div",{className:"how-step-card glass-card",children:[i.jsx("div",{className:"step-num-badge",children:"03"}),i.jsx("h4",{className:"how-step-title",children:"Discover & Apply"}),i.jsx("p",{className:"how-step-desc",children:"Find matching job opportunities and apply through the original external job source."})]})]})]})}),i.jsx("section",{className:"clean-cta-section",children:i.jsx("div",{className:"container",children:i.jsxs("div",{className:"clean-cta-card glass-card text-center",children:[i.jsx("h2",{className:"cta-headline",children:"Ready to improve your resume?"}),i.jsx("p",{className:"cta-subheading",children:"Upload your resume and discover what you can improve."}),i.jsx("div",{className:"cta-btn-wrap",children:i.jsxs(de,{to:"/upload",className:"btn btn-primary btn-lg pulse-glow",children:[i.jsx(Dt,{size:18}),i.jsx("span",{children:"Analyse My Resume"}),i.jsx(ar,{size:16})]})})]})})}),i.jsx("style",{children:`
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
      `})]})}function ug({fileName:e="Resume.pdf"}){const[t,r]=N.useState(0),[n,l]=N.useState(12),a=[{label:"Parsing PDF document structure & text layers",icon:Ql},{label:"Executing ATS scoring algorithm & passive verb detection",icon:fa},{label:"Extracting skill matrix & identifying missing keywords",icon:Gd},{label:"Computing deterministic job matching percentages",icon:Yh}];return N.useEffect(()=>{const s=setInterval(()=>{r(c=>c<a.length-1?c+1:c)},450),o=setInterval(()=>{l(c=>c<98?c+Math.floor(Math.random()*8)+4:98)},120);return()=>{clearInterval(s),clearInterval(o)}},[]),i.jsxs("div",{className:"scanner-container glass-card",children:[i.jsxs("div",{className:"scanner-header",children:[i.jsxs("div",{className:"scanner-chip",children:[i.jsx(Le,{size:16,className:"text-indigo"}),i.jsx("span",{children:"AI ATS Parser in Progress"})]}),i.jsxs("span",{className:"scanner-pct",children:[Math.min(100,n),"%"]})]}),i.jsx("div",{className:"scanner-visual",children:i.jsxs("div",{className:"document-sheet",children:[i.jsx("div",{className:"sheet-header-line"}),i.jsx("div",{className:"sheet-text-line",style:{width:"80%"}}),i.jsx("div",{className:"sheet-text-line",style:{width:"92%"}}),i.jsx("div",{className:"sheet-text-line",style:{width:"65%"}}),i.jsxs("div",{className:"sheet-grid-lines",children:[i.jsx("div",{className:"sheet-block",style:{width:"45%"}}),i.jsx("div",{className:"sheet-block",style:{width:"45%"}})]}),i.jsx("div",{className:"sheet-text-line",style:{width:"75%"}}),i.jsx("div",{className:"sheet-text-line",style:{width:"88%"}}),i.jsx("div",{className:"laser-bar"})]})}),i.jsxs("div",{className:"file-analyzing-pill",children:[i.jsx(Ql,{size:15}),i.jsx("span",{children:e})]}),i.jsx("div",{className:"scanner-steps-list",children:a.map((s,o)=>{const c=o<t,u=o===t,m=s.icon;return i.jsxs("div",{className:`scanner-step-item ${c?"done":""} ${u?"current":""}`,children:[i.jsx("div",{className:"step-status-icon",children:c?i.jsx(vn,{size:16,className:"text-emerald"}):i.jsx(m,{size:16,className:u?"text-indigo animate-spin-slow":"text-muted"})}),i.jsx("span",{className:"step-label",children:s.label})]},s.label)})}),i.jsx("style",{children:`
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
      `})]})}function dg({onSelect:e}){const{activeResume:t,loadPreset:r}=ur(),n=a=>{switch(a){case"frontend-dev":return dc;case"fullstack-dev":return Os;case"data-scientist":return Jh;case"product-manager":return Kh;default:return dc}},l=a=>{const s=r(a);e&&e(s)};return i.jsxs("div",{className:"preset-selector-container",children:[i.jsxs("div",{className:"preset-header-row",children:[i.jsxs("div",{className:"preset-title-wrap",children:[i.jsx(Le,{size:16,className:"text-indigo"}),i.jsx("span",{className:"preset-title",children:"Or Test Instantly with Sample Resumes"})]}),i.jsx("span",{className:"preset-hint",children:"1-click demo"})]}),i.jsx("div",{className:"preset-grid",children:Ee.map(a=>{const s=(t==null?void 0:t.id)===a.id,o=n(a.id);return i.jsxs("button",{type:"button",className:`preset-card glass-card ${s?"selected":""}`,onClick:()=>l(a.id),children:[i.jsxs("div",{className:"preset-card-top",children:[i.jsx("div",{className:"preset-icon-wrap",children:i.jsx(o,{size:18})}),s&&i.jsxs("span",{className:"preset-active-check",children:[i.jsx(Ds,{size:12})," Active"]})]}),i.jsxs("div",{className:"preset-info",children:[i.jsx("h4",{className:"preset-role-name",children:a.role}),i.jsx("p",{className:"preset-candidate-name",children:a.name}),i.jsxs("div",{className:"preset-skills-preview",children:[a.skills.slice(0,3).map(c=>i.jsx("span",{className:"preset-skill-pill",children:c},c)),a.skills.length>3&&i.jsxs("span",{className:"preset-skill-pill",children:["+",a.skills.length-3]})]})]})]},a.id)})}),i.jsx("style",{children:`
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
      `})]})}function fg(){const e=Hr(),{uploadedFile:t,processUploadedResume:r,isAnalyzing:n}=ur(),[l,a]=N.useState(null),[s,o]=N.useState(""),[c,u]=N.useState(!1),m=N.useRef(null),h=f=>{if(o(""),!f)return;const x=[".pdf",".doc",".docx"],b=f.name.toLowerCase();if(!(x.some(P=>b.endsWith(P))||f.type==="application/pdf")){o("Please upload a valid PDF or DOCX file.");return}if(f.size>10*1024*1024){o("File size exceeds the 10MB limit. Please upload a smaller file.");return}a(f)},v=f=>{f.target.files&&f.target.files[0]&&h(f.target.files[0])},w=f=>{f.preventDefault(),u(!0)},S=f=>{f.preventDefault(),u(!1)},j=f=>{f.preventDefault(),u(!1),f.dataTransfer.files&&f.dataTransfer.files[0]&&h(f.dataTransfer.files[0])},k=async()=>{if(!l&&!t){o("Please select or upload a resume file first.");return}const f=l||{name:(t==null?void 0:t.name)||"Resume.pdf",size:(t==null?void 0:t.size)||15e4,type:"application/pdf"};await r(f),e("/analysis")},p=()=>{a(null),o(""),m.current&&(m.current.value="")};if(n)return i.jsx("div",{className:"page-wrapper container",children:i.jsx(ug,{fileName:(l==null?void 0:l.name)||(t==null?void 0:t.name)||"Resume.pdf"})});const d=l||t;return i.jsxs("div",{className:"page-wrapper container",children:[i.jsxs("div",{className:"upload-page-content",children:[i.jsxs("div",{className:"section-header text-center",children:[i.jsxs("span",{className:"badge badge-indigo mb-2",children:[i.jsx(Le,{size:14})," Resume Intelligence"]}),i.jsx("h1",{className:"section-title justify-center",children:"Upload Your Resume for AI Analysis"}),i.jsx("p",{className:"section-desc mx-auto",children:"Get an instant ATS score, detect weak verbs with strong replacements, identify missing technical keywords, and match with open job opportunities."})]}),i.jsxs("div",{className:"upload-box-wrapper glass-card",children:[i.jsxs("div",{className:`dropzone ${c?"dragover":""} ${d?"has-file":""}`,onDragOver:w,onDragLeave:S,onDrop:j,onClick:()=>{var f;return(f=m.current)==null?void 0:f.click()},children:[i.jsx("input",{type:"file",ref:m,onChange:v,accept:".pdf,.doc,.docx,application/pdf",className:"file-input-hidden"}),i.jsx("div",{className:"dropzone-icon-circle",children:i.jsx(Dt,{size:32})}),i.jsx("h3",{className:"dropzone-title",children:d?"Replace or Upload Another Resume":"Drag & Drop your resume here"}),i.jsxs("p",{className:"dropzone-sub",children:["Supports standard ",i.jsx("strong",{children:"PDF"})," and ",i.jsx("strong",{children:"DOCX"})," (Max 10MB)"]}),i.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:f=>{var x;f.stopPropagation(),(x=m.current)==null||x.click()},children:[i.jsx(Ql,{size:15}),i.jsx("span",{children:"Browse Files"})]})]}),s&&i.jsxs("div",{className:"error-alert",children:[i.jsx(Fs,{size:16}),i.jsx("span",{children:s})]}),d&&i.jsxs("div",{className:"selected-file-card glass-card",children:[i.jsxs("div",{className:"selected-file-info",children:[i.jsx("div",{className:"file-icon-wrap",children:i.jsx(Zh,{size:22,className:"text-emerald"})}),i.jsxs("div",{children:[i.jsx("h4",{className:"selected-file-name",children:d.name}),i.jsxs("p",{className:"selected-file-size",children:[d.size?`${(d.size/1024).toFixed(1)} KB`:"142 KB"," • Ready for ATS scan"]})]})]}),i.jsxs("div",{className:"file-card-actions",children:[l&&i.jsx("button",{type:"button",className:"btn btn-secondary btn-icon",onClick:p,title:"Remove file",children:i.jsx($s,{size:16})}),i.jsxs("button",{type:"button",className:"btn btn-primary btn-lg pulse-glow",onClick:k,children:[i.jsx(Le,{size:18}),i.jsx("span",{children:"Analyse Resume"}),i.jsx(ar,{size:16})]})]})]}),i.jsxs("div",{className:"privacy-pill-row",children:[i.jsx(Jd,{size:14,className:"text-emerald"}),i.jsx("span",{children:"Files are parsed client-side in real-time. No personal information is permanently stored."})]})]}),i.jsx(dg,{onSelect:()=>e("/analysis")})]}),i.jsx("style",{children:`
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
      `})]})}var Us={};(function e(t,r,n,l){var a=!!(t.Worker&&t.Blob&&t.Promise&&t.OffscreenCanvas&&t.OffscreenCanvasRenderingContext2D&&t.HTMLCanvasElement&&t.HTMLCanvasElement.prototype.transferControlToOffscreen&&t.URL&&t.URL.createObjectURL),s=typeof Path2D=="function"&&typeof DOMMatrix=="function",o=function(){if(!t.OffscreenCanvas)return!1;try{var y=new OffscreenCanvas(1,1),g=y.getContext("2d");g.fillRect(0,0,1,1);var z=y.transferToImageBitmap();g.createPattern(z,"no-repeat")}catch{return!1}return!0}();function c(){}function u(y){var g=r.exports.Promise,z=g!==void 0?g:t.Promise;return typeof z=="function"?new z(y):(y(c,c),null)}var m=function(y,g){return{transform:function(z){if(y)return z;if(g.has(z))return g.get(z);var _=new OffscreenCanvas(z.width,z.height),I=_.getContext("2d");return I.drawImage(z,0,0),g.set(z,_),_},clear:function(){g.clear()}}}(o,new Map),h=function(){var y=Math.floor(16.666666666666668),g,z,_={},I=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(g=function(O){var D=Math.random();return _[D]=requestAnimationFrame(function A(B){I===B||I+y-1<B?(I=B,delete _[D],O()):_[D]=requestAnimationFrame(A)}),D},z=function(O){_[O]&&cancelAnimationFrame(_[O])}):(g=function(O){return setTimeout(O,y)},z=function(O){return clearTimeout(O)}),{frame:g,cancel:z}}(),v=function(){var y,g,z={};function _(I){function O(D,A){I.postMessage({options:D||{},callback:A})}I.init=function(A){var B=A.transferControlToOffscreen();I.postMessage({canvas:B},[B])},I.fire=function(A,B,G){if(g)return O(A,null),g;var re=Math.random().toString(36).slice(2);return g=u(function(K){function ne(me){me.data.callback===re&&(delete z[re],I.removeEventListener("message",ne),g=null,m.clear(),G(),K())}I.addEventListener("message",ne),O(A,re),z[re]=ne.bind(null,{data:{callback:re}})}),g},I.reset=function(){I.postMessage({reset:!0});for(var A in z)z[A](),delete z[A]}}return function(){if(y)return y;if(!n&&a){var I=["var CONFETTI, SIZE = {}, module = {};","("+e.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{y=new Worker(URL.createObjectURL(new Blob([I])))}catch(O){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",O),null}_(y)}return y}}(),w={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function S(y,g){return g?g(y):y}function j(y){return y!=null}function k(y,g,z){return S(y&&j(y[g])?y[g]:w[g],z)}function p(y){return y<0?0:Math.floor(y)}function d(y,g){return Math.floor(Math.random()*(g-y))+y}function f(y){return parseInt(y,16)}function x(y){return y.map(b)}function b(y){var g=String(y).replace(/[^0-9a-f]/gi,"");return g.length<6&&(g=g[0]+g[0]+g[1]+g[1]+g[2]+g[2]),{r:f(g.substring(0,2)),g:f(g.substring(2,4)),b:f(g.substring(4,6))}}function E(y){var g=k(y,"origin",Object);return g.x=k(g,"x",Number),g.y=k(g,"y",Number),g}function P(y){y.width=document.documentElement.clientWidth,y.height=document.documentElement.clientHeight}function L(y){var g=y.getBoundingClientRect();y.width=g.width,y.height=g.height}function Q(y){var g=document.createElement("canvas");return g.style.position="fixed",g.style.top="0px",g.style.left="0px",g.style.pointerEvents="none",g.style.zIndex=y,g}function T(y,g,z,_,I,O,D,A,B){y.save(),y.translate(g,z),y.rotate(O),y.scale(_,I),y.arc(0,0,1,D,A,B),y.restore()}function pe(y){var g=y.angle*(Math.PI/180),z=y.spread*(Math.PI/180);return{x:y.x,y:y.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:y.startVelocity*.5+Math.random()*y.startVelocity,angle2D:-g+(.5*z-Math.random()*z),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:y.color,shape:y.shape,tick:0,totalTicks:y.ticks,decay:y.decay,drift:y.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:y.gravity*3,ovalScalar:.6,scalar:y.scalar,flat:y.flat}}function ot(y,g){g.x+=Math.cos(g.angle2D)*g.velocity+g.drift,g.y+=Math.sin(g.angle2D)*g.velocity+g.gravity,g.velocity*=g.decay,g.flat?(g.wobble=0,g.wobbleX=g.x+10*g.scalar,g.wobbleY=g.y+10*g.scalar,g.tiltSin=0,g.tiltCos=0,g.random=1):(g.wobble+=g.wobbleSpeed,g.wobbleX=g.x+10*g.scalar*Math.cos(g.wobble),g.wobbleY=g.y+10*g.scalar*Math.sin(g.wobble),g.tiltAngle+=.1,g.tiltSin=Math.sin(g.tiltAngle),g.tiltCos=Math.cos(g.tiltAngle),g.random=Math.random()+2);var z=g.tick++/g.totalTicks,_=g.x+g.random*g.tiltCos,I=g.y+g.random*g.tiltSin,O=g.wobbleX+g.random*g.tiltCos,D=g.wobbleY+g.random*g.tiltSin;if(y.fillStyle="rgba("+g.color.r+", "+g.color.g+", "+g.color.b+", "+(1-z)+")",y.beginPath(),s&&g.shape.type==="path"&&typeof g.shape.path=="string"&&Array.isArray(g.shape.matrix))y.fill(Gr(g.shape.path,g.shape.matrix,g.x,g.y,Math.abs(O-_)*.1,Math.abs(D-I)*.1,Math.PI/10*g.wobble));else if(g.shape.type==="bitmap"){var A=Math.PI/10*g.wobble,B=Math.abs(O-_)*.1,G=Math.abs(D-I)*.1,re=g.shape.bitmap.width*g.scalar,K=g.shape.bitmap.height*g.scalar,ne=new DOMMatrix([Math.cos(A)*B,Math.sin(A)*B,-Math.sin(A)*G,Math.cos(A)*G,g.x,g.y]);ne.multiplySelf(new DOMMatrix(g.shape.matrix));var me=y.createPattern(m.transform(g.shape.bitmap),"no-repeat");me.setTransform(ne),y.globalAlpha=1-z,y.fillStyle=me,y.fillRect(g.x-re/2,g.y-K/2,re,K),y.globalAlpha=1}else if(g.shape==="circle")y.ellipse?y.ellipse(g.x,g.y,Math.abs(O-_)*g.ovalScalar,Math.abs(D-I)*g.ovalScalar,Math.PI/10*g.wobble,0,2*Math.PI):T(y,g.x,g.y,Math.abs(O-_)*g.ovalScalar,Math.abs(D-I)*g.ovalScalar,Math.PI/10*g.wobble,0,2*Math.PI);else if(g.shape==="star")for(var W=Math.PI/2*3,Ce=4*g.scalar,Ge=8*g.scalar,Je=g.x,ct=g.y,Ht=5,rt=Math.PI/Ht;Ht--;)Je=g.x+Math.cos(W)*Ge,ct=g.y+Math.sin(W)*Ge,y.lineTo(Je,ct),W+=rt,Je=g.x+Math.cos(W)*Ce,ct=g.y+Math.sin(W)*Ce,y.lineTo(Je,ct),W+=rt;else y.moveTo(Math.floor(g.x),Math.floor(g.y)),y.lineTo(Math.floor(g.wobbleX),Math.floor(I)),y.lineTo(Math.floor(O),Math.floor(D)),y.lineTo(Math.floor(_),Math.floor(g.wobbleY));return y.closePath(),y.fill(),g.tick<g.totalTicks}function Qe(y,g,z,_,I){var O=g.slice(),D=y.getContext("2d"),A,B,G=u(function(re){function K(){A=B=null,D.clearRect(0,0,_.width,_.height),m.clear(),I(),re()}function ne(){n&&!(_.width===l.width&&_.height===l.height)&&(_.width=y.width=l.width,_.height=y.height=l.height),!_.width&&!_.height&&(z(y),_.width=y.width,_.height=y.height),D.clearRect(0,0,_.width,_.height),O=O.filter(function(me){return ot(D,me)}),O.length?A=h.frame(ne):K()}A=h.frame(ne),B=K});return{addFettis:function(re){return O=O.concat(re),G},canvas:y,promise:G,reset:function(){A&&h.cancel(A),B&&B()}}}function Vt(y,g){var z=!y,_=!!k(g||{},"resize"),I=!1,O=k(g,"disableForReducedMotion",Boolean),D=a&&!!k(g||{},"useWorker"),A=D?v():null,B=z?P:L,G=y&&A?!!y.__confetti_initialized:!1,re=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,K;function ne(W,Ce,Ge){for(var Je=k(W,"particleCount",p),ct=k(W,"angle",Number),Ht=k(W,"spread",Number),rt=k(W,"startVelocity",Number),Yd=k(W,"decay",Number),qd=k(W,"gravity",Number),Xd=k(W,"drift",Number),Bs=k(W,"colors",x),Zd=k(W,"ticks",Number),Ws=k(W,"shapes"),ef=k(W,"scalar"),tf=!!k(W,"flat"),Vs=E(W),Hs=Je,pa=[],rf=y.width*Vs.x,nf=y.height*Vs.y;Hs--;)pa.push(pe({x:rf,y:nf,angle:ct,spread:Ht,startVelocity:rt,color:Bs[Hs%Bs.length],shape:Ws[d(0,Ws.length)],ticks:Zd,decay:Yd,gravity:qd,drift:Xd,scalar:ef,flat:tf}));return K?K.addFettis(pa):(K=Qe(y,pa,B,Ce,Ge),K.promise)}function me(W){var Ce=O||k(W,"disableForReducedMotion",Boolean),Ge=k(W,"zIndex",Number);if(Ce&&re)return u(function(rt){rt()});z&&K?y=K.canvas:z&&!y&&(y=Q(Ge),document.body.appendChild(y)),_&&!G&&B(y);var Je={width:y.width,height:y.height};A&&!G&&A.init(y),G=!0,A&&(y.__confetti_initialized=!0);function ct(){if(A){var rt={getBoundingClientRect:function(){if(!z)return y.getBoundingClientRect()}};B(rt),A.postMessage({resize:{width:rt.width,height:rt.height}});return}Je.width=Je.height=null}function Ht(){K=null,_&&(I=!1,t.removeEventListener("resize",ct)),z&&y&&(document.body.contains(y)&&document.body.removeChild(y),y=null,G=!1)}return _&&!I&&(I=!0,t.addEventListener("resize",ct,!1)),A?A.fire(W,Je,Ht):ne(W,Je,Ht)}return me.reset=function(){A&&A.reset(),K&&K.reset()},me}var Qr;function dr(){return Qr||(Qr=Vt(null,{useWorker:!0,resize:!0})),Qr}function Gr(y,g,z,_,I,O,D){var A=new Path2D(y),B=new Path2D;B.addPath(A,new DOMMatrix(g));var G=new Path2D;return G.addPath(B,new DOMMatrix([Math.cos(D)*I,Math.sin(D)*I,-Math.sin(D)*O,Math.cos(D)*O,z,_])),G}function M(y){if(!s)throw new Error("path confetti are not supported in this browser");var g,z;typeof y=="string"?g=y:(g=y.path,z=y.matrix);var _=new Path2D(g),I=document.createElement("canvas"),O=I.getContext("2d");if(!z){for(var D=1e3,A=D,B=D,G=0,re=0,K,ne,me=0;me<D;me+=2)for(var W=0;W<D;W+=2)O.isPointInPath(_,me,W,"nonzero")&&(A=Math.min(A,me),B=Math.min(B,W),G=Math.max(G,me),re=Math.max(re,W));K=G-A,ne=re-B;var Ce=10,Ge=Math.min(Ce/K,Ce/ne);z=[Ge,0,0,Ge,-Math.round(K/2+A)*Ge,-Math.round(ne/2+B)*Ge]}return{type:"path",path:g,matrix:z}}function F(y){var g,z=1,_="#000000",I='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof y=="string"?g=y:(g=y.text,z="scalar"in y?y.scalar:z,I="fontFamily"in y?y.fontFamily:I,_="color"in y?y.color:_);var O=10*z,D=""+O+"px "+I,A=new OffscreenCanvas(O,O),B=A.getContext("2d");B.font=D;var G=B.measureText(g),re=Math.ceil(G.actualBoundingBoxRight+G.actualBoundingBoxLeft),K=Math.ceil(G.actualBoundingBoxAscent+G.actualBoundingBoxDescent),ne=2,me=G.actualBoundingBoxLeft+ne,W=G.actualBoundingBoxAscent+ne;re+=ne+ne,K+=ne+ne,A=new OffscreenCanvas(re,K),B=A.getContext("2d"),B.font=D,B.fillStyle=_,B.fillText(g,me,W);var Ce=1/z;return{type:"bitmap",bitmap:A.transferToImageBitmap(),matrix:[Ce,0,0,Ce,-re*Ce/2,-K*Ce/2]}}r.exports=function(){return dr().apply(this,arguments)},r.exports.reset=function(){dr().reset()},r.exports.create=Vt,r.exports.shapeFromPath=M,r.exports.shapeFromText=F})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),Us,!1);const pg=Us.exports;Us.exports.create;function mg({score:e=75,breakdown:t={},size:r=220}){const[n,l]=N.useState(0);N.useEffect(()=>{let w=0;const j=e/(1200/16),k=setInterval(()=>{if(w+=j,w>=e){if(l(e),clearInterval(k),e>=80)try{pg({particleCount:50,spread:60,origin:{y:.6}})}catch{}}else l(Math.round(w))},16);return()=>clearInterval(k)},[e]);const a=14,s=(r-a*2)/2,o=2*Math.PI*s,c=o-n/100*o;let u="emeraldGradient",m="Exceptional Match",h="Your resume is highly optimized for enterprise ATS screening algorithms.",v="badge-emerald";return e<60?(u="roseGradient",m="Needs Critical Revisions",h="Missing key industry keywords and contains weak passive verbs.",v="badge-rose"):e<75?(u="amberGradient",m="Moderate ATS Readiness",h="Solid foundation, but actionable refinements are needed to pass top filters.",v="badge-amber"):e<85&&(u="indigoGradient",m="Competitive ATS Profile",h="Well-structured with strong relevance to target market expectations.",v="badge-indigo"),i.jsxs("div",{className:"score-gauge-card glass-card",children:[i.jsxs("div",{className:"gauge-header",children:[i.jsxs("div",{className:"gauge-title-wrap",children:[i.jsx(Qh,{className:"text-indigo",size:20}),i.jsx("h3",{children:"Overall ATS Score"})]}),i.jsx("span",{className:`badge ${v}`,children:m})]}),i.jsxs("div",{className:"gauge-body",children:[i.jsxs("div",{className:"svg-dial-wrap",style:{width:r,height:r},children:[i.jsxs("svg",{width:r,height:r,className:"score-dial-svg",children:[i.jsxs("defs",{children:[i.jsxs("linearGradient",{id:"emeraldGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[i.jsx("stop",{offset:"0%",stopColor:"#10b981"}),i.jsx("stop",{offset:"100%",stopColor:"#06b6d4"})]}),i.jsxs("linearGradient",{id:"indigoGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[i.jsx("stop",{offset:"0%",stopColor:"#6366f1"}),i.jsx("stop",{offset:"100%",stopColor:"#8b5cf6"})]}),i.jsxs("linearGradient",{id:"amberGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[i.jsx("stop",{offset:"0%",stopColor:"#f59e0b"}),i.jsx("stop",{offset:"100%",stopColor:"#d97706"})]}),i.jsxs("linearGradient",{id:"roseGradient",x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[i.jsx("stop",{offset:"0%",stopColor:"#ef4444"}),i.jsx("stop",{offset:"100%",stopColor:"#f43f5e"})]})]}),i.jsx("circle",{cx:r/2,cy:r/2,r:s,stroke:"rgba(255, 255, 255, 0.08)",strokeWidth:a,fill:"transparent"}),i.jsx("circle",{cx:r/2,cy:r/2,r:s,stroke:`url(#${u})`,strokeWidth:a,strokeDasharray:o,strokeDashoffset:c,strokeLinecap:"round",fill:"transparent",transform:`rotate(-90 ${r/2} ${r/2})`,style:{transition:"stroke-dashoffset 0.8s ease-out"}})]}),i.jsxs("div",{className:"gauge-center-content",children:[i.jsx("span",{className:"gauge-score-number",children:n}),i.jsx("span",{className:"gauge-score-max",children:"/ 100"})]})]}),i.jsxs("div",{className:"gauge-breakdown-panel",children:[i.jsx("p",{className:"gauge-desc-text",children:h}),i.jsx("div",{className:"breakdown-bars-list",children:Object.entries(t).map(([w,S])=>{const j=Math.round(S.score/S.max*100);return i.jsxs("div",{className:"breakdown-bar-item",children:[i.jsxs("div",{className:"bar-label-row",children:[i.jsx("span",{className:"bar-name",children:S.label}),i.jsxs("span",{className:"bar-score",children:[S.score," / ",S.max," (",j,"%)"]})]}),i.jsx("div",{className:"progress-track",children:i.jsx("div",{className:"progress-fill",style:{width:`${j}%`,background:j>=80?"var(--gradient-emerald)":j>=65?"var(--gradient-brand)":"var(--accent-amber)"}})})]},w)})})]})]}),i.jsx("style",{children:`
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
      `})]})}function hg({weakWords:e=[]}){const[t,r]=N.useState(null),n=(l,a)=>{navigator.clipboard.writeText(a),r(`${l}-${a}`),setTimeout(()=>r(null),2e3)};return!e||e.length===0?i.jsxs("div",{className:"glass-card p-4 text-center",children:[i.jsx(Le,{className:"text-emerald mx-auto mb-2",size:28}),i.jsx("h4",{className:"text-white font-semibold",children:"Zero Weak Phrases Detected!"}),i.jsx("p",{className:"text-sm text-secondary",children:"Your resume demonstrates strong, assertive action verbs throughout."})]}):i.jsxs("div",{className:"weak-words-container glass-card",children:[i.jsxs("div",{className:"weak-words-header",children:[i.jsxs("div",{className:"weak-words-title-row",children:[i.jsx("div",{className:"warning-icon-wrap",children:i.jsx(ig,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Weak Words & High-Impact Replacements"}),i.jsx("p",{className:"weak-words-subtitle",children:"Passive and vague verbs decrease ATS impact scores. Replace these identified phrases with authoritative action verbs:"})]})]}),i.jsxs("span",{className:"badge badge-amber",children:[e.length," Detected"]})]}),i.jsx("div",{className:"weak-words-list",children:e.map((l,a)=>i.jsxs("div",{className:"weak-word-item glass-card",children:[i.jsxs("div",{className:"weak-word-top-row",children:[i.jsxs("div",{className:"weak-word-phrase-badge",children:[i.jsx("span",{className:"weak-tag-label",children:"Weak Phrase"}),i.jsxs("span",{className:"weak-phrase-text",children:['"',l.weak,'"']})]}),i.jsx("div",{className:"arrow-divider",children:i.jsx(ar,{size:16})}),i.jsxs("div",{className:"replacement-chips-wrap",children:[i.jsx("span",{className:"replacement-tag-label",children:"Recommended Power Verbs"}),i.jsx("div",{className:"chips-list",children:l.replacements.map(s=>{const o=t===`${l.id}-${s}`;return i.jsxs("button",{className:`replacement-chip ${o?"copied":""}`,onClick:()=>n(l.id,s),title:`Click to copy "${s}"`,children:[o?i.jsx(Ds,{size:12}):i.jsx(Le,{size:12}),i.jsx("span",{children:s})]},s)})})]})]}),i.jsxs("div",{className:"weak-word-details-row",children:[l.contextSample&&i.jsxs("div",{className:"context-snippet",children:[i.jsx("span",{className:"snippet-label",children:"Detected in resume:"}),i.jsxs("span",{className:"snippet-text",children:['"',l.contextSample,'"']})]}),i.jsxs("div",{className:"explanation-text",children:[i.jsx("span",{className:"info-dot",children:"💡"}),i.jsx("span",{children:l.explanation})]})]})]},l.id||a))}),i.jsx("style",{children:`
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
      `})]})}function gg(){Hr();const{analysisResult:e,uploadedFile:t,completedTasks:r,toggleTask:n}=ur();if(!e)return i.jsx("div",{className:"page-wrapper container text-center",children:i.jsxs("div",{className:"glass-card p-5 max-w-lg mx-auto",children:[i.jsx(Dt,{className:"text-indigo mx-auto mb-3",size:40}),i.jsx("h2",{className:"text-white text-xl font-bold mb-2",children:"No Resume Analyzed Yet"}),i.jsx("p",{className:"text-secondary mb-4",children:"Please upload a resume or select a preset template to view your AI analysis report."}),i.jsx(de,{to:"/upload",className:"btn btn-primary",children:i.jsx("span",{children:"Upload Resume"})})]})});const{candidateName:l,candidateTitle:a,detectedRole:s,atsScore:o,scoreBreakdown:c,strengths:u=[],weakWords:m=[],missingKeywords:h=[],existingSkills:v=[],recommendedSkills:w=[],improvementSuggestions:S=[],suitableJobRoles:j=[]}=e;return i.jsxs("div",{className:"page-wrapper container",children:[i.jsxs("div",{className:"analysis-profile-bar glass-card",children:[i.jsxs("div",{className:"profile-info-left",children:[i.jsx("div",{className:"profile-badge-avatar",children:l.substring(0,2).toUpperCase()}),i.jsxs("div",{children:[i.jsxs("div",{className:"profile-name-row",children:[i.jsx("h1",{className:"profile-name",children:l}),i.jsx("span",{className:"badge badge-indigo",children:s})]}),i.jsxs("p",{className:"profile-sub",children:[a," • Analyzed file: ",i.jsx("strong",{children:(t==null?void 0:t.name)||"Resume.pdf"})]})]})]}),i.jsxs("div",{className:"profile-actions-right",children:[i.jsxs(de,{to:"/upload",className:"btn btn-secondary btn-sm",children:[i.jsx(Dt,{size:14}),i.jsx("span",{children:"Upload New Resume"})]}),i.jsxs(de,{to:"/jobs",className:"btn btn-primary btn-sm",children:[i.jsx($r,{size:14}),i.jsx("span",{children:"Explore Matched Jobs"}),i.jsx(ar,{size:14})]})]})]}),i.jsx(mg,{score:o,breakdown:c}),i.jsxs("div",{className:"grid-2 mb-4",children:[i.jsxs("div",{className:"glass-card analysis-card",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-emerald",children:i.jsx(vn,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Key Resume Strengths"}),i.jsx("p",{className:"card-header-sub",children:"Aspects where your resume excels in automated screenings"})]})]}),i.jsx("div",{className:"strengths-list",children:u.map((k,p)=>i.jsxs("div",{className:"strength-item",children:[i.jsx("div",{className:"strength-check",children:i.jsx(vn,{size:16})}),i.jsxs("div",{children:[i.jsx("h4",{className:"strength-title",children:k.title}),i.jsx("p",{className:"strength-desc",children:k.description})]})]},p))})]}),i.jsxs("div",{className:"glass-card analysis-card",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-amber",children:i.jsx(ag,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Missing Target Keywords"}),i.jsxs("p",{className:"card-header-sub",children:["Industry keywords expected by recruiters for ",s]})]})]}),i.jsx("p",{className:"keyword-card-explanation",children:"Adding these keywords to your projects or skills matrix can significantly raise your ATS pass rate:"}),i.jsx("div",{className:"skills-tag-wrap mb-4",children:h.length>0?h.map(k=>i.jsxs("span",{className:"skill-tag missing",children:["+ ",k]},k)):i.jsx("span",{className:"text-sm text-emerald",children:"Great job! All top core keywords are represented."})}),i.jsxs("div",{className:"keyword-tip-box",children:[i.jsx("span",{className:"tip-badge",children:"Pro Tip"}),i.jsx("p",{children:"Ensure added keywords appear naturally in context with real project outcomes rather than keyword stuffing."})]})]})]}),i.jsx(hg,{weakWords:m}),i.jsxs("div",{className:"grid-3 mb-4",children:[i.jsxs("div",{className:"glass-card analysis-card",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-indigo",children:i.jsx(fa,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Existing Skills"}),i.jsxs("span",{className:"card-header-sub",children:[v.length," Detected"]})]})]}),i.jsx("div",{className:"skills-tag-wrap",children:v.map(k=>i.jsxs("span",{className:"skill-tag matched",children:["✓ ",k]},k))})]}),i.jsxs("div",{className:"glass-card analysis-card",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-cyan",children:i.jsx(Kd,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Recommended Skills"}),i.jsx("span",{className:"card-header-sub",children:"High-ROI next skills"})]})]}),i.jsx("div",{className:"skills-tag-wrap",children:w.map(k=>i.jsxs("span",{className:"skill-tag recommended",children:["⭐ ",k]},k))})]}),i.jsxs("div",{className:"glass-card analysis-card",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-purple",children:i.jsx($r,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Suitable Job Roles"}),i.jsx("span",{className:"card-header-sub",children:"Optimal career alignment"})]})]}),i.jsx("div",{className:"suitable-roles-list",children:j.map(k=>i.jsxs(de,{to:`/jobs?search=${encodeURIComponent(k.split(" ")[0])}`,className:"suitable-role-pill",children:[i.jsx("span",{children:k}),i.jsx(xl,{size:14})]},k))})]})]}),i.jsxs("div",{className:"glass-card analysis-card mb-4",children:[i.jsxs("div",{className:"card-header-clean",children:[i.jsx("div",{className:"card-header-icon bg-indigo",children:i.jsx(eg,{size:18})}),i.jsxs("div",{children:[i.jsx("h3",{children:"Prioritized Improvement Checklist"}),i.jsx("p",{className:"card-header-sub",children:"Actionable steps to reach a 95+ ATS score"})]})]}),i.jsx("div",{className:"checklist-items-grid",children:S.map(k=>{const p=r.includes(k.id);return i.jsx("div",{className:`checklist-item glass-card ${p?"is-completed":""}`,onClick:()=>n(k.id),children:i.jsxs("div",{className:"checklist-left",children:[i.jsx("div",{className:`checkbox-custom ${p?"checked":""}`,children:p&&i.jsx(vn,{size:16,className:"text-white"})}),i.jsxs("div",{children:[i.jsxs("div",{className:"sugg-title-row",children:[i.jsx("h4",{className:`sugg-title ${p?"strikethrough":""}`,children:k.title}),i.jsxs("span",{className:`badge ${k.priority==="High"?"badge-rose":k.priority==="Medium"?"badge-amber":"badge-indigo"}`,children:[k.priority," Priority"]})]}),i.jsx("p",{className:"sugg-desc",children:k.description})]})]})},k.id)})})]}),i.jsxs("div",{className:"jobs-matched-banner glass-card",children:[i.jsxs("div",{className:"jobs-banner-left",children:[i.jsx(Le,{className:"text-indigo",size:28}),i.jsxs("div",{children:[i.jsx("h3",{className:"text-white font-bold text-lg",children:"Ready to see matching job openings?"}),i.jsxs("p",{className:"text-secondary text-sm",children:["We dynamically matched your ",v.length," verified skills with current positions in our job index."]})]})]}),i.jsxs(de,{to:"/jobs",className:"btn btn-primary btn-lg",children:[i.jsx("span",{children:"View Matched Jobs"}),i.jsx(ar,{size:16})]})]}),i.jsx("style",{children:`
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
      `})]})}function vg(e,t,r,n){const l=(t||"").trim(),a=(n||"").replace(/\(.*\)/,"").trim();switch((e||"").toLowerCase()){case"linkedin":return`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(l+" "+r)}&location=${encodeURIComponent(a||"Remote")}`;case"indeed":return`https://www.indeed.com/jobs?q=${encodeURIComponent(l+" "+r)}&l=${encodeURIComponent(a||"Remote")}`;case"wellfound":return`https://wellfound.com/jobs?role=${encodeURIComponent(l)}`;case"google jobs":case"glassdoor":case"techcareers":default:return`https://www.google.com/search?q=${encodeURIComponent(l+" "+r+" jobs in "+(a||"Remote"))}&ibp=htl;jobs`}}const rn=[{id:"job-1",title:"Senior Frontend Engineer (React / TypeScript)",company:"Starlight AI Technologies",companyColor:"#6366f1",location:"Remote (US / Worldwide)",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $175,000 / yr",requiredSkills:["React","TypeScript","JavaScript","HTML5","CSS3","Redux Toolkit","REST APIs"],preferredSkills:["Next.js","Tailwind CSS","GraphQL","Jest","Web Performance Optimization"],description:"Build high-performance interactive interfaces for our enterprise generative AI analytics dashboard with React 18, TypeScript, and state management.",source:"LinkedIn",postedTime:"1 day ago",featured:!0},{id:"job-2",title:"Frontend Platform Developer",company:"CloudScale Systems",companyColor:"#06b6d4",location:"San Francisco, CA (Hybrid)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$135,000 - $160,000 / yr",requiredSkills:["React","TypeScript","Next.js","Tailwind CSS","Git","Webpack"],preferredSkills:["Micro-frontends","Cypress / Playwright E2E Testing","Design Systems","CI/CD Pipelines"],description:"Join our Design Systems squad to build reusable, accessible web components utilized by over 40 internal product squads.",source:"Indeed",postedTime:"2 days ago",featured:!1},{id:"job-3",title:"Full Stack Engineer (React + Node.js)",company:"Veloce Logistics Software",companyColor:"#10b981",location:"New York, NY (Hybrid)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$130,000 - $155,000 / yr",requiredSkills:["React","Node.js","Express.js","PostgreSQL","JavaScript","REST APIs"],preferredSkills:["TypeScript","Docker","Redis","AWS","Microservices"],description:"Help develop real-time fleet telematics, dispatch microservices, and reactive web portals for modern supply chain logistics.",source:"LinkedIn",postedTime:"Just now",featured:!0},{id:"job-4",title:"Backend Developer (Node.js / Microservices)",company:"Apex Cloud Matrix",companyColor:"#8b5cf6",location:"Austin, TX / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$145,000 - $180,000 / yr",requiredSkills:["Node.js","TypeScript","Express.js","PostgreSQL","Docker","REST APIs"],preferredSkills:["Redis","Kubernetes","GraphQL","AWS","Kafka / Event-Driven Architecture"],description:"Lead backend microservices design, high-concurrency API gateways, and distributed caching strategies.",source:"Indeed",postedTime:"3 days ago",featured:!0},{id:"job-5",title:"Python / Backend API Developer",company:"FinFlow Global Payments",companyColor:"#f59e0b",location:"Remote (Worldwide)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$125,000 - $155,000 / yr",requiredSkills:["Python","FastAPI","PostgreSQL","SQL","Docker","REST APIs","Git"],preferredSkills:["Redis","Celery","AWS","PyTest","Microservices"],description:"Design and deploy resilient payment gateways, ledger transaction engines, and webhook integrations with FastAPI and PostgreSQL.",source:"LinkedIn",postedTime:"1 day ago",featured:!1},{id:"job-6",title:"Java / Spring Boot Enterprise Developer",company:"OmniBank Financial Services",companyColor:"#ef4444",location:"Chicago, IL (Hybrid)",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $170,000 / yr",requiredSkills:["Java","Spring Boot","SQL","PostgreSQL","REST APIs","Git","Docker"],preferredSkills:["Microservices","Kafka / Event-Driven Architecture","Kubernetes","AWS","JUnit"],description:"Engineer high-throughput transactional backends, core banking APIs, and security compliance microservices using Java 21 and Spring Boot 3.",source:"Indeed",postedTime:"2 days ago",featured:!1},{id:"job-7",title:"Data Analyst & BI Specialist",company:"MarketPulse Analytics",companyColor:"#3b82f6",location:"Atlanta, GA / Remote",type:"Full-time",experienceLevel:"Mid-Level",salary:"$95,000 - $125,000 / yr",requiredSkills:["SQL","Python","Pandas","Data Visualization","Tableau","Excel"],preferredSkills:["Power BI","BigQuery / Snowflake","Statistics","A/B Testing"],description:"Transform complex multi-channel customer datasets into actionable executive BI dashboards and statistical cohort models.",source:"LinkedIn",postedTime:"3 days ago",featured:!1},{id:"job-8",title:"Data Scientist - Predictive Analytics & NLP",company:"NeuralPulse Health",companyColor:"#ec4899",location:"Boston, MA (Hybrid)",type:"Full-time",experienceLevel:"Senior",salary:"$150,000 - $185,000 / yr",requiredSkills:["Python","Machine Learning","SQL","PyTorch","Scikit-learn","Pandas","NLP"],preferredSkills:["LLM Fine-tuning / LangChain","FastAPI","Docker","MLOps (MLflow, Kubeflow)","Data Visualization"],description:"Build predictive clinical outcome classifiers, transformer-based medical entity extractors, and intelligent doctor assistance pipelines.",source:"LinkedIn",postedTime:"4 days ago",featured:!0},{id:"job-9",title:"AI / ML Engineer",company:"Synthetix Robotics",companyColor:"#f59e0b",location:"Remote",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$145,000 - $180,000 / yr",requiredSkills:["Python","Machine Learning","TensorFlow","PyTorch","FastAPI","Docker","SQL"],preferredSkills:["MLOps (MLflow, Kubeflow)","Vector Databases (Pinecone, Chroma)","Computer Vision","Git"],description:"Deploy real-time edge inference pipelines, optimize embedding models, and maintain our high-performance GPU cluster infrastructure.",source:"Indeed",postedTime:"1 day ago",featured:!0},{id:"job-10",title:"QA Automation & Test Engineer",company:"HyperQuality Labs",companyColor:"#14b8a6",location:"Remote (US / Canada)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$105,000 - $130,000 / yr",requiredSkills:["JavaScript","TypeScript","Cypress / Playwright E2E Testing","Jest","Git","REST APIs"],preferredSkills:["Selenium","CI/CD Pipelines","Docker","Performance Testing (k6)"],description:"Architect automated end-to-end testing suites, regression pipelines, and test coverage gates for our cloud SaaS platform.",source:"Indeed",postedTime:"Just now",featured:!1},{id:"job-11",title:"Software Developer (General & Cloud Systems)",company:"Nexus Infotech Solutions",companyColor:"#6366f1",location:"Seattle, WA (Hybrid)",type:"Full-time",experienceLevel:"Mid-Level",salary:"$120,000 - $145,000 / yr",requiredSkills:["JavaScript","Python","Git","REST APIs","SQL","Docker"],preferredSkills:["AWS","TypeScript","CI/CD Pipelines","Automated Testing"],description:"Join a cross-functional squad building core cloud services, developer tooling, and automated deployment infrastructure.",source:"LinkedIn",postedTime:"2 days ago",featured:!1},{id:"job-12",title:"UI/UX & React Frontend Developer",company:"HyperCraft Studio",companyColor:"#06b6d4",location:"Remote (Worldwide)",type:"Contract / Full-time",experienceLevel:"Mid-Level",salary:"$110,000 - $135,000 / yr",requiredSkills:["React","JavaScript","HTML5","CSS3","Tailwind CSS","Git"],preferredSkills:["Figma","Web Accessibility (WCAG / a11y)","TypeScript","Next.js"],description:"Translate polished Figma design tokens into reactive, pixel-perfect frontend experiences with buttery smooth animations.",source:"Wellfound",postedTime:"Just now",featured:!1},{id:"job-13",title:"DevOps & Cloud Infrastructure Engineer",company:"TerraScale Cloud Systems",companyColor:"#10b981",location:"Austin, TX / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$150,000 - $185,000 / yr",requiredSkills:["Docker","Kubernetes","AWS","CI/CD Pipelines","Git","Linux"],preferredSkills:["Terraform","Python","Prometheus / Grafana","PostgreSQL"],description:"Manage zero-downtime Kubernetes deployments, multi-region AWS cloud architectures, and GitOps CI/CD release pipelines.",source:"LinkedIn",postedTime:"1 day ago",featured:!0},{id:"job-14",title:"Technical Product Manager (B2B SaaS)",company:"FlowMetrics Analytics",companyColor:"#3b82f6",location:"Seattle, WA / Remote",type:"Full-time",experienceLevel:"Senior",salary:"$140,000 - $170,000 / yr",requiredSkills:["Product Strategy","Agile / Scrum","Roadmapping","User Research","A/B Testing","SQL","Jira"],preferredSkills:["Product-Led Growth (PLG)","Data Analytics","Wireframing","Market Research"],description:"Define product vision and drive sprint cycles for our core user attribution engine and telemetry analytics suite.",source:"LinkedIn",postedTime:"5 days ago",featured:!1},{id:"job-15",title:"Junior Full Stack Web Developer",company:"BrightPath Digital",companyColor:"#8b5cf6",location:"Remote (US / India)",type:"Full-time",experienceLevel:"Junior / Entry",salary:"$75,000 - $95,000 / yr",requiredSkills:["JavaScript","HTML5","CSS3","React","Git","REST APIs"],preferredSkills:["Node.js","Tailwind CSS","SQL","TypeScript"],description:"Great entry-level opportunity for passionate developers to build customer portals, fix UI tickets, and learn modern full-stack development.",source:"Indeed",postedTime:"Just now",featured:!1},{id:"job-16",title:"Data Engineer (Big Data & ETL Pipelines)",company:"DataStream Technologies",companyColor:"#f59e0b",location:"Denver, CO (Hybrid)",type:"Full-time",experienceLevel:"Mid-Senior",salary:"$135,000 - $165,000 / yr",requiredSkills:["Python","SQL","PostgreSQL","Docker","Git","BigQuery / Snowflake"],preferredSkills:["Apache Spark","Airflow","Kafka / Event-Driven Architecture","AWS"],description:"Build automated data pipelines, schema migrations, and real-time streaming ETL workflows connecting to data warehouses.",source:"LinkedIn",postedTime:"2 days ago",featured:!1}].map(e=>({...e,applyUrl:vg(e.source,e.title,e.company,e.location)})),pc=e=>{if(!e)return"";let t=e.trim().toLowerCase();return t==="react.js"||t==="reactjs"?"react":t==="node"||t==="nodejs"||t==="node.js"?"node.js":t==="express"||t==="expressjs"?"express.js":t==="ts"?"typescript":t==="js"?"javascript":t==="postgres"?"postgresql":t==="vue"||t==="vue.js"?"vue":t};function yg(e=[],t){if(!t)return{matchPercentage:0,matchingSkills:[],missingSkills:[],matchTier:"Unknown",tierColor:"rose",badgeLabel:"No Data"};const r=(e||[]).map(pc),n=new Set(r),l=t.requiredSkills||[],a=t.preferredSkills||[],s=x=>{const b=pc(x);return n.has(b)?!0:r.some(E=>E.length>2&&b.includes(E)||b.length>2&&E.includes(b))},o=[],c=[];l.forEach(x=>{s(x)?o.push(x):c.push(x)});const u=[];a.forEach(x=>{s(x)&&u.push(x)});const m=Math.max(1,l.length),h=Math.max(1,a.length),v=o.length/m,w=u.length/h;let S=0;a.length>0?S=Math.round(v*80+w*20):S=Math.round(v*100);const j=Math.min(100,Math.max(0,S));let k="Upskill Match",p="cyan",d="Upskill Opportunity";j>=85?(k="Exceptional Match",p="emerald",d="Top Match"):j>=70?(k="Strong Match",p="indigo",d="Great Fit"):j>=50&&(k="Moderate Match",p="amber",d="Potential Fit");const f=Array.from(new Set([...o,...u]));return{jobId:t.id,matchPercentage:j,matchingSkills:f,missingSkills:c,matchingRequiredCount:o.length,totalRequiredCount:l.length,matchTier:k,tierColor:p,badgeLabel:d}}function mc(e=[],t=[]){return t.map(r=>{const n=yg(e,r);return{...r,...n}}).sort((r,n)=>n.matchPercentage-r.matchPercentage)}const xg={async getRecommendedJobs(e=[],t={}){const{searchQuery:r="",location:n="all",source:l="all",minMatch:a=0,roleCategory:s="all",experienceLevel:o="all"}=t;await new Promise(u=>setTimeout(u,80));let c=mc(e,rn);if(r.trim()){const u=r.toLowerCase();c=c.filter(m=>m.title.toLowerCase().includes(u)||m.company.toLowerCase().includes(u)||m.requiredSkills.some(h=>h.toLowerCase().includes(u))||m.preferredSkills&&m.preferredSkills.some(h=>h.toLowerCase().includes(u))||m.description.toLowerCase().includes(u))}return s!=="all"&&(c=c.filter(u=>{const m=u.title.toLowerCase(),h=(u.requiredSkills||[]).map(v=>v.toLowerCase());switch(s){case"frontend":return m.includes("frontend")||m.includes("ui/ux")||h.includes("react");case"backend":return m.includes("backend")||m.includes("node")||m.includes("spring")||m.includes("fastapi");case"fullstack":return m.includes("full stack")||m.includes("fullstack");case"python":return m.includes("python")||h.includes("python");case"java":return m.includes("java")||h.includes("java")||h.includes("spring boot");case"data-ai":return m.includes("data")||m.includes("ai")||m.includes("ml")||m.includes("machine learning");case"qa":return m.includes("qa")||m.includes("test")||m.includes("automation");case"devops":return m.includes("devops")||m.includes("cloud")||h.includes("kubernetes")||h.includes("aws");default:return!0}})),n!=="all"&&(n==="remote"?c=c.filter(u=>u.location.toLowerCase().includes("remote")):c=c.filter(u=>u.location.toLowerCase().includes(n.toLowerCase()))),l!=="all"&&(c=c.filter(u=>u.source.toLowerCase()===l.toLowerCase())),o!=="all"&&(c=c.filter(u=>u.experienceLevel.toLowerCase().includes(o.toLowerCase()))),a>0&&(c=c.filter(u=>u.matchPercentage>=a)),c},async getJobById(e,t=[]){const r=rn.find(l=>l.id===e);return r?mc(t,[r])[0]:null},getFilterOptions(){const e=Array.from(new Set(rn.map(n=>n.location.split("(")[0].trim()))),t=Array.from(new Set(rn.map(n=>n.source))),r=Array.from(new Set(rn.map(n=>n.experienceLevel)));return{locations:e,sources:t,levels:r}}};function wg({job:e}){const{savedJobs:t,toggleSaveJob:r}=ur(),n=t.includes(e.id),[l,a]=N.useState(!1),[s,o]=N.useState(!1),c=e.matchPercentage??50,u=e.matchingSkills||[],m=e.missingSkills||[];let h="badge-emerald";c<50?h="badge-cyan":c<70?h="badge-amber":c<85&&(h="badge-indigo");const v=()=>{navigator.clipboard.writeText(e.applyUrl||window.location.href),o(!0),setTimeout(()=>o(!1),2e3)};return i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"job-card glass-card glass-card-interactive",children:[i.jsxs("div",{className:"job-card-top",children:[i.jsxs("div",{className:"job-card-company-info",children:[i.jsx("div",{className:"company-avatar",style:{backgroundColor:e.companyColor||"#6366f1"},children:e.company.substring(0,2).toUpperCase()}),i.jsxs("div",{children:[i.jsx("h3",{className:"job-title",children:e.title}),i.jsxs("div",{className:"company-sub-row",children:[i.jsx("span",{className:"company-name",children:e.company}),i.jsxs("span",{className:"job-source-pill",children:[i.jsx(Qd,{size:11,className:"inline-mr"}),e.source]}),e.featured&&i.jsx("span",{className:"badge badge-cyan",children:"Featured"})]})]})]}),i.jsx("div",{className:"job-card-match-badge-wrap",children:i.jsxs("div",{className:`job-match-radial-pill ${e.tierColor||"indigo"}`,children:[i.jsx(Le,{size:13}),i.jsxs("span",{className:"match-pct-text",children:[c,"%"]}),i.jsx("span",{className:"match-label-text",children:e.badgeLabel||"Match"})]})})]}),i.jsxs("div",{className:"job-meta-grid",children:[i.jsxs("div",{className:"job-meta-item",children:[i.jsx(tg,{size:14,className:"meta-icon"}),i.jsx("span",{children:e.location})]}),i.jsxs("div",{className:"job-meta-item",children:[i.jsx(Hd,{size:14,className:"meta-icon"}),i.jsx("span",{children:e.salary})]}),i.jsxs("div",{className:"job-meta-item",children:[i.jsx(Os,{size:14,className:"meta-icon"}),i.jsx("span",{children:e.experienceLevel||"Mid-Level"})]}),i.jsxs("div",{className:"job-meta-item",children:[i.jsx(Vd,{size:14,className:"meta-icon"}),i.jsx("span",{children:e.postedTime||"Recent"})]})]}),i.jsx("p",{className:"job-description-text",children:e.description}),i.jsxs("div",{className:"job-skills-breakdown",children:[i.jsxs("div",{className:"skills-group",children:[i.jsxs("div",{className:"skills-group-header",children:[i.jsx(vn,{size:14,className:"text-emerald"}),i.jsxs("span",{className:"skills-group-title",children:["Matching Skills (",u.length,")"]})]}),i.jsxs("div",{className:"skills-tag-wrap",children:[u.length>0?u.slice(0,5).map(w=>i.jsxs("span",{className:"skill-tag matched",children:["✓ ",w]},w)):i.jsx("span",{className:"no-skills-muted",children:"No direct skill overlap detected"}),u.length>5&&i.jsxs("span",{className:"skill-tag matched",children:["+",u.length-5," more"]})]})]}),m.length>0&&i.jsxs("div",{className:"skills-group",children:[i.jsxs("div",{className:"skills-group-header",children:[i.jsx(Fs,{size:14,className:"text-amber"}),i.jsxs("span",{className:"skills-group-title",children:["Missing Skills (",m.length,")"]})]}),i.jsxs("div",{className:"skills-tag-wrap",children:[m.slice(0,4).map(w=>i.jsxs("span",{className:"skill-tag missing",children:["+ ",w]},w)),m.length>4&&i.jsxs("span",{className:"skill-tag missing",children:["+",m.length-4," more"]})]})]})]}),i.jsxs("div",{className:"job-card-actions",children:[i.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>a(!0),children:i.jsx("span",{children:"View Full Details"})}),i.jsxs("div",{className:"action-buttons-right",children:[i.jsx("button",{type:"button",className:`btn btn-secondary btn-icon ${n?"saved-active":""}`,onClick:()=>r(e.id),title:n?"Saved to Bookmarks":"Save Job","aria-label":"Save Job",children:i.jsx(Wd,{size:16,fill:n?"#8b5cf6":"none",color:n?"#8b5cf6":"currentColor"})}),i.jsxs("a",{href:e.applyUrl,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary btn-sm apply-external-btn",title:`Opens live search on ${e.source} in a new tab`,children:[i.jsxs("span",{children:["Apply on ",e.source]}),i.jsx(Hh,{size:15})]})]})]})]}),l&&i.jsx("div",{className:"modal-overlay",onClick:()=>a(!1),children:i.jsxs("div",{className:"modal-content",onClick:w=>w.stopPropagation(),children:[i.jsxs("div",{className:"modal-header",children:[i.jsxs("div",{className:"modal-header-left",children:[i.jsx("div",{className:"company-avatar",style:{backgroundColor:e.companyColor||"#6366f1"},children:e.company.substring(0,2).toUpperCase()}),i.jsxs("div",{children:[i.jsx("h2",{className:"modal-job-title",children:e.title}),i.jsxs("p",{className:"modal-company-name",children:[e.company," • ",e.location]})]})]}),i.jsx("button",{type:"button",className:"modal-close-btn",onClick:()=>a(!1),children:i.jsx($s,{size:20})})]}),i.jsxs("div",{className:"modal-body-scroll",children:[i.jsxs("div",{className:"modal-match-summary glass-card",children:[i.jsxs("div",{className:"modal-match-score-row",children:[i.jsx("span",{className:"modal-match-label",children:"Resume Match Score:"}),i.jsxs("span",{className:`badge ${h}`,style:{fontSize:"0.85rem",padding:"0.35rem 0.75rem"},children:[c,"% • ",e.matchTier||"Match"]})]}),i.jsxs("p",{className:"modal-match-sub",children:["Calculated deterministically from ",u.length," overlapping technical competencies in your active resume."]})]}),i.jsxs("div",{className:"modal-section",children:[i.jsx("h4",{children:"Job Overview"}),i.jsx("p",{className:"modal-desc",children:e.description})]}),i.jsxs("div",{className:"modal-section",children:[i.jsx("h4",{children:"Compensation & Details"}),i.jsxs("div",{className:"modal-meta-chips",children:[i.jsxs("span",{className:"modal-chip",children:["💰 ",e.salary]}),i.jsxs("span",{className:"modal-chip",children:["📍 ",e.location]}),i.jsxs("span",{className:"modal-chip",children:["💼 ",e.type]}),i.jsxs("span",{className:"modal-chip",children:["🌐 Verified Source: ",e.source]})]})]}),i.jsxs("div",{className:"modal-section",children:[i.jsxs("h4",{children:["Required Competencies (",e.requiredSkills.length,")"]}),i.jsx("div",{className:"skills-tag-wrap mt-2",children:e.requiredSkills.map(w=>{const S=u.includes(w);return i.jsxs("span",{className:`skill-tag ${S?"matched":"missing"}`,children:[S?"✓ ":"✕ "," ",w]},w)})})]}),e.preferredSkills&&e.preferredSkills.length>0&&i.jsxs("div",{className:"modal-section",children:[i.jsxs("h4",{children:["Preferred / Bonus Skills (",e.preferredSkills.length,")"]}),i.jsx("div",{className:"skills-tag-wrap mt-2",children:e.preferredSkills.map(w=>{const S=u.includes(w);return i.jsxs("span",{className:`skill-tag ${S?"matched":"recommended"}`,children:[S?"✓ ":"+ "," ",w]},w)})})]}),i.jsxs("div",{className:"modal-tips-box",children:[i.jsx("h5",{children:"💡 External Application Destination:"}),i.jsxs("p",{children:["Clicking below opens live search results for ",i.jsxs("strong",{children:['"',e.title,'"']})," on ",i.jsx("strong",{children:e.source})," in a new browser tab."]})]})]}),i.jsxs("div",{className:"modal-footer",children:[i.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:v,children:[i.jsx(lg,{size:14}),i.jsx("span",{children:s?"Link Copied!":"Share Destination"})]}),i.jsxs("a",{href:e.applyUrl,target:"_blank",rel:"noopener noreferrer",className:"btn btn-primary",children:[i.jsxs("span",{children:["Proceed to ",e.source," Application ↗"]}),i.jsx(Xh,{size:16})]})]})]})}),i.jsx("style",{children:`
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
      `})]})}function kg(){const[e,t]=Dh(),r=e.get("search")||"",{analysisResult:n,userSkills:l,savedJobs:a}=ur(),[s,o]=N.useState([]),[c,u]=N.useState(!0),[m,h]=N.useState(r),[v,w]=N.useState("all"),[S,j]=N.useState("all"),[k,p]=N.useState("all"),[d,f]=N.useState(0),[x,b]=N.useState(!1),E=[{id:"all",label:"All Openings"},{id:"frontend",label:"Frontend"},{id:"backend",label:"Backend"},{id:"fullstack",label:"Full Stack"},{id:"python",label:"Python"},{id:"java",label:"Java"},{id:"data-ai",label:"Data & AI"},{id:"qa",label:"QA & Testing"},{id:"devops",label:"DevOps"}];N.useEffect(()=>{let T=!0;async function pe(){u(!0);const ot=await xg.getRecommendedJobs(l,{searchQuery:m,roleCategory:v,location:S,source:k,minMatch:d});if(!T)return;let Qe=ot;x&&(Qe=Qe.filter(Vt=>a.includes(Vt.id))),o(Qe),u(!1)}return pe(),()=>{T=!1}},[l,m,v,S,k,d,x,a]);const P=T=>{T.preventDefault(),t(m?{search:m}:{})},L=()=>{h(""),w("all"),j("all"),p("all"),f(0),b(!1),t({})},Q=s.filter(T=>T.matchPercentage>=70).length;return i.jsxs("div",{className:"page-wrapper container",children:[i.jsxs("div",{className:"jobs-header-section",children:[i.jsxs("div",{className:"jobs-header-left",children:[i.jsxs("span",{className:"badge badge-emerald mb-2",children:[i.jsx(Le,{size:14})," AI Skill-Match Engine Active"]}),i.jsxs("h1",{className:"section-title",children:[i.jsx($r,{className:"text-indigo",size:28}),"Recommended Jobs"]}),i.jsxs("p",{className:"section-desc",children:["Showing ",i.jsxs("strong",{children:[s.length," tailored opportunities"]})," ranked by overlapping skill math against your ",l.length," extracted competencies."]})]}),i.jsxs("div",{className:"active-profile-card glass-card",children:[i.jsx("span",{className:"profile-active-label",children:"Active Candidate Profile:"}),i.jsxs("span",{className:"profile-active-name",children:[(n==null?void 0:n.candidateName)||"Active Resume"," (",(n==null?void 0:n.detectedRole)||"Software Profile",")"]}),i.jsxs("div",{className:"profile-active-meta",children:[i.jsxs("span",{className:"badge badge-indigo",children:[l.length," Verified Skills"]}),i.jsxs("span",{className:"badge badge-emerald",children:[Q," Strong Matches (70%+)"]})]})]})]}),i.jsx("div",{className:"role-categories-bar",children:E.map(T=>i.jsx("button",{type:"button",className:`role-cat-chip ${v===T.id?"active":""}`,onClick:()=>w(T.id),children:i.jsx("span",{children:T.label})},T.id))}),i.jsxs("div",{className:"filter-controls-card glass-card",children:[i.jsxs("form",{onSubmit:P,className:"search-form-row",children:[i.jsxs("div",{className:"search-input-wrap",children:[i.jsx(Gd,{size:18,className:"search-icon"}),i.jsx("input",{type:"text",placeholder:"Search by job title (e.g. Python, Frontend, Java), company, or skill...",value:m,onChange:T=>h(T.target.value),className:"search-input"}),m&&i.jsx("button",{type:"button",className:"search-clear-btn",onClick:()=>{h(""),t({})},children:"✕"})]}),i.jsx("button",{type:"submit",className:"btn btn-primary",children:i.jsx("span",{children:"Search"})})]}),i.jsxs("div",{className:"filter-dropdowns-row",children:[i.jsxs("div",{className:"filter-group",children:[i.jsx("label",{className:"filter-label",children:"Match Quality Filter"}),i.jsxs("select",{value:d,onChange:T=>f(Number(T.target.value)),className:"filter-select",children:[i.jsx("option",{value:"0",children:"All Match Tiers (Show All)"}),i.jsx("option",{value:"80",children:"Top Match (80%+)"}),i.jsx("option",{value:"65",children:"Great Fit (65%+)"}),i.jsx("option",{value:"50",children:"Potential Fit (50%+)"})]})]}),i.jsxs("div",{className:"filter-group",children:[i.jsx("label",{className:"filter-label",children:"Location / Work Mode"}),i.jsxs("select",{value:S,onChange:T=>j(T.target.value),className:"filter-select",children:[i.jsx("option",{value:"all",children:"All Locations"}),i.jsx("option",{value:"remote",children:"Remote Only"}),i.jsx("option",{value:"San Francisco",children:"San Francisco, CA"}),i.jsx("option",{value:"New York",children:"New York, NY"}),i.jsx("option",{value:"Austin",children:"Austin, TX"}),i.jsx("option",{value:"Seattle",children:"Seattle, WA"}),i.jsx("option",{value:"Boston",children:"Boston, MA"}),i.jsx("option",{value:"Chicago",children:"Chicago, IL"})]})]}),i.jsxs("div",{className:"filter-group",children:[i.jsx("label",{className:"filter-label",children:"Job Source Portal"}),i.jsxs("select",{value:k,onChange:T=>p(T.target.value),className:"filter-select",children:[i.jsx("option",{value:"all",children:"All Verified Portals"}),i.jsx("option",{value:"LinkedIn",children:"LinkedIn"}),i.jsx("option",{value:"Indeed",children:"Indeed"}),i.jsx("option",{value:"Wellfound",children:"Wellfound"})]})]}),i.jsxs("div",{className:"filter-group filter-toggle-group",children:[i.jsx("label",{className:"filter-label",children:"Bookmarks"}),i.jsxs("button",{type:"button",className:`filter-toggle-btn ${x?"active":""}`,onClick:()=>b(!x),children:[i.jsx(Wd,{size:14,fill:x?"currentColor":"none"}),i.jsxs("span",{children:["Saved (",a.length,")"]})]})]}),i.jsxs("button",{type:"button",className:"filter-reset-btn",onClick:L,title:"Reset all filters",children:[i.jsx(ng,{size:14}),i.jsx("span",{children:"Reset"})]})]})]}),i.jsxs("div",{className:"results-count-bar",children:[i.jsxs("span",{className:"results-text",children:["Showing ",i.jsx("strong",{children:s.length})," matching positions (Ranked by Skill Match %)"]}),i.jsxs("div",{className:"results-sort-wrap",children:[i.jsx(Qd,{size:14,className:"text-emerald"}),i.jsx("span",{className:"text-xs text-secondary",children:'All "Apply" buttons direct to live search destinations'})]})]}),c?i.jsxs("div",{className:"jobs-loading-wrap glass-card",children:[i.jsx("div",{className:"spinner-indigo"}),i.jsx("p",{className:"text-secondary text-sm",children:"Computing skill match intersections across open positions..."})]}):s.length>0?i.jsx("div",{className:"jobs-grid",children:s.map(T=>i.jsx(wg,{job:T},T.id))}):i.jsxs("div",{className:"no-jobs-card glass-card text-center",children:[i.jsx(Fs,{size:40,className:"text-amber mx-auto mb-3"}),i.jsx("h3",{className:"text-white text-xl font-bold mb-2",children:"No Jobs Match Your Current Filters"}),i.jsx("p",{className:"text-secondary mb-4",children:"Try switching role category tabs, clearing search keywords, or resetting your filter criteria."}),i.jsx("button",{onClick:L,className:"btn btn-primary",children:i.jsx("span",{children:"Show All 16+ Jobs"})})]}),i.jsx("style",{children:`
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
      `})]})}function Sg(){const{analysisResult:e,completedTasks:t,toggleTask:r}=ur(),[n,l]=N.useState(!1);if(!e)return i.jsx("div",{className:"page-wrapper container text-center",children:i.jsxs("div",{className:"glass-card p-5 max-w-lg mx-auto",children:[i.jsx(Ui,{className:"text-indigo mx-auto mb-3",size:40}),i.jsx("h2",{className:"text-white text-xl font-bold mb-2",children:"No Analysis Profile Available"}),i.jsx("p",{className:"text-secondary mb-4",children:"Please upload or analyze a resume to generate your personalized career insights."}),i.jsx(de,{to:"/upload",className:"btn btn-primary",children:i.jsx("span",{children:"Upload Resume"})})]})});const{candidateName:a,detectedRole:s,atsScore:o,existingSkills:c=[],recommendedSkills:u=[],suitableJobRoles:m=[],improvementSuggestions:h=[]}=e,v=Math.max(1,h.length),w=t.length,S=w/v,j=Math.min(99,Math.round(o+(100-o)*S*.8)),k=[{role:m[0]||"Senior Engineer",salaryRange:"$145,000 - $185,000 / yr",demandLevel:"Very High (+24% YoY)",difficulty:"Moderate",keyGaps:u.slice(0,2),timeframe:"3 - 6 Months"},{role:m[1]||"Technical Lead / Architect",salaryRange:"$170,000 - $220,000 / yr",demandLevel:"High (+18% YoY)",difficulty:"Advanced",keyGaps:u.slice(1,4),timeframe:"6 - 12 Months"},{role:m[2]||"Engineering / Product Manager",salaryRange:"$160,000 - $210,000 / yr",demandLevel:"High (+15% YoY)",difficulty:"Leadership Focus",keyGaps:["Cross-functional Alignment","Roadmapping","Agile Governance"],timeframe:"6 - 18 Months"}],p=u.slice(0,4).map((f,x)=>({skill:f,level:x===0?"Essential":x===1?"High Impact":"Differentiating",hours:15+x*10,topics:["Core Architecture","Production Patterns","Hands-on Portfolio Project"],linkName:`Master ${f} for ${s}`})),d=()=>{const f=`CAREER SYNC AI - CAREER INSIGHTS REPORT
=======================================
Candidate: ${a}
Detected Role: ${s}
Current ATS Score: ${o}/100
Projected ATS Score: ${j}/100

EXISTING SKILLS:
${c.join(", ")}

RECOMMENDED HIGH-IMPACT SKILLS TO LEARN:
${u.join(", ")}

TARGET CAREER PATHS:
${k.map(P=>`- ${P.role}: ${P.salaryRange} (${P.demandLevel})`).join(`
`)}

ACTIONABLE IMPROVEMENT CHECKLIST:
${h.map(P=>`[${t.includes(P.id)?"X":" "}] ${P.title}: ${P.description}`).join(`
`)}
`,x=new Blob([f],{type:"text/plain;charset=utf-8"}),b=URL.createObjectURL(x),E=document.createElement("a");E.href=b,E.download=`${a.replace(/\s+/g,"_")}_Career_Sync_Report.txt`,E.click(),URL.revokeObjectURL(b),l(!0),setTimeout(()=>l(!1),2500)};return i.jsxs("div",{className:"page-wrapper container",children:[i.jsxs("div",{className:"insights-header-section",children:[i.jsxs("div",{children:[i.jsxs("span",{className:"badge badge-cyan mb-2",children:[i.jsx(Ui,{size:14})," Strategic Career Trajectory"]}),i.jsx("h1",{className:"section-title",children:"Career Insights & Growth Roadmap"}),i.jsx("p",{className:"section-desc",children:"Data-backed career paths, salary benchmarks, and targeted skill acquisition to propel your career forward."})]}),i.jsxs("button",{onClick:d,className:"btn btn-secondary btn-sm",children:[n?i.jsx(Ds,{size:16,className:"text-emerald"}):i.jsx(qh,{size:16}),i.jsx("span",{children:n?"Report Downloaded":"Export Career Plan"})]})]}),i.jsxs("div",{className:"score-projection-card glass-card mb-4",children:[i.jsxs("div",{className:"projection-left",children:[i.jsxs("div",{className:"projection-scores-row",children:[i.jsxs("div",{className:"score-box",children:[i.jsx("span",{className:"score-type",children:"Current ATS Score"}),i.jsx("span",{className:"score-digit current",children:o})]}),i.jsx("div",{className:"projection-arrow",children:i.jsx(ar,{size:22})}),i.jsxs("div",{className:"score-box",children:[i.jsx("span",{className:"score-type",children:"Projected Potential"}),i.jsx("span",{className:"score-digit projected",children:j})]})]}),i.jsxs("p",{className:"projection-note",children:["Completing your ",i.jsxs("strong",{children:[h.length," action items"]})," will elevate your resume from the ",i.jsxs("strong",{children:[o,"th"]})," to the ",i.jsxs("strong",{children:[j,"th"]})," percentile of applicant pools."]})]}),i.jsxs("div",{className:"projection-right",children:[i.jsxs("div",{className:"tasks-progress-header",children:[i.jsx("span",{className:"tasks-progress-label",children:"Action Checklist Progress"}),i.jsxs("span",{className:"tasks-progress-val",children:[w," / ",v," Completed"]})]}),i.jsx("div",{className:"tasks-track",children:i.jsx("div",{className:"tasks-fill",style:{width:`${w/v*100}%`}})}),i.jsx(de,{to:"/analysis",className:"btn btn-outline btn-sm mt-3",children:i.jsx("span",{children:"Update Checklist in Analysis"})})]})]}),i.jsxs("div",{className:"section-header-clean mb-3",children:[i.jsxs("h2",{className:"text-xl text-white font-bold flex items-center gap-2",children:[i.jsx(Kd,{className:"text-indigo",size:22}),"Recommended Next-Level Career Roles"]}),i.jsx("p",{className:"text-secondary text-sm",children:"High-probability career paths that leverage your current skill set with minimal upskilling requirements."})]}),i.jsx("div",{className:"grid-3 mb-4",children:k.map((f,x)=>i.jsxs("div",{className:"career-path-card glass-card",children:[i.jsxs("div",{className:"path-header",children:[i.jsxs("span",{className:"badge badge-indigo",children:["Path 0",x+1]}),i.jsx("span",{className:"badge badge-emerald",children:f.demandLevel})]}),i.jsx("h3",{className:"path-role-name",children:f.role}),i.jsxs("div",{className:"path-metrics-list",children:[i.jsxs("div",{className:"path-metric-row",children:[i.jsx(Hd,{size:15,className:"text-emerald"}),i.jsx("span",{children:i.jsx("strong",{children:f.salaryRange})})]}),i.jsxs("div",{className:"path-metric-row",children:[i.jsx(Vd,{size:15,className:"text-cyan"}),i.jsxs("span",{children:["Transition Timeframe: ",i.jsx("strong",{children:f.timeframe})]})]}),i.jsxs("div",{className:"path-metric-row",children:[i.jsx(Os,{size:15,className:"text-amber"}),i.jsxs("span",{children:["Skill Difficulty: ",i.jsx("strong",{children:f.difficulty})]})]})]}),i.jsxs("div",{className:"path-gaps-box",children:[i.jsx("span",{className:"gaps-label",children:"Key Competency Gaps to Bridge:"}),i.jsx("div",{className:"skills-tag-wrap mt-1",children:f.keyGaps.map(b=>i.jsxs("span",{className:"skill-tag recommended",children:["+ ",b]},b))})]}),i.jsxs(de,{to:`/jobs?search=${encodeURIComponent(f.role.split(" ")[0])}`,className:"btn btn-secondary btn-sm mt-auto",children:[i.jsxs("span",{children:["Explore ",f.role," Openings"]}),i.jsx(ar,{size:14})]})]},f.role))}),i.jsxs("div",{className:"glass-card p-4 mb-4",children:[i.jsx("div",{className:"roadmap-header",children:i.jsxs("div",{className:"roadmap-title-wrap",children:[i.jsx(Gh,{className:"text-cyan",size:22}),i.jsxs("div",{children:[i.jsx("h3",{children:"High-ROI Skills Acquisition Roadmap"}),i.jsxs("p",{className:"text-secondary text-sm",children:["Targeted technical proficiencies that maximize candidate interview callback rates for ",s," positions."]})]})]})}),i.jsx("div",{className:"roadmap-timeline",children:p.map((f,x)=>i.jsxs("div",{className:"roadmap-step-card glass-card",children:[i.jsxs("div",{className:"roadmap-step-left",children:[i.jsxs("div",{className:"roadmap-step-num",children:["Step ",x+1]}),i.jsx("h4",{className:"roadmap-skill-title",children:f.skill}),i.jsx("span",{className:"badge badge-cyan",children:f.level})]}),i.jsx("div",{className:"roadmap-step-details",children:i.jsxs("div",{className:"roadmap-topics-list",children:[i.jsx("span",{className:"topics-heading",children:"Core Milestones:"}),i.jsx("div",{className:"topics-pills",children:f.topics.map(b=>i.jsxs("span",{className:"topic-pill",children:["• ",b]},b))})]})}),i.jsxs("div",{className:"roadmap-step-right",children:[i.jsxs("span",{className:"roadmap-hours",children:["~",f.hours," hrs study"]}),i.jsx("span",{className:"badge badge-emerald",children:"High Job Demand"})]})]},f.skill))})]}),i.jsx("style",{children:`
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
      `})]})}function jg(){const{pathname:e}=cr();return N.useEffect(()=>{window.scrollTo({top:0,left:0,behavior:"smooth"})},[e]),null}function Ng(){return i.jsx(Uh,{children:i.jsxs(Th,{children:[i.jsx(jg,{}),i.jsx(og,{}),i.jsx("main",{style:{flex:1},children:i.jsxs(jh,{children:[i.jsx(Jt,{path:"/",element:i.jsx(fc,{})}),i.jsx(Jt,{path:"/upload",element:i.jsx(fg,{})}),i.jsx(Jt,{path:"/analysis",element:i.jsx(gg,{})}),i.jsx(Jt,{path:"/jobs",element:i.jsx(kg,{})}),i.jsx(Jt,{path:"/insights",element:i.jsx(Sg,{})}),i.jsx(Jt,{path:"*",element:i.jsx(fc,{})})]})}),i.jsx(cg,{})]})})}Ba.createRoot(document.getElementById("root")).render(i.jsx(bc.StrictMode,{children:i.jsx(Ng,{})}));
