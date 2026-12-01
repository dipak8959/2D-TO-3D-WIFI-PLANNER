(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=n(a);fetch(a.href,l)}})();function Vx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Pu={exports:{}},Bo={},Du={exports:{}},kt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em;function jx(){if(em)return kt;em=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),d=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.iterator;function _(A){return A===null||typeof A!="object"?null:(A=g&&A[g]||A["@@iterator"],typeof A=="function"?A:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function y(A,Y,xe){this.props=A,this.context=Y,this.refs=w,this.updater=xe||S}y.prototype.isReactComponent={},y.prototype.setState=function(A,Y){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,Y,"setState")},y.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function M(){}M.prototype=y.prototype;function N(A,Y,xe){this.props=A,this.context=Y,this.refs=w,this.updater=xe||S}var k=N.prototype=new M;k.constructor=N,E(k,y.prototype),k.isPureReactComponent=!0;var D=Array.isArray,ne=Object.prototype.hasOwnProperty,B={current:null},H={key:!0,ref:!0,__self:!0,__source:!0};function $(A,Y,xe){var z,K={},ce=null,le=null;if(Y!=null)for(z in Y.ref!==void 0&&(le=Y.ref),Y.key!==void 0&&(ce=""+Y.key),Y)ne.call(Y,z)&&!H.hasOwnProperty(z)&&(K[z]=Y[z]);var Se=arguments.length-2;if(Se===1)K.children=xe;else if(1<Se){for(var Ae=Array(Se),We=0;We<Se;We++)Ae[We]=arguments[We+2];K.children=Ae}if(A&&A.defaultProps)for(z in Se=A.defaultProps,Se)K[z]===void 0&&(K[z]=Se[z]);return{$$typeof:s,type:A,key:ce,ref:le,props:K,_owner:B.current}}function P(A,Y){return{$$typeof:s,type:A.type,key:Y,ref:A.ref,props:A.props,_owner:A._owner}}function C(A){return typeof A=="object"&&A!==null&&A.$$typeof===s}function X(A){var Y={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(xe){return Y[xe]})}var Q=/\/+/g;function j(A,Y){return typeof A=="object"&&A!==null&&A.key!=null?X(""+A.key):Y.toString(36)}function q(A,Y,xe,z,K){var ce=typeof A;(ce==="undefined"||ce==="boolean")&&(A=null);var le=!1;if(A===null)le=!0;else switch(ce){case"string":case"number":le=!0;break;case"object":switch(A.$$typeof){case s:case e:le=!0}}if(le)return le=A,K=K(le),A=z===""?"."+j(le,0):z,D(K)?(xe="",A!=null&&(xe=A.replace(Q,"$&/")+"/"),q(K,Y,xe,"",function(We){return We})):K!=null&&(C(K)&&(K=P(K,xe+(!K.key||le&&le.key===K.key?"":(""+K.key).replace(Q,"$&/")+"/")+A)),Y.push(K)),1;if(le=0,z=z===""?".":z+":",D(A))for(var Se=0;Se<A.length;Se++){ce=A[Se];var Ae=z+j(ce,Se);le+=q(ce,Y,xe,Ae,K)}else if(Ae=_(A),typeof Ae=="function")for(A=Ae.call(A),Se=0;!(ce=A.next()).done;)ce=ce.value,Ae=z+j(ce,Se++),le+=q(ce,Y,xe,Ae,K);else if(ce==="object")throw Y=String(A),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.");return le}function re(A,Y,xe){if(A==null)return A;var z=[],K=0;return q(A,z,"","",function(ce){return Y.call(xe,ce,K++)}),z}function Z(A){if(A._status===-1){var Y=A._result;Y=Y(),Y.then(function(xe){(A._status===0||A._status===-1)&&(A._status=1,A._result=xe)},function(xe){(A._status===0||A._status===-1)&&(A._status=2,A._result=xe)}),A._status===-1&&(A._status=0,A._result=Y)}if(A._status===1)return A._result.default;throw A._result}var U={current:null},I={transition:null},F={ReactCurrentDispatcher:U,ReactCurrentBatchConfig:I,ReactCurrentOwner:B};function O(){throw Error("act(...) is not supported in production builds of React.")}return kt.Children={map:re,forEach:function(A,Y,xe){re(A,function(){Y.apply(this,arguments)},xe)},count:function(A){var Y=0;return re(A,function(){Y++}),Y},toArray:function(A){return re(A,function(Y){return Y})||[]},only:function(A){if(!C(A))throw Error("React.Children.only expected to receive a single React element child.");return A}},kt.Component=y,kt.Fragment=n,kt.Profiler=a,kt.PureComponent=N,kt.StrictMode=r,kt.Suspense=p,kt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=F,kt.act=O,kt.cloneElement=function(A,Y,xe){if(A==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+A+".");var z=E({},A.props),K=A.key,ce=A.ref,le=A._owner;if(Y!=null){if(Y.ref!==void 0&&(ce=Y.ref,le=B.current),Y.key!==void 0&&(K=""+Y.key),A.type&&A.type.defaultProps)var Se=A.type.defaultProps;for(Ae in Y)ne.call(Y,Ae)&&!H.hasOwnProperty(Ae)&&(z[Ae]=Y[Ae]===void 0&&Se!==void 0?Se[Ae]:Y[Ae])}var Ae=arguments.length-2;if(Ae===1)z.children=xe;else if(1<Ae){Se=Array(Ae);for(var We=0;We<Ae;We++)Se[We]=arguments[We+2];z.children=Se}return{$$typeof:s,type:A.type,key:K,ref:ce,props:z,_owner:le}},kt.createContext=function(A){return A={$$typeof:d,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},A.Provider={$$typeof:l,_context:A},A.Consumer=A},kt.createElement=$,kt.createFactory=function(A){var Y=$.bind(null,A);return Y.type=A,Y},kt.createRef=function(){return{current:null}},kt.forwardRef=function(A){return{$$typeof:u,render:A}},kt.isValidElement=C,kt.lazy=function(A){return{$$typeof:v,_payload:{_status:-1,_result:A},_init:Z}},kt.memo=function(A,Y){return{$$typeof:m,type:A,compare:Y===void 0?null:Y}},kt.startTransition=function(A){var Y=I.transition;I.transition={};try{A()}finally{I.transition=Y}},kt.unstable_act=O,kt.useCallback=function(A,Y){return U.current.useCallback(A,Y)},kt.useContext=function(A){return U.current.useContext(A)},kt.useDebugValue=function(){},kt.useDeferredValue=function(A){return U.current.useDeferredValue(A)},kt.useEffect=function(A,Y){return U.current.useEffect(A,Y)},kt.useId=function(){return U.current.useId()},kt.useImperativeHandle=function(A,Y,xe){return U.current.useImperativeHandle(A,Y,xe)},kt.useInsertionEffect=function(A,Y){return U.current.useInsertionEffect(A,Y)},kt.useLayoutEffect=function(A,Y){return U.current.useLayoutEffect(A,Y)},kt.useMemo=function(A,Y){return U.current.useMemo(A,Y)},kt.useReducer=function(A,Y,xe){return U.current.useReducer(A,Y,xe)},kt.useRef=function(A){return U.current.useRef(A)},kt.useState=function(A){return U.current.useState(A)},kt.useSyncExternalStore=function(A,Y,xe){return U.current.useSyncExternalStore(A,Y,xe)},kt.useTransition=function(){return U.current.useTransition()},kt.version="18.3.1",kt}var tm;function hf(){return tm||(tm=1,Du.exports=jx()),Du.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function Gx(){if(nm)return Bo;nm=1;var s=hf(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function d(u,p,m){var v,g={},_=null,S=null;m!==void 0&&(_=""+m),p.key!==void 0&&(_=""+p.key),p.ref!==void 0&&(S=p.ref);for(v in p)r.call(p,v)&&!l.hasOwnProperty(v)&&(g[v]=p[v]);if(u&&u.defaultProps)for(v in p=u.defaultProps,p)g[v]===void 0&&(g[v]=p[v]);return{$$typeof:e,type:u,key:_,ref:S,props:g,_owner:a.current}}return Bo.Fragment=n,Bo.jsx=d,Bo.jsxs=d,Bo}var im;function Wx(){return im||(im=1,Pu.exports=Gx()),Pu.exports}var f=Wx(),Fe=hf();const Xx=Vx(Fe);var sl={},Lu={exports:{}},Zn={},Iu={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function $x(){return rm||(rm=1,(function(s){function e(I,F){var O=I.length;I.push(F);e:for(;0<O;){var A=O-1>>>1,Y=I[A];if(0<a(Y,F))I[A]=F,I[O]=Y,O=A;else break e}}function n(I){return I.length===0?null:I[0]}function r(I){if(I.length===0)return null;var F=I[0],O=I.pop();if(O!==F){I[0]=O;e:for(var A=0,Y=I.length,xe=Y>>>1;A<xe;){var z=2*(A+1)-1,K=I[z],ce=z+1,le=I[ce];if(0>a(K,O))ce<Y&&0>a(le,K)?(I[A]=le,I[ce]=O,A=ce):(I[A]=K,I[z]=O,A=z);else if(ce<Y&&0>a(le,O))I[A]=le,I[ce]=O,A=ce;else break e}}return F}function a(I,F){var O=I.sortIndex-F.sortIndex;return O!==0?O:I.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var d=Date,u=d.now();s.unstable_now=function(){return d.now()-u}}var p=[],m=[],v=1,g=null,_=3,S=!1,E=!1,w=!1,y=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(I){for(var F=n(m);F!==null;){if(F.callback===null)r(m);else if(F.startTime<=I)r(m),F.sortIndex=F.expirationTime,e(p,F);else break;F=n(m)}}function D(I){if(w=!1,k(I),!E)if(n(p)!==null)E=!0,Z(ne);else{var F=n(m);F!==null&&U(D,F.startTime-I)}}function ne(I,F){E=!1,w&&(w=!1,M($),$=-1),S=!0;var O=_;try{for(k(F),g=n(p);g!==null&&(!(g.expirationTime>F)||I&&!X());){var A=g.callback;if(typeof A=="function"){g.callback=null,_=g.priorityLevel;var Y=A(g.expirationTime<=F);F=s.unstable_now(),typeof Y=="function"?g.callback=Y:g===n(p)&&r(p),k(F)}else r(p);g=n(p)}if(g!==null)var xe=!0;else{var z=n(m);z!==null&&U(D,z.startTime-F),xe=!1}return xe}finally{g=null,_=O,S=!1}}var B=!1,H=null,$=-1,P=5,C=-1;function X(){return!(s.unstable_now()-C<P)}function Q(){if(H!==null){var I=s.unstable_now();C=I;var F=!0;try{F=H(!0,I)}finally{F?j():(B=!1,H=null)}}else B=!1}var j;if(typeof N=="function")j=function(){N(Q)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,re=q.port2;q.port1.onmessage=Q,j=function(){re.postMessage(null)}}else j=function(){y(Q,0)};function Z(I){H=I,B||(B=!0,j())}function U(I,F){$=y(function(){I(s.unstable_now())},F)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(I){I.callback=null},s.unstable_continueExecution=function(){E||S||(E=!0,Z(ne))},s.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<I?Math.floor(1e3/I):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(I){switch(_){case 1:case 2:case 3:var F=3;break;default:F=_}var O=_;_=F;try{return I()}finally{_=O}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(I,F){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var O=_;_=I;try{return F()}finally{_=O}},s.unstable_scheduleCallback=function(I,F,O){var A=s.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?A+O:A):O=A,I){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=O+Y,I={id:v++,callback:F,priorityLevel:I,startTime:O,expirationTime:Y,sortIndex:-1},O>A?(I.sortIndex=O,e(m,I),n(p)===null&&I===n(m)&&(w?(M($),$=-1):w=!0,U(D,O-A))):(I.sortIndex=Y,e(p,I),E||S||(E=!0,Z(ne))),I},s.unstable_shouldYield=X,s.unstable_wrapCallback=function(I){var F=_;return function(){var O=_;_=F;try{return I.apply(this,arguments)}finally{_=O}}}})(Nu)),Nu}var sm;function Yx(){return sm||(sm=1,Iu.exports=$x()),Iu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function qx(){if(om)return Zn;om=1;var s=hf(),e=Yx();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(a[t]=i,t=0;t<i.length;t++)r.add(i[t])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},g={};function _(t){return p.call(g,t)?!0:p.call(v,t)?!1:m.test(t)?g[t]=!0:(v[t]=!0,!1)}function S(t,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function E(t,i,o,c){if(i===null||typeof i>"u"||S(t,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,o,c,h,x,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=t,this.type=i,this.sanitizeURL=x,this.removeEmptyString=T}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){y[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];y[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){y[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){y[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){y[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){y[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){y[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){y[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){y[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var M=/[\-:]([a-z])/g;function N(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(M,N);y[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(M,N);y[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(M,N);y[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){y[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),y.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){y[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function k(t,i,o,c){var h=y.hasOwnProperty(i)?y[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,h,c)&&(o=null),c||h===null?_(i)&&(o===null?t.removeAttribute(i):t.setAttribute(i,""+o)):h.mustUseProperty?t[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?t.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?t.setAttributeNS(c,i,o):t.setAttribute(i,o))))}var D=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ne=Symbol.for("react.element"),B=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),X=Symbol.for("react.context"),Q=Symbol.for("react.forward_ref"),j=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),Z=Symbol.for("react.lazy"),U=Symbol.for("react.offscreen"),I=Symbol.iterator;function F(t){return t===null||typeof t!="object"?null:(t=I&&t[I]||t["@@iterator"],typeof t=="function"?t:null)}var O=Object.assign,A;function Y(t){if(A===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);A=i&&i[1]||""}return`
`+A+t}var xe=!1;function z(t,i){if(!t||xe)return"";xe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Me){var c=Me}Reflect.construct(t,[],i)}else{try{i.call()}catch(Me){c=Me}t.call(i.prototype)}else{try{throw Error()}catch(Me){c=Me}t()}}catch(Me){if(Me&&c&&typeof Me.stack=="string"){for(var h=Me.stack.split(`
`),x=c.stack.split(`
`),T=h.length-1,W=x.length-1;1<=T&&0<=W&&h[T]!==x[W];)W--;for(;1<=T&&0<=W;T--,W--)if(h[T]!==x[W]){if(T!==1||W!==1)do if(T--,W--,0>W||h[T]!==x[W]){var ee=`
`+h[T].replace(" at new "," at ");return t.displayName&&ee.includes("<anonymous>")&&(ee=ee.replace("<anonymous>",t.displayName)),ee}while(1<=T&&0<=W);break}}}finally{xe=!1,Error.prepareStackTrace=o}return(t=t?t.displayName||t.name:"")?Y(t):""}function K(t){switch(t.tag){case 5:return Y(t.type);case 16:return Y("Lazy");case 13:return Y("Suspense");case 19:return Y("SuspenseList");case 0:case 2:case 15:return t=z(t.type,!1),t;case 11:return t=z(t.type.render,!1),t;case 1:return t=z(t.type,!0),t;default:return""}}function ce(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case B:return"Portal";case P:return"Profiler";case $:return"StrictMode";case j:return"Suspense";case q:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case X:return(t.displayName||"Context")+".Consumer";case C:return(t._context.displayName||"Context")+".Provider";case Q:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case re:return i=t.displayName||null,i!==null?i:ce(t.type)||"Memo";case Z:i=t._payload,t=t._init;try{return ce(t(i))}catch{}}return null}function le(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ce(i);case 8:return i===$?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ae(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function We(t){var i=Ae(t)?"checked":"value",o=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),c=""+t[i];if(!t.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,x=o.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,x.call(this,T)}}),Object.defineProperty(t,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function ft(t){t._valueTracker||(t._valueTracker=We(t))}function gt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return t&&(c=Ae(t)?t.checked?"true":"false":t.value),t=c,t!==o?(i.setValue(t),!0):!1}function He(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function G(t,i){var o=i.checked;return O({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??t._wrapperState.initialChecked})}function Ve(t,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Se(i.value!=null?i.value:o),t._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ke(t,i){i=i.checked,i!=null&&k(t,"checked",i,!1)}function xt(t,i){Ke(t,i);var o=Se(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&t.value===""||t.value!=o)&&(t.value=""+o):t.value!==""+o&&(t.value=""+o);else if(c==="submit"||c==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?ae(t,i.type,o):i.hasOwnProperty("defaultValue")&&ae(t,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function qe(t,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,o||i===t.value||(t.value=i),t.defaultValue=i}o=t.name,o!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,o!==""&&(t.name=o)}function ae(t,i,o){(i!=="number"||He(t.ownerDocument)!==t)&&(o==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+o&&(t.defaultValue=""+o))}var Te=Array.isArray;function R(t,i,o,c){if(t=t.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<t.length;o++)h=i.hasOwnProperty("$"+t[o].value),t[o].selected!==h&&(t[o].selected=h),h&&c&&(t[o].defaultSelected=!0)}else{for(o=""+Se(o),i=null,h=0;h<t.length;h++){if(t[h].value===o){t[h].selected=!0,c&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function b(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return O({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function J(t,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(n(92));if(Te(o)){if(1<o.length)throw Error(n(93));o=o[0]}i=o}i==null&&(i=""),o=i}t._wrapperState={initialValue:Se(o)}}function fe(t,i){var o=Se(i.value),c=Se(i.defaultValue);o!=null&&(o=""+o,o!==t.value&&(t.value=o),i.defaultValue==null&&t.defaultValue!==o&&(t.defaultValue=o)),c!=null&&(t.defaultValue=""+c)}function Ee(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function he(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pe(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?he(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ce,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return t(i,o,c,h)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Ce=Ce||document.createElement("div"),Ce.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ce.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function lt(t,i){if(i){var o=t.firstChild;if(o&&o===t.lastChild&&o.nodeType===3){o.nodeValue=i;return}}t.textContent=i}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Je=["Webkit","ms","Moz","O"];Object.keys(Re).forEach(function(t){Je.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Re[i]=Re[t]})});function it(t,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Re.hasOwnProperty(t)&&Re[t]?(""+i).trim():i+"px"}function Xe(t,i){t=t.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=it(o,i[o],c);o==="float"&&(o="cssFloat"),c?t.setProperty(o,h):t[o]=h}}var Ne=O({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ot(t,i){if(i){if(Ne[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function Ye(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Et=null;function te(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Be=null,ve=null,we=null;function be(t){if(t=bo(t)){if(typeof Be!="function")throw Error(n(280));var i=t.stateNode;i&&(i=_a(i),Be(t.stateNode,t.type,i))}}function _e(t){ve?we?we.push(t):we=[t]:ve=t}function De(){if(ve){var t=ve,i=we;if(we=ve=null,be(t),i)for(t=0;t<i.length;t++)be(i[t])}}function bt(t,i){return t(i)}function Ct(){}var ht=!1;function tt(t,i,o){if(ht)return t(i,o);ht=!0;try{return bt(t,i,o)}finally{ht=!1,(ve!==null||we!==null)&&(Ct(),De())}}function Dt(t,i){var o=t.stateNode;if(o===null)return null;var c=_a(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(t=t.type,c=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!c;break e;default:t=!1}if(t)return null;if(o&&typeof o!="function")throw Error(n(231,i,typeof o));return o}var dn=!1;if(u)try{var jt={};Object.defineProperty(jt,"passive",{get:function(){dn=!0}}),window.addEventListener("test",jt,jt),window.removeEventListener("test",jt,jt)}catch{dn=!1}function Jt(t,i,o,c,h,x,T,W,ee){var Me=Array.prototype.slice.call(arguments,3);try{i.apply(o,Me)}catch(Ie){this.onError(Ie)}}var Yt=!1,en=null,Rn=!1,Xt=null,gn={onError:function(t){Yt=!0,en=t}};function qt(t,i,o,c,h,x,T,W,ee){Yt=!1,en=null,Jt.apply(gn,arguments)}function Sn(t,i,o,c,h,x,T,W,ee){if(qt.apply(this,arguments),Yt){if(Yt){var Me=en;Yt=!1,en=null}else throw Error(n(198));Rn||(Rn=!0,Xt=Me)}}function tn(t){var i=t,o=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(o=i.return),t=i.return;while(t)}return i.tag===3?o:null}function fn(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function hn(t){if(tn(t)!==t)throw Error(n(188))}function Ft(t){var i=t.alternate;if(!i){if(i=tn(t),i===null)throw Error(n(188));return i!==t?null:t}for(var o=t,c=i;;){var h=o.return;if(h===null)break;var x=h.alternate;if(x===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===x.child){for(x=h.child;x;){if(x===o)return hn(h),t;if(x===c)return hn(h),i;x=x.sibling}throw Error(n(188))}if(o.return!==c.return)o=h,c=x;else{for(var T=!1,W=h.child;W;){if(W===o){T=!0,o=h,c=x;break}if(W===c){T=!0,c=h,o=x;break}W=W.sibling}if(!T){for(W=x.child;W;){if(W===o){T=!0,o=x,c=h;break}if(W===c){T=!0,c=x,o=h;break}W=W.sibling}if(!T)throw Error(n(189))}}if(o.alternate!==c)throw Error(n(190))}if(o.tag!==3)throw Error(n(188));return o.stateNode.current===o?t:i}function L(t){return t=Ft(t),t!==null?se(t):null}function se(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=se(t);if(i!==null)return i;t=t.sibling}return null}var ye=e.unstable_scheduleCallback,ge=e.unstable_cancelCallback,oe=e.unstable_shouldYield,je=e.unstable_requestPaint,ze=e.unstable_now,ct=e.unstable_getCurrentPriorityLevel,rt=e.unstable_ImmediatePriority,Mt=e.unstable_UserBlockingPriority,St=e.unstable_NormalPriority,ut=e.unstable_LowPriority,Lt=e.unstable_IdlePriority,zt=null,It=null;function En(t){if(It&&typeof It.onCommitFiberRoot=="function")try{It.onCommitFiberRoot(zt,t,void 0,(t.current.flags&128)===128)}catch{}}var Tt=Math.clz32?Math.clz32:pe,pt=Math.log,V=Math.LN2;function pe(t){return t>>>=0,t===0?32:31-(pt(t)/V|0)|0}var ke=64,Ze=4194304;function nt(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Nt(t,i){var o=t.pendingLanes;if(o===0)return 0;var c=0,h=t.suspendedLanes,x=t.pingedLanes,T=o&268435455;if(T!==0){var W=T&~h;W!==0?c=nt(W):(x&=T,x!==0&&(c=nt(x)))}else T=o&~h,T!==0?c=nt(T):x!==0&&(c=nt(x));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,x=i&-i,h>=x||h===16&&(x&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=c;0<i;)o=31-Tt(i),h=1<<o,c|=t[o],i&=~h;return c}function $e(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function At(t,i){for(var o=t.suspendedLanes,c=t.pingedLanes,h=t.expirationTimes,x=t.pendingLanes;0<x;){var T=31-Tt(x),W=1<<T,ee=h[T];ee===-1?((W&o)===0||(W&c)!==0)&&(h[T]=$e(W,i)):ee<=i&&(t.expiredLanes|=W),x&=~W}}function cn(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Kt(){var t=ke;return ke<<=1,(ke&4194240)===0&&(ke=64),t}function Hn(t){for(var i=[],o=0;31>o;o++)i.push(t);return i}function In(t,i,o){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-Tt(i),t[i]=o}function ra(t,i){var o=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var c=t.eventTimes;for(t=t.expirationTimes;0<o;){var h=31-Tt(o),x=1<<h;i[h]=0,c[h]=-1,t[h]=-1,o&=~x}}function Jl(t,i){var o=t.entangledLanes|=i;for(t=t.entanglements;o;){var c=31-Tt(o),h=1<<c;h&i|t[c]&i&&(t[c]|=i),o&=~h}}var Gt=0;function Lf(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var If,ec,Nf,kf,Uf,tc=!1,sa=[],ir=null,rr=null,sr=null,lo=new Map,co=new Map,or=[],u0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ff(t,i){switch(t){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":lo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":co.delete(i.pointerId)}}function uo(t,i,o,c,h,x){return t===null||t.nativeEvent!==x?(t={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:x,targetContainers:[h]},i!==null&&(i=bo(i),i!==null&&ec(i)),t):(t.eventSystemFlags|=c,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function d0(t,i,o,c,h){switch(i){case"focusin":return ir=uo(ir,t,i,o,c,h),!0;case"dragenter":return rr=uo(rr,t,i,o,c,h),!0;case"mouseover":return sr=uo(sr,t,i,o,c,h),!0;case"pointerover":var x=h.pointerId;return lo.set(x,uo(lo.get(x)||null,t,i,o,c,h)),!0;case"gotpointercapture":return x=h.pointerId,co.set(x,uo(co.get(x)||null,t,i,o,c,h)),!0}return!1}function zf(t){var i=Nr(t.target);if(i!==null){var o=tn(i);if(o!==null){if(i=o.tag,i===13){if(i=fn(o),i!==null){t.blockedOn=i,Uf(t.priority,function(){Nf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){t.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}t.blockedOn=null}function oa(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var o=ic(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(o===null){o=t.nativeEvent;var c=new o.constructor(o.type,o);Et=c,o.target.dispatchEvent(c),Et=null}else return i=bo(o),i!==null&&ec(i),t.blockedOn=o,!1;i.shift()}return!0}function Of(t,i,o){oa(t)&&o.delete(i)}function f0(){tc=!1,ir!==null&&oa(ir)&&(ir=null),rr!==null&&oa(rr)&&(rr=null),sr!==null&&oa(sr)&&(sr=null),lo.forEach(Of),co.forEach(Of)}function fo(t,i){t.blockedOn===i&&(t.blockedOn=null,tc||(tc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,f0)))}function ho(t){function i(h){return fo(h,t)}if(0<sa.length){fo(sa[0],t);for(var o=1;o<sa.length;o++){var c=sa[o];c.blockedOn===t&&(c.blockedOn=null)}}for(ir!==null&&fo(ir,t),rr!==null&&fo(rr,t),sr!==null&&fo(sr,t),lo.forEach(i),co.forEach(i),o=0;o<or.length;o++)c=or[o],c.blockedOn===t&&(c.blockedOn=null);for(;0<or.length&&(o=or[0],o.blockedOn===null);)zf(o),o.blockedOn===null&&or.shift()}var ls=D.ReactCurrentBatchConfig,aa=!0;function h0(t,i,o,c){var h=Gt,x=ls.transition;ls.transition=null;try{Gt=1,nc(t,i,o,c)}finally{Gt=h,ls.transition=x}}function p0(t,i,o,c){var h=Gt,x=ls.transition;ls.transition=null;try{Gt=4,nc(t,i,o,c)}finally{Gt=h,ls.transition=x}}function nc(t,i,o,c){if(aa){var h=ic(t,i,o,c);if(h===null)_c(t,i,c,la,o),Ff(t,c);else if(d0(h,t,i,o,c))c.stopPropagation();else if(Ff(t,c),i&4&&-1<u0.indexOf(t)){for(;h!==null;){var x=bo(h);if(x!==null&&If(x),x=ic(t,i,o,c),x===null&&_c(t,i,c,la,o),x===h)break;h=x}h!==null&&c.stopPropagation()}else _c(t,i,c,null,o)}}var la=null;function ic(t,i,o,c){if(la=null,t=te(c),t=Nr(t),t!==null)if(i=tn(t),i===null)t=null;else if(o=i.tag,o===13){if(t=fn(i),t!==null)return t;t=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return la=t,null}function Bf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ct()){case rt:return 1;case Mt:return 4;case St:case ut:return 16;case Lt:return 536870912;default:return 16}default:return 16}}var ar=null,rc=null,ca=null;function Hf(){if(ca)return ca;var t,i=rc,o=i.length,c,h="value"in ar?ar.value:ar.textContent,x=h.length;for(t=0;t<o&&i[t]===h[t];t++);var T=o-t;for(c=1;c<=T&&i[o-c]===h[x-c];c++);return ca=h.slice(t,1<c?1-c:void 0)}function ua(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function da(){return!0}function Vf(){return!1}function ni(t){function i(o,c,h,x,T){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=x,this.target=T,this.currentTarget=null;for(var W in t)t.hasOwnProperty(W)&&(o=t[W],this[W]=o?o(x):x[W]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?da:Vf,this.isPropagationStopped=Vf,this}return O(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=da)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=da)},persist:function(){},isPersistent:da}),i}var cs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sc=ni(cs),po=O({},cs,{view:0,detail:0}),m0=ni(po),oc,ac,mo,fa=O({},po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==mo&&(mo&&t.type==="mousemove"?(oc=t.screenX-mo.screenX,ac=t.screenY-mo.screenY):ac=oc=0,mo=t),oc)},movementY:function(t){return"movementY"in t?t.movementY:ac}}),jf=ni(fa),g0=O({},fa,{dataTransfer:0}),x0=ni(g0),v0=O({},po,{relatedTarget:0}),lc=ni(v0),y0=O({},cs,{animationName:0,elapsedTime:0,pseudoElement:0}),_0=ni(y0),M0=O({},cs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),S0=ni(M0),E0=O({},cs,{data:0}),Gf=ni(E0),w0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},b0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},T0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function A0(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=T0[t])?!!i[t]:!1}function cc(){return A0}var C0=O({},po,{key:function(t){if(t.key){var i=w0[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=ua(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?b0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cc,charCode:function(t){return t.type==="keypress"?ua(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ua(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),R0=ni(C0),P0=O({},fa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wf=ni(P0),D0=O({},po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cc}),L0=ni(D0),I0=O({},cs,{propertyName:0,elapsedTime:0,pseudoElement:0}),N0=ni(I0),k0=O({},fa,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),U0=ni(k0),F0=[9,13,27,32],uc=u&&"CompositionEvent"in window,go=null;u&&"documentMode"in document&&(go=document.documentMode);var z0=u&&"TextEvent"in window&&!go,Xf=u&&(!uc||go&&8<go&&11>=go),$f=" ",Yf=!1;function qf(t,i){switch(t){case"keyup":return F0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var us=!1;function O0(t,i){switch(t){case"compositionend":return Kf(i);case"keypress":return i.which!==32?null:(Yf=!0,$f);case"textInput":return t=i.data,t===$f&&Yf?null:t;default:return null}}function B0(t,i){if(us)return t==="compositionend"||!uc&&qf(t,i)?(t=Hf(),ca=rc=ar=null,us=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Xf&&i.locale!=="ko"?null:i.data;default:return null}}var H0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!H0[t.type]:i==="textarea"}function Qf(t,i,o,c){_e(c),i=xa(i,"onChange"),0<i.length&&(o=new sc("onChange","change",null,o,c),t.push({event:o,listeners:i}))}var xo=null,vo=null;function V0(t){gh(t,0)}function ha(t){var i=ms(t);if(gt(i))return t}function j0(t,i){if(t==="change")return i}var Jf=!1;if(u){var dc;if(u){var fc="oninput"in document;if(!fc){var eh=document.createElement("div");eh.setAttribute("oninput","return;"),fc=typeof eh.oninput=="function"}dc=fc}else dc=!1;Jf=dc&&(!document.documentMode||9<document.documentMode)}function th(){xo&&(xo.detachEvent("onpropertychange",nh),vo=xo=null)}function nh(t){if(t.propertyName==="value"&&ha(vo)){var i=[];Qf(i,vo,t,te(t)),tt(V0,i)}}function G0(t,i,o){t==="focusin"?(th(),xo=i,vo=o,xo.attachEvent("onpropertychange",nh)):t==="focusout"&&th()}function W0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ha(vo)}function X0(t,i){if(t==="click")return ha(i)}function $0(t,i){if(t==="input"||t==="change")return ha(i)}function Y0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var vi=typeof Object.is=="function"?Object.is:Y0;function yo(t,i){if(vi(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var o=Object.keys(t),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!p.call(i,h)||!vi(t[h],i[h]))return!1}return!0}function ih(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rh(t,i){var o=ih(t);t=0;for(var c;o;){if(o.nodeType===3){if(c=t+o.textContent.length,t<=i&&c>=i)return{node:o,offset:i-t};t=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=ih(o)}}function sh(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?sh(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function oh(){for(var t=window,i=He();i instanceof t.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)t=i.contentWindow;else break;i=He(t.document)}return i}function hc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function q0(t){var i=oh(),o=t.focusedElem,c=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&sh(o.ownerDocument.documentElement,o)){if(c!==null&&hc(o)){if(i=c.start,t=c.end,t===void 0&&(t=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(t,o.value.length);else if(t=(i=o.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var h=o.textContent.length,x=Math.min(c.start,h);c=c.end===void 0?x:Math.min(c.end,h),!t.extend&&x>c&&(h=c,c=x,x=h),h=rh(o,x);var T=rh(o,c);h&&T&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==T.node||t.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),t.removeAllRanges(),x>c?(t.addRange(i),t.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),t.addRange(i)))}}for(i=[],t=o;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)t=i[o],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var K0=u&&"documentMode"in document&&11>=document.documentMode,ds=null,pc=null,_o=null,mc=!1;function ah(t,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;mc||ds==null||ds!==He(c)||(c=ds,"selectionStart"in c&&hc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),_o&&yo(_o,c)||(_o=c,c=xa(pc,"onSelect"),0<c.length&&(i=new sc("onSelect","select",null,i,o),t.push({event:i,listeners:c}),i.target=ds)))}function pa(t,i){var o={};return o[t.toLowerCase()]=i.toLowerCase(),o["Webkit"+t]="webkit"+i,o["Moz"+t]="moz"+i,o}var fs={animationend:pa("Animation","AnimationEnd"),animationiteration:pa("Animation","AnimationIteration"),animationstart:pa("Animation","AnimationStart"),transitionend:pa("Transition","TransitionEnd")},gc={},lh={};u&&(lh=document.createElement("div").style,"AnimationEvent"in window||(delete fs.animationend.animation,delete fs.animationiteration.animation,delete fs.animationstart.animation),"TransitionEvent"in window||delete fs.transitionend.transition);function ma(t){if(gc[t])return gc[t];if(!fs[t])return t;var i=fs[t],o;for(o in i)if(i.hasOwnProperty(o)&&o in lh)return gc[t]=i[o];return t}var ch=ma("animationend"),uh=ma("animationiteration"),dh=ma("animationstart"),fh=ma("transitionend"),hh=new Map,ph="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(t,i){hh.set(t,i),l(i,[t])}for(var xc=0;xc<ph.length;xc++){var vc=ph[xc],Z0=vc.toLowerCase(),Q0=vc[0].toUpperCase()+vc.slice(1);lr(Z0,"on"+Q0)}lr(ch,"onAnimationEnd"),lr(uh,"onAnimationIteration"),lr(dh,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(fh,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),J0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mo));function mh(t,i,o){var c=t.type||"unknown-event";t.currentTarget=o,Sn(c,i,void 0,t),t.currentTarget=null}function gh(t,i){i=(i&4)!==0;for(var o=0;o<t.length;o++){var c=t[o],h=c.event;c=c.listeners;e:{var x=void 0;if(i)for(var T=c.length-1;0<=T;T--){var W=c[T],ee=W.instance,Me=W.currentTarget;if(W=W.listener,ee!==x&&h.isPropagationStopped())break e;mh(h,W,Me),x=ee}else for(T=0;T<c.length;T++){if(W=c[T],ee=W.instance,Me=W.currentTarget,W=W.listener,ee!==x&&h.isPropagationStopped())break e;mh(h,W,Me),x=ee}}}if(Rn)throw t=Xt,Rn=!1,Xt=null,t}function Zt(t,i){var o=i[Tc];o===void 0&&(o=i[Tc]=new Set);var c=t+"__bubble";o.has(c)||(xh(i,t,2,!1),o.add(c))}function yc(t,i,o){var c=0;i&&(c|=4),xh(o,t,c,i)}var ga="_reactListening"+Math.random().toString(36).slice(2);function So(t){if(!t[ga]){t[ga]=!0,r.forEach(function(o){o!=="selectionchange"&&(J0.has(o)||yc(o,!1,t),yc(o,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[ga]||(i[ga]=!0,yc("selectionchange",!1,i))}}function xh(t,i,o,c){switch(Bf(i)){case 1:var h=h0;break;case 4:h=p0;break;default:h=nc}o=h.bind(null,i,o,t),h=void 0,!dn||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?t.addEventListener(i,o,{capture:!0,passive:h}):t.addEventListener(i,o,!0):h!==void 0?t.addEventListener(i,o,{passive:h}):t.addEventListener(i,o,!1)}function _c(t,i,o,c,h){var x=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var W=c.stateNode.containerInfo;if(W===h||W.nodeType===8&&W.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var ee=T.tag;if((ee===3||ee===4)&&(ee=T.stateNode.containerInfo,ee===h||ee.nodeType===8&&ee.parentNode===h))return;T=T.return}for(;W!==null;){if(T=Nr(W),T===null)return;if(ee=T.tag,ee===5||ee===6){c=x=T;continue e}W=W.parentNode}}c=c.return}tt(function(){var Me=x,Ie=te(o),Oe=[];e:{var Le=hh.get(t);if(Le!==void 0){var et=sc,at=t;switch(t){case"keypress":if(ua(o)===0)break e;case"keydown":case"keyup":et=R0;break;case"focusin":at="focus",et=lc;break;case"focusout":at="blur",et=lc;break;case"beforeblur":case"afterblur":et=lc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=x0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=L0;break;case ch:case uh:case dh:et=_0;break;case fh:et=N0;break;case"scroll":et=m0;break;case"wheel":et=U0;break;case"copy":case"cut":case"paste":et=S0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Wf}var dt=(i&4)!==0,un=!dt&&t==="scroll",ue=dt?Le!==null?Le+"Capture":null:Le;dt=[];for(var ie=Me,me;ie!==null;){me=ie;var Ge=me.stateNode;if(me.tag===5&&Ge!==null&&(me=Ge,ue!==null&&(Ge=Dt(ie,ue),Ge!=null&&dt.push(Eo(ie,Ge,me)))),un)break;ie=ie.return}0<dt.length&&(Le=new et(Le,at,null,o,Ie),Oe.push({event:Le,listeners:dt}))}}if((i&7)===0){e:{if(Le=t==="mouseover"||t==="pointerover",et=t==="mouseout"||t==="pointerout",Le&&o!==Et&&(at=o.relatedTarget||o.fromElement)&&(Nr(at)||at[zi]))break e;if((et||Le)&&(Le=Ie.window===Ie?Ie:(Le=Ie.ownerDocument)?Le.defaultView||Le.parentWindow:window,et?(at=o.relatedTarget||o.toElement,et=Me,at=at?Nr(at):null,at!==null&&(un=tn(at),at!==un||at.tag!==5&&at.tag!==6)&&(at=null)):(et=null,at=Me),et!==at)){if(dt=jf,Ge="onMouseLeave",ue="onMouseEnter",ie="mouse",(t==="pointerout"||t==="pointerover")&&(dt=Wf,Ge="onPointerLeave",ue="onPointerEnter",ie="pointer"),un=et==null?Le:ms(et),me=at==null?Le:ms(at),Le=new dt(Ge,ie+"leave",et,o,Ie),Le.target=un,Le.relatedTarget=me,Ge=null,Nr(Ie)===Me&&(dt=new dt(ue,ie+"enter",at,o,Ie),dt.target=me,dt.relatedTarget=un,Ge=dt),un=Ge,et&&at)t:{for(dt=et,ue=at,ie=0,me=dt;me;me=hs(me))ie++;for(me=0,Ge=ue;Ge;Ge=hs(Ge))me++;for(;0<ie-me;)dt=hs(dt),ie--;for(;0<me-ie;)ue=hs(ue),me--;for(;ie--;){if(dt===ue||ue!==null&&dt===ue.alternate)break t;dt=hs(dt),ue=hs(ue)}dt=null}else dt=null;et!==null&&vh(Oe,Le,et,dt,!1),at!==null&&un!==null&&vh(Oe,un,at,dt,!0)}}e:{if(Le=Me?ms(Me):window,et=Le.nodeName&&Le.nodeName.toLowerCase(),et==="select"||et==="input"&&Le.type==="file")var mt=j0;else if(Zf(Le))if(Jf)mt=$0;else{mt=W0;var yt=G0}else(et=Le.nodeName)&&et.toLowerCase()==="input"&&(Le.type==="checkbox"||Le.type==="radio")&&(mt=X0);if(mt&&(mt=mt(t,Me))){Qf(Oe,mt,o,Ie);break e}yt&&yt(t,Le,Me),t==="focusout"&&(yt=Le._wrapperState)&&yt.controlled&&Le.type==="number"&&ae(Le,"number",Le.value)}switch(yt=Me?ms(Me):window,t){case"focusin":(Zf(yt)||yt.contentEditable==="true")&&(ds=yt,pc=Me,_o=null);break;case"focusout":_o=pc=ds=null;break;case"mousedown":mc=!0;break;case"contextmenu":case"mouseup":case"dragend":mc=!1,ah(Oe,o,Ie);break;case"selectionchange":if(K0)break;case"keydown":case"keyup":ah(Oe,o,Ie)}var _t;if(uc)e:{switch(t){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else us?qf(t,o)&&(wt="onCompositionEnd"):t==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(Xf&&o.locale!=="ko"&&(us||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&us&&(_t=Hf()):(ar=Ie,rc="value"in ar?ar.value:ar.textContent,us=!0)),yt=xa(Me,wt),0<yt.length&&(wt=new Gf(wt,t,null,o,Ie),Oe.push({event:wt,listeners:yt}),_t?wt.data=_t:(_t=Kf(o),_t!==null&&(wt.data=_t)))),(_t=z0?O0(t,o):B0(t,o))&&(Me=xa(Me,"onBeforeInput"),0<Me.length&&(Ie=new Gf("onBeforeInput","beforeinput",null,o,Ie),Oe.push({event:Ie,listeners:Me}),Ie.data=_t))}gh(Oe,i)})}function Eo(t,i,o){return{instance:t,listener:i,currentTarget:o}}function xa(t,i){for(var o=i+"Capture",c=[];t!==null;){var h=t,x=h.stateNode;h.tag===5&&x!==null&&(h=x,x=Dt(t,o),x!=null&&c.unshift(Eo(t,x,h)),x=Dt(t,i),x!=null&&c.push(Eo(t,x,h))),t=t.return}return c}function hs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function vh(t,i,o,c,h){for(var x=i._reactName,T=[];o!==null&&o!==c;){var W=o,ee=W.alternate,Me=W.stateNode;if(ee!==null&&ee===c)break;W.tag===5&&Me!==null&&(W=Me,h?(ee=Dt(o,x),ee!=null&&T.unshift(Eo(o,ee,W))):h||(ee=Dt(o,x),ee!=null&&T.push(Eo(o,ee,W)))),o=o.return}T.length!==0&&t.push({event:i,listeners:T})}var ex=/\r\n?/g,tx=/\u0000|\uFFFD/g;function yh(t){return(typeof t=="string"?t:""+t).replace(ex,`
`).replace(tx,"")}function va(t,i,o){if(i=yh(i),yh(t)!==i&&o)throw Error(n(425))}function ya(){}var Mc=null,Sc=null;function Ec(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var wc=typeof setTimeout=="function"?setTimeout:void 0,nx=typeof clearTimeout=="function"?clearTimeout:void 0,_h=typeof Promise=="function"?Promise:void 0,ix=typeof queueMicrotask=="function"?queueMicrotask:typeof _h<"u"?function(t){return _h.resolve(null).then(t).catch(rx)}:wc;function rx(t){setTimeout(function(){throw t})}function bc(t,i){var o=i,c=0;do{var h=o.nextSibling;if(t.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){t.removeChild(h),ho(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);ho(i)}function cr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function Mh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return t;i--}else o==="/$"&&i++}t=t.previousSibling}return null}var ps=Math.random().toString(36).slice(2),Pi="__reactFiber$"+ps,wo="__reactProps$"+ps,zi="__reactContainer$"+ps,Tc="__reactEvents$"+ps,sx="__reactListeners$"+ps,ox="__reactHandles$"+ps;function Nr(t){var i=t[Pi];if(i)return i;for(var o=t.parentNode;o;){if(i=o[zi]||o[Pi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(t=Mh(t);t!==null;){if(o=t[Pi])return o;t=Mh(t)}return i}t=o,o=t.parentNode}return null}function bo(t){return t=t[Pi]||t[zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ms(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function _a(t){return t[wo]||null}var Ac=[],gs=-1;function ur(t){return{current:t}}function Qt(t){0>gs||(t.current=Ac[gs],Ac[gs]=null,gs--)}function $t(t,i){gs++,Ac[gs]=t.current,t.current=i}var dr={},Nn=ur(dr),Xn=ur(!1),kr=dr;function xs(t,i){var o=t.type.contextTypes;if(!o)return dr;var c=t.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},x;for(x in o)h[x]=i[x];return c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=h),h}function $n(t){return t=t.childContextTypes,t!=null}function Ma(){Qt(Xn),Qt(Nn)}function Sh(t,i,o){if(Nn.current!==dr)throw Error(n(168));$t(Nn,i),$t(Xn,o)}function Eh(t,i,o){var c=t.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(n(108,le(t)||"Unknown",h));return O({},o,c)}function Sa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||dr,kr=Nn.current,$t(Nn,t),$t(Xn,Xn.current),!0}function wh(t,i,o){var c=t.stateNode;if(!c)throw Error(n(169));o?(t=Eh(t,i,kr),c.__reactInternalMemoizedMergedChildContext=t,Qt(Xn),Qt(Nn),$t(Nn,t)):Qt(Xn),$t(Xn,o)}var Oi=null,Ea=!1,Cc=!1;function bh(t){Oi===null?Oi=[t]:Oi.push(t)}function ax(t){Ea=!0,bh(t)}function fr(){if(!Cc&&Oi!==null){Cc=!0;var t=0,i=Gt;try{var o=Oi;for(Gt=1;t<o.length;t++){var c=o[t];do c=c(!0);while(c!==null)}Oi=null,Ea=!1}catch(h){throw Oi!==null&&(Oi=Oi.slice(t+1)),ye(rt,fr),h}finally{Gt=i,Cc=!1}}return null}var vs=[],ys=0,wa=null,ba=0,ci=[],ui=0,Ur=null,Bi=1,Hi="";function Fr(t,i){vs[ys++]=ba,vs[ys++]=wa,wa=t,ba=i}function Th(t,i,o){ci[ui++]=Bi,ci[ui++]=Hi,ci[ui++]=Ur,Ur=t;var c=Bi;t=Hi;var h=32-Tt(c)-1;c&=~(1<<h),o+=1;var x=32-Tt(i)+h;if(30<x){var T=h-h%5;x=(c&(1<<T)-1).toString(32),c>>=T,h-=T,Bi=1<<32-Tt(i)+h|o<<h|c,Hi=x+t}else Bi=1<<x|o<<h|c,Hi=t}function Rc(t){t.return!==null&&(Fr(t,1),Th(t,1,0))}function Pc(t){for(;t===wa;)wa=vs[--ys],vs[ys]=null,ba=vs[--ys],vs[ys]=null;for(;t===Ur;)Ur=ci[--ui],ci[ui]=null,Hi=ci[--ui],ci[ui]=null,Bi=ci[--ui],ci[ui]=null}var ii=null,ri=null,nn=!1,yi=null;function Ah(t,i){var o=pi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=t,i=t.deletions,i===null?(t.deletions=[o],t.flags|=16):i.push(o)}function Ch(t,i){switch(t.tag){case 5:var o=t.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,ii=t,ri=cr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,ii=t,ri=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Ur!==null?{id:Bi,overflow:Hi}:null,t.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=pi(18,null,null,0),o.stateNode=i,o.return=t,t.child=o,ii=t,ri=null,!0):!1;default:return!1}}function Dc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lc(t){if(nn){var i=ri;if(i){var o=i;if(!Ch(t,i)){if(Dc(t))throw Error(n(418));i=cr(o.nextSibling);var c=ii;i&&Ch(t,i)?Ah(c,o):(t.flags=t.flags&-4097|2,nn=!1,ii=t)}}else{if(Dc(t))throw Error(n(418));t.flags=t.flags&-4097|2,nn=!1,ii=t}}}function Rh(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ii=t}function Ta(t){if(t!==ii)return!1;if(!nn)return Rh(t),nn=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Ec(t.type,t.memoizedProps)),i&&(i=ri)){if(Dc(t))throw Ph(),Error(n(418));for(;i;)Ah(t,i),i=cr(i.nextSibling)}if(Rh(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var o=t.data;if(o==="/$"){if(i===0){ri=cr(t.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}t=t.nextSibling}ri=null}}else ri=ii?cr(t.stateNode.nextSibling):null;return!0}function Ph(){for(var t=ri;t;)t=cr(t.nextSibling)}function _s(){ri=ii=null,nn=!1}function Ic(t){yi===null?yi=[t]:yi.push(t)}var lx=D.ReactCurrentBatchConfig;function To(t,i,o){if(t=o.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(n(309));var c=o.stateNode}if(!c)throw Error(n(147,t));var h=c,x=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===x?i.ref:(i=function(T){var W=h.refs;T===null?delete W[x]:W[x]=T},i._stringRef=x,i)}if(typeof t!="string")throw Error(n(284));if(!o._owner)throw Error(n(290,t))}return t}function Aa(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function Dh(t){var i=t._init;return i(t._payload)}function Lh(t){function i(ue,ie){if(t){var me=ue.deletions;me===null?(ue.deletions=[ie],ue.flags|=16):me.push(ie)}}function o(ue,ie){if(!t)return null;for(;ie!==null;)i(ue,ie),ie=ie.sibling;return null}function c(ue,ie){for(ue=new Map;ie!==null;)ie.key!==null?ue.set(ie.key,ie):ue.set(ie.index,ie),ie=ie.sibling;return ue}function h(ue,ie){return ue=_r(ue,ie),ue.index=0,ue.sibling=null,ue}function x(ue,ie,me){return ue.index=me,t?(me=ue.alternate,me!==null?(me=me.index,me<ie?(ue.flags|=2,ie):me):(ue.flags|=2,ie)):(ue.flags|=1048576,ie)}function T(ue){return t&&ue.alternate===null&&(ue.flags|=2),ue}function W(ue,ie,me,Ge){return ie===null||ie.tag!==6?(ie=wu(me,ue.mode,Ge),ie.return=ue,ie):(ie=h(ie,me),ie.return=ue,ie)}function ee(ue,ie,me,Ge){var mt=me.type;return mt===H?Ie(ue,ie,me.props.children,Ge,me.key):ie!==null&&(ie.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===Z&&Dh(mt)===ie.type)?(Ge=h(ie,me.props),Ge.ref=To(ue,ie,me),Ge.return=ue,Ge):(Ge=Za(me.type,me.key,me.props,null,ue.mode,Ge),Ge.ref=To(ue,ie,me),Ge.return=ue,Ge)}function Me(ue,ie,me,Ge){return ie===null||ie.tag!==4||ie.stateNode.containerInfo!==me.containerInfo||ie.stateNode.implementation!==me.implementation?(ie=bu(me,ue.mode,Ge),ie.return=ue,ie):(ie=h(ie,me.children||[]),ie.return=ue,ie)}function Ie(ue,ie,me,Ge,mt){return ie===null||ie.tag!==7?(ie=Wr(me,ue.mode,Ge,mt),ie.return=ue,ie):(ie=h(ie,me),ie.return=ue,ie)}function Oe(ue,ie,me){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return ie=wu(""+ie,ue.mode,me),ie.return=ue,ie;if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case ne:return me=Za(ie.type,ie.key,ie.props,null,ue.mode,me),me.ref=To(ue,null,ie),me.return=ue,me;case B:return ie=bu(ie,ue.mode,me),ie.return=ue,ie;case Z:var Ge=ie._init;return Oe(ue,Ge(ie._payload),me)}if(Te(ie)||F(ie))return ie=Wr(ie,ue.mode,me,null),ie.return=ue,ie;Aa(ue,ie)}return null}function Le(ue,ie,me,Ge){var mt=ie!==null?ie.key:null;if(typeof me=="string"&&me!==""||typeof me=="number")return mt!==null?null:W(ue,ie,""+me,Ge);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case ne:return me.key===mt?ee(ue,ie,me,Ge):null;case B:return me.key===mt?Me(ue,ie,me,Ge):null;case Z:return mt=me._init,Le(ue,ie,mt(me._payload),Ge)}if(Te(me)||F(me))return mt!==null?null:Ie(ue,ie,me,Ge,null);Aa(ue,me)}return null}function et(ue,ie,me,Ge,mt){if(typeof Ge=="string"&&Ge!==""||typeof Ge=="number")return ue=ue.get(me)||null,W(ie,ue,""+Ge,mt);if(typeof Ge=="object"&&Ge!==null){switch(Ge.$$typeof){case ne:return ue=ue.get(Ge.key===null?me:Ge.key)||null,ee(ie,ue,Ge,mt);case B:return ue=ue.get(Ge.key===null?me:Ge.key)||null,Me(ie,ue,Ge,mt);case Z:var yt=Ge._init;return et(ue,ie,me,yt(Ge._payload),mt)}if(Te(Ge)||F(Ge))return ue=ue.get(me)||null,Ie(ie,ue,Ge,mt,null);Aa(ie,Ge)}return null}function at(ue,ie,me,Ge){for(var mt=null,yt=null,_t=ie,wt=ie=0,Tn=null;_t!==null&&wt<me.length;wt++){_t.index>wt?(Tn=_t,_t=null):Tn=_t.sibling;var Vt=Le(ue,_t,me[wt],Ge);if(Vt===null){_t===null&&(_t=Tn);break}t&&_t&&Vt.alternate===null&&i(ue,_t),ie=x(Vt,ie,wt),yt===null?mt=Vt:yt.sibling=Vt,yt=Vt,_t=Tn}if(wt===me.length)return o(ue,_t),nn&&Fr(ue,wt),mt;if(_t===null){for(;wt<me.length;wt++)_t=Oe(ue,me[wt],Ge),_t!==null&&(ie=x(_t,ie,wt),yt===null?mt=_t:yt.sibling=_t,yt=_t);return nn&&Fr(ue,wt),mt}for(_t=c(ue,_t);wt<me.length;wt++)Tn=et(_t,ue,wt,me[wt],Ge),Tn!==null&&(t&&Tn.alternate!==null&&_t.delete(Tn.key===null?wt:Tn.key),ie=x(Tn,ie,wt),yt===null?mt=Tn:yt.sibling=Tn,yt=Tn);return t&&_t.forEach(function(Mr){return i(ue,Mr)}),nn&&Fr(ue,wt),mt}function dt(ue,ie,me,Ge){var mt=F(me);if(typeof mt!="function")throw Error(n(150));if(me=mt.call(me),me==null)throw Error(n(151));for(var yt=mt=null,_t=ie,wt=ie=0,Tn=null,Vt=me.next();_t!==null&&!Vt.done;wt++,Vt=me.next()){_t.index>wt?(Tn=_t,_t=null):Tn=_t.sibling;var Mr=Le(ue,_t,Vt.value,Ge);if(Mr===null){_t===null&&(_t=Tn);break}t&&_t&&Mr.alternate===null&&i(ue,_t),ie=x(Mr,ie,wt),yt===null?mt=Mr:yt.sibling=Mr,yt=Mr,_t=Tn}if(Vt.done)return o(ue,_t),nn&&Fr(ue,wt),mt;if(_t===null){for(;!Vt.done;wt++,Vt=me.next())Vt=Oe(ue,Vt.value,Ge),Vt!==null&&(ie=x(Vt,ie,wt),yt===null?mt=Vt:yt.sibling=Vt,yt=Vt);return nn&&Fr(ue,wt),mt}for(_t=c(ue,_t);!Vt.done;wt++,Vt=me.next())Vt=et(_t,ue,wt,Vt.value,Ge),Vt!==null&&(t&&Vt.alternate!==null&&_t.delete(Vt.key===null?wt:Vt.key),ie=x(Vt,ie,wt),yt===null?mt=Vt:yt.sibling=Vt,yt=Vt);return t&&_t.forEach(function(Hx){return i(ue,Hx)}),nn&&Fr(ue,wt),mt}function un(ue,ie,me,Ge){if(typeof me=="object"&&me!==null&&me.type===H&&me.key===null&&(me=me.props.children),typeof me=="object"&&me!==null){switch(me.$$typeof){case ne:e:{for(var mt=me.key,yt=ie;yt!==null;){if(yt.key===mt){if(mt=me.type,mt===H){if(yt.tag===7){o(ue,yt.sibling),ie=h(yt,me.props.children),ie.return=ue,ue=ie;break e}}else if(yt.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===Z&&Dh(mt)===yt.type){o(ue,yt.sibling),ie=h(yt,me.props),ie.ref=To(ue,yt,me),ie.return=ue,ue=ie;break e}o(ue,yt);break}else i(ue,yt);yt=yt.sibling}me.type===H?(ie=Wr(me.props.children,ue.mode,Ge,me.key),ie.return=ue,ue=ie):(Ge=Za(me.type,me.key,me.props,null,ue.mode,Ge),Ge.ref=To(ue,ie,me),Ge.return=ue,ue=Ge)}return T(ue);case B:e:{for(yt=me.key;ie!==null;){if(ie.key===yt)if(ie.tag===4&&ie.stateNode.containerInfo===me.containerInfo&&ie.stateNode.implementation===me.implementation){o(ue,ie.sibling),ie=h(ie,me.children||[]),ie.return=ue,ue=ie;break e}else{o(ue,ie);break}else i(ue,ie);ie=ie.sibling}ie=bu(me,ue.mode,Ge),ie.return=ue,ue=ie}return T(ue);case Z:return yt=me._init,un(ue,ie,yt(me._payload),Ge)}if(Te(me))return at(ue,ie,me,Ge);if(F(me))return dt(ue,ie,me,Ge);Aa(ue,me)}return typeof me=="string"&&me!==""||typeof me=="number"?(me=""+me,ie!==null&&ie.tag===6?(o(ue,ie.sibling),ie=h(ie,me),ie.return=ue,ue=ie):(o(ue,ie),ie=wu(me,ue.mode,Ge),ie.return=ue,ue=ie),T(ue)):o(ue,ie)}return un}var Ms=Lh(!0),Ih=Lh(!1),Ca=ur(null),Ra=null,Ss=null,Nc=null;function kc(){Nc=Ss=Ra=null}function Uc(t){var i=Ca.current;Qt(Ca),t._currentValue=i}function Fc(t,i,o){for(;t!==null;){var c=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),t===o)break;t=t.return}}function Es(t,i){Ra=t,Nc=Ss=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Yn=!0),t.firstContext=null)}function di(t){var i=t._currentValue;if(Nc!==t)if(t={context:t,memoizedValue:i,next:null},Ss===null){if(Ra===null)throw Error(n(308));Ss=t,Ra.dependencies={lanes:0,firstContext:t}}else Ss=Ss.next=t;return i}var zr=null;function zc(t){zr===null?zr=[t]:zr.push(t)}function Nh(t,i,o,c){var h=i.interleaved;return h===null?(o.next=o,zc(i)):(o.next=h.next,h.next=o),i.interleaved=o,Vi(t,c)}function Vi(t,i){t.lanes|=i;var o=t.alternate;for(o!==null&&(o.lanes|=i),o=t,t=t.return;t!==null;)t.childLanes|=i,o=t.alternate,o!==null&&(o.childLanes|=i),o=t,t=t.return;return o.tag===3?o.stateNode:null}var hr=!1;function Oc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ji(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function pr(t,i,o){var c=t.updateQueue;if(c===null)return null;if(c=c.shared,(Ot&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Vi(t,o)}return h=c.interleaved,h===null?(i.next=i,zc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Vi(t,o)}function Pa(t,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Jl(t,o)}}function Uh(t,i){var o=t.updateQueue,c=t.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,x=null;if(o=o.firstBaseUpdate,o!==null){do{var T={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};x===null?h=x=T:x=x.next=T,o=o.next}while(o!==null);x===null?h=x=i:x=x.next=i}else h=x=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:x,shared:c.shared,effects:c.effects},t.updateQueue=o;return}t=o.lastBaseUpdate,t===null?o.firstBaseUpdate=i:t.next=i,o.lastBaseUpdate=i}function Da(t,i,o,c){var h=t.updateQueue;hr=!1;var x=h.firstBaseUpdate,T=h.lastBaseUpdate,W=h.shared.pending;if(W!==null){h.shared.pending=null;var ee=W,Me=ee.next;ee.next=null,T===null?x=Me:T.next=Me,T=ee;var Ie=t.alternate;Ie!==null&&(Ie=Ie.updateQueue,W=Ie.lastBaseUpdate,W!==T&&(W===null?Ie.firstBaseUpdate=Me:W.next=Me,Ie.lastBaseUpdate=ee))}if(x!==null){var Oe=h.baseState;T=0,Ie=Me=ee=null,W=x;do{var Le=W.lane,et=W.eventTime;if((c&Le)===Le){Ie!==null&&(Ie=Ie.next={eventTime:et,lane:0,tag:W.tag,payload:W.payload,callback:W.callback,next:null});e:{var at=t,dt=W;switch(Le=i,et=o,dt.tag){case 1:if(at=dt.payload,typeof at=="function"){Oe=at.call(et,Oe,Le);break e}Oe=at;break e;case 3:at.flags=at.flags&-65537|128;case 0:if(at=dt.payload,Le=typeof at=="function"?at.call(et,Oe,Le):at,Le==null)break e;Oe=O({},Oe,Le);break e;case 2:hr=!0}}W.callback!==null&&W.lane!==0&&(t.flags|=64,Le=h.effects,Le===null?h.effects=[W]:Le.push(W))}else et={eventTime:et,lane:Le,tag:W.tag,payload:W.payload,callback:W.callback,next:null},Ie===null?(Me=Ie=et,ee=Oe):Ie=Ie.next=et,T|=Le;if(W=W.next,W===null){if(W=h.shared.pending,W===null)break;Le=W,W=Le.next,Le.next=null,h.lastBaseUpdate=Le,h.shared.pending=null}}while(!0);if(Ie===null&&(ee=Oe),h.baseState=ee,h.firstBaseUpdate=Me,h.lastBaseUpdate=Ie,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else x===null&&(h.shared.lanes=0);Hr|=T,t.lanes=T,t.memoizedState=Oe}}function Fh(t,i,o){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var c=t[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(n(191,h));h.call(c)}}}var Ao={},Di=ur(Ao),Co=ur(Ao),Ro=ur(Ao);function Or(t){if(t===Ao)throw Error(n(174));return t}function Bc(t,i){switch($t(Ro,i),$t(Co,t),$t(Di,Ao),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Pe(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Pe(i,t)}Qt(Di),$t(Di,i)}function ws(){Qt(Di),Qt(Co),Qt(Ro)}function zh(t){Or(Ro.current);var i=Or(Di.current),o=Pe(i,t.type);i!==o&&($t(Co,t),$t(Di,o))}function Hc(t){Co.current===t&&(Qt(Di),Qt(Co))}var sn=ur(0);function La(t){for(var i=t;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Vc=[];function jc(){for(var t=0;t<Vc.length;t++)Vc[t]._workInProgressVersionPrimary=null;Vc.length=0}var Ia=D.ReactCurrentDispatcher,Gc=D.ReactCurrentBatchConfig,Br=0,on=null,xn=null,wn=null,Na=!1,Po=!1,Do=0,cx=0;function kn(){throw Error(n(321))}function Wc(t,i){if(i===null)return!1;for(var o=0;o<i.length&&o<t.length;o++)if(!vi(t[o],i[o]))return!1;return!0}function Xc(t,i,o,c,h,x){if(Br=x,on=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ia.current=t===null||t.memoizedState===null?hx:px,t=o(c,h),Po){x=0;do{if(Po=!1,Do=0,25<=x)throw Error(n(301));x+=1,wn=xn=null,i.updateQueue=null,Ia.current=mx,t=o(c,h)}while(Po)}if(Ia.current=Fa,i=xn!==null&&xn.next!==null,Br=0,wn=xn=on=null,Na=!1,i)throw Error(n(300));return t}function $c(){var t=Do!==0;return Do=0,t}function Li(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return wn===null?on.memoizedState=wn=t:wn=wn.next=t,wn}function fi(){if(xn===null){var t=on.alternate;t=t!==null?t.memoizedState:null}else t=xn.next;var i=wn===null?on.memoizedState:wn.next;if(i!==null)wn=i,xn=t;else{if(t===null)throw Error(n(310));xn=t,t={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},wn===null?on.memoizedState=wn=t:wn=wn.next=t}return wn}function Lo(t,i){return typeof i=="function"?i(t):i}function Yc(t){var i=fi(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=xn,h=c.baseQueue,x=o.pending;if(x!==null){if(h!==null){var T=h.next;h.next=x.next,x.next=T}c.baseQueue=h=x,o.pending=null}if(h!==null){x=h.next,c=c.baseState;var W=T=null,ee=null,Me=x;do{var Ie=Me.lane;if((Br&Ie)===Ie)ee!==null&&(ee=ee.next={lane:0,action:Me.action,hasEagerState:Me.hasEagerState,eagerState:Me.eagerState,next:null}),c=Me.hasEagerState?Me.eagerState:t(c,Me.action);else{var Oe={lane:Ie,action:Me.action,hasEagerState:Me.hasEagerState,eagerState:Me.eagerState,next:null};ee===null?(W=ee=Oe,T=c):ee=ee.next=Oe,on.lanes|=Ie,Hr|=Ie}Me=Me.next}while(Me!==null&&Me!==x);ee===null?T=c:ee.next=W,vi(c,i.memoizedState)||(Yn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=ee,o.lastRenderedState=c}if(t=o.interleaved,t!==null){h=t;do x=h.lane,on.lanes|=x,Hr|=x,h=h.next;while(h!==t)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function qc(t){var i=fi(),o=i.queue;if(o===null)throw Error(n(311));o.lastRenderedReducer=t;var c=o.dispatch,h=o.pending,x=i.memoizedState;if(h!==null){o.pending=null;var T=h=h.next;do x=t(x,T.action),T=T.next;while(T!==h);vi(x,i.memoizedState)||(Yn=!0),i.memoizedState=x,i.baseQueue===null&&(i.baseState=x),o.lastRenderedState=x}return[x,c]}function Oh(){}function Bh(t,i){var o=on,c=fi(),h=i(),x=!vi(c.memoizedState,h);if(x&&(c.memoizedState=h,Yn=!0),c=c.queue,Kc(jh.bind(null,o,c,t),[t]),c.getSnapshot!==i||x||wn!==null&&wn.memoizedState.tag&1){if(o.flags|=2048,Io(9,Vh.bind(null,o,c,h,i),void 0,null),bn===null)throw Error(n(349));(Br&30)!==0||Hh(o,i,h)}return h}function Hh(t,i,o){t.flags|=16384,t={getSnapshot:i,value:o},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.stores=[t]):(o=i.stores,o===null?i.stores=[t]:o.push(t))}function Vh(t,i,o,c){i.value=o,i.getSnapshot=c,Gh(i)&&Wh(t)}function jh(t,i,o){return o(function(){Gh(i)&&Wh(t)})}function Gh(t){var i=t.getSnapshot;t=t.value;try{var o=i();return!vi(t,o)}catch{return!0}}function Wh(t){var i=Vi(t,1);i!==null&&Ei(i,t,1,-1)}function Xh(t){var i=Li();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:t},i.queue=t,t=t.dispatch=fx.bind(null,on,t),[i.memoizedState,t]}function Io(t,i,o,c){return t={tag:t,create:i,destroy:o,deps:c,next:null},i=on.updateQueue,i===null?(i={lastEffect:null,stores:null},on.updateQueue=i,i.lastEffect=t.next=t):(o=i.lastEffect,o===null?i.lastEffect=t.next=t:(c=o.next,o.next=t,t.next=c,i.lastEffect=t)),t}function $h(){return fi().memoizedState}function ka(t,i,o,c){var h=Li();on.flags|=t,h.memoizedState=Io(1|i,o,void 0,c===void 0?null:c)}function Ua(t,i,o,c){var h=fi();c=c===void 0?null:c;var x=void 0;if(xn!==null){var T=xn.memoizedState;if(x=T.destroy,c!==null&&Wc(c,T.deps)){h.memoizedState=Io(i,o,x,c);return}}on.flags|=t,h.memoizedState=Io(1|i,o,x,c)}function Yh(t,i){return ka(8390656,8,t,i)}function Kc(t,i){return Ua(2048,8,t,i)}function qh(t,i){return Ua(4,2,t,i)}function Kh(t,i){return Ua(4,4,t,i)}function Zh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Qh(t,i,o){return o=o!=null?o.concat([t]):null,Ua(4,4,Zh.bind(null,i,t),o)}function Zc(){}function Jh(t,i){var o=fi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(o.memoizedState=[t,i],t)}function ep(t,i){var o=fi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Wc(i,c[1])?c[0]:(t=t(),o.memoizedState=[t,i],t)}function tp(t,i,o){return(Br&21)===0?(t.baseState&&(t.baseState=!1,Yn=!0),t.memoizedState=o):(vi(o,i)||(o=Kt(),on.lanes|=o,Hr|=o,t.baseState=!0),i)}function ux(t,i){var o=Gt;Gt=o!==0&&4>o?o:4,t(!0);var c=Gc.transition;Gc.transition={};try{t(!1),i()}finally{Gt=o,Gc.transition=c}}function np(){return fi().memoizedState}function dx(t,i,o){var c=vr(t);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},ip(t))rp(i,o);else if(o=Nh(t,i,o,c),o!==null){var h=jn();Ei(o,t,c,h),sp(o,i,c)}}function fx(t,i,o){var c=vr(t),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(ip(t))rp(i,h);else{var x=t.alternate;if(t.lanes===0&&(x===null||x.lanes===0)&&(x=i.lastRenderedReducer,x!==null))try{var T=i.lastRenderedState,W=x(T,o);if(h.hasEagerState=!0,h.eagerState=W,vi(W,T)){var ee=i.interleaved;ee===null?(h.next=h,zc(i)):(h.next=ee.next,ee.next=h),i.interleaved=h;return}}catch{}finally{}o=Nh(t,i,h,c),o!==null&&(h=jn(),Ei(o,t,c,h),sp(o,i,c))}}function ip(t){var i=t.alternate;return t===on||i!==null&&i===on}function rp(t,i){Po=Na=!0;var o=t.pending;o===null?i.next=i:(i.next=o.next,o.next=i),t.pending=i}function sp(t,i,o){if((o&4194240)!==0){var c=i.lanes;c&=t.pendingLanes,o|=c,i.lanes=o,Jl(t,o)}}var Fa={readContext:di,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},hx={readContext:di,useCallback:function(t,i){return Li().memoizedState=[t,i===void 0?null:i],t},useContext:di,useEffect:Yh,useImperativeHandle:function(t,i,o){return o=o!=null?o.concat([t]):null,ka(4194308,4,Zh.bind(null,i,t),o)},useLayoutEffect:function(t,i){return ka(4194308,4,t,i)},useInsertionEffect:function(t,i){return ka(4,2,t,i)},useMemo:function(t,i){var o=Li();return i=i===void 0?null:i,t=t(),o.memoizedState=[t,i],t},useReducer:function(t,i,o){var c=Li();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},c.queue=t,t=t.dispatch=dx.bind(null,on,t),[c.memoizedState,t]},useRef:function(t){var i=Li();return t={current:t},i.memoizedState=t},useState:Xh,useDebugValue:Zc,useDeferredValue:function(t){return Li().memoizedState=t},useTransition:function(){var t=Xh(!1),i=t[0];return t=ux.bind(null,t[1]),Li().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,o){var c=on,h=Li();if(nn){if(o===void 0)throw Error(n(407));o=o()}else{if(o=i(),bn===null)throw Error(n(349));(Br&30)!==0||Hh(c,i,o)}h.memoizedState=o;var x={value:o,getSnapshot:i};return h.queue=x,Yh(jh.bind(null,c,x,t),[t]),c.flags|=2048,Io(9,Vh.bind(null,c,x,o,i),void 0,null),o},useId:function(){var t=Li(),i=bn.identifierPrefix;if(nn){var o=Hi,c=Bi;o=(c&~(1<<32-Tt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Do++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=cx++,i=":"+i+"r"+o.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},px={readContext:di,useCallback:Jh,useContext:di,useEffect:Kc,useImperativeHandle:Qh,useInsertionEffect:qh,useLayoutEffect:Kh,useMemo:ep,useReducer:Yc,useRef:$h,useState:function(){return Yc(Lo)},useDebugValue:Zc,useDeferredValue:function(t){var i=fi();return tp(i,xn.memoizedState,t)},useTransition:function(){var t=Yc(Lo)[0],i=fi().memoizedState;return[t,i]},useMutableSource:Oh,useSyncExternalStore:Bh,useId:np,unstable_isNewReconciler:!1},mx={readContext:di,useCallback:Jh,useContext:di,useEffect:Kc,useImperativeHandle:Qh,useInsertionEffect:qh,useLayoutEffect:Kh,useMemo:ep,useReducer:qc,useRef:$h,useState:function(){return qc(Lo)},useDebugValue:Zc,useDeferredValue:function(t){var i=fi();return xn===null?i.memoizedState=t:tp(i,xn.memoizedState,t)},useTransition:function(){var t=qc(Lo)[0],i=fi().memoizedState;return[t,i]},useMutableSource:Oh,useSyncExternalStore:Bh,useId:np,unstable_isNewReconciler:!1};function _i(t,i){if(t&&t.defaultProps){i=O({},i),t=t.defaultProps;for(var o in t)i[o]===void 0&&(i[o]=t[o]);return i}return i}function Qc(t,i,o,c){i=t.memoizedState,o=o(c,i),o=o==null?i:O({},i,o),t.memoizedState=o,t.lanes===0&&(t.updateQueue.baseState=o)}var za={isMounted:function(t){return(t=t._reactInternals)?tn(t)===t:!1},enqueueSetState:function(t,i,o){t=t._reactInternals;var c=jn(),h=vr(t),x=ji(c,h);x.payload=i,o!=null&&(x.callback=o),i=pr(t,x,h),i!==null&&(Ei(i,t,h,c),Pa(i,t,h))},enqueueReplaceState:function(t,i,o){t=t._reactInternals;var c=jn(),h=vr(t),x=ji(c,h);x.tag=1,x.payload=i,o!=null&&(x.callback=o),i=pr(t,x,h),i!==null&&(Ei(i,t,h,c),Pa(i,t,h))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var o=jn(),c=vr(t),h=ji(o,c);h.tag=2,i!=null&&(h.callback=i),i=pr(t,h,c),i!==null&&(Ei(i,t,c,o),Pa(i,t,c))}};function op(t,i,o,c,h,x,T){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(c,x,T):i.prototype&&i.prototype.isPureReactComponent?!yo(o,c)||!yo(h,x):!0}function ap(t,i,o){var c=!1,h=dr,x=i.contextType;return typeof x=="object"&&x!==null?x=di(x):(h=$n(i)?kr:Nn.current,c=i.contextTypes,x=(c=c!=null)?xs(t,h):dr),i=new i(o,x),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=za,t.stateNode=i,i._reactInternals=t,c&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=x),i}function lp(t,i,o,c){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==t&&za.enqueueReplaceState(i,i.state,null)}function Jc(t,i,o,c){var h=t.stateNode;h.props=o,h.state=t.memoizedState,h.refs={},Oc(t);var x=i.contextType;typeof x=="object"&&x!==null?h.context=di(x):(x=$n(i)?kr:Nn.current,h.context=xs(t,x)),h.state=t.memoizedState,x=i.getDerivedStateFromProps,typeof x=="function"&&(Qc(t,i,x,o),h.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&za.enqueueReplaceState(h,h.state,null),Da(t,o,h,c),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function bs(t,i){try{var o="",c=i;do o+=K(c),c=c.return;while(c);var h=o}catch(x){h=`
Error generating stack: `+x.message+`
`+x.stack}return{value:t,source:i,stack:h,digest:null}}function eu(t,i,o){return{value:t,source:null,stack:o??null,digest:i??null}}function tu(t,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var gx=typeof WeakMap=="function"?WeakMap:Map;function cp(t,i,o){o=ji(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Wa||(Wa=!0,gu=c),tu(t,i)},o}function up(t,i,o){o=ji(-1,o),o.tag=3;var c=t.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){tu(t,i)}}var x=t.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(o.callback=function(){tu(t,i),typeof c!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),o}function dp(t,i,o){var c=t.pingCache;if(c===null){c=t.pingCache=new gx;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),t=Px.bind(null,t,i,o),i.then(t,t))}function fp(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function hp(t,i,o,c,h){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=ji(-1,1),i.tag=2,pr(o,i,1))),o.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var xx=D.ReactCurrentOwner,Yn=!1;function Vn(t,i,o,c){i.child=t===null?Ih(i,null,o,c):Ms(i,t.child,o,c)}function pp(t,i,o,c,h){o=o.render;var x=i.ref;return Es(i,h),c=Xc(t,i,o,c,x,h),o=$c(),t!==null&&!Yn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Gi(t,i,h)):(nn&&o&&Rc(i),i.flags|=1,Vn(t,i,c,h),i.child)}function mp(t,i,o,c,h){if(t===null){var x=o.type;return typeof x=="function"&&!Eu(x)&&x.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=x,gp(t,i,x,c,h)):(t=Za(o.type,null,c,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(x=t.child,(t.lanes&h)===0){var T=x.memoizedProps;if(o=o.compare,o=o!==null?o:yo,o(T,c)&&t.ref===i.ref)return Gi(t,i,h)}return i.flags|=1,t=_r(x,c),t.ref=i.ref,t.return=i,i.child=t}function gp(t,i,o,c,h){if(t!==null){var x=t.memoizedProps;if(yo(x,c)&&t.ref===i.ref)if(Yn=!1,i.pendingProps=c=x,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Yn=!0);else return i.lanes=t.lanes,Gi(t,i,h)}return nu(t,i,o,c,h)}function xp(t,i,o){var c=i.pendingProps,h=c.children,x=t!==null?t.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},$t(As,si),si|=o;else{if((o&1073741824)===0)return t=x!==null?x.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,$t(As,si),si|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=x!==null?x.baseLanes:o,$t(As,si),si|=c}else x!==null?(c=x.baseLanes|o,i.memoizedState=null):c=o,$t(As,si),si|=c;return Vn(t,i,h,o),i.child}function vp(t,i){var o=i.ref;(t===null&&o!==null||t!==null&&t.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function nu(t,i,o,c,h){var x=$n(o)?kr:Nn.current;return x=xs(i,x),Es(i,h),o=Xc(t,i,o,c,x,h),c=$c(),t!==null&&!Yn?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Gi(t,i,h)):(nn&&c&&Rc(i),i.flags|=1,Vn(t,i,o,h),i.child)}function yp(t,i,o,c,h){if($n(o)){var x=!0;Sa(i)}else x=!1;if(Es(i,h),i.stateNode===null)Ba(t,i),ap(i,o,c),Jc(i,o,c,h),c=!0;else if(t===null){var T=i.stateNode,W=i.memoizedProps;T.props=W;var ee=T.context,Me=o.contextType;typeof Me=="object"&&Me!==null?Me=di(Me):(Me=$n(o)?kr:Nn.current,Me=xs(i,Me));var Ie=o.getDerivedStateFromProps,Oe=typeof Ie=="function"||typeof T.getSnapshotBeforeUpdate=="function";Oe||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(W!==c||ee!==Me)&&lp(i,T,c,Me),hr=!1;var Le=i.memoizedState;T.state=Le,Da(i,c,T,h),ee=i.memoizedState,W!==c||Le!==ee||Xn.current||hr?(typeof Ie=="function"&&(Qc(i,o,Ie,c),ee=i.memoizedState),(W=hr||op(i,o,W,c,Le,ee,Me))?(Oe||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=ee),T.props=c,T.state=ee,T.context=Me,c=W):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,kh(t,i),W=i.memoizedProps,Me=i.type===i.elementType?W:_i(i.type,W),T.props=Me,Oe=i.pendingProps,Le=T.context,ee=o.contextType,typeof ee=="object"&&ee!==null?ee=di(ee):(ee=$n(o)?kr:Nn.current,ee=xs(i,ee));var et=o.getDerivedStateFromProps;(Ie=typeof et=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(W!==Oe||Le!==ee)&&lp(i,T,c,ee),hr=!1,Le=i.memoizedState,T.state=Le,Da(i,c,T,h);var at=i.memoizedState;W!==Oe||Le!==at||Xn.current||hr?(typeof et=="function"&&(Qc(i,o,et,c),at=i.memoizedState),(Me=hr||op(i,o,Me,c,Le,at,ee)||!1)?(Ie||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,at,ee),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,at,ee)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||W===t.memoizedProps&&Le===t.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||W===t.memoizedProps&&Le===t.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=at),T.props=c,T.state=at,T.context=ee,c=Me):(typeof T.componentDidUpdate!="function"||W===t.memoizedProps&&Le===t.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||W===t.memoizedProps&&Le===t.memoizedState||(i.flags|=1024),c=!1)}return iu(t,i,o,c,x,h)}function iu(t,i,o,c,h,x){vp(t,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&wh(i,o,!1),Gi(t,i,x);c=i.stateNode,xx.current=i;var W=T&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,t!==null&&T?(i.child=Ms(i,t.child,null,x),i.child=Ms(i,null,W,x)):Vn(t,i,W,x),i.memoizedState=c.state,h&&wh(i,o,!0),i.child}function _p(t){var i=t.stateNode;i.pendingContext?Sh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&Sh(t,i.context,!1),Bc(t,i.containerInfo)}function Mp(t,i,o,c,h){return _s(),Ic(h),i.flags|=256,Vn(t,i,o,c),i.child}var ru={dehydrated:null,treeContext:null,retryLane:0};function su(t){return{baseLanes:t,cachePool:null,transitions:null}}function Sp(t,i,o){var c=i.pendingProps,h=sn.current,x=!1,T=(i.flags&128)!==0,W;if((W=T)||(W=t!==null&&t.memoizedState===null?!1:(h&2)!==0),W?(x=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),$t(sn,h&1),t===null)return Lc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,t=c.fallback,x?(c=i.mode,x=i.child,T={mode:"hidden",children:T},(c&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=T):x=Qa(T,c,0,null),t=Wr(t,c,o,null),x.return=i,t.return=i,x.sibling=t,i.child=x,i.child.memoizedState=su(o),i.memoizedState=ru,t):ou(i,T));if(h=t.memoizedState,h!==null&&(W=h.dehydrated,W!==null))return vx(t,i,T,c,W,h,o);if(x){x=c.fallback,T=i.mode,h=t.child,W=h.sibling;var ee={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=ee,i.deletions=null):(c=_r(h,ee),c.subtreeFlags=h.subtreeFlags&14680064),W!==null?x=_r(W,x):(x=Wr(x,T,o,null),x.flags|=2),x.return=i,c.return=i,c.sibling=x,i.child=c,c=x,x=i.child,T=t.child.memoizedState,T=T===null?su(o):{baseLanes:T.baseLanes|o,cachePool:null,transitions:T.transitions},x.memoizedState=T,x.childLanes=t.childLanes&~o,i.memoizedState=ru,c}return x=t.child,t=x.sibling,c=_r(x,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,t!==null&&(o=i.deletions,o===null?(i.deletions=[t],i.flags|=16):o.push(t)),i.child=c,i.memoizedState=null,c}function ou(t,i){return i=Qa({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Oa(t,i,o,c){return c!==null&&Ic(c),Ms(i,t.child,null,o),t=ou(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function vx(t,i,o,c,h,x,T){if(o)return i.flags&256?(i.flags&=-257,c=eu(Error(n(422))),Oa(t,i,T,c)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(x=c.fallback,h=i.mode,c=Qa({mode:"visible",children:c.children},h,0,null),x=Wr(x,h,T,null),x.flags|=2,c.return=i,x.return=i,c.sibling=x,i.child=c,(i.mode&1)!==0&&Ms(i,t.child,null,T),i.child.memoizedState=su(T),i.memoizedState=ru,x);if((i.mode&1)===0)return Oa(t,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var W=c.dgst;return c=W,x=Error(n(419)),c=eu(x,c,void 0),Oa(t,i,T,c)}if(W=(T&t.childLanes)!==0,Yn||W){if(c=bn,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==x.retryLane&&(x.retryLane=h,Vi(t,h),Ei(c,t,h,-1))}return Su(),c=eu(Error(n(421))),Oa(t,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=t.child,i=Dx.bind(null,t),h._reactRetry=i,null):(t=x.treeContext,ri=cr(h.nextSibling),ii=i,nn=!0,yi=null,t!==null&&(ci[ui++]=Bi,ci[ui++]=Hi,ci[ui++]=Ur,Bi=t.id,Hi=t.overflow,Ur=i),i=ou(i,c.children),i.flags|=4096,i)}function Ep(t,i,o){t.lanes|=i;var c=t.alternate;c!==null&&(c.lanes|=i),Fc(t.return,i,o)}function au(t,i,o,c,h){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(x.isBackwards=i,x.rendering=null,x.renderingStartTime=0,x.last=c,x.tail=o,x.tailMode=h)}function wp(t,i,o){var c=i.pendingProps,h=c.revealOrder,x=c.tail;if(Vn(t,i,c.children,o),c=sn.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ep(t,o,i);else if(t.tag===19)Ep(t,o,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}c&=1}if($t(sn,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)t=o.alternate,t!==null&&La(t)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),au(i,!1,h,o,x);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&La(t)===null){i.child=h;break}t=h.sibling,h.sibling=o,o=h,h=t}au(i,!0,o,null,x);break;case"together":au(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ba(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Gi(t,i,o){if(t!==null&&(i.dependencies=t.dependencies),Hr|=i.lanes,(o&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,o=_r(t,t.pendingProps),i.child=o,o.return=i;t.sibling!==null;)t=t.sibling,o=o.sibling=_r(t,t.pendingProps),o.return=i;o.sibling=null}return i.child}function yx(t,i,o){switch(i.tag){case 3:_p(i),_s();break;case 5:zh(i);break;case 1:$n(i.type)&&Sa(i);break;case 4:Bc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;$t(Ca,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?($t(sn,sn.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Sp(t,i,o):($t(sn,sn.current&1),t=Gi(t,i,o),t!==null?t.sibling:null);$t(sn,sn.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(t.flags&128)!==0){if(c)return wp(t,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),$t(sn,sn.current),c)break;return null;case 22:case 23:return i.lanes=0,xp(t,i,o)}return Gi(t,i,o)}var bp,lu,Tp,Ap;bp=function(t,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)t.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},lu=function(){},Tp=function(t,i,o,c){var h=t.memoizedProps;if(h!==c){t=i.stateNode,Or(Di.current);var x=null;switch(o){case"input":h=G(t,h),c=G(t,c),x=[];break;case"select":h=O({},h,{value:void 0}),c=O({},c,{value:void 0}),x=[];break;case"textarea":h=b(t,h),c=b(t,c),x=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(t.onclick=ya)}ot(o,c);var T;o=null;for(Me in h)if(!c.hasOwnProperty(Me)&&h.hasOwnProperty(Me)&&h[Me]!=null)if(Me==="style"){var W=h[Me];for(T in W)W.hasOwnProperty(T)&&(o||(o={}),o[T]="")}else Me!=="dangerouslySetInnerHTML"&&Me!=="children"&&Me!=="suppressContentEditableWarning"&&Me!=="suppressHydrationWarning"&&Me!=="autoFocus"&&(a.hasOwnProperty(Me)?x||(x=[]):(x=x||[]).push(Me,null));for(Me in c){var ee=c[Me];if(W=h!=null?h[Me]:void 0,c.hasOwnProperty(Me)&&ee!==W&&(ee!=null||W!=null))if(Me==="style")if(W){for(T in W)!W.hasOwnProperty(T)||ee&&ee.hasOwnProperty(T)||(o||(o={}),o[T]="");for(T in ee)ee.hasOwnProperty(T)&&W[T]!==ee[T]&&(o||(o={}),o[T]=ee[T])}else o||(x||(x=[]),x.push(Me,o)),o=ee;else Me==="dangerouslySetInnerHTML"?(ee=ee?ee.__html:void 0,W=W?W.__html:void 0,ee!=null&&W!==ee&&(x=x||[]).push(Me,ee)):Me==="children"?typeof ee!="string"&&typeof ee!="number"||(x=x||[]).push(Me,""+ee):Me!=="suppressContentEditableWarning"&&Me!=="suppressHydrationWarning"&&(a.hasOwnProperty(Me)?(ee!=null&&Me==="onScroll"&&Zt("scroll",t),x||W===ee||(x=[])):(x=x||[]).push(Me,ee))}o&&(x=x||[]).push("style",o);var Me=x;(i.updateQueue=Me)&&(i.flags|=4)}},Ap=function(t,i,o,c){o!==c&&(i.flags|=4)};function No(t,i){if(!nn)switch(t.tailMode){case"hidden":i=t.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?t.tail=null:o.sibling=null;break;case"collapsed":o=t.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:c.sibling=null}}function Un(t){var i=t.alternate!==null&&t.alternate.child===t.child,o=0,c=0;if(i)for(var h=t.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=c,t.childLanes=o,i}function _x(t,i,o){var c=i.pendingProps;switch(Pc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(i),null;case 1:return $n(i.type)&&Ma(),Un(i),null;case 3:return c=i.stateNode,ws(),Qt(Xn),Qt(Nn),jc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(t===null||t.child===null)&&(Ta(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,yi!==null&&(yu(yi),yi=null))),lu(t,i),Un(i),null;case 5:Hc(i);var h=Or(Ro.current);if(o=i.type,t!==null&&i.stateNode!=null)Tp(t,i,o,c,h),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(n(166));return Un(i),null}if(t=Or(Di.current),Ta(i)){c=i.stateNode,o=i.type;var x=i.memoizedProps;switch(c[Pi]=i,c[wo]=x,t=(i.mode&1)!==0,o){case"dialog":Zt("cancel",c),Zt("close",c);break;case"iframe":case"object":case"embed":Zt("load",c);break;case"video":case"audio":for(h=0;h<Mo.length;h++)Zt(Mo[h],c);break;case"source":Zt("error",c);break;case"img":case"image":case"link":Zt("error",c),Zt("load",c);break;case"details":Zt("toggle",c);break;case"input":Ve(c,x),Zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!x.multiple},Zt("invalid",c);break;case"textarea":J(c,x),Zt("invalid",c)}ot(o,x),h=null;for(var T in x)if(x.hasOwnProperty(T)){var W=x[T];T==="children"?typeof W=="string"?c.textContent!==W&&(x.suppressHydrationWarning!==!0&&va(c.textContent,W,t),h=["children",W]):typeof W=="number"&&c.textContent!==""+W&&(x.suppressHydrationWarning!==!0&&va(c.textContent,W,t),h=["children",""+W]):a.hasOwnProperty(T)&&W!=null&&T==="onScroll"&&Zt("scroll",c)}switch(o){case"input":ft(c),qe(c,x,!0);break;case"textarea":ft(c),Ee(c);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(c.onclick=ya)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=he(o)),t==="http://www.w3.org/1999/xhtml"?o==="script"?(t=T.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof c.is=="string"?t=T.createElement(o,{is:c.is}):(t=T.createElement(o),o==="select"&&(T=t,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):t=T.createElementNS(t,o),t[Pi]=i,t[wo]=c,bp(t,i,!1,!1),i.stateNode=t;e:{switch(T=Ye(o,c),o){case"dialog":Zt("cancel",t),Zt("close",t),h=c;break;case"iframe":case"object":case"embed":Zt("load",t),h=c;break;case"video":case"audio":for(h=0;h<Mo.length;h++)Zt(Mo[h],t);h=c;break;case"source":Zt("error",t),h=c;break;case"img":case"image":case"link":Zt("error",t),Zt("load",t),h=c;break;case"details":Zt("toggle",t),h=c;break;case"input":Ve(t,c),h=G(t,c),Zt("invalid",t);break;case"option":h=c;break;case"select":t._wrapperState={wasMultiple:!!c.multiple},h=O({},c,{value:void 0}),Zt("invalid",t);break;case"textarea":J(t,c),h=b(t,c),Zt("invalid",t);break;default:h=c}ot(o,h),W=h;for(x in W)if(W.hasOwnProperty(x)){var ee=W[x];x==="style"?Xe(t,ee):x==="dangerouslySetInnerHTML"?(ee=ee?ee.__html:void 0,ee!=null&&Ue(t,ee)):x==="children"?typeof ee=="string"?(o!=="textarea"||ee!=="")&&lt(t,ee):typeof ee=="number"&&lt(t,""+ee):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(a.hasOwnProperty(x)?ee!=null&&x==="onScroll"&&Zt("scroll",t):ee!=null&&k(t,x,ee,T))}switch(o){case"input":ft(t),qe(t,c,!1);break;case"textarea":ft(t),Ee(t);break;case"option":c.value!=null&&t.setAttribute("value",""+Se(c.value));break;case"select":t.multiple=!!c.multiple,x=c.value,x!=null?R(t,!!c.multiple,x,!1):c.defaultValue!=null&&R(t,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=ya)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Un(i),null;case 6:if(t&&i.stateNode!=null)Ap(t,i,t.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(n(166));if(o=Or(Ro.current),Or(Di.current),Ta(i)){if(c=i.stateNode,o=i.memoizedProps,c[Pi]=i,(x=c.nodeValue!==o)&&(t=ii,t!==null))switch(t.tag){case 3:va(c.nodeValue,o,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&va(c.nodeValue,o,(t.mode&1)!==0)}x&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Pi]=i,i.stateNode=c}return Un(i),null;case 13:if(Qt(sn),c=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(nn&&ri!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Ph(),_s(),i.flags|=98560,x=!1;else if(x=Ta(i),c!==null&&c.dehydrated!==null){if(t===null){if(!x)throw Error(n(318));if(x=i.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(n(317));x[Pi]=i}else _s(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Un(i),x=!1}else yi!==null&&(yu(yi),yi=null),x=!0;if(!x)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(t!==null&&t.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(sn.current&1)!==0?vn===0&&(vn=3):Su())),i.updateQueue!==null&&(i.flags|=4),Un(i),null);case 4:return ws(),lu(t,i),t===null&&So(i.stateNode.containerInfo),Un(i),null;case 10:return Uc(i.type._context),Un(i),null;case 17:return $n(i.type)&&Ma(),Un(i),null;case 19:if(Qt(sn),x=i.memoizedState,x===null)return Un(i),null;if(c=(i.flags&128)!==0,T=x.rendering,T===null)if(c)No(x,!1);else{if(vn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(T=La(t),T!==null){for(i.flags|=128,No(x,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)x=o,t=c,x.flags&=14680066,T=x.alternate,T===null?(x.childLanes=0,x.lanes=t,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=T.childLanes,x.lanes=T.lanes,x.child=T.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=T.memoizedProps,x.memoizedState=T.memoizedState,x.updateQueue=T.updateQueue,x.type=T.type,t=T.dependencies,x.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),o=o.sibling;return $t(sn,sn.current&1|2),i.child}t=t.sibling}x.tail!==null&&ze()>Cs&&(i.flags|=128,c=!0,No(x,!1),i.lanes=4194304)}else{if(!c)if(t=La(T),t!==null){if(i.flags|=128,c=!0,o=t.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),No(x,!0),x.tail===null&&x.tailMode==="hidden"&&!T.alternate&&!nn)return Un(i),null}else 2*ze()-x.renderingStartTime>Cs&&o!==1073741824&&(i.flags|=128,c=!0,No(x,!1),i.lanes=4194304);x.isBackwards?(T.sibling=i.child,i.child=T):(o=x.last,o!==null?o.sibling=T:i.child=T,x.last=T)}return x.tail!==null?(i=x.tail,x.rendering=i,x.tail=i.sibling,x.renderingStartTime=ze(),i.sibling=null,o=sn.current,$t(sn,c?o&1|2:o&1),i):(Un(i),null);case 22:case 23:return Mu(),c=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(si&1073741824)!==0&&(Un(i),i.subtreeFlags&6&&(i.flags|=8192)):Un(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function Mx(t,i){switch(Pc(i),i.tag){case 1:return $n(i.type)&&Ma(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ws(),Qt(Xn),Qt(Nn),jc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return Hc(i),null;case 13:if(Qt(sn),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));_s()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Qt(sn),null;case 4:return ws(),null;case 10:return Uc(i.type._context),null;case 22:case 23:return Mu(),null;case 24:return null;default:return null}}var Ha=!1,Fn=!1,Sx=typeof WeakSet=="function"?WeakSet:Set,st=null;function Ts(t,i){var o=t.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){an(t,i,c)}else o.current=null}function cu(t,i,o){try{o()}catch(c){an(t,i,c)}}var Cp=!1;function Ex(t,i){if(Mc=aa,t=oh(),hc(t)){if("selectionStart"in t)var o={start:t.selectionStart,end:t.selectionEnd};else e:{o=(o=t.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{o.nodeType,x.nodeType}catch{o=null;break e}var T=0,W=-1,ee=-1,Me=0,Ie=0,Oe=t,Le=null;t:for(;;){for(var et;Oe!==o||h!==0&&Oe.nodeType!==3||(W=T+h),Oe!==x||c!==0&&Oe.nodeType!==3||(ee=T+c),Oe.nodeType===3&&(T+=Oe.nodeValue.length),(et=Oe.firstChild)!==null;)Le=Oe,Oe=et;for(;;){if(Oe===t)break t;if(Le===o&&++Me===h&&(W=T),Le===x&&++Ie===c&&(ee=T),(et=Oe.nextSibling)!==null)break;Oe=Le,Le=Oe.parentNode}Oe=et}o=W===-1||ee===-1?null:{start:W,end:ee}}else o=null}o=o||{start:0,end:0}}else o=null;for(Sc={focusedElem:t,selectionRange:o},aa=!1,st=i;st!==null;)if(i=st,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,st=t;else for(;st!==null;){i=st;try{var at=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(at!==null){var dt=at.memoizedProps,un=at.memoizedState,ue=i.stateNode,ie=ue.getSnapshotBeforeUpdate(i.elementType===i.type?dt:_i(i.type,dt),un);ue.__reactInternalSnapshotBeforeUpdate=ie}break;case 3:var me=i.stateNode.containerInfo;me.nodeType===1?me.textContent="":me.nodeType===9&&me.documentElement&&me.removeChild(me.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ge){an(i,i.return,Ge)}if(t=i.sibling,t!==null){t.return=i.return,st=t;break}st=i.return}return at=Cp,Cp=!1,at}function ko(t,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&t)===t){var x=h.destroy;h.destroy=void 0,x!==void 0&&cu(i,o,x)}h=h.next}while(h!==c)}}function Va(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&t)===t){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function uu(t){var i=t.ref;if(i!==null){var o=t.stateNode;switch(t.tag){case 5:t=o;break;default:t=o}typeof i=="function"?i(t):i.current=t}}function Rp(t){var i=t.alternate;i!==null&&(t.alternate=null,Rp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Pi],delete i[wo],delete i[Tc],delete i[sx],delete i[ox])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Pp(t){return t.tag===5||t.tag===3||t.tag===4}function Dp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Pp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function du(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(t,i):o.insertBefore(t,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(t,o)):(i=o,i.appendChild(t)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ya));else if(c!==4&&(t=t.child,t!==null))for(du(t,i,o),t=t.sibling;t!==null;)du(t,i,o),t=t.sibling}function fu(t,i,o){var c=t.tag;if(c===5||c===6)t=t.stateNode,i?o.insertBefore(t,i):o.appendChild(t);else if(c!==4&&(t=t.child,t!==null))for(fu(t,i,o),t=t.sibling;t!==null;)fu(t,i,o),t=t.sibling}var Pn=null,Mi=!1;function mr(t,i,o){for(o=o.child;o!==null;)Lp(t,i,o),o=o.sibling}function Lp(t,i,o){if(It&&typeof It.onCommitFiberUnmount=="function")try{It.onCommitFiberUnmount(zt,o)}catch{}switch(o.tag){case 5:Fn||Ts(o,i);case 6:var c=Pn,h=Mi;Pn=null,mr(t,i,o),Pn=c,Mi=h,Pn!==null&&(Mi?(t=Pn,o=o.stateNode,t.nodeType===8?t.parentNode.removeChild(o):t.removeChild(o)):Pn.removeChild(o.stateNode));break;case 18:Pn!==null&&(Mi?(t=Pn,o=o.stateNode,t.nodeType===8?bc(t.parentNode,o):t.nodeType===1&&bc(t,o),ho(t)):bc(Pn,o.stateNode));break;case 4:c=Pn,h=Mi,Pn=o.stateNode.containerInfo,Mi=!0,mr(t,i,o),Pn=c,Mi=h;break;case 0:case 11:case 14:case 15:if(!Fn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var x=h,T=x.destroy;x=x.tag,T!==void 0&&((x&2)!==0||(x&4)!==0)&&cu(o,i,T),h=h.next}while(h!==c)}mr(t,i,o);break;case 1:if(!Fn&&(Ts(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(W){an(o,i,W)}mr(t,i,o);break;case 21:mr(t,i,o);break;case 22:o.mode&1?(Fn=(c=Fn)||o.memoizedState!==null,mr(t,i,o),Fn=c):mr(t,i,o);break;default:mr(t,i,o)}}function Ip(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var o=t.stateNode;o===null&&(o=t.stateNode=new Sx),i.forEach(function(c){var h=Lx.bind(null,t,c);o.has(c)||(o.add(c),c.then(h,h))})}}function Si(t,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var x=t,T=i,W=T;e:for(;W!==null;){switch(W.tag){case 5:Pn=W.stateNode,Mi=!1;break e;case 3:Pn=W.stateNode.containerInfo,Mi=!0;break e;case 4:Pn=W.stateNode.containerInfo,Mi=!0;break e}W=W.return}if(Pn===null)throw Error(n(160));Lp(x,T,h),Pn=null,Mi=!1;var ee=h.alternate;ee!==null&&(ee.return=null),h.return=null}catch(Me){an(h,i,Me)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Np(i,t),i=i.sibling}function Np(t,i){var o=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Si(i,t),Ii(t),c&4){try{ko(3,t,t.return),Va(3,t)}catch(dt){an(t,t.return,dt)}try{ko(5,t,t.return)}catch(dt){an(t,t.return,dt)}}break;case 1:Si(i,t),Ii(t),c&512&&o!==null&&Ts(o,o.return);break;case 5:if(Si(i,t),Ii(t),c&512&&o!==null&&Ts(o,o.return),t.flags&32){var h=t.stateNode;try{lt(h,"")}catch(dt){an(t,t.return,dt)}}if(c&4&&(h=t.stateNode,h!=null)){var x=t.memoizedProps,T=o!==null?o.memoizedProps:x,W=t.type,ee=t.updateQueue;if(t.updateQueue=null,ee!==null)try{W==="input"&&x.type==="radio"&&x.name!=null&&Ke(h,x),Ye(W,T);var Me=Ye(W,x);for(T=0;T<ee.length;T+=2){var Ie=ee[T],Oe=ee[T+1];Ie==="style"?Xe(h,Oe):Ie==="dangerouslySetInnerHTML"?Ue(h,Oe):Ie==="children"?lt(h,Oe):k(h,Ie,Oe,Me)}switch(W){case"input":xt(h,x);break;case"textarea":fe(h,x);break;case"select":var Le=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!x.multiple;var et=x.value;et!=null?R(h,!!x.multiple,et,!1):Le!==!!x.multiple&&(x.defaultValue!=null?R(h,!!x.multiple,x.defaultValue,!0):R(h,!!x.multiple,x.multiple?[]:"",!1))}h[wo]=x}catch(dt){an(t,t.return,dt)}}break;case 6:if(Si(i,t),Ii(t),c&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,x=t.memoizedProps;try{h.nodeValue=x}catch(dt){an(t,t.return,dt)}}break;case 3:if(Si(i,t),Ii(t),c&4&&o!==null&&o.memoizedState.isDehydrated)try{ho(i.containerInfo)}catch(dt){an(t,t.return,dt)}break;case 4:Si(i,t),Ii(t);break;case 13:Si(i,t),Ii(t),h=t.child,h.flags&8192&&(x=h.memoizedState!==null,h.stateNode.isHidden=x,!x||h.alternate!==null&&h.alternate.memoizedState!==null||(mu=ze())),c&4&&Ip(t);break;case 22:if(Ie=o!==null&&o.memoizedState!==null,t.mode&1?(Fn=(Me=Fn)||Ie,Si(i,t),Fn=Me):Si(i,t),Ii(t),c&8192){if(Me=t.memoizedState!==null,(t.stateNode.isHidden=Me)&&!Ie&&(t.mode&1)!==0)for(st=t,Ie=t.child;Ie!==null;){for(Oe=st=Ie;st!==null;){switch(Le=st,et=Le.child,Le.tag){case 0:case 11:case 14:case 15:ko(4,Le,Le.return);break;case 1:Ts(Le,Le.return);var at=Le.stateNode;if(typeof at.componentWillUnmount=="function"){c=Le,o=Le.return;try{i=c,at.props=i.memoizedProps,at.state=i.memoizedState,at.componentWillUnmount()}catch(dt){an(c,o,dt)}}break;case 5:Ts(Le,Le.return);break;case 22:if(Le.memoizedState!==null){Fp(Oe);continue}}et!==null?(et.return=Le,st=et):Fp(Oe)}Ie=Ie.sibling}e:for(Ie=null,Oe=t;;){if(Oe.tag===5){if(Ie===null){Ie=Oe;try{h=Oe.stateNode,Me?(x=h.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(W=Oe.stateNode,ee=Oe.memoizedProps.style,T=ee!=null&&ee.hasOwnProperty("display")?ee.display:null,W.style.display=it("display",T))}catch(dt){an(t,t.return,dt)}}}else if(Oe.tag===6){if(Ie===null)try{Oe.stateNode.nodeValue=Me?"":Oe.memoizedProps}catch(dt){an(t,t.return,dt)}}else if((Oe.tag!==22&&Oe.tag!==23||Oe.memoizedState===null||Oe===t)&&Oe.child!==null){Oe.child.return=Oe,Oe=Oe.child;continue}if(Oe===t)break e;for(;Oe.sibling===null;){if(Oe.return===null||Oe.return===t)break e;Ie===Oe&&(Ie=null),Oe=Oe.return}Ie===Oe&&(Ie=null),Oe.sibling.return=Oe.return,Oe=Oe.sibling}}break;case 19:Si(i,t),Ii(t),c&4&&Ip(t);break;case 21:break;default:Si(i,t),Ii(t)}}function Ii(t){var i=t.flags;if(i&2){try{e:{for(var o=t.return;o!==null;){if(Pp(o)){var c=o;break e}o=o.return}throw Error(n(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(lt(h,""),c.flags&=-33);var x=Dp(t);fu(t,x,h);break;case 3:case 4:var T=c.stateNode.containerInfo,W=Dp(t);du(t,W,T);break;default:throw Error(n(161))}}catch(ee){an(t,t.return,ee)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function wx(t,i,o){st=t,kp(t)}function kp(t,i,o){for(var c=(t.mode&1)!==0;st!==null;){var h=st,x=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||Ha;if(!T){var W=h.alternate,ee=W!==null&&W.memoizedState!==null||Fn;W=Ha;var Me=Fn;if(Ha=T,(Fn=ee)&&!Me)for(st=h;st!==null;)T=st,ee=T.child,T.tag===22&&T.memoizedState!==null?zp(h):ee!==null?(ee.return=T,st=ee):zp(h);for(;x!==null;)st=x,kp(x),x=x.sibling;st=h,Ha=W,Fn=Me}Up(t)}else(h.subtreeFlags&8772)!==0&&x!==null?(x.return=h,st=x):Up(t)}}function Up(t){for(;st!==null;){var i=st;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Fn||Va(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Fn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:_i(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var x=i.updateQueue;x!==null&&Fh(i,x,c);break;case 3:var T=i.updateQueue;if(T!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Fh(i,T,o)}break;case 5:var W=i.stateNode;if(o===null&&i.flags&4){o=W;var ee=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":ee.autoFocus&&o.focus();break;case"img":ee.src&&(o.src=ee.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Me=i.alternate;if(Me!==null){var Ie=Me.memoizedState;if(Ie!==null){var Oe=Ie.dehydrated;Oe!==null&&ho(Oe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}Fn||i.flags&512&&uu(i)}catch(Le){an(i,i.return,Le)}}if(i===t){st=null;break}if(o=i.sibling,o!==null){o.return=i.return,st=o;break}st=i.return}}function Fp(t){for(;st!==null;){var i=st;if(i===t){st=null;break}var o=i.sibling;if(o!==null){o.return=i.return,st=o;break}st=i.return}}function zp(t){for(;st!==null;){var i=st;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Va(4,i)}catch(ee){an(i,o,ee)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(ee){an(i,h,ee)}}var x=i.return;try{uu(i)}catch(ee){an(i,x,ee)}break;case 5:var T=i.return;try{uu(i)}catch(ee){an(i,T,ee)}}}catch(ee){an(i,i.return,ee)}if(i===t){st=null;break}var W=i.sibling;if(W!==null){W.return=i.return,st=W;break}st=i.return}}var bx=Math.ceil,ja=D.ReactCurrentDispatcher,hu=D.ReactCurrentOwner,hi=D.ReactCurrentBatchConfig,Ot=0,bn=null,pn=null,Dn=0,si=0,As=ur(0),vn=0,Uo=null,Hr=0,Ga=0,pu=0,Fo=null,qn=null,mu=0,Cs=1/0,Wi=null,Wa=!1,gu=null,gr=null,Xa=!1,xr=null,$a=0,zo=0,xu=null,Ya=-1,qa=0;function jn(){return(Ot&6)!==0?ze():Ya!==-1?Ya:Ya=ze()}function vr(t){return(t.mode&1)===0?1:(Ot&2)!==0&&Dn!==0?Dn&-Dn:lx.transition!==null?(qa===0&&(qa=Kt()),qa):(t=Gt,t!==0||(t=window.event,t=t===void 0?16:Bf(t.type)),t)}function Ei(t,i,o,c){if(50<zo)throw zo=0,xu=null,Error(n(185));In(t,o,c),((Ot&2)===0||t!==bn)&&(t===bn&&((Ot&2)===0&&(Ga|=o),vn===4&&yr(t,Dn)),Kn(t,c),o===1&&Ot===0&&(i.mode&1)===0&&(Cs=ze()+500,Ea&&fr()))}function Kn(t,i){var o=t.callbackNode;At(t,i);var c=Nt(t,t===bn?Dn:0);if(c===0)o!==null&&ge(o),t.callbackNode=null,t.callbackPriority=0;else if(i=c&-c,t.callbackPriority!==i){if(o!=null&&ge(o),i===1)t.tag===0?ax(Bp.bind(null,t)):bh(Bp.bind(null,t)),ix(function(){(Ot&6)===0&&fr()}),o=null;else{switch(Lf(c)){case 1:o=rt;break;case 4:o=Mt;break;case 16:o=St;break;case 536870912:o=Lt;break;default:o=St}o=Yp(o,Op.bind(null,t))}t.callbackPriority=i,t.callbackNode=o}}function Op(t,i){if(Ya=-1,qa=0,(Ot&6)!==0)throw Error(n(327));var o=t.callbackNode;if(Rs()&&t.callbackNode!==o)return null;var c=Nt(t,t===bn?Dn:0);if(c===0)return null;if((c&30)!==0||(c&t.expiredLanes)!==0||i)i=Ka(t,c);else{i=c;var h=Ot;Ot|=2;var x=Vp();(bn!==t||Dn!==i)&&(Wi=null,Cs=ze()+500,jr(t,i));do try{Cx();break}catch(W){Hp(t,W)}while(!0);kc(),ja.current=x,Ot=h,pn!==null?i=0:(bn=null,Dn=0,i=vn)}if(i!==0){if(i===2&&(h=cn(t),h!==0&&(c=h,i=vu(t,h))),i===1)throw o=Uo,jr(t,0),yr(t,c),Kn(t,ze()),o;if(i===6)yr(t,c);else{if(h=t.current.alternate,(c&30)===0&&!Tx(h)&&(i=Ka(t,c),i===2&&(x=cn(t),x!==0&&(c=x,i=vu(t,x))),i===1))throw o=Uo,jr(t,0),yr(t,c),Kn(t,ze()),o;switch(t.finishedWork=h,t.finishedLanes=c,i){case 0:case 1:throw Error(n(345));case 2:Gr(t,qn,Wi);break;case 3:if(yr(t,c),(c&130023424)===c&&(i=mu+500-ze(),10<i)){if(Nt(t,0)!==0)break;if(h=t.suspendedLanes,(h&c)!==c){jn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=wc(Gr.bind(null,t,qn,Wi),i);break}Gr(t,qn,Wi);break;case 4:if(yr(t,c),(c&4194240)===c)break;for(i=t.eventTimes,h=-1;0<c;){var T=31-Tt(c);x=1<<T,T=i[T],T>h&&(h=T),c&=~x}if(c=h,c=ze()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*bx(c/1960))-c,10<c){t.timeoutHandle=wc(Gr.bind(null,t,qn,Wi),c);break}Gr(t,qn,Wi);break;case 5:Gr(t,qn,Wi);break;default:throw Error(n(329))}}}return Kn(t,ze()),t.callbackNode===o?Op.bind(null,t):null}function vu(t,i){var o=Fo;return t.current.memoizedState.isDehydrated&&(jr(t,i).flags|=256),t=Ka(t,i),t!==2&&(i=qn,qn=o,i!==null&&yu(i)),t}function yu(t){qn===null?qn=t:qn.push.apply(qn,t)}function Tx(t){for(var i=t;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],x=h.getSnapshot;h=h.value;try{if(!vi(x(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(t,i){for(i&=~pu,i&=~Ga,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var o=31-Tt(i),c=1<<o;t[o]=-1,i&=~c}}function Bp(t){if((Ot&6)!==0)throw Error(n(327));Rs();var i=Nt(t,0);if((i&1)===0)return Kn(t,ze()),null;var o=Ka(t,i);if(t.tag!==0&&o===2){var c=cn(t);c!==0&&(i=c,o=vu(t,c))}if(o===1)throw o=Uo,jr(t,0),yr(t,i),Kn(t,ze()),o;if(o===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Gr(t,qn,Wi),Kn(t,ze()),null}function _u(t,i){var o=Ot;Ot|=1;try{return t(i)}finally{Ot=o,Ot===0&&(Cs=ze()+500,Ea&&fr())}}function Vr(t){xr!==null&&xr.tag===0&&(Ot&6)===0&&Rs();var i=Ot;Ot|=1;var o=hi.transition,c=Gt;try{if(hi.transition=null,Gt=1,t)return t()}finally{Gt=c,hi.transition=o,Ot=i,(Ot&6)===0&&fr()}}function Mu(){si=As.current,Qt(As)}function jr(t,i){t.finishedWork=null,t.finishedLanes=0;var o=t.timeoutHandle;if(o!==-1&&(t.timeoutHandle=-1,nx(o)),pn!==null)for(o=pn.return;o!==null;){var c=o;switch(Pc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ma();break;case 3:ws(),Qt(Xn),Qt(Nn),jc();break;case 5:Hc(c);break;case 4:ws();break;case 13:Qt(sn);break;case 19:Qt(sn);break;case 10:Uc(c.type._context);break;case 22:case 23:Mu()}o=o.return}if(bn=t,pn=t=_r(t.current,null),Dn=si=i,vn=0,Uo=null,pu=Ga=Hr=0,qn=Fo=null,zr!==null){for(i=0;i<zr.length;i++)if(o=zr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,x=o.pending;if(x!==null){var T=x.next;x.next=h,c.next=T}o.pending=c}zr=null}return t}function Hp(t,i){do{var o=pn;try{if(kc(),Ia.current=Fa,Na){for(var c=on.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Na=!1}if(Br=0,wn=xn=on=null,Po=!1,Do=0,hu.current=null,o===null||o.return===null){vn=1,Uo=i,pn=null;break}e:{var x=t,T=o.return,W=o,ee=i;if(i=Dn,W.flags|=32768,ee!==null&&typeof ee=="object"&&typeof ee.then=="function"){var Me=ee,Ie=W,Oe=Ie.tag;if((Ie.mode&1)===0&&(Oe===0||Oe===11||Oe===15)){var Le=Ie.alternate;Le?(Ie.updateQueue=Le.updateQueue,Ie.memoizedState=Le.memoizedState,Ie.lanes=Le.lanes):(Ie.updateQueue=null,Ie.memoizedState=null)}var et=fp(T);if(et!==null){et.flags&=-257,hp(et,T,W,x,i),et.mode&1&&dp(x,Me,i),i=et,ee=Me;var at=i.updateQueue;if(at===null){var dt=new Set;dt.add(ee),i.updateQueue=dt}else at.add(ee);break e}else{if((i&1)===0){dp(x,Me,i),Su();break e}ee=Error(n(426))}}else if(nn&&W.mode&1){var un=fp(T);if(un!==null){(un.flags&65536)===0&&(un.flags|=256),hp(un,T,W,x,i),Ic(bs(ee,W));break e}}x=ee=bs(ee,W),vn!==4&&(vn=2),Fo===null?Fo=[x]:Fo.push(x),x=T;do{switch(x.tag){case 3:x.flags|=65536,i&=-i,x.lanes|=i;var ue=cp(x,ee,i);Uh(x,ue);break e;case 1:W=ee;var ie=x.type,me=x.stateNode;if((x.flags&128)===0&&(typeof ie.getDerivedStateFromError=="function"||me!==null&&typeof me.componentDidCatch=="function"&&(gr===null||!gr.has(me)))){x.flags|=65536,i&=-i,x.lanes|=i;var Ge=up(x,W,i);Uh(x,Ge);break e}}x=x.return}while(x!==null)}Gp(o)}catch(mt){i=mt,pn===o&&o!==null&&(pn=o=o.return);continue}break}while(!0)}function Vp(){var t=ja.current;return ja.current=Fa,t===null?Fa:t}function Su(){(vn===0||vn===3||vn===2)&&(vn=4),bn===null||(Hr&268435455)===0&&(Ga&268435455)===0||yr(bn,Dn)}function Ka(t,i){var o=Ot;Ot|=2;var c=Vp();(bn!==t||Dn!==i)&&(Wi=null,jr(t,i));do try{Ax();break}catch(h){Hp(t,h)}while(!0);if(kc(),Ot=o,ja.current=c,pn!==null)throw Error(n(261));return bn=null,Dn=0,vn}function Ax(){for(;pn!==null;)jp(pn)}function Cx(){for(;pn!==null&&!oe();)jp(pn)}function jp(t){var i=$p(t.alternate,t,si);t.memoizedProps=t.pendingProps,i===null?Gp(t):pn=i,hu.current=null}function Gp(t){var i=t;do{var o=i.alternate;if(t=i.return,(i.flags&32768)===0){if(o=_x(o,i,si),o!==null){pn=o;return}}else{if(o=Mx(o,i),o!==null){o.flags&=32767,pn=o;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{vn=6,pn=null;return}}if(i=i.sibling,i!==null){pn=i;return}pn=i=t}while(i!==null);vn===0&&(vn=5)}function Gr(t,i,o){var c=Gt,h=hi.transition;try{hi.transition=null,Gt=1,Rx(t,i,o,c)}finally{hi.transition=h,Gt=c}return null}function Rx(t,i,o,c){do Rs();while(xr!==null);if((Ot&6)!==0)throw Error(n(327));o=t.finishedWork;var h=t.finishedLanes;if(o===null)return null;if(t.finishedWork=null,t.finishedLanes=0,o===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var x=o.lanes|o.childLanes;if(ra(t,x),t===bn&&(pn=bn=null,Dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Xa||(Xa=!0,Yp(St,function(){return Rs(),null})),x=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||x){x=hi.transition,hi.transition=null;var T=Gt;Gt=1;var W=Ot;Ot|=4,hu.current=null,Ex(t,o),Np(o,t),q0(Sc),aa=!!Mc,Sc=Mc=null,t.current=o,wx(o),je(),Ot=W,Gt=T,hi.transition=x}else t.current=o;if(Xa&&(Xa=!1,xr=t,$a=h),x=t.pendingLanes,x===0&&(gr=null),En(o.stateNode),Kn(t,ze()),i!==null)for(c=t.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(Wa)throw Wa=!1,t=gu,gu=null,t;return($a&1)!==0&&t.tag!==0&&Rs(),x=t.pendingLanes,(x&1)!==0?t===xu?zo++:(zo=0,xu=t):zo=0,fr(),null}function Rs(){if(xr!==null){var t=Lf($a),i=hi.transition,o=Gt;try{if(hi.transition=null,Gt=16>t?16:t,xr===null)var c=!1;else{if(t=xr,xr=null,$a=0,(Ot&6)!==0)throw Error(n(331));var h=Ot;for(Ot|=4,st=t.current;st!==null;){var x=st,T=x.child;if((st.flags&16)!==0){var W=x.deletions;if(W!==null){for(var ee=0;ee<W.length;ee++){var Me=W[ee];for(st=Me;st!==null;){var Ie=st;switch(Ie.tag){case 0:case 11:case 15:ko(8,Ie,x)}var Oe=Ie.child;if(Oe!==null)Oe.return=Ie,st=Oe;else for(;st!==null;){Ie=st;var Le=Ie.sibling,et=Ie.return;if(Rp(Ie),Ie===Me){st=null;break}if(Le!==null){Le.return=et,st=Le;break}st=et}}}var at=x.alternate;if(at!==null){var dt=at.child;if(dt!==null){at.child=null;do{var un=dt.sibling;dt.sibling=null,dt=un}while(dt!==null)}}st=x}}if((x.subtreeFlags&2064)!==0&&T!==null)T.return=x,st=T;else e:for(;st!==null;){if(x=st,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:ko(9,x,x.return)}var ue=x.sibling;if(ue!==null){ue.return=x.return,st=ue;break e}st=x.return}}var ie=t.current;for(st=ie;st!==null;){T=st;var me=T.child;if((T.subtreeFlags&2064)!==0&&me!==null)me.return=T,st=me;else e:for(T=ie;st!==null;){if(W=st,(W.flags&2048)!==0)try{switch(W.tag){case 0:case 11:case 15:Va(9,W)}}catch(mt){an(W,W.return,mt)}if(W===T){st=null;break e}var Ge=W.sibling;if(Ge!==null){Ge.return=W.return,st=Ge;break e}st=W.return}}if(Ot=h,fr(),It&&typeof It.onPostCommitFiberRoot=="function")try{It.onPostCommitFiberRoot(zt,t)}catch{}c=!0}return c}finally{Gt=o,hi.transition=i}}return!1}function Wp(t,i,o){i=bs(o,i),i=cp(t,i,1),t=pr(t,i,1),i=jn(),t!==null&&(In(t,1,i),Kn(t,i))}function an(t,i,o){if(t.tag===3)Wp(t,t,o);else for(;i!==null;){if(i.tag===3){Wp(i,t,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(gr===null||!gr.has(c))){t=bs(o,t),t=up(i,t,1),i=pr(i,t,1),t=jn(),i!==null&&(In(i,1,t),Kn(i,t));break}}i=i.return}}function Px(t,i,o){var c=t.pingCache;c!==null&&c.delete(i),i=jn(),t.pingedLanes|=t.suspendedLanes&o,bn===t&&(Dn&o)===o&&(vn===4||vn===3&&(Dn&130023424)===Dn&&500>ze()-mu?jr(t,0):pu|=o),Kn(t,i)}function Xp(t,i){i===0&&((t.mode&1)===0?i=1:(i=Ze,Ze<<=1,(Ze&130023424)===0&&(Ze=4194304)));var o=jn();t=Vi(t,i),t!==null&&(In(t,i,o),Kn(t,o))}function Dx(t){var i=t.memoizedState,o=0;i!==null&&(o=i.retryLane),Xp(t,o)}function Lx(t,i){var o=0;switch(t.tag){case 13:var c=t.stateNode,h=t.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=t.stateNode;break;default:throw Error(n(314))}c!==null&&c.delete(i),Xp(t,o)}var $p;$p=function(t,i,o){if(t!==null)if(t.memoizedProps!==i.pendingProps||Xn.current)Yn=!0;else{if((t.lanes&o)===0&&(i.flags&128)===0)return Yn=!1,yx(t,i,o);Yn=(t.flags&131072)!==0}else Yn=!1,nn&&(i.flags&1048576)!==0&&Th(i,ba,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ba(t,i),t=i.pendingProps;var h=xs(i,Nn.current);Es(i,o),h=Xc(null,i,c,t,h,o);var x=$c();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,$n(c)?(x=!0,Sa(i)):x=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Oc(i),h.updater=za,i.stateNode=h,h._reactInternals=i,Jc(i,c,t,o),i=iu(null,i,c,!0,x,o)):(i.tag=0,nn&&x&&Rc(i),Vn(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ba(t,i),t=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=Nx(c),t=_i(c,t),h){case 0:i=nu(null,i,c,t,o);break e;case 1:i=yp(null,i,c,t,o);break e;case 11:i=pp(null,i,c,t,o);break e;case 14:i=mp(null,i,c,_i(c.type,t),o);break e}throw Error(n(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:_i(c,h),nu(t,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:_i(c,h),yp(t,i,c,h,o);case 3:e:{if(_p(i),t===null)throw Error(n(387));c=i.pendingProps,x=i.memoizedState,h=x.element,kh(t,i),Da(i,c,null,o);var T=i.memoizedState;if(c=T.element,x.isDehydrated)if(x={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=x,i.memoizedState=x,i.flags&256){h=bs(Error(n(423)),i),i=Mp(t,i,c,o,h);break e}else if(c!==h){h=bs(Error(n(424)),i),i=Mp(t,i,c,o,h);break e}else for(ri=cr(i.stateNode.containerInfo.firstChild),ii=i,nn=!0,yi=null,o=Ih(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(_s(),c===h){i=Gi(t,i,o);break e}Vn(t,i,c,o)}i=i.child}return i;case 5:return zh(i),t===null&&Lc(i),c=i.type,h=i.pendingProps,x=t!==null?t.memoizedProps:null,T=h.children,Ec(c,h)?T=null:x!==null&&Ec(c,x)&&(i.flags|=32),vp(t,i),Vn(t,i,T,o),i.child;case 6:return t===null&&Lc(i),null;case 13:return Sp(t,i,o);case 4:return Bc(i,i.stateNode.containerInfo),c=i.pendingProps,t===null?i.child=Ms(i,null,c,o):Vn(t,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:_i(c,h),pp(t,i,c,h,o);case 7:return Vn(t,i,i.pendingProps,o),i.child;case 8:return Vn(t,i,i.pendingProps.children,o),i.child;case 12:return Vn(t,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,x=i.memoizedProps,T=h.value,$t(Ca,c._currentValue),c._currentValue=T,x!==null)if(vi(x.value,T)){if(x.children===h.children&&!Xn.current){i=Gi(t,i,o);break e}}else for(x=i.child,x!==null&&(x.return=i);x!==null;){var W=x.dependencies;if(W!==null){T=x.child;for(var ee=W.firstContext;ee!==null;){if(ee.context===c){if(x.tag===1){ee=ji(-1,o&-o),ee.tag=2;var Me=x.updateQueue;if(Me!==null){Me=Me.shared;var Ie=Me.pending;Ie===null?ee.next=ee:(ee.next=Ie.next,Ie.next=ee),Me.pending=ee}}x.lanes|=o,ee=x.alternate,ee!==null&&(ee.lanes|=o),Fc(x.return,o,i),W.lanes|=o;break}ee=ee.next}}else if(x.tag===10)T=x.type===i.type?null:x.child;else if(x.tag===18){if(T=x.return,T===null)throw Error(n(341));T.lanes|=o,W=T.alternate,W!==null&&(W.lanes|=o),Fc(T,o,i),T=x.sibling}else T=x.child;if(T!==null)T.return=x;else for(T=x;T!==null;){if(T===i){T=null;break}if(x=T.sibling,x!==null){x.return=T.return,T=x;break}T=T.return}x=T}Vn(t,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Es(i,o),h=di(h),c=c(h),i.flags|=1,Vn(t,i,c,o),i.child;case 14:return c=i.type,h=_i(c,i.pendingProps),h=_i(c.type,h),mp(t,i,c,h,o);case 15:return gp(t,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:_i(c,h),Ba(t,i),i.tag=1,$n(c)?(t=!0,Sa(i)):t=!1,Es(i,o),ap(i,c,h),Jc(i,c,h,o),iu(null,i,c,!0,t,o);case 19:return wp(t,i,o);case 22:return xp(t,i,o)}throw Error(n(156,i.tag))};function Yp(t,i){return ye(t,i)}function Ix(t,i,o,c){this.tag=t,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function pi(t,i,o,c){return new Ix(t,i,o,c)}function Eu(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Nx(t){if(typeof t=="function")return Eu(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Q)return 11;if(t===re)return 14}return 2}function _r(t,i){var o=t.alternate;return o===null?(o=pi(t.tag,i,t.key,t.mode),o.elementType=t.elementType,o.type=t.type,o.stateNode=t.stateNode,o.alternate=t,t.alternate=o):(o.pendingProps=i,o.type=t.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=t.flags&14680064,o.childLanes=t.childLanes,o.lanes=t.lanes,o.child=t.child,o.memoizedProps=t.memoizedProps,o.memoizedState=t.memoizedState,o.updateQueue=t.updateQueue,i=t.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=t.sibling,o.index=t.index,o.ref=t.ref,o}function Za(t,i,o,c,h,x){var T=2;if(c=t,typeof t=="function")Eu(t)&&(T=1);else if(typeof t=="string")T=5;else e:switch(t){case H:return Wr(o.children,h,x,i);case $:T=8,h|=8;break;case P:return t=pi(12,o,i,h|2),t.elementType=P,t.lanes=x,t;case j:return t=pi(13,o,i,h),t.elementType=j,t.lanes=x,t;case q:return t=pi(19,o,i,h),t.elementType=q,t.lanes=x,t;case U:return Qa(o,h,x,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:T=10;break e;case X:T=9;break e;case Q:T=11;break e;case re:T=14;break e;case Z:T=16,c=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=pi(T,o,i,h),i.elementType=t,i.type=c,i.lanes=x,i}function Wr(t,i,o,c){return t=pi(7,t,c,i),t.lanes=o,t}function Qa(t,i,o,c){return t=pi(22,t,c,i),t.elementType=U,t.lanes=o,t.stateNode={isHidden:!1},t}function wu(t,i,o){return t=pi(6,t,null,i),t.lanes=o,t}function bu(t,i,o){return i=pi(4,t.children!==null?t.children:[],t.key,i),i.lanes=o,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function kx(t,i,o,c,h){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Hn(0),this.expirationTimes=Hn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Tu(t,i,o,c,h,x,T,W,ee){return t=new kx(t,i,o,W,ee),i===1?(i=1,x===!0&&(i|=8)):i=0,x=pi(3,null,null,i),t.current=x,x.stateNode=t,x.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Oc(x),t}function Ux(t,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:B,key:c==null?null:""+c,children:t,containerInfo:i,implementation:o}}function qp(t){if(!t)return dr;t=t._reactInternals;e:{if(tn(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if($n(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var o=t.type;if($n(o))return Eh(t,o,i)}return i}function Kp(t,i,o,c,h,x,T,W,ee){return t=Tu(o,c,!0,t,h,x,T,W,ee),t.context=qp(null),o=t.current,c=jn(),h=vr(o),x=ji(c,h),x.callback=i??null,pr(o,x,h),t.current.lanes=h,In(t,h,c),Kn(t,c),t}function Ja(t,i,o,c){var h=i.current,x=jn(),T=vr(h);return o=qp(o),i.context===null?i.context=o:i.pendingContext=o,i=ji(x,T),i.payload={element:t},c=c===void 0?null:c,c!==null&&(i.callback=c),t=pr(h,i,T),t!==null&&(Ei(t,h,T,x),Pa(t,h,T)),T}function el(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Zp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var o=t.retryLane;t.retryLane=o!==0&&o<i?o:i}}function Au(t,i){Zp(t,i),(t=t.alternate)&&Zp(t,i)}function Fx(){return null}var Qp=typeof reportError=="function"?reportError:function(t){console.error(t)};function Cu(t){this._internalRoot=t}tl.prototype.render=Cu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));Ja(t,i,null,null)},tl.prototype.unmount=Cu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;Vr(function(){Ja(null,t,null,null)}),i[zi]=null}};function tl(t){this._internalRoot=t}tl.prototype.unstable_scheduleHydration=function(t){if(t){var i=kf();t={blockedOn:null,target:t,priority:i};for(var o=0;o<or.length&&i!==0&&i<or[o].priority;o++);or.splice(o,0,t),o===0&&zf(t)}};function Ru(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function nl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Jp(){}function zx(t,i,o,c,h){if(h){if(typeof c=="function"){var x=c;c=function(){var Me=el(T);x.call(Me)}}var T=Kp(i,c,t,0,null,!1,!1,"",Jp);return t._reactRootContainer=T,t[zi]=T.current,So(t.nodeType===8?t.parentNode:t),Vr(),T}for(;h=t.lastChild;)t.removeChild(h);if(typeof c=="function"){var W=c;c=function(){var Me=el(ee);W.call(Me)}}var ee=Tu(t,0,!1,null,null,!1,!1,"",Jp);return t._reactRootContainer=ee,t[zi]=ee.current,So(t.nodeType===8?t.parentNode:t),Vr(function(){Ja(i,ee,o,c)}),ee}function il(t,i,o,c,h){var x=o._reactRootContainer;if(x){var T=x;if(typeof h=="function"){var W=h;h=function(){var ee=el(T);W.call(ee)}}Ja(i,T,t,h)}else T=zx(o,i,t,h,c);return el(T)}If=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var o=nt(i.pendingLanes);o!==0&&(Jl(i,o|1),Kn(i,ze()),(Ot&6)===0&&(Cs=ze()+500,fr()))}break;case 13:Vr(function(){var c=Vi(t,1);if(c!==null){var h=jn();Ei(c,t,1,h)}}),Au(t,1)}},ec=function(t){if(t.tag===13){var i=Vi(t,134217728);if(i!==null){var o=jn();Ei(i,t,134217728,o)}Au(t,134217728)}},Nf=function(t){if(t.tag===13){var i=vr(t),o=Vi(t,i);if(o!==null){var c=jn();Ei(o,t,i,c)}Au(t,i)}},kf=function(){return Gt},Uf=function(t,i){var o=Gt;try{return Gt=t,i()}finally{Gt=o}},Be=function(t,i,o){switch(i){case"input":if(xt(t,o),i=o.name,o.type==="radio"&&i!=null){for(o=t;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==t&&c.form===t.form){var h=_a(c);if(!h)throw Error(n(90));gt(c),xt(c,h)}}}break;case"textarea":fe(t,o);break;case"select":i=o.value,i!=null&&R(t,!!o.multiple,i,!1)}},bt=_u,Ct=Vr;var Ox={usingClientEntryPoint:!1,Events:[bo,ms,_a,_e,De,_u]},Oo={findFiberByHostInstance:Nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Bx={bundleType:Oo.bundleType,version:Oo.version,rendererPackageName:Oo.rendererPackageName,rendererConfig:Oo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=L(t),t===null?null:t.stateNode},findFiberByHostInstance:Oo.findFiberByHostInstance||Fx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var rl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!rl.isDisabled&&rl.supportsFiber)try{zt=rl.inject(Bx),It=rl}catch{}}return Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ox,Zn.createPortal=function(t,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ru(i))throw Error(n(200));return Ux(t,i,null,o)},Zn.createRoot=function(t,i){if(!Ru(t))throw Error(n(299));var o=!1,c="",h=Qp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Tu(t,1,!1,null,null,o,!1,c,h),t[zi]=i.current,So(t.nodeType===8?t.parentNode:t),new Cu(i)},Zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=L(i),t=t===null?null:t.stateNode,t},Zn.flushSync=function(t){return Vr(t)},Zn.hydrate=function(t,i,o){if(!nl(i))throw Error(n(200));return il(null,t,i,!0,o)},Zn.hydrateRoot=function(t,i,o){if(!Ru(t))throw Error(n(405));var c=o!=null&&o.hydratedSources||null,h=!1,x="",T=Qp;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(x=o.identifierPrefix),o.onRecoverableError!==void 0&&(T=o.onRecoverableError)),i=Kp(i,null,t,1,o??null,h,!1,x,T),t[zi]=i.current,So(t),c)for(t=0;t<c.length;t++)o=c[t],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new tl(i)},Zn.render=function(t,i,o){if(!nl(i))throw Error(n(200));return il(null,t,i,!1,o)},Zn.unmountComponentAtNode=function(t){if(!nl(t))throw Error(n(40));return t._reactRootContainer?(Vr(function(){il(null,null,t,!1,function(){t._reactRootContainer=null,t[zi]=null})}),!0):!1},Zn.unstable_batchedUpdates=_u,Zn.unstable_renderSubtreeIntoContainer=function(t,i,o,c){if(!nl(o))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return il(t,i,o,!1,c)},Zn.version="18.3.1-next-f1338f8080-20240426",Zn}var am;function Kx(){if(am)return Lu.exports;am=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Lu.exports=qx(),Lu.exports}var lm;function Zx(){if(lm)return sl;lm=1;var s=Kx();return sl.createRoot=s.createRoot,sl.hydrateRoot=s.hydrateRoot,sl}var Qx=Zx();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),wg=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ev={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tv=Fe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:d,...u},p)=>Fe.createElement("svg",{ref:p,...ev,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:wg("lucide",a),...u},[...d.map(([m,v])=>Fe.createElement(m,v)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=(s,e)=>{const n=Fe.forwardRef(({className:r,...a},l)=>Fe.createElement(tv,{ref:l,iconNode:e,className:wg(`lucide-${Jx(s)}`,r),...a}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nv=vt("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iv=vt("AppWindow",[["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}],["path",{d:"M10 4v4",key:"pp8u80"}],["path",{d:"M2 8h20",key:"d11cs7"}],["path",{d:"M6 4v4",key:"1svtjw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rv=vt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sv=vt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=vt("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=vt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Md=vt("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=vt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=vt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=vt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=vt("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sd=vt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=vt("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=vt("Columns2",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=vt("CopyPlus",[["line",{x1:"15",x2:"15",y1:"12",y2:"18",key:"1p7wdc"}],["line",{x1:"12",x2:"18",y1:"15",y2:"15",key:"1nscbv"}],["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=vt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=vt("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=vt("Crop",[["path",{d:"M6 2v14a2 2 0 0 0 2 2h14",key:"ron5a4"}],["path",{d:"M18 22V8a2 2 0 0 0-2-2H2",key:"7s9ehn"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=vt("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=vt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=vt("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=vt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=vt("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=vt("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mf=vt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=vt("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=vt("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=vt("Map",[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",key:"169xi5"}],["path",{d:"M15 5.764v15",key:"1pn4in"}],["path",{d:"M9 3.236v15",key:"1uimfh"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yv=vt("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=vt("MousePointer2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mv=vt("MousePointerClick",[["path",{d:"M14 4.1 12 6",key:"ita8i4"}],["path",{d:"m5.1 8-2.9-.8",key:"1go3kf"}],["path",{d:"m6 12-1.9 2",key:"mnht97"}],["path",{d:"M7.2 2.2 8 5.1",key:"1cfko1"}],["path",{d:"M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z",key:"s0h3yz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sv=vt("Orbit",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["circle",{cx:"19",cy:"5",r:"2",key:"mhkx31"}],["circle",{cx:"5",cy:"19",r:"2",key:"v8kfzx"}],["path",{d:"M10.4 21.9a10 10 0 0 0 9.941-15.416",key:"eohfx2"}],["path",{d:"M13.5 2.1a10 10 0 0 0-9.841 15.416",key:"19pvbm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=vt("PanelLeftClose",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m16 15-3-3 3-3",key:"14y99z"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=vt("PanelLeftOpen",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"m14 9 3 3-3 3",key:"8010ee"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bv=vt("PenTool",[["path",{d:"M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",key:"nt11vn"}],["path",{d:"m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",key:"15qc1e"}],["path",{d:"m2.3 2.3 7.286 7.286",key:"1wuzzi"}],["circle",{cx:"11",cy:"11",r:"2",key:"xmgehs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ws=vt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=vt("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tv=vt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=vt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Av=vt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cv=vt("ScanLine",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 12h10",key:"b7w52i"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rv=vt("Signal",[["path",{d:"M2 20h.01",key:"4haj6o"}],["path",{d:"M7 20v-4",key:"j294jx"}],["path",{d:"M12 20v-8",key:"i3yub9"}],["path",{d:"M17 20V8",key:"1tkaf5"}],["path",{d:"M22 4v16",key:"sih9yq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ll=vt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pv=vt("Square",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Il=vt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vl=vt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=vt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lv=vt("UnfoldVertical",[["path",{d:"M12 22v-6",key:"6o8u61"}],["path",{d:"M12 8V2",key:"1wkif3"}],["path",{d:"M4 12H2",key:"rhcxmi"}],["path",{d:"M10 12H8",key:"s88cx1"}],["path",{d:"M16 12h-2",key:"10asgb"}],["path",{d:"M22 12h-2",key:"14jgyd"}],["path",{d:"m15 19-3 3-3-3",key:"11eu04"}],["path",{d:"m15 5-3-3-3 3",key:"itvq4r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Iv=vt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nv=vt("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zo=vt("Wifi",[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cr=vt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kv=vt("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=vt("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),Uu=[{slabId:"slab_wood",name:"Wood Joist / Light Framing",attenuationDb:{"2.4GHz":6,"5GHz":9,"6GHz":11}},{slabId:"slab_concrete",name:"Concrete Deck (150mm)",attenuationDb:{"2.4GHz":14,"5GHz":20,"6GHz":24}},{slabId:"slab_reinforced",name:"Reinforced Steel-Concrete (250mm)",attenuationDb:{"2.4GHz":20,"5GHz":28,"6GHz":34}},{slabId:"slab_atrium",name:"Open Atrium / Mezzanine",attenuationDb:{"2.4GHz":0,"5GHz":0,"6GHz":0}}],Bn=[{sku:"NW-100",name:"NovaWave 100 (Wi-Fi 6E 2x2 Omni)",mountType:"ceiling",defaultHeightM:2.7,maxPhyMbps:2400,radios:{"2.4GHz":{defaultTxDbm:17,maxTxDbm:20,gainDbi:3},"5GHz":{defaultTxDbm:19,maxTxDbm:22,gainDbi:4},"6GHz":{defaultTxDbm:19,maxTxDbm:21,gainDbi:4.5}},pattern:{type:"omni",horizontalBeamwidthDeg:360,frontToBackRatioDb:0}},{sku:"NW-200",name:"NovaWave 200 (Wi-Fi 6E Tri-Radio Omni)",mountType:"ceiling",defaultHeightM:2.7,maxPhyMbps:3600,radios:{"2.4GHz":{defaultTxDbm:18,maxTxDbm:21,gainDbi:3.5},"5GHz":{defaultTxDbm:20,maxTxDbm:23,gainDbi:5},"6GHz":{defaultTxDbm:20,maxTxDbm:22,gainDbi:5}},pattern:{type:"omni",horizontalBeamwidthDeg:360,frontToBackRatioDb:0}},{sku:"NW-400",name:"NovaWave 400 (Wi-Fi 6E 4x4:4 High-Density)",mountType:"ceiling",defaultHeightM:2.8,maxPhyMbps:4800,radios:{"2.4GHz":{defaultTxDbm:19,maxTxDbm:22,gainDbi:4},"5GHz":{defaultTxDbm:21,maxTxDbm:24,gainDbi:5.5},"6GHz":{defaultTxDbm:21,maxTxDbm:23,gainDbi:5.5}},pattern:{type:"omni",horizontalBeamwidthDeg:360,frontToBackRatioDb:0}},{sku:"NW-700",name:"NovaWave 700 (Wi-Fi 7 4x4:4 Flagship)",mountType:"ceiling",defaultHeightM:2.8,maxPhyMbps:11500,radios:{"2.4GHz":{defaultTxDbm:19,maxTxDbm:22,gainDbi:4.5},"5GHz":{defaultTxDbm:22,maxTxDbm:25,gainDbi:6},"6GHz":{defaultTxDbm:22,maxTxDbm:24,gainDbi:6}},pattern:{type:"omni",horizontalBeamwidthDeg:360,frontToBackRatioDb:0}},{sku:"NB-60D",name:"NovaBeam 60D (60° Directional Sector)",mountType:"directional",defaultHeightM:3.5,maxPhyMbps:4800,radios:{"2.4GHz":{defaultTxDbm:20,maxTxDbm:22,gainDbi:7},"5GHz":{defaultTxDbm:22,maxTxDbm:25,gainDbi:8.5},"6GHz":{defaultTxDbm:21,maxTxDbm:24,gainDbi:8}},pattern:{type:"directional",horizontalBeamwidthDeg:60,frontToBackRatioDb:18}}],Fv=[{specId:"ext_concrete",name:"Exterior Concrete / Brick",thicknessM:.26,heightM:3.2,attenuationDb:{"2.4GHz":14,"5GHz":20,"6GHz":24},color:"#475569",opacity3D:.96,visualCues:"Thick outer perimeter walls enclosing the building footprint (dark solid thick line)."},{specId:"core_reinforced",name:"Elevator / Server Core (Reinforced)",thicknessM:.32,heightM:3.2,attenuationDb:{"2.4GHz":22,"5GHz":30,"6GHz":36},color:"#dc2626",opacity3D:.96,visualCues:"Very thick or hatched walls enclosing Elevator Shafts, Stairwells, MDF/Server Rooms, or Restroom wet walls."},{specId:"int_drywall",name:"Interior Drywall Partition",thicknessM:.12,heightM:3,attenuationDb:{"2.4GHz":3,"5GHz":5,"6GHz":6},color:"#3b82f6",opacity3D:.9,visualCues:"Standard medium/thin single-line interior walls separating offices, rooms, and corridors."},{specId:"int_glass",name:"Glass Partition / Storefront",thicknessM:.06,heightM:3,attenuationDb:{"2.4GHz":2,"5GHz":3.5,"6GHz":4.5},color:"#06b6d4",opacity3D:.38,visualCues:"Double-thin cyan/gray lines or dashed glazed walls, typically on Conference Rooms, Executive Offices, or Lobby fronts."}],Cg={tech_hq:{id:"tech_hq",title:"Enterprise Tech Office HQ (28m × 18m)",estimatedWidthMeters:28,estimatedHeightMeters:18,scaleReasoning:"Calibrated from architectural dimension callout (28.0m × 18.0m) and 0.9m standard doorways.",rooms:[{name:"OPEN WORKSPACE",x:310,y:270,roomType:"office"},{name:"BOARDROOM (GLASS)",x:740,y:250,roomType:"meeting"},{name:"ELEVATOR & STAIR CORE",x:515,y:510,roomType:"core"},{name:"MDF / SERVER ROOM",x:200,y:745,roomType:"core"},{name:"EXEC OFFICE 1",x:500,y:760,roomType:"office"},{name:"EXEC OFFICE 2",x:770,y:760,roomType:"office"},{name:"RECEPTION & LOUNGE",x:800,y:515,roomType:"reception"}],walls:[{id:"w_ext_top",x1:70,y1:80,x2:930,y2:80,specId:"ext_concrete",confidence:.98,hasDoor:!1,reason:"Outer building north perimeter thick wall -> Exterior Concrete"},{id:"w_ext_right",x1:930,y1:80,x2:930,y2:920,specId:"ext_concrete",confidence:.98,hasDoor:!0,reason:"Outer building east perimeter with main entrance -> Exterior Concrete"},{id:"w_ext_bottom",x1:70,y1:920,x2:930,y2:920,specId:"ext_concrete",confidence:.98,hasDoor:!1,reason:"Outer building south perimeter thick wall -> Exterior Concrete"},{id:"w_ext_left",x1:70,y1:80,x2:70,y2:920,specId:"ext_concrete",confidence:.98,hasDoor:!1,reason:"Outer building west perimeter thick wall -> Exterior Concrete"},{id:"w_board_left",x1:560,y1:80,x2:560,y2:400,specId:"int_glass",confidence:.91,hasDoor:!0,reason:"Double-line glazed partition separating Boardroom from Open Workspace"},{id:"w_board_bottom",x1:560,y1:400,x2:930,y2:400,specId:"int_glass",confidence:.93,hasDoor:!0,reason:"Acoustic glass storefront along Boardroom corridor side"},{id:"w_core_top",x1:400,y1:420,x2:630,y2:420,specId:"core_reinforced",confidence:.96,hasDoor:!1,reason:"Heavy hatched structural wall around Elevator & Stair Core"},{id:"w_core_bottom",x1:400,y1:600,x2:630,y2:600,specId:"core_reinforced",confidence:.96,hasDoor:!0,reason:"Elevator lobby shaft wall -> Reinforced Core (30 dB @ 5GHz)"},{id:"w_core_left",x1:400,y1:420,x2:400,y2:600,specId:"core_reinforced",confidence:.95,hasDoor:!1,reason:"West structural shear wall of Elevator & Stair Core"},{id:"w_core_right",x1:630,y1:420,x2:630,y2:600,specId:"core_reinforced",confidence:.95,hasDoor:!0,reason:"East stairwell fire-rated wall -> Reinforced Core"},{id:"w_mdf_top",x1:70,y1:600,x2:340,y2:600,specId:"core_reinforced",confidence:.89,hasDoor:!0,reason:"Fire-rated partition enclosing MDF / Server Room"},{id:"w_mdf_right",x1:340,y1:600,x2:340,y2:920,specId:"int_drywall",confidence:.64,hasDoor:!1,reason:"Ambiguous thickness between MDF Server Room & Exec Office (Review suggested)"},{id:"w_exec1_top",x1:340,y1:640,x2:640,y2:640,specId:"int_glass",confidence:.88,hasDoor:!0,reason:"Glazed office front facing central corridor"},{id:"w_exec2_top",x1:640,y1:640,x2:930,y2:640,specId:"int_glass",confidence:.87,hasDoor:!0,reason:"Glazed office front for Exec Office 2"},{id:"w_exec_divider",x1:640,y1:640,x2:640,y2:920,specId:"int_drywall",confidence:.94,hasDoor:!1,reason:"Standard interior drywall stud partition between Exec Office 1 & 2"}],recommendedAccessPoints:[{id:"ap_1",name:"AP-1 (Open Office)",sku:"NW-400",x:270,y:280,txPowerDbm:20,azimuthDeg:0,reason:"Covers high-density Open Workspace with unobstructed line-of-sight."},{id:"ap_2",name:"AP-2 (Boardroom)",sku:"NW-700",x:750,y:260,txPowerDbm:21,azimuthDeg:0,reason:"Flagship Wi-Fi 7 NovaWave 700 provides high-capacity 6GHz in Boardroom and penetrates glass wall into Reception."},{id:"ap_3",name:"AP-3 (South Corridor)",sku:"NW-200",x:620,y:740,txPowerDbm:20,azimuthDeg:0,reason:"Placed south of the reinforced Elevator Core to eliminate its RF shadow in Executive Offices."}]}};function zv(s=Cg.tech_hq){const r=document.createElement("canvas");r.width=1200,r.height=800;const a=r.getContext("2d");a.fillStyle="#f8fafc",a.fillRect(0,0,1200,800),a.strokeStyle="#e2e8f0",a.lineWidth=1;for(let u=0;u<1200;u+=40)a.beginPath(),a.moveTo(u,0),a.lineTo(u,800),a.stroke();for(let u=0;u<800;u+=40)a.beginPath(),a.moveTo(0,u),a.lineTo(1200,u),a.stroke();const l=u=>u/1e3*1200,d=u=>u/1e3*800;return a.fillStyle="rgba(226, 232, 240, 0.5)",a.fillRect(l(400),d(420),l(230),d(180)),a.fillStyle="rgba(241, 245, 249, 0.65)",a.fillRect(l(70),d(600),l(270),d(320)),s.walls.forEach(u=>{const p=l(u.x1),m=d(u.y1),v=l(u.x2),g=d(u.y2);if(a.save(),u.specId==="ext_concrete"?(a.strokeStyle="#0f172a",a.lineWidth=14,a.lineCap="square",a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke(),a.strokeStyle="#475569",a.lineWidth=4,a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke()):u.specId==="core_reinforced"?(a.strokeStyle="#1e293b",a.lineWidth=16,a.lineCap="square",a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke(),a.strokeStyle="#94a3b8",a.lineWidth=8,a.setLineDash([6,6]),a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke()):u.specId==="int_glass"?(a.strokeStyle="#0284c7",a.lineWidth=6,a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke(),a.strokeStyle="#e0f2fe",a.lineWidth=2.5,a.setLineDash([12,5]),a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke()):(a.strokeStyle="#334155",a.lineWidth=7,a.lineCap="square",a.beginPath(),a.moveTo(p,m),a.lineTo(v,g),a.stroke()),u.hasDoor){const _=(p+v)/2,S=(m+g)/2,E=Math.atan2(g-m,v-p),w=26;a.strokeStyle="#f8fafc",a.lineWidth=18,a.setLineDash([]),a.beginPath(),a.moveTo(_-Math.cos(E)*(w*.55),S-Math.sin(E)*(w*.55)),a.lineTo(_+Math.cos(E)*(w*.55),S+Math.sin(E)*(w*.55)),a.stroke(),a.strokeStyle="#64748b",a.lineWidth=1.8,a.beginPath(),a.arc(_,S,w*.8,E,E+Math.PI/2),a.stroke()}a.restore()}),a.fillStyle="#1e293b",a.font="bold 14px Inter, Segoe UI, sans-serif",a.textAlign="center",s.rooms.forEach(u=>{const p=l(u.x),m=d(u.y);a.fillStyle="rgba(248, 250, 252, 0.85)";const v=a.measureText(u.name).width+16;a.fillRect(p-v/2,m-12,v,24),a.fillStyle="#0f172a",a.fillText(u.name,p,m+5)}),a.strokeStyle="#475569",a.fillStyle="#334155",a.font="bold 13px monospace",a.fillText(`SCALE: ${s.estimatedWidthMeters}.0m × ${s.estimatedHeightMeters}.0m  |  DOOR = 0.9m`,1200/2,42),r.toDataURL("image/png")}const xf={"2.4GHz":2437,"5GHz":5200,"6GHz":6155},Ov=-92,hm=-75;function vf(s,e,n,r,a,l,d,u){const p=n-s,m=r-e,v=d-a,g=u-l,_=p*g-m*v;if(Math.abs(_)<1e-8)return null;const S=((a-s)*m-(l-e)*p)/_,E=((a-s)*g-(l-e)*v)/_;return E>=.001&&E<=.999&&S>=0&&S<=1?{u:S,t:E,hitX:s+E*p,hitY:e+E*m}:null}function yf(s,e,n,r){if(!(r!=null&&r.pattern)||r.pattern.type!=="directional")return 0;const a=Math.atan2(n-s.y,e-s.x)*180/Math.PI,l=s.azimuthDeg??0;let d=Math.abs((a-l+540)%360-180);const u=r.pattern.horizontalBeamwidthDeg||60,p=r.pattern.frontToBackRatioDb||18;return Math.min(p,12*Math.pow(d/u,2))}function Ed({normX:s,normY:e,walls:n=[],wallSpecs:r=[],accessPoints:a=[],otherFloors:l=[],currentFloorIndex:d=0,currentElevationM:u=0,slabAttenuationDb:p=20,apCatalog:m=Bn,band:v="5GHz",widthMeters:g=28,heightMeters:_=18}){var U,I,F;const S=[...(a||[]).map(O=>({ap:O,floorIndex:d,elevationM:u,floorName:null})),...(l||[]).flatMap(O=>(O.accessPoints||[]).map(A=>({ap:A,floorIndex:O.floorIndex,elevationM:O.elevationM??O.floorIndex*3.4,floorName:O.name||`Floor ${O.floorIndex+1}`})))];if(S.length===0)return null;const E=new Map(r.map(O=>[O.specId,O])),w=new Map(m.map(O=>[O.sku,O])),y=xf[v]||5200,M=20*Math.log10(y)-27.55,N=[];for(let O=0;O<S.length;O++){const{ap:A,floorIndex:Y,elevationM:xe,floorName:z}=S[O],K=w.get(A.sku)||m[1]||m[0],ce=((U=K==null?void 0:K.radios)==null?void 0:U[v])||{defaultTxDbm:20,gainDbi:4.5},le=A.txPowerDbm??ce.defaultTxDbm??20,Se=ce.gainDbi??4.5,Ae=le+Se,We=Math.abs(Y-d),ft=We*p,gt=(s-A.x)/1e3*g,He=(e-A.y)/1e3*_,G=xe+((K==null?void 0:K.defaultHeightM)??2.75),Ve=u+1.1,Ke=G-Ve,xt=Math.max(.6,Math.hypot(gt,He,Ke)),qe=20*Math.log10(xt)+M,ae=yf(A,s,e,K);let Te=0;const R=[];for(let J=0;J<n.length;J++){const fe=n[J],Ee=vf(A.x,A.y,s,e,fe.x1,fe.y1,fe.x2,fe.y2);if(Ee){const he=E.get(fe.specId),Pe=((I=he==null?void 0:he.attenuationDb)==null?void 0:I[v])??6,Ce=!!(fe.hasDoor&&Ee.u>.35&&Ee.u<.65),Ue=Ce?Math.min(Pe,3.5):Pe;Te+=Ue,R.push({wallId:fe.id,specName:(he==null?void 0:he.name)||fe.specId,specColor:(he==null?void 0:he.color)||"#38bdf8",lossDb:Ue,throughDoor:Ce,hitX:Ee.hitX,hitY:Ee.hitY})}}const b=Math.round((Ae-ae-qe-Te-ft)*10)/10;N.push({rssiDbm:b,eirpDbm:Math.round(Ae*10)/10,txPowerDbm:le,gainDbi:Se,patternLossDb:Math.round(ae*10)/10,fsplDb:Math.round(qe*10)/10,wallLossDb:Math.round(Te*10)/10,slabLossDb:Math.round(ft*10)/10,floorDelta:We,fromOtherFloor:We>0,sourceFloorName:z,floorIndex:Y,apMountHeightM:(K==null?void 0:K.defaultHeightM)??2.75,distance3dMeters:Math.round(xt*10)/10,ap:A,servingAp:A,skuProfile:K,intersectedWalls:R,isServiceable:b>=hm})}if(N.length===0)return null;N.sort((O,A)=>A.rssiDbm-O.rssiDbm);const k=N[0],D=N.filter(O=>O.isServiceable),ne=D.length,B=ne>0,H=D[0]||null,$=D.slice(1),P=B?null:k,C=k.rssiDbm,X=Math.max(0,Math.round(C-Ov)),Q=((F=k.skuProfile)==null?void 0:F.maxPhyMbps)||3600;let j="No Service",q="#ef4444",re=0;C>=-55?(j="Excellent",q="#10b981",re=.92):C>=-65?(j="Good (Enterprise)",q="#34d399",re=.68):C>=hm&&(j="Fair (Roaming Edge)",q="#facc15",re=.35);const Z=B?Math.max(12,Math.round(Q*re/10)*10):0;return{...k,allLinks:N,servingLinks:D,servingCount:ne,isServed:B,primaryLink:H,secondaryLinks:$,nearestUnreachableLink:P,normX:Math.round(s),normY:Math.round(e),xMeters:Math.round(s/1e3*g*10)/10,yMeters:Math.round(e/1e3*_*10)/10,snrDb:X,qualityLabel:j,qualityColor:q,estimatedPhyMbps:Z,band:v}}function Bv(s,e=.62){const r=(Math.max(-90,Math.min(-35,s))+90)/55;let a=0,l=0,d=0,u=Math.round(255*e);if(r>=.72){const p=(r-.72)/.28;a=Math.round(16*(1-p)+6*p),l=Math.round(185*(1-p)+230*p),d=Math.round(129*(1-p)+160*p)}else if(r>=.45){const p=(r-.45)/.27;a=Math.round(250*(1-p)+16*p),l=Math.round(204*(1-p)+185*p),d=Math.round(21*(1-p)+129*p)}else if(r>=.27){const p=(r-.27)/.18;a=Math.round(249*(1-p)+250*p),l=Math.round(115*(1-p)+204*p),d=Math.round(22*(1-p)+21*p)}else{const p=r/.27;a=Math.round(185*(1-p)+249*p),l=Math.round(28*(1-p)+115*p),d=Math.round(28*(1-p)+22*p),u=Math.round(u*(.28+.72*p))}return[a,l,d,u]}function Xs({walls:s,wallSpecs:e,accessPoints:n,otherFloors:r=[],currentFloorIndex:a=0,currentElevationM:l=0,slabAttenuationDb:d=20,apCatalog:u=Bn,band:p="5GHz",widthMeters:m=28,heightMeters:v=18,gridResolution:g=96}){const _=new Map(e.map(z=>[z.specId,z])),S=new Map(u.map(z=>[z.sku,z])),E=xf[p]||5200,w=20*Math.log10(E)-27.55,y=g,M=Math.round(g*(v/m))||64,N=document.createElement("canvas");N.width=y,N.height=M;const k=N.getContext("2d"),D=k.createImageData(y,M),ne=D.data;let B=80,H=920,$=80,P=920;s.length>0&&(B=Math.min(...s.map(z=>Math.min(z.x1,z.x2))),H=Math.max(...s.map(z=>Math.max(z.x1,z.x2))),$=Math.min(...s.map(z=>Math.min(z.y1,z.y2))),P=Math.max(...s.map(z=>Math.max(z.y1,z.y2))));let C=0,X=0,Q=0,j=0,q=0,re=0,Z=999,U=0;const I=s.map(z=>{var le;const K=_.get(z.specId),ce=((le=K==null?void 0:K.attenuationDb)==null?void 0:le[p])??6;return{x1:z.x1,y1:z.y1,x2:z.x2,y2:z.y2,hasDoor:z.hasDoor,baseLoss:ce}}),F=(z,K,ce)=>{var gt;const le=S.get(z.sku)||u[1]||u[0],Se=((gt=le==null?void 0:le.radios)==null?void 0:gt[p])||{defaultTxDbm:20,gainDbi:4.5},Ae=(z.txPowerDbm??Se.defaultTxDbm??20)+(Se.gainDbi??4.5),We=Math.abs(K-a),ft=ce+((le==null?void 0:le.defaultHeightM)??2.75)-(l+1.1);return{ap:z,skuProfile:le,eirpDbm:Ae,maxPhyMbps:(le==null?void 0:le.maxPhyMbps)||3600,dzMeters:ft,slabLossDb:We*d}},O=[...(n||[]).map(z=>F(z,a,l)),...(r||[]).flatMap(z=>(z.accessPoints||[]).map(K=>F(K,z.floorIndex,z.elevationM??z.floorIndex*3.4)))];for(let z=0;z<M;z++){const K=(z+.5)/M*1e3;for(let ce=0;ce<y;ce++){const le=(ce+.5)/y*1e3,Se=(z*y+ce)*4;if(O.length===0){ne[Se+3]=0;continue}let Ae=-110,We=3600;for(let Ve=0;Ve<O.length;Ve++){const{ap:Ke,skuProfile:xt,eirpDbm:qe,maxPhyMbps:ae,dzMeters:Te,slabLossDb:R}=O[Ve],b=(le-Ke.x)/1e3*m,J=(K-Ke.y)/1e3*v,fe=Math.max(.6,Math.hypot(b,J,Te)),Ee=20*Math.log10(fe)+w,he=yf(Ke,le,K,xt);let Pe=0;for(let Ue=0;Ue<I.length;Ue++){const lt=I[Ue],Re=vf(Ke.x,Ke.y,le,K,lt.x1,lt.y1,lt.x2,lt.y2);Re!==null&&(lt.hasDoor&&Re.u>.35&&Re.u<.65?Pe+=Math.min(lt.baseLoss,3.5):Pe+=lt.baseLoss)}const Ce=qe-he-Ee-Pe-R;Ce>Ae&&(Ae=Ce,We=ae)}const[ft,gt,He,G]=Bv(Ae,.58);if(ne[Se]=ft,ne[Se+1]=gt,ne[Se+2]=He,ne[Se+3]=G,le>=B&&le<=H&&K>=$&&K<=P){C++,re+=Ae,Ae<Z&&(Z=Ae);let Ve=.1;Ae>=-55?(X++,Q++,Ve=.92):Ae>=-65?(Q++,Ve=.68):Ae>=-75?(j++,Ve=.35):(q++,Ve=Math.max(.05,(Ae+90)/80)),U+=We*Ve}}}k.putImageData(D,0,0);const A=document.createElement("canvas");A.width=512,A.height=Math.round(512*(v/m))||340;const Y=A.getContext("2d");Y.imageSmoothingEnabled=!0,Y.imageSmoothingQuality="high",Y.drawImage(N,0,0,A.width,A.height);const xe=Math.max(1,C);return{heatmapDataUrl:A.toDataURL("image/png"),heatmapCanvas:A,stats:{excellentPercent:Math.round(X/xe*100),goodPercent:Math.round(Q/xe*100),fairPercent:Math.round(j/xe*100),deadZonePercent:Math.round(q/xe*100),avgRssiDbm:n!=null&&n.length?Math.round(re/xe):-100,minRssiDbm:n!=null&&n.length&&Z<900?Math.round(Z*10)/10:-100,avgPhyMbps:n!=null&&n.length?Math.round(U/xe/10)*10:0}}}function Hv(s,e,n,r,a,l){const d=a-n,u=l-r,p=d*d+u*u;if(p<1e-6)return Math.hypot(s-n,e-r);const m=Math.max(0,Math.min(1,((s-n)*d+(e-r)*u)/p));return Math.hypot(s-(n+m*d),e-(r+m*u))}function Nl({walls:s=[],wallSpecs:e=[],accessPoints:n=[],apCatalog:r=Bn,band:a="5GHz",widthMeters:l=28,heightMeters:d=18}){const u=n.length>0?n.map(F=>({...F})):[{id:"ap_opt_1",name:"AP-1 (Optimized)",sku:"NW-400",x:300,y:300,txPowerDbm:20,azimuthDeg:0},{id:"ap_opt_2",name:"AP-2 (Optimized)",sku:"NW-700",x:700,y:300,txPowerDbm:21,azimuthDeg:0},{id:"ap_opt_3",name:"AP-3 (Optimized)",sku:"NW-200",x:500,y:700,txPowerDbm:20,azimuthDeg:0}],p=new Map(e.map(F=>[F.specId,F])),m=new Map(r.map(F=>[F.sku,F])),v=xf[a]||5200,g=20*Math.log10(v)-27.55;let _=80,S=920,E=80,w=920;s.length>0&&(_=Math.min(...s.map(F=>Math.min(F.x1,F.x2))),S=Math.max(...s.map(F=>Math.max(F.x1,F.x2))),E=Math.min(...s.map(F=>Math.min(F.y1,F.y2))),w=Math.max(...s.map(F=>Math.max(F.y1,F.y2))));const y=s.map(F=>{var Y;const O=p.get(F.specId),A=((Y=O==null?void 0:O.attenuationDb)==null?void 0:Y[a])??6;return{x1:F.x1,y1:F.y1,x2:F.x2,y2:F.y2,specId:F.specId,hasDoor:F.hasDoor,baseLoss:A}}),M=[],N=32,k=22,D=(S-_)*.02,ne=(w-E)*.02;for(let F=0;F<k;F++){const O=E+ne+(F+.5)/k*(S-_>0?w-E-2*ne:800);for(let A=0;A<N;A++){const Y=_+D+(A+.5)/N*(S-_-2*D);M.push({x:Y,y:O})}}const B=M.length,H=Math.max(40,(S-_)*.06),$=Math.max(40,(w-E)*.06),P=(F,O)=>{if(F<_+H||F>S-H||O<E+$||O>w-$)return!1;for(let A=0;A<y.length;A++){const Y=y[A];if(Hv(F,O,Y.x1,Y.y1,Y.x2,Y.y2)<28)return!1}return!0},C=(F,O)=>{const A=new Float32Array(B);for(let Y=0;Y<B;Y++){const xe=M[Y],z=(xe.x-F)/1e3*l,K=(xe.y-O)/1e3*d,ce=Math.max(.6,Math.hypot(z,K,1.65)),le=20*Math.log10(ce)+g;let Se=0;for(let Ae=0;Ae<y.length;Ae++){const We=y[Ae],ft=vf(F,O,xe.x,xe.y,We.x1,We.y1,We.x2,We.y2);ft!==null&&(We.hasDoor&&ft.u>.35&&ft.u<.65?Se+=Math.min(We.baseLoss,3.5):Se+=We.baseLoss)}A[Y]=le+Se}return A},X=20,Q=14,j=[];for(let F=0;F<Q;F++){const O=Math.round(E+$+F/Math.max(1,Q-1)*(w-E-2*$));for(let A=0;A<X;A++){const Y=Math.round(_+H+A/Math.max(1,X-1)*(S-_-2*H));P(Y,O)&&j.push({x:Y,y:O,lossVec:C(Y,O)})}}j.length===0&&j.push({x:500,y:500,lossVec:C(500,500)});const q=u.map(F=>{var xe,z;const O=m.get(F.sku)||r[2]||r[0],A=((xe=O==null?void 0:O.radios)==null?void 0:xe[a])||{defaultTxDbm:20,gainDbi:5},Y=(F.txPowerDbm??A.defaultTxDbm??20)+(A.gainDbi??5);return{skuProfile:O,eirpDbm:Y,isDirectional:((z=O==null?void 0:O.pattern)==null?void 0:z.type)==="directional"}}),re=F=>{let O=0,A=0,Y=0;for(let xe=0;xe<B;xe++){const z=M[xe];let K=-115;for(let ce=0;ce<F.length;ce++){const le=F[ce],Se=q[ce],Ae=le.lossVec[xe];let We=0;Se.isDirectional&&(We=yf({x:le.x,y:le.y,azimuthDeg:le.azimuthDeg},z.x,z.y,Se.skuProfile));const ft=Se.eirpDbm-Ae-We;ft>K&&(K=ft)}if((xe===0||K<A)&&(A=K),K>=-63.5)Y++,O+=120+Math.min(-44,K)*.6;else if(K>=-74){const ce=-63.5-K;O-=ce*ce*14}else{const ce=-63.5-K;O-=600+ce*ce*28}}O+=A*180,O+=Y/B*8e3;for(let xe=0;xe<F.length;xe++)for(let z=xe+1;z<F.length;z++){const K=Math.hypot(F[xe].x-F[z].x,F[xe].y-F[z].y);K<140&&(O-=(140-K)/140*5e3)}return O},Z=[];for(let F=0;F<u.length;F++){let O=null,A=-1/0;const Y=q[F].isDirectional?[0,45,90,135,180,225,270,315]:[0];for(let xe=0;xe<j.length;xe++){const z=j[xe];for(const K of Y){const ce={x:z.x,y:z.y,azimuthDeg:K,lossVec:z.lossVec},le=re([...Z,ce]);le>A&&(A=le,O=ce)}}Z.push(O)}for(let F=0;F<4;F++){let O=!1;for(let A=0;A<Z.length;A++){let Y=re(Z),xe=Z[A];const z=q[A].isDirectional?[0,30,60,90,120,150,180,210,240,270,300,330]:[0];for(let K=0;K<j.length;K++){const ce=j[K];for(const le of z){const Se={x:ce.x,y:ce.y,azimuthDeg:le,lossVec:ce.lossVec};Z[A]=Se;const Ae=re(Z);Ae>Y+.05&&(Y=Ae,xe=Se,O=!0)}}Z[A]=xe}if(!O)break}const U=[24,12,6],I=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];for(const F of U)for(let O=0;O<2;O++)for(let A=0;A<Z.length;A++){let Y=re(Z),xe=Z[A];for(const[z,K]of I){const ce=Math.round(xe.x+z*F),le=Math.round(xe.y+K*F);if(!P(ce,le))continue;const Se={x:ce,y:le,azimuthDeg:xe.azimuthDeg,lossVec:C(ce,le)};Z[A]=Se;const Ae=re(Z);Ae>Y+.05&&(Y=Ae,xe=Se)}Z[A]=xe}return u.map((F,O)=>{const A=Z[O];return{...F,x:A.x,y:A.y,azimuthDeg:A.azimuthDeg,reason:`Auto-optimized for 100% green ${a} coverage & zero shadow pockets`}})}function Vv({walls:s=[],wallSpecs:e=[],accessPoints:n=[],apCatalog:r=Bn,band:a="5GHz",widthMeters:l=28,heightMeters:d=18}){const u=Math.round(l*d),p=new Map(e.map($=>[$.specId,$])),m=s.filter($=>{var C;const P=p.get($.specId);return(((C=P==null?void 0:P.attenuationDb)==null?void 0:C[a])??0)>=15&&$.specId!=="ext_concrete"}),v=Xs({walls:s,wallSpecs:e,accessPoints:n,apCatalog:r,band:a,widthMeters:l,heightMeters:d,gridResolution:48}).stats,g=n.length>0?Nl({walls:s,wallSpecs:e,accessPoints:n,apCatalog:r,band:a,widthMeters:l,heightMeters:d}):[],_=g.length>0?Xs({walls:s,wallSpecs:e,accessPoints:g,apCatalog:r,band:a,widthMeters:l,heightMeters:d,gridResolution:48}).stats:v;let S=Math.max(1,n.length),E=g,w=_;for(let $=1;$<=5;$++){const P=Array.from({length:$},(Q,j)=>{const q=n[j];return{id:(q==null?void 0:q.id)||`ap_rec_${j+1}`,name:(q==null?void 0:q.name)||`AP-${j+1} (Zone ${j+1})`,sku:q!=null&&q.sku&&q.sku!=="NW-100"?q.sku:j===0?"NW-700":"NW-400",x:(q==null?void 0:q.x)??500,y:(q==null?void 0:q.y)??500,txPowerDbm:21,azimuthDeg:0}}),C=Nl({walls:s,wallSpecs:e,accessPoints:P,apCatalog:r,band:a,widthMeters:l,heightMeters:d}),X=Xs({walls:s,wallSpecs:e,accessPoints:C,apCatalog:r,band:a,widthMeters:l,heightMeters:d,gridResolution:48}).stats;if(S=$,E=C,w=X,X.goodPercent>=100&&X.minRssiDbm>=-56)break}const y=Math.max(S,3),M=Array.from({length:y},($,P)=>{var C,X;return{id:((C=n[P])==null?void 0:C.id)||`ap_w7_${P+1}`,name:((X=n[P])==null?void 0:X.name)||`AP-${P+1} (Wi-Fi 7)`,sku:"NW-700",x:500,y:500,txPowerDbm:22,azimuthDeg:0}}),N=Nl({walls:s,wallSpecs:e,accessPoints:M,apCatalog:r,band:a,widthMeters:l,heightMeters:d}),k=Xs({walls:s,wallSpecs:e,accessPoints:N,apCatalog:r,band:a,widthMeters:l,heightMeters:d,gridResolution:48}).stats,D=[];if(n.length===0)D.push({severity:"critical",title:"Zero Active Access Points on Floor",detail:`This ${u} m² floor has no active Wi-Fi APs placed. At least ${S} APs are required to cover all rooms around the structural walls.`});else{n.length<S?D.push({severity:"critical",title:`Insufficient AP Count (${n.length} Placed vs. ${S} Needed)`,detail:`Even at optimal coordinates, ${n.length} AP(s) leave worst-spot signal at ${_.minRssiDbm} dBm because ${m.length} high-attenuation interior barrier wall(s) (-30 dB Reinforced Core) block line-of-sight across the ${u} m² floor.`}):(v.minRssiDbm<_.minRssiDbm-3||v.goodPercent<_.goodPercent)&&D.push({severity:"warning",title:"Sub-Optimal AP Placement Creating RF Shadows",detail:`Your current ${n.length} APs drop to ${v.minRssiDbm} dBm in shadow corners, but simply repositioning them lifts worst-case signal to ${_.minRssiDbm} dBm (${_.goodPercent}% Good Coverage) without buying extra hardware.`}),m.length>0&&D.push({severity:"info",title:`${m.length} High-Loss Structural Barrier Wall(s) Detected`,detail:`Elevator/Server Core walls attenuate ${a} signal by -22 to -36 dB per wall (99.9% power loss). APs must be distributed on opposite sides of the core to prevent orange/red shadow pockets.`});const $=n.filter(P=>P.sku==="NW-100"||P.sku==="NW-200");($.length>0||v.avgPhyMbps<5e3)&&D.push({severity:"info",title:`Speed / Spatial Stream Headroom (${v.avgPhyMbps} Mbps Avg PHY)`,detail:`${$.length>0?`${$.length} AP(s) use 2x2 radios (${$.map(P=>P.sku).join(", ")}). `:""}Upgrading to NW-400 (Wi-Fi 6E 4x4:4) or NW-700 (Wi-Fi 7 4x4:4, +6 dBi gain) increases link budget by +2–4 dB and boosts average floor speed to ${k.avgPhyMbps} Mbps.`})}const ne=[];n.length>0&&(_.minRssiDbm>v.minRssiDbm+1.5||_.goodPercent>v.goodPercent)&&ne.push({id:"reposition_existing",badge:"$0 Hardware Cost",badgeColor:"#38bdf8",title:`Reposition Existing ${n.length} AP(s)`,summary:`Keep your current ${n.length} AP(s) (${n.map($=>$.sku||"NW-400").join(", ")}) and move them to clear wall shadows.`,why:"Eliminates corner shadows caused by walls without adding new cable drops.",accessPoints:g,stats:_});const B=Math.max(0,S-n.length);ne.push({id:"recommended_coverage",badge:B>0?`Recommended: Add +${B} AP${B>1?"s":""}`:"Optimal Coverage Plan",badgeColor:"#10b981",title:`${S} Enterprise APs (Zero-Shadow Enterprise SLA)`,summary:`Deploy ${S} APs (${E.map($=>$.sku).join(" + ")}) positioned around the core & perimeter rooms.`,why:B>0?`Adding +${B} AP overcomes the -30 dB Reinforced Core shadow so 100% of rooms receive >= ${w.minRssiDbm} dBm.`:`Provides 100% Good Coverage (>= -65 dBm) with worst-spot signal at ${w.minRssiDbm} dBm.`,accessPoints:E,stats:w}),ne.push({id:"max_speed_wifi7",badge:"Max Speed & Capacity (Wi-Fi 7)",badgeColor:"#a855f7",title:`${y}× NW-700 Flagship Fleet (11.5 Gbps 4x4:4)`,summary:`Upgrade all ${y} positions to NW-700 at +28 dBm EIRP (22 dBm TX + 6 dBi gain).`,why:`Delivers ${k.excellentPercent}% Excellent Coverage (>= -55 dBm) and ~${k.avgPhyMbps} Mbps average PHY rate for high-density video & 6GHz clients.`,accessPoints:N,stats:k});const H=v.goodPercent<98||v.minRssiDbm<-58||n.length<S;return{floorAreaSqM:u,currentStats:v,minRequiredCount:S,extraNeeded:B,needsAttention:H,diagnostics:D,plans:ne}}function jv(s,e,n=15){var m,v;const r=new Set(e.map(g=>g.specId)),a=((m=e[1])==null?void 0:m.specId)||((v=e[0])==null?void 0:v.specId)||"int_drywall",l=g=>Math.max(0,Math.min(1e3,Math.round(g)));let d=(s.walls||[]).map((g,_)=>{let S=l(g.x1),E=l(g.y1),w=l(g.x2),y=l(g.y2);const M=Math.abs(w-S),N=Math.abs(y-E);if(M>25&&N<=18){const k=Math.round((E+y)/2);E=k,y=k}else if(N>25&&M<=18){const k=Math.round((S+w)/2);S=k,w=k}return{...g,id:g.id||`wall_${_+1}`,x1:S,y1:E,x2:w,y2:y,specId:r.has(g.specId)?g.specId:a,confidence:typeof g.confidence=="number"?g.confidence:.85,hasDoor:!!g.hasDoor,hasWindow:!!g.hasWindow,doorPos:typeof g.doorPos=="number"?g.doorPos:.5,windowPos:typeof g.windowPos=="number"?g.windowPos:.5,reason:g.reason||"Auto-classified wall segment"}});d=d.filter(g=>Math.hypot(g.x2-g.x1,g.y2-g.y1)>=15);const u=[];d.forEach(g=>{u.push({wall:g,end:1,x:g.x1,y:g.y1}),u.push({wall:g,end:2,x:g.x2,y:g.y2})});const p=new Set;for(let g=0;g<u.length;g++){if(p.has(g))continue;const _=[u[g]];p.add(g);for(let S=g+1;S<u.length;S++){if(p.has(S))continue;Math.hypot(u[g].x-u[S].x,u[g].y-u[S].y)<=n&&(_.push(u[S]),p.add(S))}if(_.length>1){const S=Math.round(_.reduce((w,y)=>w+y.x,0)/_.length),E=Math.round(_.reduce((w,y)=>w+y.y,0)/_.length);_.forEach(w=>{w.end===1?(w.wall.x1=S,w.wall.y1=E):(w.wall.x2=S,w.wall.y2=E)})}}return d.forEach(g=>{Math.abs(g.x2-g.x1)>25&&Math.abs(g.y2-g.y1)<=12?g.y2=g.y1:Math.abs(g.y2-g.y1)>25&&Math.abs(g.x2-g.x1)<=12&&(g.x2=g.x1)}),{estimatedWidthMeters:s.estimatedWidthMeters||24,estimatedHeightMeters:s.estimatedHeightMeters||16,scaleReasoning:s.scaleReasoning||"Estimated from doorway openings (~0.9m) and office layout proportions.",walls:d,rooms:s.rooms||[],recommendedAccessPoints:(s.recommendedAccessPoints||[]).map((g,_)=>({id:g.id||`ap_${_+1}`,name:g.name||`AP-${_+1}`,sku:g.sku||(_===0?"NW-400":_===1?"NW-700":"NW-200"),x:l(g.x),y:l(g.y),txPowerDbm:g.txPowerDbm??20,azimuthDeg:g.azimuthDeg??0,reason:g.reason||"Auto-placed for balanced RF coverage"}))}}async function pm(s,e){const n=await Gv(s),r=500,a=document.createElement("canvas");a.width=r,a.height=r;const l=a.getContext("2d");l.fillStyle="#ffffff",l.fillRect(0,0,r,r),l.drawImage(n,0,0,r,r);const{data:d}=l.getImageData(0,0,r,r),u=new Uint8Array(r*r),p=new Uint8Array(r*r);let m=0;for(let U=0;U<r*r;U++){const I=d[U*4],F=d[U*4+1],O=d[U*4+2];if(d[U*4+3]<40){u[U]=255;continue}const Y=Math.round(.299*I+.587*F+.114*O);u[U]=Y,Y<185&&m++,O>I+25&&F>I+15&&(p[U]=1)}const v=m/(r*r)>.25?135:185,g=(U,I)=>{if(U<0||U>=r||I<0||I>=r)return!1;const F=I*r+U;return u[F]<v||p[F]===1},_=26,S=22,E=[],w=[],y=(U,I,F)=>{let O=0,A=0;for(;O<S&&g(F?U:U-O-1,F?I-O-1:I);)O++;for(;A<S&&g(F?U:U+A+1,F?I+A+1:I);)A++;return 1+O+A};for(let U=4;U<r-4;U++){let I=-1;for(let F=4;F<r-4;F++)if(g(F,U))I===-1&&(I=F);else if(I!==-1){if(F-I>=_){const A=Math.floor((I+F)/2),Y=y(A,U,!0);Y>=1&&Y<=S&&E.push({x1:I,x2:F-1,y:U,thick:Y,isCyan:p[U*r+A]===1})}I=-1}if(I!==-1&&r-4-I>=_){const F=Math.floor((I+r-4)/2),O=y(F,U,!0);O>=1&&O<=S&&E.push({x1:I,x2:r-5,y:U,thick:O,isCyan:p[U*r+F]===1})}}for(let U=4;U<r-4;U++){let I=-1;for(let F=4;F<r-4;F++)if(g(U,F))I===-1&&(I=F);else if(I!==-1){if(F-I>=_){const A=Math.floor((I+F)/2),Y=y(U,A,!1);Y>=1&&Y<=S&&w.push({y1:I,y2:F-1,x:U,thick:Y,isCyan:p[A*r+U]===1})}I=-1}if(I!==-1&&r-4-I>=_){const F=Math.floor((I+r-4)/2),O=y(U,F,!1);O>=1&&O<=S&&w.push({y1:I,y2:r-5,x:U,thick:O,isCyan:p[F*r+U]===1})}}const M=(U,I)=>{const F=[],O=new Array(U.length).fill(!1);for(let A=0;A<U.length;A++){if(O[A])continue;O[A]=!0;const Y=[U[A]];for(let xe=A+1;xe<U.length;xe++){if(O[xe])continue;const z=U[A],K=U[xe];if(I){const ce=Math.abs(z.y-K.y),le=Math.min(z.x2,K.x2)-Math.max(z.x1,K.x1);ce<=10&&le>-12&&(Y.push(K),O[xe]=!0)}else{const ce=Math.abs(z.x-K.x),le=Math.min(z.y2,K.y2)-Math.max(z.y1,K.y1);ce<=10&&le>-12&&(Y.push(K),O[xe]=!0)}}if(I){const xe=Math.min(...Y.map(Se=>Se.x1)),z=Math.max(...Y.map(Se=>Se.x2)),K=Math.round(Y.reduce((Se,Ae)=>Se+Ae.y,0)/Y.length),ce=Math.max(Y.length,...Y.map(Se=>Se.thick)),le=Y.some(Se=>Se.isCyan);F.push({x1:xe*2,y1:K*2,x2:z*2,y2:K*2,thicknessPx:ce,isCyan:le})}else{const xe=Math.min(...Y.map(Se=>Se.y1)),z=Math.max(...Y.map(Se=>Se.y2)),K=Math.round(Y.reduce((Se,Ae)=>Se+Ae.x,0)/Y.length),ce=Math.max(Y.length,...Y.map(Se=>Se.thick)),le=Y.some(Se=>Se.isCyan);F.push({x1:K*2,y1:xe*2,x2:K*2,y2:z*2,thicknessPx:ce,isCyan:le})}}return F};let N=[...M(E,!0),...M(w,!1)];N=N.filter(U=>Math.hypot(U.x2-U.x1,U.y2-U.y1)>=45),N.length>80&&(N.sort((U,I)=>Math.hypot(I.x2-I.x1,I.y2-I.y1)-Math.hypot(U.x2-U.x1,U.y2-U.y1)),N=N.slice(0,80)),N=(U=>{const I=new Array(U.length).fill(!1),F=[];for(let O=0;O<U.length;O++){if(I[O])continue;let A={...U[O],detectedOpeningGap:null,openingType:null};I[O]=!0;const Y=Math.abs(A.y2-A.y1)<Math.abs(A.x2-A.x1);for(let xe=O+1;xe<U.length;xe++){if(I[xe])continue;const z=U[xe],K=Math.abs(z.y2-z.y1)<Math.abs(z.x2-z.x1);if(Y===K)if(Y){if(Math.abs(A.y1-z.y1)>16)continue;const ce=Math.min(A.x1,A.x2),le=Math.max(A.x1,A.x2),Se=Math.min(z.x1,z.x2),Ae=Math.max(z.x1,z.x2),We=Se>le?Se-le:ce>Ae?ce-Ae:-1;if(We>=22&&We<=92){const ft=Math.min(ce,Se),gt=Math.max(le,Ae),He=Se>le?(le+Se)/2:(Ae+ce)/2,G=Math.max(.18,Math.min(.82,(He-ft)/Math.max(1,gt-ft)));A={...A,x1:ft,x2:gt,y1:Math.round((A.y1+z.y1)/2),y2:Math.round((A.y2+z.y2)/2),thicknessPx:Math.max(A.thicknessPx,z.thicknessPx),detectedOpeningGap:We,openingPos:G},I[xe]=!0;break}}else{if(Math.abs(A.x1-z.x1)>16)continue;const ce=Math.min(A.y1,A.y2),le=Math.max(A.y1,A.y2),Se=Math.min(z.y1,z.y2),Ae=Math.max(z.y1,z.y2),We=Se>le?Se-le:ce>Ae?ce-Ae:-1;if(We>=22&&We<=92){const ft=Math.min(ce,Se),gt=Math.max(le,Ae),He=Se>le?(le+Se)/2:(Ae+ce)/2,G=Math.max(.18,Math.min(.82,(He-ft)/Math.max(1,gt-ft)));A={...A,y1:ft,y2:gt,x1:Math.round((A.x1+z.x1)/2),x2:Math.round((A.x2+z.x2)/2),thicknessPx:Math.max(A.thicknessPx,z.thicknessPx),detectedOpeningGap:We,openingPos:G},I[xe]=!0;break}}}F.push(A)}return F})(N);let D=100,ne=900,B=100,H=900;N.length>0&&(D=Math.min(...N.map(U=>Math.min(U.x1,U.x2))),ne=Math.max(...N.map(U=>Math.max(U.x1,U.x2))),B=Math.min(...N.map(U=>Math.min(U.y1,U.y2))),H=Math.max(...N.map(U=>Math.max(U.y1,U.y2))));const $=N.map(U=>U.thicknessPx).sort((U,I)=>U-I),P=$[Math.floor($.length/2)]||4,C=N.map((U,I)=>{const F=Math.abs(U.x1-D)<35&&Math.abs(U.x2-D)<35||Math.abs(U.x1-ne)<35&&Math.abs(U.x2-ne)<35||Math.abs(U.y1-B)<35&&Math.abs(U.y2-B)<35||Math.abs(U.y1-H)<35&&Math.abs(U.y2-H)<35;let O="int_drywall",A=.86,Y=`Standard interior wall thickness (${U.thicknessPx}px) -> Interior Drywall`;F?(O="ext_concrete",A=.94,Y=`Outer building perimeter hull (${U.thicknessPx}px) -> Exterior Concrete`):U.isCyan||U.thicknessPx<=Math.max(2,P-2)?(O="int_glass",A=.72,Y=`Thin/glazed line profile (${U.thicknessPx}px) -> Glass Partition`):U.thicknessPx>=P+3&&(O="core_reinforced",A=.82,Y=`Heavy structural wall thickness (${U.thicknessPx}px) -> Reinforced Core`);const xe=U.detectedOpeningGap!==null,z=xe&&F,K=xe&&!F;return{id:`cv_wall_${I+1}`,x1:U.x1,y1:U.y1,x2:U.x2,y2:U.y2,specId:O,confidence:A,hasDoor:K,hasWindow:z,doorPos:K?U.openingPos??.5:.5,windowPos:z?U.openingPos??.5:.5,reason:z?`${Y} (Window break detected in plan)`:K?`${Y} (Doorway gap detected in plan)`:Y}}),X=n.width/Math.max(1,n.height),Q=18,j=Math.max(12,Math.round(Q*X)),q=Math.max(200,ne-D),re=Math.max(200,H-B),Z=[{id:"ap_cv_1",name:"AP-1 (West Zone)",sku:"NW-400",x:Math.round(D+q*.28),y:Math.round(B+re*.35),txPowerDbm:20,azimuthDeg:0,reason:"Auto-placed in West Zone by Local CV analyzer"},{id:"ap_cv_2",name:"AP-2 (East Zone)",sku:"NW-700",x:Math.round(D+q*.74),y:Math.round(B+re*.35),txPowerDbm:21,azimuthDeg:0,reason:"Auto-placed in East Zone by Local CV analyzer"},{id:"ap_cv_3",name:"AP-3 (South Zone)",sku:"NW-200",x:Math.round(D+q*.52),y:Math.round(B+re*.72),txPowerDbm:20,azimuthDeg:0,reason:"Auto-placed in South Zone by Local CV analyzer"}];return jv({estimatedWidthMeters:j,estimatedHeightMeters:Q,scaleReasoning:`Extracted via Local Browser CV (${n.width}×${n.height}px image, 0 API cost).`,walls:C,rooms:[],recommendedAccessPoints:Z},e,18)}function Gv(s){return new Promise((e,n)=>{const r=new Image;r.crossOrigin="anonymous",r.onload=()=>e(r),r.onerror=a=>n(a),r.src=s})}function Rg({probe:s,screenX:e,screenY:n}){var v,g,_;const[r,a]=Fe.useState(!1),l=Fe.useRef(null),d=Fe.useRef({x:e,y:n});if(Fe.useEffect(()=>{const S=d.current.x!==e||d.current.y!==n;return d.current={x:e,y:n},S&&(a(!0),l.current&&clearTimeout(l.current),l.current=setTimeout(()=>{a(!1)},180)),()=>{l.current&&clearTimeout(l.current)}},[e,n]),!s)return null;const u=296,p=Math.max(12,Math.min(window.innerWidth-u-14,e+18)),m=Math.max(12,Math.min(window.innerHeight-280,n+16));return f.jsxs("div",{style:{position:"fixed",left:p,top:m,width:u,background:r?"rgba(11, 16, 27, 0.56)":"#0b101b",backdropFilter:r?"blur(4px)":"none",opacity:r?.28:1,transition:"opacity 140ms ease, background 140ms ease",border:"1px solid rgba(148, 163, 184, 0.22)",borderTop:`2.5px solid ${s.qualityColor}`,borderRadius:10,padding:"10px 12px",color:"#f8fafc",fontSize:11,fontVariantNumeric:"tabular-nums",boxShadow:r?"0 4px 14px rgba(0, 0, 0, 0.25)":"0 16px 36px rgba(0, 0, 0, 0.65)",pointerEvents:"none",zIndex:9999},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:8},children:[f.jsxs("div",{style:{display:"flex",alignItems:"baseline",gap:6},children:[f.jsxs("span",{style:{fontSize:18,fontWeight:700,color:s.qualityColor,letterSpacing:"-0.02em",lineHeight:1.1},children:[s.rssiDbm," dBm"]}),f.jsx("span",{style:{fontSize:10,fontWeight:600,color:"#94a3b8",background:"rgba(148, 163, 184, 0.12)",padding:"1px 5px",borderRadius:4},children:s.band})]}),f.jsx("span",{style:{background:s.qualityColor,color:"#0b101b",padding:"2px 8px",borderRadius:999,fontWeight:700,fontSize:10,letterSpacing:"0.02em",lineHeight:1.3},children:s.qualityLabel})]}),f.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.88)",borderRadius:8,padding:"7px 9px",marginBottom:8,border:"1px solid rgba(148, 163, 184, 0.14)"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontWeight:600,color:s.servingCount===0?"#f87171":"#38bdf8",fontSize:11.5,marginBottom:6},children:[f.jsx(Zo,{size:12,strokeWidth:2.2,style:{flexShrink:0}}),s.servingCount===0?f.jsxs(f.Fragment,{children:[f.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:"No Serving AP (Below -75 dBm)"}),f.jsx("span",{style:{marginLeft:"auto",fontSize:9.5,fontWeight:600,color:"#fca5a5",background:"rgba(239, 68, 68, 0.14)",padding:"1px 6px",borderRadius:4,whiteSpace:"nowrap"},children:"0 APs"})]}):f.jsxs(f.Fragment,{children:[f.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(v=s.servingAp)==null?void 0:v.name}),f.jsx("span",{style:{color:"#64748b",fontWeight:500},children:"·"}),f.jsx("span",{style:{color:"#cbd5e1",fontSize:10.5,fontWeight:500},children:((g=s.skuProfile)==null?void 0:g.sku)||"NW-400"}),s.fromOtherFloor&&f.jsx("span",{style:{color:"#fbbf24",fontSize:9.5,fontWeight:600,background:"rgba(245, 158, 11, 0.14)",padding:"1px 5px",borderRadius:4,whiteSpace:"nowrap"},children:s.sourceFloorName}),f.jsx("span",{style:{marginLeft:"auto",fontSize:9.5,fontWeight:600,color:s.servingCount===1?"#fbbf24":"#34d399",background:s.servingCount===1?"rgba(245, 158, 11, 0.14)":"rgba(16, 185, 129, 0.14)",padding:"1px 6px",borderRadius:4,whiteSpace:"nowrap"},children:s.servingCount===1?"1 AP (No Backup)":`${s.servingCount} Serving APs`})]})]}),s.servingCount===0&&s.nearestUnreachableLink&&f.jsxs("div",{style:{fontSize:10,color:"#94a3b8",marginBottom:5},children:["Nearest: ",(_=s.nearestUnreachableLink.ap)==null?void 0:_.name," (",s.nearestUnreachableLink.rssiDbm," dBm)"]}),f.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.25fr 0.85fr",gap:6,paddingTop:5,borderTop:"1px solid rgba(148, 163, 184, 0.12)"},children:[f.jsxs("div",{children:[f.jsx("div",{style:Fu,children:"SNR"}),f.jsxs("div",{style:zu,children:[s.snrDb," dB"]})]}),f.jsxs("div",{style:{borderLeft:"1px solid rgba(148, 163, 184, 0.12)",paddingLeft:7},children:[f.jsx("div",{style:Fu,children:"Est. PHY"}),f.jsx("div",{style:zu,children:s.servingCount===0?"0 Mbps":`~${s.estimatedPhyMbps} Mbps`})]}),f.jsxs("div",{style:{borderLeft:"1px solid rgba(148, 163, 184, 0.12)",paddingLeft:7},children:[f.jsx("div",{style:Fu,children:"Dist"}),f.jsxs("div",{style:zu,children:[s.distance3dMeters,"m"]})]})]}),s.secondaryLinks&&s.secondaryLinks.length>0&&f.jsxs("div",{style:{marginTop:6,paddingTop:5,borderTop:"1px dashed rgba(148, 163, 184, 0.18)",display:"flex",flexDirection:"column",gap:3,fontSize:10},children:[f.jsxs("div",{style:{color:"#7dd3fc",fontWeight:600,fontSize:9.5,textTransform:"uppercase",letterSpacing:"0.04em"},children:["Backup Serving APs (",s.secondaryLinks.length,")"]}),s.secondaryLinks.slice(0,3).map(S=>{var E;return f.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:6,color:"#cbd5e1"},children:[f.jsxs("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[S.ap.name," · ",(E=S.skuProfile)==null?void 0:E.sku,S.fromOtherFloor?` (${S.sourceFloorName})`:""]}),f.jsxs("span",{style:{color:"#38bdf8",fontWeight:600,flexShrink:0},children:[S.rssiDbm," dBm"]})]},S.ap.id)})]})]}),f.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[f.jsxs("div",{style:Ho,children:[f.jsxs("span",{style:Vo,children:["Base EIRP (",s.txPowerDbm,"dBm + ",s.gainDbi,"dBi)"]}),f.jsxs("strong",{style:{color:"#34d399",fontWeight:600},children:["+",s.eirpDbm," dBm"]})]}),s.patternLossDb>0&&f.jsxs("div",{style:Ho,children:[f.jsx("span",{style:Vo,children:"Directional Roll-off"}),f.jsxs("strong",{style:{color:"#fb923c",fontWeight:600},children:["-",s.patternLossDb," dB"]})]}),f.jsxs("div",{style:Ho,children:[f.jsxs("span",{style:Vo,children:["Free-Space Loss (",s.distance3dMeters,"m)"]}),f.jsxs("strong",{style:{color:"#cbd5e1",fontWeight:600},children:["-",s.fsplDb," dB"]})]}),s.slabLossDb>0&&f.jsxs("div",{style:Ho,children:[f.jsxs("span",{style:Vo,children:["Floor Slab (",s.floorDelta," floor",s.floorDelta>1?"s":"",")"]}),f.jsxs("strong",{style:{color:"#fbbf24",fontWeight:600},children:["-",s.slabLossDb," dB"]})]}),f.jsxs("div",{style:Ho,children:[f.jsxs("span",{style:Vo,children:["Walls Penetrated (",s.intersectedWalls.length,")"]}),f.jsx("strong",{style:{color:s.wallLossDb>0?"#facc15":"#34d399",fontWeight:600},children:s.wallLossDb>0?`-${s.wallLossDb} dB`:"0 dB (LOS)"})]}),s.intersectedWalls.length>0&&f.jsxs("div",{style:{marginTop:2,paddingTop:5,borderTop:"1px dashed rgba(148, 163, 184, 0.2)",display:"flex",flexDirection:"column",gap:3,fontSize:10,color:"#cbd5e1"},children:[s.intersectedWalls.slice(0,3).map((S,E)=>f.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:6,minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[f.jsx("span",{style:{width:7,height:7,borderRadius:2,background:S.specColor,flexShrink:0}}),f.jsxs("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[S.specName,S.throughDoor?" (Door)":""]})]}),f.jsxs("span",{style:{color:"#f87171",fontWeight:600,flexShrink:0},children:["-",S.lossDb," dB"]})]},E)),s.intersectedWalls.length>3&&f.jsxs("div",{style:{color:"#64748b",fontSize:9.5},children:["+",s.intersectedWalls.length-3," more wall(s)"]})]})]}),f.jsxs("div",{style:{marginTop:7,paddingTop:5,borderTop:"1px solid rgba(148, 163, 184, 0.14)",display:"flex",justifyContent:"space-between",color:"#64748b",fontSize:9.5},children:[f.jsxs("span",{children:["Pos: (",s.xMeters,"m, ",s.yMeters,"m)"]}),f.jsx("span",{children:"Noise: -92 dBm"})]})]})}const Fu={fontSize:9,fontWeight:600,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.04em",lineHeight:1.2},zu={fontSize:11,fontWeight:600,color:"#e2e8f0",marginTop:1,whiteSpace:"nowrap"},Ho={display:"flex",justifyContent:"space-between",alignItems:"center",gap:8,lineHeight:1.35},Vo={color:"#94a3b8",fontSize:10.5};function Wv({walls:s,wallSpecs:e,accessPoints:n,otherFloors:r=[],currentFloorIndex:a=0,currentElevationM:l=0,slabAttenuationDb:d=20,apCatalog:u=Bn,rfBand:p="5GHz",widthMeters:m=28,heightMeters:v=18,rooms:g,floorPlanDataUrl:_,heatmapDataUrl:S,showHeatmap:E,selectedWallId:w,onSelectWall:y,selectedApId:M,onSelectAp:N,onUpdateWall:k,onAddWall:D,onUpdateAp:ne,onAddAp:B,onDeleteAp:H,activeTool:$="select",onSelectTool:P,defaultDrawSpecId:C="int_drywall"}){var qe;const X=Fe.useRef(null),[Q,j]=Fe.useState(null),[q,re]=Fe.useState(null),[Z,U]=Fe.useState(null),[I,F]=Fe.useState(null),[O,A]=Fe.useState(null),[Y,xe]=Fe.useState(!1),[z,K]=Fe.useState({x:0,y:0,w:1e3,h:1e3}),ce=Fe.useRef(z);ce.current=z;const le=new Map(e.map(ae=>[ae.specId,ae])),Se=new Map(u.map(ae=>[ae.sku,ae])),Ae=(ae,Te,R,b)=>{const J=Math.max(160,Math.min(1e3,R)),fe=Math.max(160,Math.min(1e3,b)),Ee=Math.max(0,Math.min(1e3-J,ae)),he=Math.max(0,Math.min(1e3-fe,Te));return{x:Ee,y:he,w:J,h:fe}},We=(ae,Te=null,R=null)=>{K(b=>{const J=Math.max(160,Math.min(1e3,b.w*ae)),fe=J,Ee=Te??b.x+b.w/2,he=R??b.y+b.h/2,Pe=(Ee-b.x)/b.w,Ce=(he-b.y)/b.h;return Ae(Ee-Pe*J,he-Ce*fe,J,fe)})};Fe.useEffect(()=>{const ae=X.current;if(!ae)return;const Te=R=>{R.preventDefault();const b=ae.getBoundingClientRect(),J=ce.current,fe=J.x+(R.clientX-b.left)/b.width*J.w,Ee=J.y+(R.clientY-b.top)/b.height*J.h,he=R.deltaY>0?1.15:.87;We(he,fe,Ee)};return ae.addEventListener("wheel",Te,{passive:!1}),()=>ae.removeEventListener("wheel",Te)},[]);const ft=(ae,Te=!0)=>{const R=X.current;if(!R)return{x:500,y:500};const b=R.getBoundingClientRect(),J=ce.current,fe=J.x+(ae.clientX-b.left)/b.width*J.w,Ee=J.y+(ae.clientY-b.top)/b.height*J.h,he=Math.max(0,Math.min(1e3,Math.round(fe))),Pe=Math.max(0,Math.min(1e3,Math.round(Ee)));if(Te){const Ce=Math.max(6,Math.round(14*(J.w/1e3)));for(const Ue of s)if((Q==null?void 0:Q.wallId)!==Ue.id){if(Math.hypot(he-Ue.x1,Pe-Ue.y1)<=Ce)return{x:Ue.x1,y:Ue.y1};if(Math.hypot(he-Ue.x2,Pe-Ue.y2)<=Ce)return{x:Ue.x2,y:Ue.y2}}}return{x:he,y:Pe}},gt=ae=>{if(ae.button===1||ae.button===2||ae.shiftKey||$==="select"&&z.w<999&&(ae.target===X.current||ae.target.tagName==="image")){ae.preventDefault(),j({type:"pan",startClientX:ae.clientX,startClientY:ae.clientY,startVb:{...z},moved:!1});return}const R=ft(ae);if($==="add_ap"){B==null||B({id:`ap_${Date.now()}`,name:`AP-${((n==null?void 0:n.length)||0)+1}`,sku:"NW-400",x:R.x,y:R.y,txPowerDbm:20,azimuthDeg:0,reason:"Manually placed by user"});return}if($==="draw_wall"){re({x1:R.x,y1:R.y,x2:R.x,y2:R.y});return}(ae.target===X.current||ae.target.tagName==="image")&&(y==null||y(null),N==null||N(null))},He=ae=>{if((Q==null?void 0:Q.type)==="pan"){const J=X.current;if(!J)return;const fe=J.getBoundingClientRect(),Ee=(ae.clientX-Q.startClientX)/fe.width*Q.startVb.w,he=(ae.clientY-Q.startClientY)/fe.height*Q.startVb.h;Math.hypot(ae.clientX-Q.startClientX,ae.clientY-Q.startClientY)>4&&(Q.moved=!0),K(Ae(Q.startVb.x-Ee,Q.startVb.y-he,Q.startVb.w,Q.startVb.h)),U(null);return}const Te=ft(ae,!1),R=Ed({normX:Te.x,normY:Te.y,walls:s,wallSpecs:e,accessPoints:n,otherFloors:r,currentFloorIndex:a,currentElevationM:l,slabAttenuationDb:d,apCatalog:u,band:p,widthMeters:m,heightMeters:v});if(U(R?{probe:R,screenX:ae.clientX,screenY:ae.clientY}:null),q){const J=ft(ae,!0);let fe=J.x,Ee=J.y;Math.abs(fe-q.x1)<16&&(fe=q.x1),Math.abs(Ee-q.y1)<16&&(Ee=q.y1),re(he=>({...he,x2:fe,y2:Ee}));return}if(!Q)return;const b=ft(ae,Q.type==="vertex");if(Q.type==="ap")ne==null||ne(Q.apId,{x:b.x,y:b.y});else if(Q.type==="vertex"){const J=s.find(fe=>fe.id===Q.wallId);if(!J)return;Q.endpoint===1?k==null||k(J.id,{x1:b.x,y1:b.y}):k==null||k(J.id,{x2:b.x,y2:b.y})}},G=()=>{q&&(Math.hypot(q.x2-q.x1,q.y2-q.y1)>=20&&(D==null||D({id:`wall_user_${Date.now()}`,x1:q.x1,y1:q.y1,x2:q.x2,y2:q.y2,specId:C,confidence:1,hasDoor:!1,reason:"Manually drawn by user"})),re(null)),(Q==null?void 0:Q.type)==="pan"&&!Q.moved&&(y==null||y(null),N==null||N(null)),j(null)},Ve=Z==null?void 0:Z.probe,Ke=Math.round(1e3/z.w*100),xt=z.w<999;return f.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"radial-gradient(circle at 50% 45%, #111827 0%, #0b101b 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:14,boxSizing:"border-box",overflow:"hidden",userSelect:"none"},children:[P&&f.jsx("div",{className:"canvas-tool-rail",role:"toolbar","aria-label":"2D canvas tools",children:[{id:"select",label:"Select & Probe (V)",kbd:"V",Icon:_v},{id:"draw_wall",label:"Draw Wall (W)",kbd:"W",Icon:bv},{id:"add_ap",label:"Place AP (A)",kbd:"A",Icon:gf}].map(({id:ae,label:Te,kbd:R,Icon:b})=>f.jsxs("button",{type:"button",onClick:()=>P(ae),title:Te,"aria-label":Te,"aria-pressed":$===ae,className:`canvas-tool-btn ${$===ae?"active":""}`,children:[f.jsx(b,{size:15,strokeWidth:2.1}),f.jsx("span",{className:"kbd-hint",children:R})]},ae))}),f.jsxs("div",{className:"canvas-glass-pill",style:{position:"absolute",top:12,right:12,zIndex:20,gap:2,padding:4},children:[f.jsx("button",{type:"button",onClick:()=>We(1.25),disabled:z.w>=1e3,className:"canvas-icon-btn",title:"Zoom Out","aria-label":"Zoom Out",children:f.jsx(Uv,{size:14,strokeWidth:2})}),f.jsxs("span",{style:{minWidth:46,textAlign:"center",fontSize:11.5,fontWeight:600,color:"#e2e8f0",fontVariantNumeric:"tabular-nums",letterSpacing:"0.01em"},children:[Ke,"%"]}),f.jsx("button",{type:"button",onClick:()=>We(.8),disabled:z.w<=165,className:"canvas-icon-btn",title:"Zoom In","aria-label":"Zoom In",children:f.jsx(kv,{size:14,strokeWidth:2})}),xt&&f.jsxs(f.Fragment,{children:[f.jsx("div",{style:{width:1,height:16,background:"rgba(148, 163, 184, 0.2)",margin:"0 2px"}}),f.jsxs("button",{type:"button",onClick:()=>K({x:0,y:0,w:1e3,h:1e3}),className:"canvas-icon-btn canvas-icon-btn-wide",title:"Reset Zoom",children:[f.jsx(Ag,{size:12,strokeWidth:2.2}),f.jsx("span",{children:"Reset"})]})]})]}),f.jsxs("svg",{ref:X,viewBox:`${z.x} ${z.y} ${z.w} ${z.h}`,preserveAspectRatio:"none",onPointerDown:gt,onPointerMove:He,onPointerUp:G,onContextMenu:ae=>ae.preventDefault(),onPointerLeave:()=>{U(null),F(null),A(null),(Q==null?void 0:Q.type)==="pan"&&j(null)},style:{width:"100%",height:"100%",maxWidth:1120,maxHeight:760,borderRadius:12,border:"1px solid rgba(148, 163, 184, 0.22)",boxShadow:"0 16px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(15, 23, 42, 0.7)",background:"#f8fafc",cursor:(Q==null?void 0:Q.type)==="pan"?"grabbing":$==="draw_wall"||$==="add_ap"?"crosshair":xt?"grab":"default"},children:[_&&f.jsx("image",{href:_,x:"0",y:"0",width:"1000",height:"1000",preserveAspectRatio:"none",opacity:"0.88"}),E&&S&&f.jsx("image",{href:S,x:"0",y:"0",width:"1000",height:"1000",preserveAspectRatio:"none",opacity:"0.78",style:{pointerEvents:"none"}}),s.map(ae=>{const Te=le.get(ae.specId)||e[0],R=ae.id===w,b=ae.id===I&&!R,J=(ae.confidence??1)<.75,fe=Math.max(6,Math.round(((Te==null?void 0:Te.thicknessM)||.15)*48)),Ee=(ae.x1+ae.x2)/2,he=(ae.y1+ae.y2)/2;return f.jsxs("g",{onPointerEnter:()=>F(ae.id),onPointerLeave:()=>F(Pe=>Pe===ae.id?null:Pe),children:[(R||J||b)&&f.jsx("line",{x1:ae.x1,y1:ae.y1,x2:ae.x2,y2:ae.y2,stroke:R?"#facc15":J?"#f97316":"#38bdf8",strokeWidth:R?fe+10:fe+7,strokeLinecap:"round",strokeDasharray:J&&!R?"10 6":void 0,opacity:R?.82:J?.65:.4}),f.jsx("line",{x1:ae.x1,y1:ae.y1,x2:ae.x2,y2:ae.y2,stroke:(Te==null?void 0:Te.color)||"#3b82f6",strokeWidth:fe,strokeLinecap:"square",style:{cursor:"pointer"},onPointerDown:Pe=>{Pe.stopPropagation(),y==null||y(ae.id)}}),ae.hasDoor&&f.jsx("circle",{cx:ae.x1+(ae.x2-ae.x1)*(ae.doorPos??.5),cy:ae.y1+(ae.y2-ae.y1)*(ae.doorPos??.5),r:7,fill:"#fef08a",stroke:"#0f172a",strokeWidth:2,style:{cursor:"pointer"},onPointerDown:Pe=>{Pe.stopPropagation(),y==null||y(ae.id)},children:f.jsx("title",{children:"Doorway Opening (Reduced RF Attenuation)"})}),ae.hasWindow&&f.jsx("rect",{x:ae.x1+(ae.x2-ae.x1)*(ae.windowPos??.5)-7,y:ae.y1+(ae.y2-ae.y1)*(ae.windowPos??.5)-7,width:14,height:14,rx:3,fill:"#38bdf8",stroke:"#0f172a",strokeWidth:2,style:{cursor:"pointer"},onPointerDown:Pe=>{Pe.stopPropagation(),y==null||y(ae.id)},children:f.jsx("title",{children:"Window Opening"})}),J&&!R&&f.jsxs("g",{transform:`translate(${Ee}, ${he-14})`,style:{cursor:"pointer"},onPointerDown:Pe=>{Pe.stopPropagation(),y==null||y(ae.id)},children:[f.jsx("rect",{x:"-38",y:"-10",width:"76",height:"18",rx:"6",fill:"rgba(234, 88, 12, 0.94)",stroke:"rgba(255, 255, 255, 0.35)",strokeWidth:"0.8"}),f.jsxs("text",{x:"0",y:"3",textAnchor:"middle",fill:"#ffffff",fontSize:"9.5",fontWeight:"700",children:["Review (",Math.round(ae.confidence*100),"%)"]})]}),R&&f.jsxs(f.Fragment,{children:[f.jsxs("g",{transform:`translate(${ae.x1}, ${ae.y1})`,style:{cursor:"move"},onPointerDown:Pe=>{Pe.stopPropagation(),j({type:"vertex",wallId:ae.id,endpoint:1})},children:[f.jsx("circle",{r:9,fill:"#facc15",stroke:"#0f172a",strokeWidth:2.5}),f.jsx("circle",{r:2.5,fill:"#0f172a"})]}),f.jsxs("g",{transform:`translate(${ae.x2}, ${ae.y2})`,style:{cursor:"move"},onPointerDown:Pe=>{Pe.stopPropagation(),j({type:"vertex",wallId:ae.id,endpoint:2})},children:[f.jsx("circle",{r:9,fill:"#facc15",stroke:"#0f172a",strokeWidth:2.5}),f.jsx("circle",{r:2.5,fill:"#0f172a"})]})]})]},ae.id)}),Ve&&f.jsx("g",{style:{pointerEvents:"none"},children:Ve.servingCount===0?f.jsxs(f.Fragment,{children:[f.jsx("circle",{cx:Ve.normX,cy:Ve.normY,r:11,fill:"rgba(239, 68, 68, 0.16)",stroke:"#ef4444",strokeWidth:2,strokeDasharray:"3 3"}),f.jsx("line",{x1:Ve.normX-4.5,y1:Ve.normY-4.5,x2:Ve.normX+4.5,y2:Ve.normY+4.5,stroke:"#ef4444",strokeWidth:2,strokeLinecap:"round"}),f.jsx("line",{x1:Ve.normX+4.5,y1:Ve.normY-4.5,x2:Ve.normX-4.5,y2:Ve.normY+4.5,stroke:"#ef4444",strokeWidth:2,strokeLinecap:"round"})]}):f.jsxs(f.Fragment,{children:[(Ve.secondaryLinks||[]).filter(ae=>!ae.fromOtherFloor).map(ae=>{const Te=(ae.ap.x+Ve.normX)/2,R=(ae.ap.y+Ve.normY)/2;return f.jsxs("g",{children:[f.jsx("line",{x1:ae.ap.x,y1:ae.ap.y,x2:Ve.normX,y2:Ve.normY,stroke:"#38bdf8",strokeWidth:1.8,strokeDasharray:"4 4",opacity:.62}),f.jsx("rect",{x:Te-24,y:R-8,width:48,height:15,rx:4,fill:"rgba(15, 23, 42, 0.85)",stroke:"rgba(56, 189, 248, 0.45)",strokeWidth:.8}),f.jsx("text",{x:Te,y:R+3,textAnchor:"middle",fill:"#7dd3fc",fontSize:"8.5",fontWeight:"600",children:ae.rssiDbm})]},`sec_${ae.ap.id}`)}),Ve.primaryLink&&!Ve.primaryLink.fromOtherFloor&&f.jsx("line",{x1:Ve.primaryLink.ap.x,y1:Ve.primaryLink.ap.y,x2:Ve.normX,y2:Ve.normY,stroke:Ve.qualityColor,strokeWidth:2.8,strokeDasharray:"7 4",opacity:.95}),(((qe=Ve.primaryLink)==null?void 0:qe.intersectedWalls)||[]).map((ae,Te)=>f.jsx("g",{transform:`translate(${ae.hitX}, ${ae.hitY})`,children:f.jsx("circle",{r:5.5,fill:"#ef4444",stroke:"#ffffff",strokeWidth:1.8})},Te)),f.jsx("circle",{cx:Ve.normX,cy:Ve.normY,r:5.5,fill:Ve.qualityColor,stroke:"#0f172a",strokeWidth:2})]})}),q&&f.jsx("line",{x1:q.x1,y1:q.y1,x2:q.x2,y2:q.y2,stroke:"#10b981",strokeWidth:9,strokeLinecap:"round",strokeDasharray:"8 6"}),(n||[]).map(ae=>{var Pe,Ce,Ue;const Te=Se.get(ae.sku),R=((Pe=Te==null?void 0:Te.pattern)==null?void 0:Pe.type)==="directional",b=O===ae.id,J=M===ae.id,fe=(ae.azimuthDeg??0)*Math.PI/180,Ee=(((Ce=Te==null?void 0:Te.pattern)==null?void 0:Ce.horizontalBeamwidthDeg)||60)*Math.PI/360,he=Math.max(74,Math.min(136,(((Ue=ae.name)==null?void 0:Ue.length)||4)*6.4+20));return f.jsxs("g",{transform:`translate(${ae.x}, ${ae.y})`,style:{cursor:(Q==null?void 0:Q.type)==="ap"&&Q.apId===ae.id?"grabbing":"grab"},onPointerEnter:()=>A(ae.id),onPointerLeave:()=>A(lt=>lt===ae.id?null:lt),onPointerDown:lt=>{lt.stopPropagation(),N==null||N(ae.id),j({type:"ap",apId:ae.id})},children:[R&&f.jsx("polygon",{points:`0,0 ${Math.cos(fe-Ee)*95},${Math.sin(fe-Ee)*95} ${Math.cos(fe)*110},${Math.sin(fe)*110} ${Math.cos(fe+Ee)*95},${Math.sin(fe+Ee)*95}`,fill:"rgba(56, 189, 248, 0.2)",stroke:"#38bdf8",strokeWidth:1.5,strokeDasharray:"4 3"}),f.jsx("circle",{r:J||b?26:24,fill:J?"rgba(56, 189, 248, 0.22)":b?"rgba(16, 185, 129, 0.24)":"rgba(16, 185, 129, 0.14)",stroke:J?"#38bdf8":"#10b981",strokeWidth:J||b?2.2:1.6,strokeDasharray:J?"none":"4 3"}),f.jsx("circle",{r:13.5,fill:"#059669",stroke:J?"#38bdf8":"#ffffff",strokeWidth:2.2}),f.jsx("text",{y:3,textAnchor:"middle",fill:"#ffffff",fontSize:"7.5",fontWeight:"700",letterSpacing:"0.02em",children:ae.sku||"AP"}),f.jsx("rect",{x:-he/2,y:"17",width:he,height:"18",rx:"6",fill:"rgba(15, 23, 42, 0.92)",stroke:J?"rgba(56, 189, 248, 0.85)":b?"rgba(56, 189, 248, 0.6)":"rgba(148, 163, 184, 0.35)",strokeWidth:"1"}),f.jsx("text",{y:"29",textAnchor:"middle",fill:"#f1f5f9",fontSize:"9.5",fontWeight:"600",children:ae.name}),H&&f.jsxs("g",{transform:"translate(17, -15)",style:{cursor:"pointer"},onPointerDown:lt=>{lt.stopPropagation(),H(ae.id)},children:[f.jsxs("title",{children:["Remove ",ae.name]}),f.jsx("circle",{r:8.5,fill:"#ef4444",stroke:"#ffffff",strokeWidth:1.6}),f.jsx("line",{x1:"-3.2",y1:"-3.2",x2:"3.2",y2:"3.2",stroke:"#ffffff",strokeWidth:1.7,strokeLinecap:"round"}),f.jsx("line",{x1:"3.2",y1:"-3.2",x2:"-3.2",y2:"3.2",stroke:"#ffffff",strokeWidth:1.7,strokeLinecap:"round"})]})]},ae.id)})]}),Z&&f.jsx(Rg,{probe:Z.probe,screenX:Z.screenX,screenY:Z.screenY}),f.jsxs("div",{className:`canvas-help-anchor ${Y?"open":""}`,children:[f.jsx("button",{type:"button",onClick:()=>xe(ae=>!ae),onBlur:()=>xe(!1),className:`canvas-help-btn ${Y?"active":""}`,title:"2D Controls & Shortcuts","aria-label":"2D Controls & Shortcuts",children:f.jsx(bg,{size:15})}),f.jsxs("div",{className:"canvas-help-popover",children:[f.jsx("div",{style:{fontWeight:600,color:"#f8fafc",marginBottom:2},children:"2D Viewport Controls"}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Tools: Select / Wall / AP"}),f.jsx("span",{className:"canvas-help-key",children:"V / W / A"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Zoom in / out"}),f.jsx("span",{className:"canvas-help-key",children:"Scroll"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Pan zoomed canvas"}),f.jsx("span",{className:"canvas-help-key",children:"Drag / Shift+Drag"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Delete selected item"}),f.jsx("span",{className:"canvas-help-key",children:"Del"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Undo / Redo"}),f.jsx("span",{className:"canvas-help-key",children:"Ctrl+Z / Ctrl+Y"})]})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _f="170",Xv=0,mm=1,$v=2,Pg=1,Yv=2,Zi=3,tr=0,ti=1,Ai=2,Pr=0,qs=1,gm=2,xm=3,vm=4,qv=5,es=100,Kv=101,Zv=102,Qv=103,Jv=104,ey=200,ty=201,ny=202,iy=203,wd=204,bd=205,ry=206,sy=207,oy=208,ay=209,ly=210,cy=211,uy=212,dy=213,fy=214,Td=0,Ad=1,Cd=2,Qs=3,Rd=4,Pd=5,Dd=6,Ld=7,Dg=0,hy=1,py=2,Dr=0,my=1,gy=2,xy=3,vy=4,yy=5,_y=6,My=7,Lg=300,Js=301,eo=302,Id=303,Nd=304,ql=306,kd=1e3,ns=1001,Ud=1002,Ri=1003,Sy=1004,ol=1005,ki=1006,Ou=1007,is=1008,nr=1009,Ig=1010,Ng=1011,Qo=1012,Mf=1013,os=1014,Qi=1015,ea=1016,Sf=1017,Ef=1018,to=1020,kg=35902,Ug=1021,Fg=1022,Ci=1023,zg=1024,Og=1025,Ks=1026,no=1027,Bg=1028,wf=1029,Hg=1030,bf=1031,Tf=1033,kl=33776,Ul=33777,Fl=33778,zl=33779,Fd=35840,zd=35841,Od=35842,Bd=35843,Hd=36196,Vd=37492,jd=37496,Gd=37808,Wd=37809,Xd=37810,$d=37811,Yd=37812,qd=37813,Kd=37814,Zd=37815,Qd=37816,Jd=37817,ef=37818,tf=37819,nf=37820,rf=37821,Ol=36492,sf=36494,of=36495,Vg=36283,af=36284,lf=36285,cf=36286,Ey=3200,wy=3201,jg=0,by=1,Rr="",Jn="srgb",ro="srgb-linear",Kl="linear",Wt="srgb",Ps=7680,ym=519,Ty=512,Ay=513,Cy=514,Gg=515,Ry=516,Py=517,Dy=518,Ly=519,_m=35044,Mm="300 es",Ji=2e3,jl=2001;class so{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(n);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,d=a.length;l<d;l++)a[l].call(this,e);e.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bl=Math.PI/180,uf=180/Math.PI;function ta(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(zn[s&255]+zn[s>>8&255]+zn[s>>16&255]+zn[s>>24&255]+"-"+zn[e&255]+zn[e>>8&255]+"-"+zn[e>>16&15|64]+zn[e>>24&255]+"-"+zn[n&63|128]+zn[n>>8&255]+"-"+zn[n>>16&255]+zn[n>>24&255]+zn[r&255]+zn[r>>8&255]+zn[r>>16&255]+zn[r>>24&255]).toLowerCase()}function ei(s,e,n){return Math.max(e,Math.min(n,s))}function Iy(s,e){return(s%e+e)%e}function Bu(s,e,n){return(1-n)*s+n*e}function jo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Ht{constructor(e=0,n=0){Ht.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,a=e.elements;return this.x=a[0]*n+a[3]*r+a[6],this.y=a[1]*n+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(ei(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),a=Math.sin(n),l=this.x-e.x,d=this.y-e.y;return this.x=l*r-d*a+e.x,this.y=l*a+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,n,r,a,l,d,u,p,m){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,d,u,p,m)}set(e,n,r,a,l,d,u,p,m){const v=this.elements;return v[0]=e,v[1]=a,v[2]=u,v[3]=n,v[4]=l,v[5]=p,v[6]=r,v[7]=d,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,d=r[0],u=r[3],p=r[6],m=r[1],v=r[4],g=r[7],_=r[2],S=r[5],E=r[8],w=a[0],y=a[3],M=a[6],N=a[1],k=a[4],D=a[7],ne=a[2],B=a[5],H=a[8];return l[0]=d*w+u*N+p*ne,l[3]=d*y+u*k+p*B,l[6]=d*M+u*D+p*H,l[1]=m*w+v*N+g*ne,l[4]=m*y+v*k+g*B,l[7]=m*M+v*D+g*H,l[2]=_*w+S*N+E*ne,l[5]=_*y+S*k+E*B,l[8]=_*M+S*D+E*H,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8];return n*d*v-n*u*m-r*l*v+r*u*p+a*l*m-a*d*p}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8],g=v*d-u*m,_=u*p-v*l,S=m*l-d*p,E=n*g+r*_+a*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(a*m-v*r)*w,e[2]=(u*r-a*d)*w,e[3]=_*w,e[4]=(v*n-a*p)*w,e[5]=(a*l-u*n)*w,e[6]=S*w,e[7]=(r*p-m*n)*w,e[8]=(d*n-r*l)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,a,l,d,u){const p=Math.cos(l),m=Math.sin(l);return this.set(r*p,r*m,-r*(p*d+m*u)+d+e,-a*m,a*p,-a*(-m*d+p*u)+u+n,0,0,1),this}scale(e,n){return this.premultiply(Hu.makeScale(e,n)),this}rotate(e){return this.premultiply(Hu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Hu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<9;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hu=new Rt;function Wg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ny(){const s=Jo("canvas");return s.style.display="block",s}const Sm={};function qo(s){s in Sm||(Sm[s]=!0,console.warn(s))}function ky(s,e,n){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,n);break;default:r()}}setTimeout(l,n)})}function Uy(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fy(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Bt={enabled:!0,workingColorSpace:ro,spaces:{},convert:function(s,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===Wt&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===Wt&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rr?Kl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,n){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function er(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Em=[.64,.33,.3,.6,.15,.06],wm=[.2126,.7152,.0722],bm=[.3127,.329],Tm=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Bt.define({[ro]:{primaries:Em,whitePoint:bm,transfer:Kl,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:wm,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:Em,whitePoint:bm,transfer:Wt,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:wm,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}});let Ds;class zy{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Jo("canvas")),Ds.width=e.width,Ds.height=e.height;const r=Ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ds}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Jo("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let d=0;d<l.length;d++)l[d]=er(l[d]/255)*255;return r.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(er(n[r]/255)*255):n[r]=er(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Oy=0;class Xg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Oy++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let d=0,u=a.length;d<u;d++)a[d].isDataTexture?l.push(Vu(a[d].image)):l.push(Vu(a[d]))}else l=Vu(a);r.url=l}return n||(e.images[this.uuid]=r),r}}function Vu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zy.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let By=0;class Wn extends so{constructor(e=Wn.DEFAULT_IMAGE,n=Wn.DEFAULT_MAPPING,r=ns,a=ns,l=ki,d=is,u=Ci,p=nr,m=Wn.DEFAULT_ANISOTROPY,v=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=ta(),this.name="",this.source=new Xg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=d,this.anisotropy=m,this.format=u,this.internalFormat=null,this.type=p,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kd:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case Ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kd:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case Ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Lg;Wn.DEFAULT_ANISOTROPY=1;class ln{constructor(e=0,n=0,r=0,a=1){ln.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,a){return this.x=e,this.y=n,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*a+d[12]*l,this.y=d[1]*n+d[5]*r+d[9]*a+d[13]*l,this.z=d[2]*n+d[6]*r+d[10]*a+d[14]*l,this.w=d[3]*n+d[7]*r+d[11]*a+d[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,a,l;const p=e.elements,m=p[0],v=p[4],g=p[8],_=p[1],S=p[5],E=p[9],w=p[2],y=p[6],M=p[10];if(Math.abs(v-_)<.01&&Math.abs(g-w)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+_)<.1&&Math.abs(g+w)<.1&&Math.abs(E+y)<.1&&Math.abs(m+S+M-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const k=(m+1)/2,D=(S+1)/2,ne=(M+1)/2,B=(v+_)/4,H=(g+w)/4,$=(E+y)/4;return k>D&&k>ne?k<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(k),a=B/r,l=H/r):D>ne?D<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(D),r=B/a,l=$/a):ne<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(ne),r=H/l,a=$/l),this.set(r,a,l,n),this}let N=Math.sqrt((y-E)*(y-E)+(g-w)*(g-w)+(_-v)*(_-v));return Math.abs(N)<.001&&(N=1),this.x=(y-E)/N,this.y=(g-w)/N,this.z=(_-v)/N,this.w=Math.acos((m+S+M-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hy extends so{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new ln(0,0,e,n),this.scissorTest=!1,this.viewport=new ln(0,0,e,n);const a={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Wn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let u=0;u<d;u++)this.textures[u]=l.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const n=Object.assign({},e.texture.image);return this.texture.source=new Xg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class as extends Hy{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class $g extends Wn{constructor(e=null,n=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vy extends Wn{constructor(e=null,n=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:a},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class na{constructor(e=0,n=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=a}static slerpFlat(e,n,r,a,l,d,u){let p=r[a+0],m=r[a+1],v=r[a+2],g=r[a+3];const _=l[d+0],S=l[d+1],E=l[d+2],w=l[d+3];if(u===0){e[n+0]=p,e[n+1]=m,e[n+2]=v,e[n+3]=g;return}if(u===1){e[n+0]=_,e[n+1]=S,e[n+2]=E,e[n+3]=w;return}if(g!==w||p!==_||m!==S||v!==E){let y=1-u;const M=p*_+m*S+v*E+g*w,N=M>=0?1:-1,k=1-M*M;if(k>Number.EPSILON){const ne=Math.sqrt(k),B=Math.atan2(ne,M*N);y=Math.sin(y*B)/ne,u=Math.sin(u*B)/ne}const D=u*N;if(p=p*y+_*D,m=m*y+S*D,v=v*y+E*D,g=g*y+w*D,y===1-u){const ne=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=ne,m*=ne,v*=ne,g*=ne}}e[n]=p,e[n+1]=m,e[n+2]=v,e[n+3]=g}static multiplyQuaternionsFlat(e,n,r,a,l,d){const u=r[a],p=r[a+1],m=r[a+2],v=r[a+3],g=l[d],_=l[d+1],S=l[d+2],E=l[d+3];return e[n]=u*E+v*g+p*S-m*_,e[n+1]=p*E+v*_+m*g-u*S,e[n+2]=m*E+v*S+u*_-p*g,e[n+3]=v*E-u*g-p*_-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,a){return this._x=e,this._y=n,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,a=e._y,l=e._z,d=e._order,u=Math.cos,p=Math.sin,m=u(r/2),v=u(a/2),g=u(l/2),_=p(r/2),S=p(a/2),E=p(l/2);switch(d){case"XYZ":this._x=_*v*g+m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g-_*S*E;break;case"YXZ":this._x=_*v*g+m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g+_*S*E;break;case"ZXY":this._x=_*v*g-m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g-_*S*E;break;case"ZYX":this._x=_*v*g-m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g+_*S*E;break;case"YZX":this._x=_*v*g+m*S*E,this._y=m*S*g+_*v*E,this._z=m*v*E-_*S*g,this._w=m*v*g-_*S*E;break;case"XZY":this._x=_*v*g-m*S*E,this._y=m*S*g-_*v*E,this._z=m*v*E+_*S*g,this._w=m*v*g+_*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],a=n[4],l=n[8],d=n[1],u=n[5],p=n[9],m=n[2],v=n[6],g=n[10],_=r+u+g;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(v-p)*S,this._y=(l-m)*S,this._z=(d-a)*S}else if(r>u&&r>g){const S=2*Math.sqrt(1+r-u-g);this._w=(v-p)/S,this._x=.25*S,this._y=(a+d)/S,this._z=(l+m)/S}else if(u>g){const S=2*Math.sqrt(1+u-r-g);this._w=(l-m)/S,this._x=(a+d)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-r-u);this._w=(d-a)/S,this._x=(l+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ei(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,n/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,a=e._y,l=e._z,d=e._w,u=n._x,p=n._y,m=n._z,v=n._w;return this._x=r*v+d*u+a*m-l*p,this._y=a*v+d*p+l*u-r*m,this._z=l*v+d*m+r*p-a*u,this._w=d*v-r*u-a*p-l*m,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,d=this._w;let u=d*e._w+r*e._x+a*e._y+l*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=d,this._x=r,this._y=a,this._z=l,this;const p=1-u*u;if(p<=Number.EPSILON){const S=1-n;return this._w=S*d+n*this._w,this._x=S*r+n*this._x,this._y=S*a+n*this._y,this._z=S*l+n*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,u),g=Math.sin((1-n)*v)/m,_=Math.sin(n*v)/m;return this._w=d*g+this._w*_,this._x=r*g+this._x*_,this._y=a*g+this._y*_,this._z=l*g+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(n),l*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class de{constructor(e=0,n=0,r=0){de.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Cm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Cm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[3]*r+l[6]*a,this.y=l[1]*n+l[4]*r+l[7]*a,this.z=l[2]*n+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,a=this.z,l=e.elements,d=1/(l[3]*n+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*n+l[4]*r+l[8]*a+l[12])*d,this.y=(l[1]*n+l[5]*r+l[9]*a+l[13])*d,this.z=(l[2]*n+l[6]*r+l[10]*a+l[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,a=this.z,l=e.x,d=e.y,u=e.z,p=e.w,m=2*(d*a-u*r),v=2*(u*n-l*a),g=2*(l*r-d*n);return this.x=n+p*m+d*g-u*v,this.y=r+p*v+u*m-l*g,this.z=a+p*g+l*v-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*n+l[4]*r+l[8]*a,this.y=l[1]*n+l[5]*r+l[9]*a,this.z=l[2]*n+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(n,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,a=e.y,l=e.z,d=n.x,u=n.y,p=n.z;return this.x=a*p-l*u,this.y=l*d-r*p,this.z=r*u-a*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(ei(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return n*n+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const a=Math.sin(n)*e;return this.x=a*Math.sin(r),this.y=Math.cos(n)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ju=new de,Cm=new na;class ia{constructor(e=new de(1/0,1/0,1/0),n=new de(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(n===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let d=0,u=l.count;d<u;d++)e.isMesh===!0?e.getVertexPosition(d,wi):wi.fromBufferAttribute(l,d),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),al.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),al.copy(r.boundingBox)),al.applyMatrix4(e.matrixWorld),this.union(al)}const a=e.children;for(let l=0,d=a.length;l<d;l++)this.expandByObject(a[l],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),ll.subVectors(this.max,Go),Ls.subVectors(e.a,Go),Is.subVectors(e.b,Go),Ns.subVectors(e.c,Go),Sr.subVectors(Is,Ls),Er.subVectors(Ns,Is),Xr.subVectors(Ls,Ns);let n=[0,-Sr.z,Sr.y,0,-Er.z,Er.y,0,-Xr.z,Xr.y,Sr.z,0,-Sr.x,Er.z,0,-Er.x,Xr.z,0,-Xr.x,-Sr.y,Sr.x,0,-Er.y,Er.x,0,-Xr.y,Xr.x,0];return!Gu(n,Ls,Is,Ns,ll)||(n=[1,0,0,0,1,0,0,0,1],!Gu(n,Ls,Is,Ns,ll))?!1:(cl.crossVectors(Sr,Er),n=[cl.x,cl.y,cl.z],Gu(n,Ls,Is,Ns,ll))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Xi=[new de,new de,new de,new de,new de,new de,new de,new de],wi=new de,al=new ia,Ls=new de,Is=new de,Ns=new de,Sr=new de,Er=new de,Xr=new de,Go=new de,ll=new de,cl=new de,$r=new de;function Gu(s,e,n,r,a){for(let l=0,d=s.length-3;l<=d;l+=3){$r.fromArray(s,l);const u=a.x*Math.abs($r.x)+a.y*Math.abs($r.y)+a.z*Math.abs($r.z),p=e.dot($r),m=n.dot($r),v=r.dot($r);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>u)return!1}return!0}const jy=new ia,Wo=new de,Wu=new de;class Zl{constructor(e=new de,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):jy.setFromPoints(e).getCenter(r);let a=0;for(let l=0,d=e.length;l<d;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wo.subVectors(e,this.center);const n=Wo.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),a=(r-this.radius)*.5;this.center.addScaledVector(Wo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wo.copy(e.center).add(Wu)),this.expandByPoint(Wo.copy(e.center).sub(Wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $i=new de,Xu=new de,ul=new de,wr=new de,$u=new de,dl=new de,Yu=new de;class Af{constructor(e=new de,n=new de(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=$i.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,n),$i.distanceToSquared(e))}distanceSqToSegment(e,n,r,a){Xu.copy(e).add(n).multiplyScalar(.5),ul.copy(n).sub(e).normalize(),wr.copy(this.origin).sub(Xu);const l=e.distanceTo(n)*.5,d=-this.direction.dot(ul),u=wr.dot(this.direction),p=-wr.dot(ul),m=wr.lengthSq(),v=Math.abs(1-d*d);let g,_,S,E;if(v>0)if(g=d*p-u,_=d*u-p,E=l*v,g>=0)if(_>=-E)if(_<=E){const w=1/v;g*=w,_*=w,S=g*(g+d*_+2*u)+_*(d*g+_+2*p)+m}else _=l,g=Math.max(0,-(d*_+u)),S=-g*g+_*(_+2*p)+m;else _=-l,g=Math.max(0,-(d*_+u)),S=-g*g+_*(_+2*p)+m;else _<=-E?(g=Math.max(0,-(-d*l+u)),_=g>0?-l:Math.min(Math.max(-l,-p),l),S=-g*g+_*(_+2*p)+m):_<=E?(g=0,_=Math.min(Math.max(-l,-p),l),S=_*(_+2*p)+m):(g=Math.max(0,-(d*l+u)),_=g>0?l:Math.min(Math.max(-l,-p),l),S=-g*g+_*(_+2*p)+m);else _=d>0?-l:l,g=Math.max(0,-(d*_+u)),S=-g*g+_*(_+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),a&&a.copy(Xu).addScaledVector(ul,_),S}intersectSphere(e,n){$i.subVectors(e.center,this.origin);const r=$i.dot(this.direction),a=$i.dot($i)-r*r,l=e.radius*e.radius;if(a>l)return null;const d=Math.sqrt(l-a),u=r-d,p=r+d;return p<0?null:u<0?this.at(p,n):this.at(u,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,a,l,d,u,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,_=this.origin;return m>=0?(r=(e.min.x-_.x)*m,a=(e.max.x-_.x)*m):(r=(e.max.x-_.x)*m,a=(e.min.x-_.x)*m),v>=0?(l=(e.min.y-_.y)*v,d=(e.max.y-_.y)*v):(l=(e.max.y-_.y)*v,d=(e.min.y-_.y)*v),r>d||l>a||((l>r||isNaN(r))&&(r=l),(d<a||isNaN(a))&&(a=d),g>=0?(u=(e.min.z-_.z)*g,p=(e.max.z-_.z)*g):(u=(e.max.z-_.z)*g,p=(e.min.z-_.z)*g),r>p||u>a)||((u>r||r!==r)&&(r=u),(p<a||a!==a)&&(a=p),a<0)?null:this.at(r>=0?r:a,n)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,n,r,a,l){$u.subVectors(n,e),dl.subVectors(r,e),Yu.crossVectors($u,dl);let d=this.direction.dot(Yu),u;if(d>0){if(a)return null;u=1}else if(d<0)u=-1,d=-d;else return null;wr.subVectors(this.origin,e);const p=u*this.direction.dot(dl.crossVectors(wr,dl));if(p<0)return null;const m=u*this.direction.dot($u.cross(wr));if(m<0||p+m>d)return null;const v=-u*wr.dot(Yu);return v<0?null:this.at(v/d,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn{constructor(e,n,r,a,l,d,u,p,m,v,g,_,S,E,w,y){rn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,a,l,d,u,p,m,v,g,_,S,E,w,y)}set(e,n,r,a,l,d,u,p,m,v,g,_,S,E,w,y){const M=this.elements;return M[0]=e,M[4]=n,M[8]=r,M[12]=a,M[1]=l,M[5]=d,M[9]=u,M[13]=p,M[2]=m,M[6]=v,M[10]=g,M[14]=_,M[3]=S,M[7]=E,M[11]=w,M[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rn().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,a=1/ks.setFromMatrixColumn(e,0).length(),l=1/ks.setFromMatrixColumn(e,1).length(),d=1/ks.setFromMatrixColumn(e,2).length();return n[0]=r[0]*a,n[1]=r[1]*a,n[2]=r[2]*a,n[3]=0,n[4]=r[4]*l,n[5]=r[5]*l,n[6]=r[6]*l,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,a=e.y,l=e.z,d=Math.cos(r),u=Math.sin(r),p=Math.cos(a),m=Math.sin(a),v=Math.cos(l),g=Math.sin(l);if(e.order==="XYZ"){const _=d*v,S=d*g,E=u*v,w=u*g;n[0]=p*v,n[4]=-p*g,n[8]=m,n[1]=S+E*m,n[5]=_-w*m,n[9]=-u*p,n[2]=w-_*m,n[6]=E+S*m,n[10]=d*p}else if(e.order==="YXZ"){const _=p*v,S=p*g,E=m*v,w=m*g;n[0]=_+w*u,n[4]=E*u-S,n[8]=d*m,n[1]=d*g,n[5]=d*v,n[9]=-u,n[2]=S*u-E,n[6]=w+_*u,n[10]=d*p}else if(e.order==="ZXY"){const _=p*v,S=p*g,E=m*v,w=m*g;n[0]=_-w*u,n[4]=-d*g,n[8]=E+S*u,n[1]=S+E*u,n[5]=d*v,n[9]=w-_*u,n[2]=-d*m,n[6]=u,n[10]=d*p}else if(e.order==="ZYX"){const _=d*v,S=d*g,E=u*v,w=u*g;n[0]=p*v,n[4]=E*m-S,n[8]=_*m+w,n[1]=p*g,n[5]=w*m+_,n[9]=S*m-E,n[2]=-m,n[6]=u*p,n[10]=d*p}else if(e.order==="YZX"){const _=d*p,S=d*m,E=u*p,w=u*m;n[0]=p*v,n[4]=w-_*g,n[8]=E*g+S,n[1]=g,n[5]=d*v,n[9]=-u*v,n[2]=-m*v,n[6]=S*g+E,n[10]=_-w*g}else if(e.order==="XZY"){const _=d*p,S=d*m,E=u*p,w=u*m;n[0]=p*v,n[4]=-g,n[8]=m*v,n[1]=_*g+w,n[5]=d*v,n[9]=S*g-E,n[2]=E*g-S,n[6]=u*v,n[10]=w*g+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gy,e,Wy)}lookAt(e,n,r){const a=this.elements;return oi.subVectors(e,n),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),br.crossVectors(r,oi),br.lengthSq()===0&&(Math.abs(r.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),br.crossVectors(r,oi)),br.normalize(),fl.crossVectors(oi,br),a[0]=br.x,a[4]=fl.x,a[8]=oi.x,a[1]=br.y,a[5]=fl.y,a[9]=oi.y,a[2]=br.z,a[6]=fl.z,a[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,a=n.elements,l=this.elements,d=r[0],u=r[4],p=r[8],m=r[12],v=r[1],g=r[5],_=r[9],S=r[13],E=r[2],w=r[6],y=r[10],M=r[14],N=r[3],k=r[7],D=r[11],ne=r[15],B=a[0],H=a[4],$=a[8],P=a[12],C=a[1],X=a[5],Q=a[9],j=a[13],q=a[2],re=a[6],Z=a[10],U=a[14],I=a[3],F=a[7],O=a[11],A=a[15];return l[0]=d*B+u*C+p*q+m*I,l[4]=d*H+u*X+p*re+m*F,l[8]=d*$+u*Q+p*Z+m*O,l[12]=d*P+u*j+p*U+m*A,l[1]=v*B+g*C+_*q+S*I,l[5]=v*H+g*X+_*re+S*F,l[9]=v*$+g*Q+_*Z+S*O,l[13]=v*P+g*j+_*U+S*A,l[2]=E*B+w*C+y*q+M*I,l[6]=E*H+w*X+y*re+M*F,l[10]=E*$+w*Q+y*Z+M*O,l[14]=E*P+w*j+y*U+M*A,l[3]=N*B+k*C+D*q+ne*I,l[7]=N*H+k*X+D*re+ne*F,l[11]=N*$+k*Q+D*Z+ne*O,l[15]=N*P+k*j+D*U+ne*A,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],a=e[8],l=e[12],d=e[1],u=e[5],p=e[9],m=e[13],v=e[2],g=e[6],_=e[10],S=e[14],E=e[3],w=e[7],y=e[11],M=e[15];return E*(+l*p*g-a*m*g-l*u*_+r*m*_+a*u*S-r*p*S)+w*(+n*p*S-n*m*_+l*d*_-a*d*S+a*m*v-l*p*v)+y*(+n*m*g-n*u*S-l*d*g+r*d*S+l*u*v-r*m*v)+M*(-a*u*v-n*p*g+n*u*_+a*d*g-r*d*_+r*p*v)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],a=e[2],l=e[3],d=e[4],u=e[5],p=e[6],m=e[7],v=e[8],g=e[9],_=e[10],S=e[11],E=e[12],w=e[13],y=e[14],M=e[15],N=g*y*m-w*_*m+w*p*S-u*y*S-g*p*M+u*_*M,k=E*_*m-v*y*m-E*p*S+d*y*S+v*p*M-d*_*M,D=v*w*m-E*g*m+E*u*S-d*w*S-v*u*M+d*g*M,ne=E*g*p-v*w*p-E*u*_+d*w*_+v*u*y-d*g*y,B=n*N+r*k+a*D+l*ne;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/B;return e[0]=N*H,e[1]=(w*_*l-g*y*l-w*a*S+r*y*S+g*a*M-r*_*M)*H,e[2]=(u*y*l-w*p*l+w*a*m-r*y*m-u*a*M+r*p*M)*H,e[3]=(g*p*l-u*_*l-g*a*m+r*_*m+u*a*S-r*p*S)*H,e[4]=k*H,e[5]=(v*y*l-E*_*l+E*a*S-n*y*S-v*a*M+n*_*M)*H,e[6]=(E*p*l-d*y*l-E*a*m+n*y*m+d*a*M-n*p*M)*H,e[7]=(d*_*l-v*p*l+v*a*m-n*_*m-d*a*S+n*p*S)*H,e[8]=D*H,e[9]=(E*g*l-v*w*l-E*r*S+n*w*S+v*r*M-n*g*M)*H,e[10]=(d*w*l-E*u*l+E*r*m-n*w*m-d*r*M+n*u*M)*H,e[11]=(v*u*l-d*g*l-v*r*m+n*g*m+d*r*S-n*u*S)*H,e[12]=ne*H,e[13]=(v*w*a-E*g*a+E*r*_-n*w*_-v*r*y+n*g*y)*H,e[14]=(E*u*a-d*w*a-E*r*p+n*w*p+d*r*y-n*u*y)*H,e[15]=(d*g*a-v*u*a+v*r*p-n*g*p-d*r*_+n*u*_)*H,this}scale(e){const n=this.elements,r=e.x,a=e.y,l=e.z;return n[0]*=r,n[4]*=a,n[8]*=l,n[1]*=r,n[5]*=a,n[9]*=l,n[2]*=r,n[6]*=a,n[10]*=l,n[3]*=r,n[7]*=a,n[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,a))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),a=Math.sin(n),l=1-r,d=e.x,u=e.y,p=e.z,m=l*d,v=l*u;return this.set(m*d+r,m*u-a*p,m*p+a*u,0,m*u+a*p,v*u+r,v*p-a*d,0,m*p-a*u,v*p+a*d,l*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,a,l,d){return this.set(1,r,l,0,e,1,d,0,n,a,1,0,0,0,0,1),this}compose(e,n,r){const a=this.elements,l=n._x,d=n._y,u=n._z,p=n._w,m=l+l,v=d+d,g=u+u,_=l*m,S=l*v,E=l*g,w=d*v,y=d*g,M=u*g,N=p*m,k=p*v,D=p*g,ne=r.x,B=r.y,H=r.z;return a[0]=(1-(w+M))*ne,a[1]=(S+D)*ne,a[2]=(E-k)*ne,a[3]=0,a[4]=(S-D)*B,a[5]=(1-(_+M))*B,a[6]=(y+N)*B,a[7]=0,a[8]=(E+k)*H,a[9]=(y-N)*H,a[10]=(1-(_+w))*H,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,r){const a=this.elements;let l=ks.set(a[0],a[1],a[2]).length();const d=ks.set(a[4],a[5],a[6]).length(),u=ks.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],bi.copy(this);const m=1/l,v=1/d,g=1/u;return bi.elements[0]*=m,bi.elements[1]*=m,bi.elements[2]*=m,bi.elements[4]*=v,bi.elements[5]*=v,bi.elements[6]*=v,bi.elements[8]*=g,bi.elements[9]*=g,bi.elements[10]*=g,n.setFromRotationMatrix(bi),r.x=l,r.y=d,r.z=u,this}makePerspective(e,n,r,a,l,d,u=Ji){const p=this.elements,m=2*l/(n-e),v=2*l/(r-a),g=(n+e)/(n-e),_=(r+a)/(r-a);let S,E;if(u===Ji)S=-(d+l)/(d-l),E=-2*d*l/(d-l);else if(u===jl)S=-d/(d-l),E=-d*l/(d-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=_,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,a,l,d,u=Ji){const p=this.elements,m=1/(n-e),v=1/(r-a),g=1/(d-l),_=(n+e)*m,S=(r+a)*v;let E,w;if(u===Ji)E=(d+l)*g,w=-2*g;else if(u===jl)E=l*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-_,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=w,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let a=0;a<16;a++)if(n[a]!==r[a])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const ks=new de,bi=new rn,Gy=new de(0,0,0),Wy=new de(1,1,1),br=new de,fl=new de,oi=new de,Rm=new rn,Pm=new na;class Fi{constructor(e=0,n=0,r=0,a=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,a=this._order){return this._x=e,this._y=n,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const a=e.elements,l=a[0],d=a[4],u=a[8],p=a[1],m=a[5],v=a[9],g=a[2],_=a[6],S=a[10];switch(n){case"XYZ":this._y=Math.asin(ei(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-d,l)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ei(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(u,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,l),this._z=0);break;case"ZXY":this._x=Math.asin(ei(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-ei(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(ei(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,l)):(this._x=0,this._y=Math.atan2(u,S));break;case"XZY":this._z=Math.asin(-ei(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(u,l)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Cf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xy=0;const Dm=new de,Us=new na,Yi=new rn,hl=new de,Xo=new de,$y=new de,Yy=new na,Lm=new de(1,0,0),Im=new de(0,1,0),Nm=new de(0,0,1),km={type:"added"},qy={type:"removed"},Fs={type:"childadded",child:null},qu={type:"childremoved",child:null};class Ln extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new de,n=new Fi,r=new na,a=new de(1,1,1);function l(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(l),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new rn},normalMatrix:{value:new Rt}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,n){return Us.setFromAxisAngle(e,n),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Lm,e)}rotateY(e){return this.rotateOnAxis(Im,e)}rotateZ(e){return this.rotateOnAxis(Nm,e)}translateOnAxis(e,n){return Dm.copy(e).applyQuaternion(this.quaternion),this.position.add(Dm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Lm,e)}translateY(e){return this.translateOnAxis(Im,e)}translateZ(e){return this.translateOnAxis(Nm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?hl.copy(e):hl.set(e,n,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Xo,hl,this.up):Yi.lookAt(hl,Xo,this.up),this.quaternion.setFromRotationMatrix(Yi),a&&(Yi.extractRotation(a.matrixWorld),Us.setFromRotationMatrix(Yi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(qy),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,a=this.children.length;r<a;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,e,$y),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xo,Yy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let l=0,d=a.length;l<d;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(u,p){return u[p.uuid]===void 0&&(u[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const p=u.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];l(e.shapes,g)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let p=0,m=this.material.length;p<m;p++)u.push(l(e.materials,this.material[p]));a.material=u}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let u=0;u<this.children.length;u++)a.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let u=0;u<this.animations.length;u++){const p=this.animations[u];a.animations.push(l(e.animations,p))}}if(n){const u=d(e.geometries),p=d(e.materials),m=d(e.textures),v=d(e.images),g=d(e.shapes),_=d(e.skeletons),S=d(e.animations),E=d(e.nodes);u.length>0&&(r.geometries=u),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),_.length>0&&(r.skeletons=_),S.length>0&&(r.animations=S),E.length>0&&(r.nodes=E)}return r.object=a,r;function d(u){const p=[];for(const m in u){const v=u[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}Ln.DEFAULT_UP=new de(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ti=new de,qi=new de,Ku=new de,Ki=new de,zs=new de,Os=new de,Um=new de,Zu=new de,Qu=new de,Ju=new de,ed=new ln,td=new ln,nd=new ln;class xi{constructor(e=new de,n=new de,r=new de){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,a){a.subVectors(r,n),Ti.subVectors(e,n),a.cross(Ti);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,n,r,a,l){Ti.subVectors(a,n),qi.subVectors(r,n),Ku.subVectors(e,n);const d=Ti.dot(Ti),u=Ti.dot(qi),p=Ti.dot(Ku),m=qi.dot(qi),v=qi.dot(Ku),g=d*m-u*u;if(g===0)return l.set(0,0,0),null;const _=1/g,S=(m*p-u*v)*_,E=(d*v-u*p)*_;return l.set(1-S-E,E,S)}static containsPoint(e,n,r,a){return this.getBarycoord(e,n,r,a,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,r,a,l,d,u,p){return this.getBarycoord(e,n,r,a,Ki)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,Ki.x),p.addScaledVector(d,Ki.y),p.addScaledVector(u,Ki.z),p)}static getInterpolatedAttribute(e,n,r,a,l,d){return ed.setScalar(0),td.setScalar(0),nd.setScalar(0),ed.fromBufferAttribute(e,n),td.fromBufferAttribute(e,r),nd.fromBufferAttribute(e,a),d.setScalar(0),d.addScaledVector(ed,l.x),d.addScaledVector(td,l.y),d.addScaledVector(nd,l.z),d}static isFrontFacing(e,n,r,a){return Ti.subVectors(r,n),qi.subVectors(e,n),Ti.cross(qi).dot(a)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,a){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,r,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),Ti.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return xi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,a,l){return xi.getInterpolation(e,this.a,this.b,this.c,n,r,a,l)}containsPoint(e){return xi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,a=this.b,l=this.c;let d,u;zs.subVectors(a,r),Os.subVectors(l,r),Zu.subVectors(e,r);const p=zs.dot(Zu),m=Os.dot(Zu);if(p<=0&&m<=0)return n.copy(r);Qu.subVectors(e,a);const v=zs.dot(Qu),g=Os.dot(Qu);if(v>=0&&g<=v)return n.copy(a);const _=p*g-v*m;if(_<=0&&p>=0&&v<=0)return d=p/(p-v),n.copy(r).addScaledVector(zs,d);Ju.subVectors(e,l);const S=zs.dot(Ju),E=Os.dot(Ju);if(E>=0&&S<=E)return n.copy(l);const w=S*m-p*E;if(w<=0&&m>=0&&E<=0)return u=m/(m-E),n.copy(r).addScaledVector(Os,u);const y=v*E-S*g;if(y<=0&&g-v>=0&&S-E>=0)return Um.subVectors(l,a),u=(g-v)/(g-v+(S-E)),n.copy(a).addScaledVector(Um,u);const M=1/(y+w+_);return d=w*M,u=_*M,n.copy(r).addScaledVector(zs,d).addScaledVector(Os,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},pl={h:0,s:0,l:0};function id(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class Ut{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,a=Bt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Bt.toWorkingColorSpace(this,a),this}setHSL(e,n,r,a=Bt.workingColorSpace){if(e=Iy(e,1),n=ei(n,0,1),r=ei(r,0,1),n===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+n):r+n-r*n,d=2*r-l;this.r=id(d,l,e+1/3),this.g=id(d,l,e),this.b=id(d,l,e-1/3)}return Bt.toWorkingColorSpace(this,a),this}setStyle(e,n=Jn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const d=a[1],u=a[2];switch(d){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,n);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,n);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],d=l.length;if(d===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(l,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Jn){const r=Yg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Bt.fromWorkingColorSpace(On.copy(this),e),Math.round(ei(On.r*255,0,255))*65536+Math.round(ei(On.g*255,0,255))*256+Math.round(ei(On.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Bt.workingColorSpace){Bt.fromWorkingColorSpace(On.copy(this),n);const r=On.r,a=On.g,l=On.b,d=Math.max(r,a,l),u=Math.min(r,a,l);let p,m;const v=(u+d)/2;if(u===d)p=0,m=0;else{const g=d-u;switch(m=v<=.5?g/(d+u):g/(2-d-u),d){case r:p=(a-l)/g+(a<l?6:0);break;case a:p=(l-r)/g+2;break;case l:p=(r-a)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,n=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(On.copy(this),n),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Jn){Bt.fromWorkingColorSpace(On.copy(this),e);const n=On.r,r=On.g,a=On.b;return e!==Jn?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,n,r){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+n,Tr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Tr),e.getHSL(pl);const r=Bu(Tr.h,pl.h,n),a=Bu(Tr.s,pl.s,n),l=Bu(Tr.l,pl.l,n);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*n+l[3]*r+l[6]*a,this.g=l[1]*n+l[4]*r+l[7]*a,this.b=l[2]*n+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ut;Ut.NAMES=Yg;let Ky=0;class oo extends so{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=ta(),this.name="",this.blending=qs,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=bd,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(r.blending=this.blending),this.side!==tr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==wd&&(r.blendSrc=this.blendSrc),this.blendDst!==bd&&(r.blendDst=this.blendDst),this.blendEquation!==es&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const d=[];for(const u in l){const p=l[u];delete p.metadata,d.push(p)}return d}if(n){const l=a(e.textures),d=a(e.images);l.length>0&&(r.textures=l),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const a=n.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=n[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $s extends oo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Dg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new de,ml=new Ht;class Ui{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=_m,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=n.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=jo(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=Qn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=jo(n,this.array)),n}setX(e,n){return this.normalized&&(n=Qn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=jo(n,this.array)),n}setY(e,n){return this.normalized&&(n=Qn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=jo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Qn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=jo(n,this.array)),n}setW(e,n){return this.normalized&&(n=Qn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=Qn(n,this.array),r=Qn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,a){return e*=this.itemSize,this.normalized&&(n=Qn(n,this.array),r=Qn(r,this.array),a=Qn(a,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,n,r,a,l){return e*=this.itemSize,this.normalized&&(n=Qn(n,this.array),r=Qn(r,this.array),a=Qn(a,this.array),l=Qn(l,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_m&&(e.usage=this.usage),e}}class qg extends Ui{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class Kg extends Ui{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class Cn extends Ui{constructor(e,n,r){super(new Float32Array(e),n,r)}}let Zy=0;const mi=new rn,rd=new Ln,Bs=new de,ai=new ia,$o=new ia,An=new de;class li extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wg(e)?Kg:qg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Rt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,n,r){return mi.makeTranslation(e,n,r),this.applyMatrix4(mi),this}scale(e,n,r){return mi.makeScale(e,n,r),this.applyMatrix4(mi),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const d=e[a];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Cn(r,3))}else{for(let r=0,a=n.count;r<a;r++){const l=e[r];n.setXYZ(r,l.x,l.y,l.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new de(-1/0,-1/0,-1/0),new de(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const l=n[r];ai.setFromBufferAttribute(l),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new de,1/0);return}if(e){const r=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),n)for(let l=0,d=n.length;l<d;l++){const u=n[l];$o.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(ai.min,$o.min),ai.expandByPoint(An),An.addVectors(ai.max,$o.max),ai.expandByPoint(An)):(ai.expandByPoint($o.min),ai.expandByPoint($o.max))}ai.getCenter(r);let a=0;for(let l=0,d=e.count;l<d;l++)An.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(An));if(n)for(let l=0,d=n.length;l<d;l++){const u=n[l],p=this.morphTargetsRelative;for(let m=0,v=u.count;m<v;m++)An.fromBufferAttribute(u,m),p&&(Bs.fromBufferAttribute(e,m),An.add(Bs)),a=Math.max(a,r.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,a=n.normal,l=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ui(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),u=[],p=[];for(let $=0;$<r.count;$++)u[$]=new de,p[$]=new de;const m=new de,v=new de,g=new de,_=new Ht,S=new Ht,E=new Ht,w=new de,y=new de;function M($,P,C){m.fromBufferAttribute(r,$),v.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),_.fromBufferAttribute(l,$),S.fromBufferAttribute(l,P),E.fromBufferAttribute(l,C),v.sub(m),g.sub(m),S.sub(_),E.sub(_);const X=1/(S.x*E.y-E.x*S.y);isFinite(X)&&(w.copy(v).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(X),y.copy(g).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(X),u[$].add(w),u[P].add(w),u[C].add(w),p[$].add(y),p[P].add(y),p[C].add(y))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let $=0,P=N.length;$<P;++$){const C=N[$],X=C.start,Q=C.count;for(let j=X,q=X+Q;j<q;j+=3)M(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const k=new de,D=new de,ne=new de,B=new de;function H($){ne.fromBufferAttribute(a,$),B.copy(ne);const P=u[$];k.copy(P),k.sub(ne.multiplyScalar(ne.dot(P))).normalize(),D.crossVectors(B,P);const X=D.dot(p[$])<0?-1:1;d.setXYZW($,k.x,k.y,k.z,X)}for(let $=0,P=N.length;$<P;++$){const C=N[$],X=C.start,Q=C.count;for(let j=X,q=X+Q;j<q;j+=3)H(e.getX(j+0)),H(e.getX(j+1)),H(e.getX(j+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ui(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let _=0,S=r.count;_<S;_++)r.setXYZ(_,0,0,0);const a=new de,l=new de,d=new de,u=new de,p=new de,m=new de,v=new de,g=new de;if(e)for(let _=0,S=e.count;_<S;_+=3){const E=e.getX(_+0),w=e.getX(_+1),y=e.getX(_+2);a.fromBufferAttribute(n,E),l.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),v.subVectors(d,l),g.subVectors(a,l),v.cross(g),u.fromBufferAttribute(r,E),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),u.add(v),p.add(v),m.add(v),r.setXYZ(E,u.x,u.y,u.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(y,m.x,m.y,m.z)}else for(let _=0,S=n.count;_<S;_+=3)a.fromBufferAttribute(n,_+0),l.fromBufferAttribute(n,_+1),d.fromBufferAttribute(n,_+2),v.subVectors(d,l),g.subVectors(a,l),v.cross(g),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)An.fromBufferAttribute(e,n),An.normalize(),e.setXYZ(n,An.x,An.y,An.z)}toNonIndexed(){function e(u,p){const m=u.array,v=u.itemSize,g=u.normalized,_=new m.constructor(p.length*v);let S=0,E=0;for(let w=0,y=p.length;w<y;w++){u.isInterleavedBufferAttribute?S=p[w]*u.data.stride+u.offset:S=p[w]*v;for(let M=0;M<v;M++)_[E++]=m[S++]}return new Ui(_,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new li,r=this.index.array,a=this.attributes;for(const u in a){const p=a[u],m=e(p,r);n.setAttribute(u,m)}const l=this.morphAttributes;for(const u in l){const p=[],m=l[u];for(let v=0,g=m.length;v<g;v++){const _=m[v],S=e(_,r);p.push(S)}n.morphAttributes[u]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let u=0,p=d.length;u<p;u++){const m=d[u];n.addGroup(m.start,m.count,m.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const a={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,_=m.length;g<_;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(a[p]=v,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const a=e.attributes;for(const m in a){const v=a[m];this.setAttribute(m,v.clone(n))}const l=e.morphAttributes;for(const m in l){const v=[],g=l[m];for(let _=0,S=g.length;_<S;_++)v.push(g[_].clone(n));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,v=d.length;m<v;m++){const g=d[m];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fm=new rn,Yr=new Af,gl=new Zl,zm=new de,xl=new de,vl=new de,yl=new de,sd=new de,_l=new de,Om=new de,Ml=new de;class yn extends Ln{constructor(e=new li,n=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}getVertexPosition(e,n){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(a,e);const u=this.morphTargetInfluences;if(l&&u){_l.set(0,0,0);for(let p=0,m=l.length;p<m;p++){const v=u[p],g=l[p];v!==0&&(sd.fromBufferAttribute(g,e),d?_l.addScaledVector(sd,v):_l.addScaledVector(sd.sub(n),v))}n.add(_l)}return n}raycast(e,n){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),gl.copy(r.boundingSphere),gl.applyMatrix4(l),Yr.copy(e.ray).recast(e.near),!(gl.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(gl,zm)===null||Yr.origin.distanceToSquared(zm)>(e.far-e.near)**2))&&(Fm.copy(l).invert(),Yr.copy(e.ray).applyMatrix4(Fm),!(r.boundingBox!==null&&Yr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,Yr)))}_computeIntersections(e,n,r){let a;const l=this.geometry,d=this.material,u=l.index,p=l.attributes.position,m=l.attributes.uv,v=l.attributes.uv1,g=l.attributes.normal,_=l.groups,S=l.drawRange;if(u!==null)if(Array.isArray(d))for(let E=0,w=_.length;E<w;E++){const y=_[E],M=d[y.materialIndex],N=Math.max(y.start,S.start),k=Math.min(u.count,Math.min(y.start+y.count,S.start+S.count));for(let D=N,ne=k;D<ne;D+=3){const B=u.getX(D),H=u.getX(D+1),$=u.getX(D+2);a=Sl(this,M,e,r,m,v,g,B,H,$),a&&(a.faceIndex=Math.floor(D/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(u.count,S.start+S.count);for(let y=E,M=w;y<M;y+=3){const N=u.getX(y),k=u.getX(y+1),D=u.getX(y+2);a=Sl(this,d,e,r,m,v,g,N,k,D),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}else if(p!==void 0)if(Array.isArray(d))for(let E=0,w=_.length;E<w;E++){const y=_[E],M=d[y.materialIndex],N=Math.max(y.start,S.start),k=Math.min(p.count,Math.min(y.start+y.count,S.start+S.count));for(let D=N,ne=k;D<ne;D+=3){const B=D,H=D+1,$=D+2;a=Sl(this,M,e,r,m,v,g,B,H,$),a&&(a.faceIndex=Math.floor(D/3),a.face.materialIndex=y.materialIndex,n.push(a))}}else{const E=Math.max(0,S.start),w=Math.min(p.count,S.start+S.count);for(let y=E,M=w;y<M;y+=3){const N=y,k=y+1,D=y+2;a=Sl(this,d,e,r,m,v,g,N,k,D),a&&(a.faceIndex=Math.floor(y/3),n.push(a))}}}}function Qy(s,e,n,r,a,l,d,u){let p;if(e.side===ti?p=r.intersectTriangle(d,l,a,!0,u):p=r.intersectTriangle(a,l,d,e.side===tr,u),p===null)return null;Ml.copy(u),Ml.applyMatrix4(s.matrixWorld);const m=n.ray.origin.distanceTo(Ml);return m<n.near||m>n.far?null:{distance:m,point:Ml.clone(),object:s}}function Sl(s,e,n,r,a,l,d,u,p,m){s.getVertexPosition(u,xl),s.getVertexPosition(p,vl),s.getVertexPosition(m,yl);const v=Qy(s,e,n,r,xl,vl,yl,Om);if(v){const g=new de;xi.getBarycoord(Om,xl,vl,yl,g),a&&(v.uv=xi.getInterpolatedAttribute(a,u,p,m,g,new Ht)),l&&(v.uv1=xi.getInterpolatedAttribute(l,u,p,m,g,new Ht)),d&&(v.normal=xi.getInterpolatedAttribute(d,u,p,m,g,new de),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:u,b:p,c:m,normal:new de,materialIndex:0};xi.getNormal(xl,vl,yl,_.normal),v.face=_,v.barycoord=g}return v}class Lr extends li{constructor(e=1,n=1,r=1,a=1,l=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:a,heightSegments:l,depthSegments:d};const u=this;a=Math.floor(a),l=Math.floor(l),d=Math.floor(d);const p=[],m=[],v=[],g=[];let _=0,S=0;E("z","y","x",-1,-1,r,n,e,d,l,0),E("z","y","x",1,-1,r,n,-e,d,l,1),E("x","z","y",1,1,e,r,n,a,d,2),E("x","z","y",1,-1,e,r,-n,a,d,3),E("x","y","z",1,-1,e,n,r,a,l,4),E("x","y","z",-1,-1,e,n,-r,a,l,5),this.setIndex(p),this.setAttribute("position",new Cn(m,3)),this.setAttribute("normal",new Cn(v,3)),this.setAttribute("uv",new Cn(g,2));function E(w,y,M,N,k,D,ne,B,H,$,P){const C=D/H,X=ne/$,Q=D/2,j=ne/2,q=B/2,re=H+1,Z=$+1;let U=0,I=0;const F=new de;for(let O=0;O<Z;O++){const A=O*X-j;for(let Y=0;Y<re;Y++){const xe=Y*C-Q;F[w]=xe*N,F[y]=A*k,F[M]=q,m.push(F.x,F.y,F.z),F[w]=0,F[y]=0,F[M]=B>0?1:-1,v.push(F.x,F.y,F.z),g.push(Y/H),g.push(1-O/$),U+=1}}for(let O=0;O<$;O++)for(let A=0;A<H;A++){const Y=_+A+re*O,xe=_+A+re*(O+1),z=_+(A+1)+re*(O+1),K=_+(A+1)+re*O;p.push(Y,xe,K),p.push(xe,z,K),I+=6}u.addGroup(S,I,P),S+=I,_+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function io(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const a=s[n][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=a.clone():Array.isArray(a)?e[n][r]=a.slice():e[n][r]=a}}return e}function Gn(s){const e={};for(let n=0;n<s.length;n++){const r=io(s[n]);for(const a in r)e[a]=r[a]}return e}function Jy(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function Zg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const e_={clone:io,merge:Gn};var t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ir extends oo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=io(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const d=this.uniforms[a].value;d&&d.isTexture?n.uniforms[a]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[a]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[a]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[a]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[a]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[a]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[a]={type:"m4",value:d.toArray()}:n.uniforms[a]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}class Qg extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ji}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new de,Bm=new Ht,Hm=new Ht;class gi extends Qg{constructor(e=50,n=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=uf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uf*2*Math.atan(Math.tan(Bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,n){return this.getViewBounds(e,Bm,Hm),n.subVectors(Hm,Bm)}setViewOffset(e,n,r,a,l,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Bl*.5*this.fov)/this.zoom,r=2*n,a=this.aspect*r,l=-.5*a;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,m=d.fullHeight;l+=d.offsetX*a/p,n-=d.offsetY*r/m,a*=d.width/p,r*=d.height/m}const u=this.filmOffset;u!==0&&(l+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Hs=-90,Vs=1;class i_ extends Ln{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new gi(Hs,Vs,e,n);a.layers=this.layers,this.add(a);const l=new gi(Hs,Vs,e,n);l.layers=this.layers,this.add(l);const d=new gi(Hs,Vs,e,n);d.layers=this.layers,this.add(d);const u=new gi(Hs,Vs,e,n);u.layers=this.layers,this.add(u);const p=new gi(Hs,Vs,e,n);p.layers=this.layers,this.add(p);const m=new gi(Hs,Vs,e,n);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,a,l,d,u,p]=n;for(const m of n)this.remove(m);if(e===Ji)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===jl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of n)this.add(m),m.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,d,u,p,m,v]=this.children,g=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(n,l),e.setRenderTarget(r,1,a),e.render(n,d),e.setRenderTarget(r,2,a),e.render(n,u),e.setRenderTarget(r,3,a),e.render(n,p),e.setRenderTarget(r,4,a),e.render(n,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(n,v),e.setRenderTarget(g,_,S),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Jg extends Wn{constructor(e,n,r,a,l,d,u,p,m,v){e=e!==void 0?e:[],n=n!==void 0?n:Js,super(e,n,r,a,l,d,u,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class r_ extends as{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Jg(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:ki}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Lr(5,5,5),l=new Ir({name:"CubemapFromEquirect",uniforms:io(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:Pr});l.uniforms.tEquirect.value=n;const d=new yn(a,l),u=n.minFilter;return n.minFilter===is&&(n.minFilter=ki),new i_(1,10,this).update(e,d),n.minFilter=u,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,a){const l=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,a);e.setRenderTarget(l)}}const od=new de,s_=new de,o_=new Rt;class Qr{constructor(e=new de(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,a){return this.normal.set(e,n,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const a=od.subVectors(r,n).cross(s_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(od),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:n.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||o_.getNormalMatrix(e),a=this.coplanarPoint(od).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qr=new Zl,El=new de;class Rf{constructor(e=new Qr,n=new Qr,r=new Qr,a=new Qr,l=new Qr,d=new Qr){this.planes=[e,n,r,a,l,d]}set(e,n,r,a,l,d){const u=this.planes;return u[0].copy(e),u[1].copy(n),u[2].copy(r),u[3].copy(a),u[4].copy(l),u[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=Ji){const r=this.planes,a=e.elements,l=a[0],d=a[1],u=a[2],p=a[3],m=a[4],v=a[5],g=a[6],_=a[7],S=a[8],E=a[9],w=a[10],y=a[11],M=a[12],N=a[13],k=a[14],D=a[15];if(r[0].setComponents(p-l,_-m,y-S,D-M).normalize(),r[1].setComponents(p+l,_+m,y+S,D+M).normalize(),r[2].setComponents(p+d,_+v,y+E,D+N).normalize(),r[3].setComponents(p-d,_-v,y-E,D-N).normalize(),r[4].setComponents(p-u,_-g,y-w,D-k).normalize(),n===Ji)r[5].setComponents(p+u,_+g,y+w,D+k).normalize();else if(n===jl)r[5].setComponents(u,g,w,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){const n=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(n[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const a=n[r];if(El.x=a.normal.x>0?e.max.x:e.min.x,El.y=a.normal.y>0?e.max.y:e.min.y,El.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function e0(){let s=null,e=!1,n=null,r=null;function a(l,d){n(l,d),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){n=l},setContext:function(l){s=l}}}function a_(s){const e=new WeakMap;function n(u,p){const m=u.array,v=u.usage,g=m.byteLength,_=s.createBuffer();s.bindBuffer(p,_),s.bufferData(p,m,v),u.onUploadCallback();let S;if(m instanceof Float32Array)S=s.FLOAT;else if(m instanceof Uint16Array)u.isFloat16BufferAttribute?S=s.HALF_FLOAT:S=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=s.SHORT;else if(m instanceof Uint32Array)S=s.UNSIGNED_INT;else if(m instanceof Int32Array)S=s.INT;else if(m instanceof Int8Array)S=s.BYTE;else if(m instanceof Uint8Array)S=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:u.version,size:g}}function r(u,p,m){const v=p.array,g=p.updateRanges;if(s.bindBuffer(m,u),g.length===0)s.bufferSubData(m,0,v);else{g.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<g.length;S++){const E=g[_],w=g[S];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++_,g[_]=w)}g.length=_+1;for(let S=0,E=g.length;S<E;S++){const w=g[S];s.bufferSubData(m,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);const p=e.get(u);p&&(s.deleteBuffer(p.buffer),e.delete(u))}function d(u,p){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const v=e.get(u);(!v||v.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const m=e.get(u);if(m===void 0)e.set(u,n(u,p));else if(m.version<u.version){if(m.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,u,p),m.version=u.version}}return{get:a,remove:l,update:d}}class ss extends li{constructor(e=1,n=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:a};const l=e/2,d=n/2,u=Math.floor(r),p=Math.floor(a),m=u+1,v=p+1,g=e/u,_=n/p,S=[],E=[],w=[],y=[];for(let M=0;M<v;M++){const N=M*_-d;for(let k=0;k<m;k++){const D=k*g-l;E.push(D,-N,0),w.push(0,0,1),y.push(k/u),y.push(1-M/p)}}for(let M=0;M<p;M++)for(let N=0;N<u;N++){const k=N+m*M,D=N+m*(M+1),ne=N+1+m*(M+1),B=N+1+m*M;S.push(k,D,B),S.push(D,ne,B)}this.setIndex(S),this.setAttribute("position",new Cn(E,3)),this.setAttribute("normal",new Cn(w,3)),this.setAttribute("uv",new Cn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.widthSegments,e.heightSegments)}}var l_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,M_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,D_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,L_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,I_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",O_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,K_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,e1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,o1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,a1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,F1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,X1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Z1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,oM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const aM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_M=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,MM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,SM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,EM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,TM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,AM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,CM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,RM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,PM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,LM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,UM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,FM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,OM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,BM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pt={alphahash_fragment:l_,alphahash_pars_fragment:c_,alphamap_fragment:u_,alphamap_pars_fragment:d_,alphatest_fragment:f_,alphatest_pars_fragment:h_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:x_,begin_vertex:v_,beginnormal_vertex:y_,bsdfs:__,iridescence_fragment:M_,bumpmap_pars_fragment:S_,clipping_planes_fragment:E_,clipping_planes_pars_fragment:w_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:T_,color_fragment:A_,color_pars_fragment:C_,color_pars_vertex:R_,color_vertex:P_,common:D_,cube_uv_reflection_fragment:L_,defaultnormal_vertex:I_,displacementmap_pars_vertex:N_,displacementmap_vertex:k_,emissivemap_fragment:U_,emissivemap_pars_fragment:F_,colorspace_fragment:z_,colorspace_pars_fragment:O_,envmap_fragment:B_,envmap_common_pars_fragment:H_,envmap_pars_fragment:V_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:e1,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:$_,fog_pars_fragment:Y_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:K_,lights_lambert_fragment:Z_,lights_lambert_pars_fragment:Q_,lights_pars_begin:J_,lights_toon_fragment:t1,lights_toon_pars_fragment:n1,lights_phong_fragment:i1,lights_phong_pars_fragment:r1,lights_physical_fragment:s1,lights_physical_pars_fragment:o1,lights_fragment_begin:a1,lights_fragment_maps:l1,lights_fragment_end:c1,logdepthbuf_fragment:u1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:h1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:M1,morphnormal_vertex:S1,morphtarget_pars_vertex:E1,morphtarget_vertex:w1,normal_fragment_begin:b1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:C1,normal_vertex:R1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:I1,iridescence_pars_fragment:N1,opaque_fragment:k1,packing:U1,premultiplied_alpha_fragment:F1,project_vertex:z1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:G1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:$1,skinning_pars_vertex:Y1,skinning_vertex:q1,skinnormal_vertex:K1,specularmap_fragment:Z1,specularmap_pars_fragment:Q1,tonemapping_fragment:J1,tonemapping_pars_fragment:eM,transmission_fragment:tM,transmission_pars_fragment:nM,uv_pars_fragment:iM,uv_pars_vertex:rM,uv_vertex:sM,worldpos_vertex:oM,background_vert:aM,background_frag:lM,backgroundCube_vert:cM,backgroundCube_frag:uM,cube_vert:dM,cube_frag:fM,depth_vert:hM,depth_frag:pM,distanceRGBA_vert:mM,distanceRGBA_frag:gM,equirect_vert:xM,equirect_frag:vM,linedashed_vert:yM,linedashed_frag:_M,meshbasic_vert:MM,meshbasic_frag:SM,meshlambert_vert:EM,meshlambert_frag:wM,meshmatcap_vert:bM,meshmatcap_frag:TM,meshnormal_vert:AM,meshnormal_frag:CM,meshphong_vert:RM,meshphong_frag:PM,meshphysical_vert:DM,meshphysical_frag:LM,meshtoon_vert:IM,meshtoon_frag:NM,points_vert:kM,points_frag:UM,shadow_vert:FM,shadow_frag:zM,sprite_vert:OM,sprite_frag:BM},Qe={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ni={basic:{uniforms:Gn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Gn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Gn([Qe.common,Qe.specularmap,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,Qe.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Gn([Qe.common,Qe.envmap,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.roughnessmap,Qe.metalnessmap,Qe.fog,Qe.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Gn([Qe.common,Qe.aomap,Qe.lightmap,Qe.emissivemap,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.gradientmap,Qe.fog,Qe.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Gn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,Qe.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Gn([Qe.points,Qe.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Gn([Qe.common,Qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Gn([Qe.common,Qe.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Gn([Qe.common,Qe.bumpmap,Qe.normalmap,Qe.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Gn([Qe.sprite,Qe.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Gn([Qe.common,Qe.displacementmap,{referencePosition:{value:new de},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Gn([Qe.lights,Qe.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Ni.physical={uniforms:Gn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const wl={r:0,b:0,g:0},Kr=new Fi,HM=new rn;function VM(s,e,n,r,a,l,d){const u=new Ut(0);let p=l===!0?0:1,m,v,g=null,_=0,S=null;function E(N){let k=N.isScene===!0?N.background:null;return k&&k.isTexture&&(k=(N.backgroundBlurriness>0?n:e).get(k)),k}function w(N){let k=!1;const D=E(N);D===null?M(u,p):D&&D.isColor&&(M(D,1),k=!0);const ne=s.xr.getEnvironmentBlendMode();ne==="additive"?r.buffers.color.setClear(0,0,0,1,d):ne==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||k)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(N,k){const D=E(k);D&&(D.isCubeTexture||D.mapping===ql)?(v===void 0&&(v=new yn(new Lr(1,1,1),new Ir({name:"BackgroundCubeMaterial",uniforms:io(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(ne,B,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(v)),Kr.copy(k.backgroundRotation),Kr.x*=-1,Kr.y*=-1,Kr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Kr.y*=-1,Kr.z*=-1),v.material.uniforms.envMap.value=D,v.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(HM.makeRotationFromEuler(Kr)),v.material.toneMapped=Bt.getTransfer(D.colorSpace)!==Wt,(g!==D||_!==D.version||S!==s.toneMapping)&&(v.material.needsUpdate=!0,g=D,_=D.version,S=s.toneMapping),v.layers.enableAll(),N.unshift(v,v.geometry,v.material,0,0,null)):D&&D.isTexture&&(m===void 0&&(m=new yn(new ss(2,2),new Ir({name:"BackgroundMaterial",uniforms:io(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=D,m.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,m.material.toneMapped=Bt.getTransfer(D.colorSpace)!==Wt,D.matrixAutoUpdate===!0&&D.updateMatrix(),m.material.uniforms.uvTransform.value.copy(D.matrix),(g!==D||_!==D.version||S!==s.toneMapping)&&(m.material.needsUpdate=!0,g=D,_=D.version,S=s.toneMapping),m.layers.enableAll(),N.unshift(m,m.geometry,m.material,0,0,null))}function M(N,k){N.getRGB(wl,Zg(s)),r.buffers.color.setClear(wl.r,wl.g,wl.b,k,d)}return{getClearColor:function(){return u},setClearColor:function(N,k=1){u.set(N),p=k,M(u,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,M(u,p)},render:w,addToRenderList:y}}function jM(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=_(null);let l=a,d=!1;function u(C,X,Q,j,q){let re=!1;const Z=g(j,Q,X);l!==Z&&(l=Z,m(l.object)),re=S(C,j,Q,q),re&&E(C,j,Q,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(re||d)&&(d=!1,D(C,X,Q,j),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function p(){return s.createVertexArray()}function m(C){return s.bindVertexArray(C)}function v(C){return s.deleteVertexArray(C)}function g(C,X,Q){const j=Q.wireframe===!0;let q=r[C.id];q===void 0&&(q={},r[C.id]=q);let re=q[X.id];re===void 0&&(re={},q[X.id]=re);let Z=re[j];return Z===void 0&&(Z=_(p()),re[j]=Z),Z}function _(C){const X=[],Q=[],j=[];for(let q=0;q<n;q++)X[q]=0,Q[q]=0,j[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Q,attributeDivisors:j,object:C,attributes:{},index:null}}function S(C,X,Q,j){const q=l.attributes,re=X.attributes;let Z=0;const U=Q.getAttributes();for(const I in U)if(U[I].location>=0){const O=q[I];let A=re[I];if(A===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(A=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(A=C.instanceColor)),O===void 0||O.attribute!==A||A&&O.data!==A.data)return!0;Z++}return l.attributesNum!==Z||l.index!==j}function E(C,X,Q,j){const q={},re=X.attributes;let Z=0;const U=Q.getAttributes();for(const I in U)if(U[I].location>=0){let O=re[I];O===void 0&&(I==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),I==="instanceColor"&&C.instanceColor&&(O=C.instanceColor));const A={};A.attribute=O,O&&O.data&&(A.data=O.data),q[I]=A,Z++}l.attributes=q,l.attributesNum=Z,l.index=j}function w(){const C=l.newAttributes;for(let X=0,Q=C.length;X<Q;X++)C[X]=0}function y(C){M(C,0)}function M(C,X){const Q=l.newAttributes,j=l.enabledAttributes,q=l.attributeDivisors;Q[C]=1,j[C]===0&&(s.enableVertexAttribArray(C),j[C]=1),q[C]!==X&&(s.vertexAttribDivisor(C,X),q[C]=X)}function N(){const C=l.newAttributes,X=l.enabledAttributes;for(let Q=0,j=X.length;Q<j;Q++)X[Q]!==C[Q]&&(s.disableVertexAttribArray(Q),X[Q]=0)}function k(C,X,Q,j,q,re,Z){Z===!0?s.vertexAttribIPointer(C,X,Q,q,re):s.vertexAttribPointer(C,X,Q,j,q,re)}function D(C,X,Q,j){w();const q=j.attributes,re=Q.getAttributes(),Z=X.defaultAttributeValues;for(const U in re){const I=re[U];if(I.location>=0){let F=q[U];if(F===void 0&&(U==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),U==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),F!==void 0){const O=F.normalized,A=F.itemSize,Y=e.get(F);if(Y===void 0)continue;const xe=Y.buffer,z=Y.type,K=Y.bytesPerElement,ce=z===s.INT||z===s.UNSIGNED_INT||F.gpuType===Mf;if(F.isInterleavedBufferAttribute){const le=F.data,Se=le.stride,Ae=F.offset;if(le.isInstancedInterleavedBuffer){for(let We=0;We<I.locationSize;We++)M(I.location+We,le.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let We=0;We<I.locationSize;We++)y(I.location+We);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let We=0;We<I.locationSize;We++)k(I.location+We,A/I.locationSize,z,O,Se*K,(Ae+A/I.locationSize*We)*K,ce)}else{if(F.isInstancedBufferAttribute){for(let le=0;le<I.locationSize;le++)M(I.location+le,F.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let le=0;le<I.locationSize;le++)y(I.location+le);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let le=0;le<I.locationSize;le++)k(I.location+le,A/I.locationSize,z,O,A*K,A/I.locationSize*le*K,ce)}}else if(Z!==void 0){const O=Z[U];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(I.location,O);break;case 3:s.vertexAttrib3fv(I.location,O);break;case 4:s.vertexAttrib4fv(I.location,O);break;default:s.vertexAttrib1fv(I.location,O)}}}}N()}function ne(){$();for(const C in r){const X=r[C];for(const Q in X){const j=X[Q];for(const q in j)v(j[q].object),delete j[q];delete X[Q]}delete r[C]}}function B(C){if(r[C.id]===void 0)return;const X=r[C.id];for(const Q in X){const j=X[Q];for(const q in j)v(j[q].object),delete j[q];delete X[Q]}delete r[C.id]}function H(C){for(const X in r){const Q=r[X];if(Q[C.id]===void 0)continue;const j=Q[C.id];for(const q in j)v(j[q].object),delete j[q];delete Q[C.id]}}function $(){P(),d=!0,l!==a&&(l=a,m(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:u,reset:$,resetDefaultState:P,dispose:ne,releaseStatesOfGeometry:B,releaseStatesOfProgram:H,initAttributes:w,enableAttribute:y,disableUnusedAttributes:N}}function GM(s,e,n){let r;function a(m){r=m}function l(m,v){s.drawArrays(r,m,v),n.update(v,r,1)}function d(m,v,g){g!==0&&(s.drawArraysInstanced(r,m,v,g),n.update(v,r,g))}function u(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,g);let S=0;for(let E=0;E<g;E++)S+=v[E];n.update(S,r,1)}function p(m,v,g,_){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)d(m[E],v[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,_,0,g);let E=0;for(let w=0;w<g;w++)E+=v[w]*_[w];n.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=p}function WM(s,e,n,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const H=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(H.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function d(H){return!(H!==Ci&&r.convert(H)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(H){const $=H===ea&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(H!==nr&&r.convert(H)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&H!==Qi&&!$)}function p(H){if(H==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";H="mediump"}return H==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=n.precision!==void 0?n.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=n.logarithmicDepthBuffer===!0,_=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),y=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),M=s.getParameter(s.MAX_VERTEX_ATTRIBS),N=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),k=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),ne=E>0,B=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:u,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:y,maxAttributes:M,maxVertexUniforms:N,maxVaryings:k,maxFragmentUniforms:D,vertexTextures:ne,maxSamples:B}}function XM(s){const e=this;let n=null,r=0,a=!1,l=!1;const d=new Qr,u=new Rt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){const S=g.length!==0||_||r!==0||a;return a=_,r=g.length,S},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(g,_){n=v(g,_,0)},this.setState=function(g,_,S){const E=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,M=s.get(g);if(!a||E===null||E.length===0||l&&!y)l?v(null):m();else{const N=l?0:r,k=N*4;let D=M.clippingState||null;p.value=D,D=v(E,_,k,S);for(let ne=0;ne!==k;++ne)D[ne]=n[ne];M.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=N}};function m(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,_,S,E){const w=g!==null?g.length:0;let y=null;if(w!==0){if(y=p.value,E!==!0||y===null){const M=S+w*4,N=_.matrixWorldInverse;u.getNormalMatrix(N),(y===null||y.length<M)&&(y=new Float32Array(M));for(let k=0,D=S;k!==w;++k,D+=4)d.copy(g[k]).applyMatrix4(N,u),d.normal.toArray(y,D),y[D+3]=d.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,y}}function $M(s){let e=new WeakMap;function n(d,u){return u===Id?d.mapping=Js:u===Nd&&(d.mapping=eo),d}function r(d){if(d&&d.isTexture){const u=d.mapping;if(u===Id||u===Nd)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const m=new r_(p.height);return m.fromEquirectangularTexture(s,d),e.set(d,m),d.addEventListener("dispose",a),n(m.texture,d.mapping)}else return null}}return d}function a(d){const u=d.target;u.removeEventListener("dispose",a);const p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class t0 extends Qg{constructor(e=-1,n=1,r=1,a=-1,l=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=a,this.near=l,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,a,l,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,d=r+e,u=a+n,p=a-n;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,d=l+m*this.view.width,u-=v*this.view.offsetY,p=u-v*this.view.height}this.projectionMatrix.makeOrthographic(l,d,u,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Ys=4,Vm=[.125,.215,.35,.446,.526,.582],ts=20,ad=new t0,jm=new Ut;let ld=null,cd=0,ud=0,dd=!1;const Jr=(1+Math.sqrt(5))/2,js=1/Jr,Gm=[new de(-Jr,js,0),new de(Jr,js,0),new de(-js,0,Jr),new de(js,0,Jr),new de(0,Jr,-js),new de(0,Jr,js),new de(-1,1,-1),new de(1,1,-1),new de(-1,1,1),new de(1,1,1)];class Wm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,a=100){ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ld,cd,ud),this._renderer.xr.enabled=dd,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Js||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ld=this._renderer.getRenderTarget(),cd=this._renderer.getActiveCubeFace(),ud=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:ki,minFilter:ki,generateMipmaps:!1,type:ea,format:Ci,colorSpace:ro,depthBuffer:!1},a=Xm(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xm(e,n,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=YM(l)),this._blurMaterial=qM(l,e,n)}return a}_compileMaterial(e){const n=new yn(this._lodPlanes[0],e);this._renderer.compile(n,ad)}_sceneToCubeUV(e,n,r,a){const u=new gi(90,1,n,r),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,_=v.toneMapping;v.getClearColor(jm),v.toneMapping=Dr,v.autoClear=!1;const S=new $s({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),E=new yn(new Lr,S);let w=!1;const y=e.background;y?y.isColor&&(S.color.copy(y),e.background=null,w=!0):(S.color.copy(jm),w=!0);for(let M=0;M<6;M++){const N=M%3;N===0?(u.up.set(0,p[M],0),u.lookAt(m[M],0,0)):N===1?(u.up.set(0,0,p[M]),u.lookAt(0,m[M],0)):(u.up.set(0,p[M],0),u.lookAt(0,0,m[M]));const k=this._cubeSize;bl(a,N*k,M>2?k:0,k,k),v.setRenderTarget(a),w&&v.render(E,u),v.render(e,u)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=_,v.autoClear=g,e.background=y}_textureToCubeUV(e,n){const r=this._renderer,a=e.mapping===Js||e.mapping===eo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$m());const l=a?this._cubemapMaterial:this._equirectMaterial,d=new yn(this._lodPlanes[0],l),u=l.uniforms;u.envMap.value=e;const p=this._cubeSize;bl(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,ad)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const d=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),u=Gm[(a-l-1)%Gm.length];this._blur(e,l-1,l,d,u)}n.autoClear=r}_blur(e,n,r,a,l){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,a,"latitudinal",l),this._halfBlur(d,e,r,r,a,"longitudinal",l)}_halfBlur(e,n,r,a,l,d,u){const p=this._renderer,m=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new yn(this._lodPlanes[a],m),_=m.uniforms,S=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*ts-1),w=l/E,y=isFinite(l)?1+Math.floor(v*w):ts;y>ts&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${ts}`);const M=[];let N=0;for(let H=0;H<ts;++H){const $=H/w,P=Math.exp(-$*$/2);M.push(P),H===0?N+=P:H<y&&(N+=2*P)}for(let H=0;H<M.length;H++)M[H]=M[H]/N;_.envMap.value=e.texture,_.samples.value=y,_.weights.value=M,_.latitudinal.value=d==="latitudinal",u&&(_.poleAxis.value=u);const{_lodMax:k}=this;_.dTheta.value=E,_.mipInt.value=k-r;const D=this._sizeLods[a],ne=3*D*(a>k-Ys?a-k+Ys:0),B=4*(this._cubeSize-D);bl(n,ne,B,3*D,2*D),p.setRenderTarget(n),p.render(g,ad)}}function YM(s){const e=[],n=[],r=[];let a=s;const l=s-Ys+1+Vm.length;for(let d=0;d<l;d++){const u=Math.pow(2,a);n.push(u);let p=1/u;d>s-Ys?p=Vm[d-s+Ys-1]:d===0&&(p=0),r.push(p);const m=1/(u-2),v=-m,g=1+m,_=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,E=6,w=3,y=2,M=1,N=new Float32Array(w*E*S),k=new Float32Array(y*E*S),D=new Float32Array(M*E*S);for(let B=0;B<S;B++){const H=B%3*2/3-1,$=B>2?0:-1,P=[H,$,0,H+2/3,$,0,H+2/3,$+1,0,H,$,0,H+2/3,$+1,0,H,$+1,0];N.set(P,w*E*B),k.set(_,y*E*B);const C=[B,B,B,B,B,B];D.set(C,M*E*B)}const ne=new li;ne.setAttribute("position",new Ui(N,w)),ne.setAttribute("uv",new Ui(k,y)),ne.setAttribute("faceIndex",new Ui(D,M)),e.push(ne),a>Ys&&a--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Xm(s,e,n){const r=new as(s,e,n);return r.texture.mapping=ql,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function bl(s,e,n,r,a){s.viewport.set(e,n,r,a),s.scissor.set(e,n,r,a)}function qM(s,e,n){const r=new Float32Array(ts),a=new de(0,1,0);return new Ir({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function $m(){return new Ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function Ym(){return new Ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pr,depthTest:!1,depthWrite:!1})}function Pf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function KM(s){let e=new WeakMap,n=null;function r(u){if(u&&u.isTexture){const p=u.mapping,m=p===Id||p===Nd,v=p===Js||p===eo;if(m||v){let g=e.get(u);const _=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new Wm(s)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const S=u.image;return m&&S&&S.height>0||v&&S&&a(S)?(n===null&&(n=new Wm(s)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",l),g.texture):null}}}return u}function a(u){let p=0;const m=6;for(let v=0;v<m;v++)u[v]!==void 0&&p++;return p===m}function l(u){const p=u.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function ZM(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const a=n(r);return a===null&&qo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function QM(s,e,n,r){const a={},l=new WeakMap;function d(g){const _=g.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const w=_.morphAttributes[E];for(let y=0,M=w.length;y<M;y++)e.remove(w[y])}_.removeEventListener("dispose",d),delete a[_.id];const S=l.get(_);S&&(e.remove(S),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(g,_){return a[_.id]===!0||(_.addEventListener("dispose",d),a[_.id]=!0,n.memory.geometries++),_}function p(g){const _=g.attributes;for(const E in _)e.update(_[E],s.ARRAY_BUFFER);const S=g.morphAttributes;for(const E in S){const w=S[E];for(let y=0,M=w.length;y<M;y++)e.update(w[y],s.ARRAY_BUFFER)}}function m(g){const _=[],S=g.index,E=g.attributes.position;let w=0;if(S!==null){const N=S.array;w=S.version;for(let k=0,D=N.length;k<D;k+=3){const ne=N[k+0],B=N[k+1],H=N[k+2];_.push(ne,B,B,H,H,ne)}}else if(E!==void 0){const N=E.array;w=E.version;for(let k=0,D=N.length/3-1;k<D;k+=3){const ne=k+0,B=k+1,H=k+2;_.push(ne,B,B,H,H,ne)}}else return;const y=new(Wg(_)?Kg:qg)(_,1);y.version=w;const M=l.get(g);M&&e.remove(M),l.set(g,y)}function v(g){const _=l.get(g);if(_){const S=g.index;S!==null&&_.version<S.version&&m(g)}else m(g);return l.get(g)}return{get:u,update:p,getWireframeAttribute:v}}function JM(s,e,n){let r;function a(_){r=_}let l,d;function u(_){l=_.type,d=_.bytesPerElement}function p(_,S){s.drawElements(r,S,l,_*d),n.update(S,r,1)}function m(_,S,E){E!==0&&(s.drawElementsInstanced(r,S,l,_*d,E),n.update(S,r,E))}function v(_,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,l,_,0,E);let y=0;for(let M=0;M<E;M++)y+=S[M];n.update(y,r,1)}function g(_,S,E,w){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let M=0;M<_.length;M++)m(_[M]/d,S[M],w[M]);else{y.multiDrawElementsInstancedWEBGL(r,S,0,l,_,0,w,0,E);let M=0;for(let N=0;N<E;N++)M+=S[N]*w[N];n.update(M,r,1)}}this.setMode=a,this.setIndex=u,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function eS(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,d,u){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=u*(l/3);break;case s.LINES:n.lines+=u*(l/2);break;case s.LINE_STRIP:n.lines+=u*(l-1);break;case s.LINE_LOOP:n.lines+=u*l;break;case s.POINTS:n.points+=u*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:r}}function tS(s,e,n){const r=new WeakMap,a=new ln;function l(d,u,p){const m=d.morphTargetInfluences,v=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=v!==void 0?v.length:0;let _=r.get(u);if(_===void 0||_.count!==g){let C=function(){$.dispose(),r.delete(u),u.removeEventListener("dispose",C)};var S=C;_!==void 0&&_.texture.dispose();const E=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,y=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],N=u.morphAttributes.normal||[],k=u.morphAttributes.color||[];let D=0;E===!0&&(D=1),w===!0&&(D=2),y===!0&&(D=3);let ne=u.attributes.position.count*D,B=1;ne>e.maxTextureSize&&(B=Math.ceil(ne/e.maxTextureSize),ne=e.maxTextureSize);const H=new Float32Array(ne*B*4*g),$=new $g(H,ne,B,g);$.type=Qi,$.needsUpdate=!0;const P=D*4;for(let X=0;X<g;X++){const Q=M[X],j=N[X],q=k[X],re=ne*B*4*X;for(let Z=0;Z<Q.count;Z++){const U=Z*P;E===!0&&(a.fromBufferAttribute(Q,Z),H[re+U+0]=a.x,H[re+U+1]=a.y,H[re+U+2]=a.z,H[re+U+3]=0),w===!0&&(a.fromBufferAttribute(j,Z),H[re+U+4]=a.x,H[re+U+5]=a.y,H[re+U+6]=a.z,H[re+U+7]=0),y===!0&&(a.fromBufferAttribute(q,Z),H[re+U+8]=a.x,H[re+U+9]=a.y,H[re+U+10]=a.z,H[re+U+11]=q.itemSize===4?a.w:1)}}_={count:g,texture:$,size:new Ht(ne,B)},r.set(u,_),u.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const w=u.morphTargetsRelative?1:1-E;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",m)}p.getUniforms().setValue(s,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function nS(s,e,n,r){let a=new WeakMap;function l(p){const m=r.render.frame,v=p.geometry,g=e.get(p,v);if(a.get(g)!==m&&(e.update(g),a.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",u)===!1&&p.addEventListener("dispose",u),a.get(p)!==m&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),a.set(p,m))),p.isSkinnedMesh){const _=p.skeleton;a.get(_)!==m&&(_.update(),a.set(_,m))}return g}function d(){a=new WeakMap}function u(p){const m=p.target;m.removeEventListener("dispose",u),n.remove(m.instanceMatrix),m.instanceColor!==null&&n.remove(m.instanceColor)}return{update:l,dispose:d}}class n0 extends Wn{constructor(e,n,r,a,l,d,u,p,m,v=Ks){if(v!==Ks&&v!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===Ks&&(r=os),r===void 0&&v===no&&(r=to),super(null,a,l,d,u,p,v,r,m),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=u!==void 0?u:Ri,this.minFilter=p!==void 0?p:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}const i0=new Wn,qm=new n0(1,1),r0=new $g,s0=new Vy,o0=new Jg,Km=[],Zm=[],Qm=new Float32Array(16),Jm=new Float32Array(9),eg=new Float32Array(4);function ao(s,e,n){const r=s[0];if(r<=0||r>0)return s;const a=e*n;let l=Km[a];if(l===void 0&&(l=new Float32Array(a),Km[a]=l),e!==0){r.toArray(l,0);for(let d=1,u=0;d!==e;++d)u+=n,s[d].toArray(l,u)}return l}function _n(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function Mn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function Ql(s,e){let n=Zm[e];n===void 0&&(n=new Int32Array(e),Zm[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function iS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function rS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(_n(n,e))return;s.uniform2fv(this.addr,e),Mn(n,e)}}function sS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(_n(n,e))return;s.uniform3fv(this.addr,e),Mn(n,e)}}function oS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(_n(n,e))return;s.uniform4fv(this.addr,e),Mn(n,e)}}function aS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(_n(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),Mn(n,e)}else{if(_n(n,r))return;eg.set(r),s.uniformMatrix2fv(this.addr,!1,eg),Mn(n,r)}}function lS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(_n(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),Mn(n,e)}else{if(_n(n,r))return;Jm.set(r),s.uniformMatrix3fv(this.addr,!1,Jm),Mn(n,r)}}function cS(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(_n(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),Mn(n,e)}else{if(_n(n,r))return;Qm.set(r),s.uniformMatrix4fv(this.addr,!1,Qm),Mn(n,r)}}function uS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function dS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(_n(n,e))return;s.uniform2iv(this.addr,e),Mn(n,e)}}function fS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(_n(n,e))return;s.uniform3iv(this.addr,e),Mn(n,e)}}function hS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(_n(n,e))return;s.uniform4iv(this.addr,e),Mn(n,e)}}function pS(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function mS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(_n(n,e))return;s.uniform2uiv(this.addr,e),Mn(n,e)}}function gS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(_n(n,e))return;s.uniform3uiv(this.addr,e),Mn(n,e)}}function xS(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(_n(n,e))return;s.uniform4uiv(this.addr,e),Mn(n,e)}}function vS(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(qm.compareFunction=Gg,l=qm):l=i0,n.setTexture2D(e||l,a)}function yS(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture3D(e||s0,a)}function _S(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTextureCube(e||o0,a)}function MS(s,e,n){const r=this.cache,a=n.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),n.setTexture2DArray(e||r0,a)}function SS(s){switch(s){case 5126:return iS;case 35664:return rS;case 35665:return sS;case 35666:return oS;case 35674:return aS;case 35675:return lS;case 35676:return cS;case 5124:case 35670:return uS;case 35667:case 35671:return dS;case 35668:case 35672:return fS;case 35669:case 35673:return hS;case 5125:return pS;case 36294:return mS;case 36295:return gS;case 36296:return xS;case 35678:case 36198:case 36298:case 36306:case 35682:return vS;case 35679:case 36299:case 36307:return yS;case 35680:case 36300:case 36308:case 36293:return _S;case 36289:case 36303:case 36311:case 36292:return MS}}function ES(s,e){s.uniform1fv(this.addr,e)}function wS(s,e){const n=ao(e,this.size,2);s.uniform2fv(this.addr,n)}function bS(s,e){const n=ao(e,this.size,3);s.uniform3fv(this.addr,n)}function TS(s,e){const n=ao(e,this.size,4);s.uniform4fv(this.addr,n)}function AS(s,e){const n=ao(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function CS(s,e){const n=ao(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function RS(s,e){const n=ao(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function PS(s,e){s.uniform1iv(this.addr,e)}function DS(s,e){s.uniform2iv(this.addr,e)}function LS(s,e){s.uniform3iv(this.addr,e)}function IS(s,e){s.uniform4iv(this.addr,e)}function NS(s,e){s.uniform1uiv(this.addr,e)}function kS(s,e){s.uniform2uiv(this.addr,e)}function US(s,e){s.uniform3uiv(this.addr,e)}function FS(s,e){s.uniform4uiv(this.addr,e)}function zS(s,e,n){const r=this.cache,a=e.length,l=Ql(n,a);_n(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let d=0;d!==a;++d)n.setTexture2D(e[d]||i0,l[d])}function OS(s,e,n){const r=this.cache,a=e.length,l=Ql(n,a);_n(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let d=0;d!==a;++d)n.setTexture3D(e[d]||s0,l[d])}function BS(s,e,n){const r=this.cache,a=e.length,l=Ql(n,a);_n(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let d=0;d!==a;++d)n.setTextureCube(e[d]||o0,l[d])}function HS(s,e,n){const r=this.cache,a=e.length,l=Ql(n,a);_n(r,l)||(s.uniform1iv(this.addr,l),Mn(r,l));for(let d=0;d!==a;++d)n.setTexture2DArray(e[d]||r0,l[d])}function VS(s){switch(s){case 5126:return ES;case 35664:return wS;case 35665:return bS;case 35666:return TS;case 35674:return AS;case 35675:return CS;case 35676:return RS;case 5124:case 35670:return PS;case 35667:case 35671:return DS;case 35668:case 35672:return LS;case 35669:case 35673:return IS;case 5125:return NS;case 36294:return kS;case 36295:return US;case 36296:return FS;case 35678:case 36198:case 36298:case 36306:case 35682:return zS;case 35679:case 36299:case 36307:return OS;case 35680:case 36300:case 36308:case 36293:return BS;case 36289:case 36303:case 36311:case 36292:return HS}}class jS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=SS(n.type)}}class GS{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=VS(n.type)}}class WS{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const a=this.seq;for(let l=0,d=a.length;l!==d;++l){const u=a[l];u.setValue(e,n[u.id],r)}}}const fd=/(\w+)(\])?(\[|\.)?/g;function tg(s,e){s.seq.push(e),s.map[e.id]=e}function XS(s,e,n){const r=s.name,a=r.length;for(fd.lastIndex=0;;){const l=fd.exec(r),d=fd.lastIndex;let u=l[1];const p=l[2]==="]",m=l[3];if(p&&(u=u|0),m===void 0||m==="["&&d+2===a){tg(n,m===void 0?new jS(u,s,e):new GS(u,s,e));break}else{let g=n.map[u];g===void 0&&(g=new WS(u),tg(n,g)),n=g}}}class Hl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(n,a),d=e.getUniformLocation(n,l.name);XS(l,d,this)}}setValue(e,n,r,a){const l=this.map[n];l!==void 0&&l.setValue(e,r,a)}setOptional(e,n,r){const a=n[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,n,r,a){for(let l=0,d=n.length;l!==d;++l){const u=n[l],p=r[u.id];p.needsUpdate!==!1&&u.setValue(e,p.value,a)}}static seqWithValue(e,n){const r=[];for(let a=0,l=e.length;a!==l;++a){const d=e[a];d.id in n&&r.push(d)}return r}}function ng(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const $S=37297;let YS=0;function qS(s,e){const n=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,n.length);for(let d=a;d<l;d++){const u=d+1;r.push(`${u===e?">":" "} ${u}: ${n[d]}`)}return r.join(`
`)}const ig=new Rt;function KS(s){Bt._getMatrix(ig,Bt.workingColorSpace,s);const e=`mat3( ${ig.elements.map(n=>n.toFixed(4))} )`;switch(Bt.getTransfer(s)){case Kl:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function rg(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const d=parseInt(l[1]);return n.toUpperCase()+`

`+a+`

`+qS(s.getShaderSource(e),d)}else return a}function ZS(s,e){const n=KS(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function QS(s,e){let n;switch(e){case my:n="Linear";break;case gy:n="Reinhard";break;case xy:n="Cineon";break;case vy:n="ACESFilmic";break;case _y:n="AgX";break;case My:n="Neutral";break;case yy:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Tl=new de;function JS(){Bt.getLuminanceCoefficients(Tl);const s=Tl.x.toFixed(4),e=Tl.y.toFixed(4),n=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function t2(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function n2(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),d=l.name;let u=1;l.type===s.FLOAT_MAT2&&(u=2),l.type===s.FLOAT_MAT3&&(u=3),l.type===s.FLOAT_MAT4&&(u=4),n[d]={type:l.type,location:s.getAttribLocation(e,d),locationSize:u}}return n}function Ko(s){return s!==""}function sg(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function og(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(s){return s.replace(i2,s2)}const r2=new Map;function s2(s,e){let n=Pt[e];if(n===void 0){const r=r2.get(e);if(r!==void 0)n=Pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return df(n)}const o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ag(s){return s.replace(o2,a2)}function a2(s,e,n,r){let a="";for(let l=parseInt(e);l<parseInt(n);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function lg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function l2(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function c2(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Js:case eo:e="ENVMAP_TYPE_CUBE";break;case ql:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u2(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case eo:e="ENVMAP_MODE_REFRACTION";break}return e}function d2(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Dg:e="ENVMAP_BLENDING_MULTIPLY";break;case hy:e="ENVMAP_BLENDING_MIX";break;case py:e="ENVMAP_BLENDING_ADD";break}return e}function f2(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function h2(s,e,n,r){const a=s.getContext(),l=n.defines;let d=n.vertexShader,u=n.fragmentShader;const p=l2(n),m=c2(n),v=u2(n),g=d2(n),_=f2(n),S=e2(n),E=t2(l),w=a.createProgram();let y,M,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Ko).join(`
`),y.length>0&&(y+=`
`),M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(Ko).join(`
`),M.length>0&&(M+=`
`)):(y=[lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),M=[lg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+m:"",n.envMap?"#define "+v:"",n.envMap?"#define "+g:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Dr?"#define TONE_MAPPING":"",n.toneMapping!==Dr?Pt.tonemapping_pars_fragment:"",n.toneMapping!==Dr?QS("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,ZS("linearToOutputTexel",n.outputColorSpace),JS(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ko).join(`
`)),d=df(d),d=sg(d,n),d=og(d,n),u=df(u),u=sg(u,n),u=og(u,n),d=ag(d),u=ag(u),n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,y=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,M=["#define varying in",n.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const k=N+y+d,D=N+M+u,ne=ng(a,a.VERTEX_SHADER,k),B=ng(a,a.FRAGMENT_SHADER,D);a.attachShader(w,ne),a.attachShader(w,B),n.index0AttributeName!==void 0?a.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function H(X){if(s.debug.checkShaderErrors){const Q=a.getProgramInfoLog(w).trim(),j=a.getShaderInfoLog(ne).trim(),q=a.getShaderInfoLog(B).trim();let re=!0,Z=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(re=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,ne,B);else{const U=rg(a,ne,"vertex"),I=rg(a,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+Q+`
`+U+`
`+I)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(j===""||q==="")&&(Z=!1);Z&&(X.diagnostics={runnable:re,programLog:Q,vertexShader:{log:j,prefix:y},fragmentShader:{log:q,prefix:M}})}a.deleteShader(ne),a.deleteShader(B),$=new Hl(a,w),P=n2(a,w)}let $;this.getUniforms=function(){return $===void 0&&H(this),$};let P;this.getAttributes=function(){return P===void 0&&H(this),P};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(w,$S)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=YS++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=ne,this.fragmentShader=B,this}let p2=0;class m2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(n),l=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(a)===!1&&(d.add(a),a.usedTimes++),d.has(l)===!1&&(d.add(l),l.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new g2(e),n.set(e,r)),r}}class g2{constructor(e){this.id=p2++,this.code=e,this.usedTimes=0}}function x2(s,e,n,r,a,l,d){const u=new Cf,p=new m2,m=new Set,v=[],g=a.logarithmicDepthBuffer,_=a.vertexTextures;let S=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return m.add(P),P===0?"uv":`uv${P}`}function y(P,C,X,Q,j){const q=Q.fog,re=j.geometry,Z=P.isMeshStandardMaterial?Q.environment:null,U=(P.isMeshStandardMaterial?n:e).get(P.envMap||Z),I=U&&U.mapping===ql?U.image.height:null,F=E[P.type];P.precision!==null&&(S=a.getMaxPrecision(P.precision),S!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",S,"instead."));const O=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,A=O!==void 0?O.length:0;let Y=0;re.morphAttributes.position!==void 0&&(Y=1),re.morphAttributes.normal!==void 0&&(Y=2),re.morphAttributes.color!==void 0&&(Y=3);let xe,z,K,ce;if(F){const ht=Ni[F];xe=ht.vertexShader,z=ht.fragmentShader}else xe=P.vertexShader,z=P.fragmentShader,p.update(P),K=p.getVertexShaderID(P),ce=p.getFragmentShaderID(P);const le=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),Ae=j.isInstancedMesh===!0,We=j.isBatchedMesh===!0,ft=!!P.map,gt=!!P.matcap,He=!!U,G=!!P.aoMap,Ve=!!P.lightMap,Ke=!!P.bumpMap,xt=!!P.normalMap,qe=!!P.displacementMap,ae=!!P.emissiveMap,Te=!!P.metalnessMap,R=!!P.roughnessMap,b=P.anisotropy>0,J=P.clearcoat>0,fe=P.dispersion>0,Ee=P.iridescence>0,he=P.sheen>0,Pe=P.transmission>0,Ce=b&&!!P.anisotropyMap,Ue=J&&!!P.clearcoatMap,lt=J&&!!P.clearcoatNormalMap,Re=J&&!!P.clearcoatRoughnessMap,Je=Ee&&!!P.iridescenceMap,it=Ee&&!!P.iridescenceThicknessMap,Xe=he&&!!P.sheenColorMap,Ne=he&&!!P.sheenRoughnessMap,ot=!!P.specularMap,Ye=!!P.specularColorMap,Et=!!P.specularIntensityMap,te=Pe&&!!P.transmissionMap,Be=Pe&&!!P.thicknessMap,ve=!!P.gradientMap,we=!!P.alphaMap,be=P.alphaTest>0,_e=!!P.alphaHash,De=!!P.extensions;let bt=Dr;P.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(bt=s.toneMapping);const Ct={shaderID:F,shaderType:P.type,shaderName:P.name,vertexShader:xe,fragmentShader:z,defines:P.defines,customVertexShaderID:K,customFragmentShaderID:ce,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:S,batching:We,batchingColor:We&&j._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&j.instanceColor!==null,instancingMorph:Ae&&j.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ro,alphaToCoverage:!!P.alphaToCoverage,map:ft,matcap:gt,envMap:He,envMapMode:He&&U.mapping,envMapCubeUVHeight:I,aoMap:G,lightMap:Ve,bumpMap:Ke,normalMap:xt,displacementMap:_&&qe,emissiveMap:ae,normalMapObjectSpace:xt&&P.normalMapType===by,normalMapTangentSpace:xt&&P.normalMapType===jg,metalnessMap:Te,roughnessMap:R,anisotropy:b,anisotropyMap:Ce,clearcoat:J,clearcoatMap:Ue,clearcoatNormalMap:lt,clearcoatRoughnessMap:Re,dispersion:fe,iridescence:Ee,iridescenceMap:Je,iridescenceThicknessMap:it,sheen:he,sheenColorMap:Xe,sheenRoughnessMap:Ne,specularMap:ot,specularColorMap:Ye,specularIntensityMap:Et,transmission:Pe,transmissionMap:te,thicknessMap:Be,gradientMap:ve,opaque:P.transparent===!1&&P.blending===qs&&P.alphaToCoverage===!1,alphaMap:we,alphaTest:be,alphaHash:_e,combine:P.combine,mapUv:ft&&w(P.map.channel),aoMapUv:G&&w(P.aoMap.channel),lightMapUv:Ve&&w(P.lightMap.channel),bumpMapUv:Ke&&w(P.bumpMap.channel),normalMapUv:xt&&w(P.normalMap.channel),displacementMapUv:qe&&w(P.displacementMap.channel),emissiveMapUv:ae&&w(P.emissiveMap.channel),metalnessMapUv:Te&&w(P.metalnessMap.channel),roughnessMapUv:R&&w(P.roughnessMap.channel),anisotropyMapUv:Ce&&w(P.anisotropyMap.channel),clearcoatMapUv:Ue&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:lt&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Je&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:it&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&w(P.sheenRoughnessMap.channel),specularMapUv:ot&&w(P.specularMap.channel),specularColorMapUv:Ye&&w(P.specularColorMap.channel),specularIntensityMapUv:Et&&w(P.specularIntensityMap.channel),transmissionMapUv:te&&w(P.transmissionMap.channel),thicknessMapUv:Be&&w(P.thicknessMap.channel),alphaMapUv:we&&w(P.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(xt||b),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!re.attributes.uv&&(ft||we),fog:!!q,useFog:P.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Se,skinning:j.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:A,morphTextureStride:Y,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&X.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:ft&&P.map.isVideoTexture===!0&&Bt.getTransfer(P.map.colorSpace)===Wt,decodeVideoTextureEmissive:ae&&P.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(P.emissiveMap.colorSpace)===Wt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Ai,flipSided:P.side===ti,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:De&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&P.extensions.multiDraw===!0||We)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Ct.vertexUv1s=m.has(1),Ct.vertexUv2s=m.has(2),Ct.vertexUv3s=m.has(3),m.clear(),Ct}function M(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const X in P.defines)C.push(X),C.push(P.defines[X]);return P.isRawShaderMaterial===!1&&(N(C,P),k(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function N(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function k(P,C){u.disableAll(),C.supportsVertexTextures&&u.enable(0),C.instancing&&u.enable(1),C.instancingColor&&u.enable(2),C.instancingMorph&&u.enable(3),C.matcap&&u.enable(4),C.envMap&&u.enable(5),C.normalMapObjectSpace&&u.enable(6),C.normalMapTangentSpace&&u.enable(7),C.clearcoat&&u.enable(8),C.iridescence&&u.enable(9),C.alphaTest&&u.enable(10),C.vertexColors&&u.enable(11),C.vertexAlphas&&u.enable(12),C.vertexUv1s&&u.enable(13),C.vertexUv2s&&u.enable(14),C.vertexUv3s&&u.enable(15),C.vertexTangents&&u.enable(16),C.anisotropy&&u.enable(17),C.alphaHash&&u.enable(18),C.batching&&u.enable(19),C.dispersion&&u.enable(20),C.batchingColor&&u.enable(21),P.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reverseDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),P.push(u.mask)}function D(P){const C=E[P.type];let X;if(C){const Q=Ni[C];X=e_.clone(Q.uniforms)}else X=P.uniforms;return X}function ne(P,C){let X;for(let Q=0,j=v.length;Q<j;Q++){const q=v[Q];if(q.cacheKey===C){X=q,++X.usedTimes;break}}return X===void 0&&(X=new h2(s,C,P,l),v.push(X)),X}function B(P){if(--P.usedTimes===0){const C=v.indexOf(P);v[C]=v[v.length-1],v.pop(),P.destroy()}}function H(P){p.remove(P)}function $(){p.dispose()}return{getParameters:y,getProgramCacheKey:M,getUniforms:D,acquireProgram:ne,releaseProgram:B,releaseShaderCache:H,programs:v,dispose:$}}function v2(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let u=s.get(d);return u===void 0&&(u={},s.set(d,u)),u}function r(d){s.delete(d)}function a(d,u,p){s.get(d)[u]=p}function l(){s=new WeakMap}return{has:e,get:n,remove:r,update:a,dispose:l}}function y2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function cg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function ug(){const s=[];let e=0;const n=[],r=[],a=[];function l(){e=0,n.length=0,r.length=0,a.length=0}function d(g,_,S,E,w,y){let M=s[e];return M===void 0?(M={id:g.id,object:g,geometry:_,material:S,groupOrder:E,renderOrder:g.renderOrder,z:w,group:y},s[e]=M):(M.id=g.id,M.object=g,M.geometry=_,M.material=S,M.groupOrder=E,M.renderOrder=g.renderOrder,M.z=w,M.group=y),e++,M}function u(g,_,S,E,w,y){const M=d(g,_,S,E,w,y);S.transmission>0?r.push(M):S.transparent===!0?a.push(M):n.push(M)}function p(g,_,S,E,w,y){const M=d(g,_,S,E,w,y);S.transmission>0?r.unshift(M):S.transparent===!0?a.unshift(M):n.unshift(M)}function m(g,_){n.length>1&&n.sort(g||y2),r.length>1&&r.sort(_||cg),a.length>1&&a.sort(_||cg)}function v(){for(let g=e,_=s.length;g<_;g++){const S=s[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:r,transparent:a,init:l,push:u,unshift:p,finish:v,sort:m}}function _2(){let s=new WeakMap;function e(r,a){const l=s.get(r);let d;return l===void 0?(d=new ug,s.set(r,[d])):a>=l.length?(d=new ug,l.push(d)):d=l[a],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function M2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new de,color:new Ut};break;case"SpotLight":n={position:new de,direction:new de,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new de,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new de,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":n={color:new Ut,position:new de,halfWidth:new de,halfHeight:new de};break}return s[e.id]=n,n}}}function S2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let E2=0;function w2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function b2(s){const e=new M2,n=S2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new de);const a=new de,l=new rn,d=new rn;function u(m){let v=0,g=0,_=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let S=0,E=0,w=0,y=0,M=0,N=0,k=0,D=0,ne=0,B=0,H=0;m.sort(w2);for(let P=0,C=m.length;P<C;P++){const X=m[P],Q=X.color,j=X.intensity,q=X.distance,re=X.shadow&&X.shadow.map?X.shadow.map.texture:null;if(X.isAmbientLight)v+=Q.r*j,g+=Q.g*j,_+=Q.b*j;else if(X.isLightProbe){for(let Z=0;Z<9;Z++)r.probe[Z].addScaledVector(X.sh.coefficients[Z],j);H++}else if(X.isDirectionalLight){const Z=e.get(X);if(Z.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){const U=X.shadow,I=n.get(X);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,r.directionalShadow[S]=I,r.directionalShadowMap[S]=re,r.directionalShadowMatrix[S]=X.shadow.matrix,N++}r.directional[S]=Z,S++}else if(X.isSpotLight){const Z=e.get(X);Z.position.setFromMatrixPosition(X.matrixWorld),Z.color.copy(Q).multiplyScalar(j),Z.distance=q,Z.coneCos=Math.cos(X.angle),Z.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),Z.decay=X.decay,r.spot[w]=Z;const U=X.shadow;if(X.map&&(r.spotLightMap[ne]=X.map,ne++,U.updateMatrices(X),X.castShadow&&B++),r.spotLightMatrix[w]=U.matrix,X.castShadow){const I=n.get(X);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,r.spotShadow[w]=I,r.spotShadowMap[w]=re,D++}w++}else if(X.isRectAreaLight){const Z=e.get(X);Z.color.copy(Q).multiplyScalar(j),Z.halfWidth.set(X.width*.5,0,0),Z.halfHeight.set(0,X.height*.5,0),r.rectArea[y]=Z,y++}else if(X.isPointLight){const Z=e.get(X);if(Z.color.copy(X.color).multiplyScalar(X.intensity),Z.distance=X.distance,Z.decay=X.decay,X.castShadow){const U=X.shadow,I=n.get(X);I.shadowIntensity=U.intensity,I.shadowBias=U.bias,I.shadowNormalBias=U.normalBias,I.shadowRadius=U.radius,I.shadowMapSize=U.mapSize,I.shadowCameraNear=U.camera.near,I.shadowCameraFar=U.camera.far,r.pointShadow[E]=I,r.pointShadowMap[E]=re,r.pointShadowMatrix[E]=X.shadow.matrix,k++}r.point[E]=Z,E++}else if(X.isHemisphereLight){const Z=e.get(X);Z.skyColor.copy(X.color).multiplyScalar(j),Z.groundColor.copy(X.groundColor).multiplyScalar(j),r.hemi[M]=Z,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Qe.LTC_FLOAT_1,r.rectAreaLTC2=Qe.LTC_FLOAT_2):(r.rectAreaLTC1=Qe.LTC_HALF_1,r.rectAreaLTC2=Qe.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=_;const $=r.hash;($.directionalLength!==S||$.pointLength!==E||$.spotLength!==w||$.rectAreaLength!==y||$.hemiLength!==M||$.numDirectionalShadows!==N||$.numPointShadows!==k||$.numSpotShadows!==D||$.numSpotMaps!==ne||$.numLightProbes!==H)&&(r.directional.length=S,r.spot.length=w,r.rectArea.length=y,r.point.length=E,r.hemi.length=M,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.pointShadow.length=k,r.pointShadowMap.length=k,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=N,r.pointShadowMatrix.length=k,r.spotLightMatrix.length=D+ne-B,r.spotLightMap.length=ne,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=H,$.directionalLength=S,$.pointLength=E,$.spotLength=w,$.rectAreaLength=y,$.hemiLength=M,$.numDirectionalShadows=N,$.numPointShadows=k,$.numSpotShadows=D,$.numSpotMaps=ne,$.numLightProbes=H,r.version=E2++)}function p(m,v){let g=0,_=0,S=0,E=0,w=0;const y=v.matrixWorldInverse;for(let M=0,N=m.length;M<N;M++){const k=m[M];if(k.isDirectionalLight){const D=r.directional[g];D.direction.setFromMatrixPosition(k.matrixWorld),a.setFromMatrixPosition(k.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),g++}else if(k.isSpotLight){const D=r.spot[S];D.position.setFromMatrixPosition(k.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(k.matrixWorld),a.setFromMatrixPosition(k.target.matrixWorld),D.direction.sub(a),D.direction.transformDirection(y),S++}else if(k.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(k.matrixWorld),D.position.applyMatrix4(y),d.identity(),l.copy(k.matrixWorld),l.premultiply(y),d.extractRotation(l),D.halfWidth.set(k.width*.5,0,0),D.halfHeight.set(0,k.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),E++}else if(k.isPointLight){const D=r.point[_];D.position.setFromMatrixPosition(k.matrixWorld),D.position.applyMatrix4(y),_++}else if(k.isHemisphereLight){const D=r.hemi[w];D.direction.setFromMatrixPosition(k.matrixWorld),D.direction.transformDirection(y),w++}}}return{setup:u,setupView:p,state:r}}function dg(s){const e=new b2(s),n=[],r=[];function a(v){m.camera=v,n.length=0,r.length=0}function l(v){n.push(v)}function d(v){r.push(v)}function u(){e.setup(n)}function p(v){e.setupView(n,v)}const m={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:u,setupLightsView:p,pushLight:l,pushShadow:d}}function T2(s){let e=new WeakMap;function n(a,l=0){const d=e.get(a);let u;return d===void 0?(u=new dg(s),e.set(a,[u])):l>=d.length?(u=new dg(s),d.push(u)):u=d[l],u}function r(){e=new WeakMap}return{get:n,dispose:r}}class A2 extends oo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ey,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class C2 extends oo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const R2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function D2(s,e,n){let r=new Rf;const a=new Ht,l=new Ht,d=new ln,u=new A2({depthPacking:wy}),p=new C2,m={},v=n.maxTextureSize,g={[tr]:ti,[ti]:tr,[Ai]:Ai},_=new Ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:R2,fragmentShader:P2}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new li;E.setAttribute("position",new Ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new yn(E,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pg;let M=this.type;this.render=function(B,H,$){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(Pr),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const j=M!==Zi&&this.type===Zi,q=M===Zi&&this.type!==Zi;for(let re=0,Z=B.length;re<Z;re++){const U=B[re],I=U.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);const F=I.getFrameExtents();if(a.multiply(F),l.copy(I.mapSize),(a.x>v||a.y>v)&&(a.x>v&&(l.x=Math.floor(v/F.x),a.x=l.x*F.x,I.mapSize.x=l.x),a.y>v&&(l.y=Math.floor(v/F.y),a.y=l.y*F.y,I.mapSize.y=l.y)),I.map===null||j===!0||q===!0){const A=this.type!==Zi?{minFilter:Ri,magFilter:Ri}:{};I.map!==null&&I.map.dispose(),I.map=new as(a.x,a.y,A),I.map.texture.name=U.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();const O=I.getViewportCount();for(let A=0;A<O;A++){const Y=I.getViewport(A);d.set(l.x*Y.x,l.y*Y.y,l.x*Y.z,l.y*Y.w),Q.viewport(d),I.updateMatrices(U,A),r=I.getFrustum(),D(H,$,I.camera,U,this.type)}I.isPointLightShadow!==!0&&this.type===Zi&&N(I,$),I.needsUpdate=!1}M=this.type,y.needsUpdate=!1,s.setRenderTarget(P,C,X)};function N(B,H){const $=e.update(w);_.defines.VSM_SAMPLES!==B.blurSamples&&(_.defines.VSM_SAMPLES=B.blurSamples,S.defines.VSM_SAMPLES=B.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new as(a.x,a.y)),_.uniforms.shadow_pass.value=B.map.texture,_.uniforms.resolution.value=B.mapSize,_.uniforms.radius.value=B.radius,s.setRenderTarget(B.mapPass),s.clear(),s.renderBufferDirect(H,null,$,_,w,null),S.uniforms.shadow_pass.value=B.mapPass.texture,S.uniforms.resolution.value=B.mapSize,S.uniforms.radius.value=B.radius,s.setRenderTarget(B.map),s.clear(),s.renderBufferDirect(H,null,$,S,w,null)}function k(B,H,$,P){let C=null;const X=$.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(X!==void 0)C=X;else if(C=$.isPointLight===!0?p:u,s.localClippingEnabled&&H.clipShadows===!0&&Array.isArray(H.clippingPlanes)&&H.clippingPlanes.length!==0||H.displacementMap&&H.displacementScale!==0||H.alphaMap&&H.alphaTest>0||H.map&&H.alphaTest>0){const Q=C.uuid,j=H.uuid;let q=m[Q];q===void 0&&(q={},m[Q]=q);let re=q[j];re===void 0&&(re=C.clone(),q[j]=re,H.addEventListener("dispose",ne)),C=re}if(C.visible=H.visible,C.wireframe=H.wireframe,P===Zi?C.side=H.shadowSide!==null?H.shadowSide:H.side:C.side=H.shadowSide!==null?H.shadowSide:g[H.side],C.alphaMap=H.alphaMap,C.alphaTest=H.alphaTest,C.map=H.map,C.clipShadows=H.clipShadows,C.clippingPlanes=H.clippingPlanes,C.clipIntersection=H.clipIntersection,C.displacementMap=H.displacementMap,C.displacementScale=H.displacementScale,C.displacementBias=H.displacementBias,C.wireframeLinewidth=H.wireframeLinewidth,C.linewidth=H.linewidth,$.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Q=s.properties.get(C);Q.light=$}return C}function D(B,H,$,P,C){if(B.visible===!1)return;if(B.layers.test(H.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&C===Zi)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,B.matrixWorld);const j=e.update(B),q=B.material;if(Array.isArray(q)){const re=j.groups;for(let Z=0,U=re.length;Z<U;Z++){const I=re[Z],F=q[I.materialIndex];if(F&&F.visible){const O=k(B,F,P,C);B.onBeforeShadow(s,B,H,$,j,O,I),s.renderBufferDirect($,null,j,O,B,I),B.onAfterShadow(s,B,H,$,j,O,I)}}}else if(q.visible){const re=k(B,q,P,C);B.onBeforeShadow(s,B,H,$,j,re,null),s.renderBufferDirect($,null,j,re,B,null),B.onAfterShadow(s,B,H,$,j,re,null)}}const Q=B.children;for(let j=0,q=Q.length;j<q;j++)D(Q[j],H,$,P,C)}function ne(B){B.target.removeEventListener("dispose",ne);for(const $ in m){const P=m[$],C=B.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const L2={[Td]:Ad,[Cd]:Dd,[Rd]:Ld,[Qs]:Pd,[Ad]:Td,[Dd]:Cd,[Ld]:Rd,[Pd]:Qs};function I2(s,e){function n(){let te=!1;const Be=new ln;let ve=null;const we=new ln(0,0,0,0);return{setMask:function(be){ve!==be&&!te&&(s.colorMask(be,be,be,be),ve=be)},setLocked:function(be){te=be},setClear:function(be,_e,De,bt,Ct){Ct===!0&&(be*=bt,_e*=bt,De*=bt),Be.set(be,_e,De,bt),we.equals(Be)===!1&&(s.clearColor(be,_e,De,bt),we.copy(Be))},reset:function(){te=!1,ve=null,we.set(-1,0,0,0)}}}function r(){let te=!1,Be=!1,ve=null,we=null,be=null;return{setReversed:function(_e){if(Be!==_e){const De=e.get("EXT_clip_control");Be?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT);const bt=be;be=null,this.setClear(bt)}Be=_e},getReversed:function(){return Be},setTest:function(_e){_e?le(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(_e){ve!==_e&&!te&&(s.depthMask(_e),ve=_e)},setFunc:function(_e){if(Be&&(_e=L2[_e]),we!==_e){switch(_e){case Td:s.depthFunc(s.NEVER);break;case Ad:s.depthFunc(s.ALWAYS);break;case Cd:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case Rd:s.depthFunc(s.EQUAL);break;case Pd:s.depthFunc(s.GEQUAL);break;case Dd:s.depthFunc(s.GREATER);break;case Ld:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=_e}},setLocked:function(_e){te=_e},setClear:function(_e){be!==_e&&(Be&&(_e=1-_e),s.clearDepth(_e),be=_e)},reset:function(){te=!1,ve=null,we=null,be=null,Be=!1}}}function a(){let te=!1,Be=null,ve=null,we=null,be=null,_e=null,De=null,bt=null,Ct=null;return{setTest:function(ht){te||(ht?le(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(ht){Be!==ht&&!te&&(s.stencilMask(ht),Be=ht)},setFunc:function(ht,tt,Dt){(ve!==ht||we!==tt||be!==Dt)&&(s.stencilFunc(ht,tt,Dt),ve=ht,we=tt,be=Dt)},setOp:function(ht,tt,Dt){(_e!==ht||De!==tt||bt!==Dt)&&(s.stencilOp(ht,tt,Dt),_e=ht,De=tt,bt=Dt)},setLocked:function(ht){te=ht},setClear:function(ht){Ct!==ht&&(s.clearStencil(ht),Ct=ht)},reset:function(){te=!1,Be=null,ve=null,we=null,be=null,_e=null,De=null,bt=null,Ct=null}}}const l=new n,d=new r,u=new a,p=new WeakMap,m=new WeakMap;let v={},g={},_=new WeakMap,S=[],E=null,w=!1,y=null,M=null,N=null,k=null,D=null,ne=null,B=null,H=new Ut(0,0,0),$=0,P=!1,C=null,X=null,Q=null,j=null,q=null;const re=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,U=0;const I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(I)[1]),Z=U>=1):I.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),Z=U>=2);let F=null,O={};const A=s.getParameter(s.SCISSOR_BOX),Y=s.getParameter(s.VIEWPORT),xe=new ln().fromArray(A),z=new ln().fromArray(Y);function K(te,Be,ve,we){const be=new Uint8Array(4),_e=s.createTexture();s.bindTexture(te,_e),s.texParameteri(te,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(te,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let De=0;De<ve;De++)te===s.TEXTURE_3D||te===s.TEXTURE_2D_ARRAY?s.texImage3D(Be,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(Be+De,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return _e}const ce={};ce[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),d.setClear(1),u.setClear(0),le(s.DEPTH_TEST),d.setFunc(Qs),Ke(!1),xt(mm),le(s.CULL_FACE),G(Pr);function le(te){v[te]!==!0&&(s.enable(te),v[te]=!0)}function Se(te){v[te]!==!1&&(s.disable(te),v[te]=!1)}function Ae(te,Be){return g[te]!==Be?(s.bindFramebuffer(te,Be),g[te]=Be,te===s.DRAW_FRAMEBUFFER&&(g[s.FRAMEBUFFER]=Be),te===s.FRAMEBUFFER&&(g[s.DRAW_FRAMEBUFFER]=Be),!0):!1}function We(te,Be){let ve=S,we=!1;if(te){ve=_.get(Be),ve===void 0&&(ve=[],_.set(Be,ve));const be=te.textures;if(ve.length!==be.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,De=be.length;_e<De;_e++)ve[_e]=s.COLOR_ATTACHMENT0+_e;ve.length=be.length,we=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,we=!0);we&&s.drawBuffers(ve)}function ft(te){return E!==te?(s.useProgram(te),E=te,!0):!1}const gt={[es]:s.FUNC_ADD,[Kv]:s.FUNC_SUBTRACT,[Zv]:s.FUNC_REVERSE_SUBTRACT};gt[Qv]=s.MIN,gt[Jv]=s.MAX;const He={[ey]:s.ZERO,[ty]:s.ONE,[ny]:s.SRC_COLOR,[wd]:s.SRC_ALPHA,[ly]:s.SRC_ALPHA_SATURATE,[oy]:s.DST_COLOR,[ry]:s.DST_ALPHA,[iy]:s.ONE_MINUS_SRC_COLOR,[bd]:s.ONE_MINUS_SRC_ALPHA,[ay]:s.ONE_MINUS_DST_COLOR,[sy]:s.ONE_MINUS_DST_ALPHA,[cy]:s.CONSTANT_COLOR,[uy]:s.ONE_MINUS_CONSTANT_COLOR,[dy]:s.CONSTANT_ALPHA,[fy]:s.ONE_MINUS_CONSTANT_ALPHA};function G(te,Be,ve,we,be,_e,De,bt,Ct,ht){if(te===Pr){w===!0&&(Se(s.BLEND),w=!1);return}if(w===!1&&(le(s.BLEND),w=!0),te!==qv){if(te!==y||ht!==P){if((M!==es||D!==es)&&(s.blendEquation(s.FUNC_ADD),M=es,D=es),ht)switch(te){case qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gm:s.blendFunc(s.ONE,s.ONE);break;case xm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case vm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}N=null,k=null,ne=null,B=null,H.set(0,0,0),$=0,y=te,P=ht}return}be=be||Be,_e=_e||ve,De=De||we,(Be!==M||be!==D)&&(s.blendEquationSeparate(gt[Be],gt[be]),M=Be,D=be),(ve!==N||we!==k||_e!==ne||De!==B)&&(s.blendFuncSeparate(He[ve],He[we],He[_e],He[De]),N=ve,k=we,ne=_e,B=De),(bt.equals(H)===!1||Ct!==$)&&(s.blendColor(bt.r,bt.g,bt.b,Ct),H.copy(bt),$=Ct),y=te,P=!1}function Ve(te,Be){te.side===Ai?Se(s.CULL_FACE):le(s.CULL_FACE);let ve=te.side===ti;Be&&(ve=!ve),Ke(ve),te.blending===qs&&te.transparent===!1?G(Pr):G(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),d.setFunc(te.depthFunc),d.setTest(te.depthTest),d.setMask(te.depthWrite),l.setMask(te.colorWrite);const we=te.stencilWrite;u.setTest(we),we&&(u.setMask(te.stencilWriteMask),u.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),u.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),ae(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(te){C!==te&&(te?s.frontFace(s.CW):s.frontFace(s.CCW),C=te)}function xt(te){te!==Xv?(le(s.CULL_FACE),te!==X&&(te===mm?s.cullFace(s.BACK):te===$v?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),X=te}function qe(te){te!==Q&&(Z&&s.lineWidth(te),Q=te)}function ae(te,Be,ve){te?(le(s.POLYGON_OFFSET_FILL),(j!==Be||q!==ve)&&(s.polygonOffset(Be,ve),j=Be,q=ve)):Se(s.POLYGON_OFFSET_FILL)}function Te(te){te?le(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function R(te){te===void 0&&(te=s.TEXTURE0+re-1),F!==te&&(s.activeTexture(te),F=te)}function b(te,Be,ve){ve===void 0&&(F===null?ve=s.TEXTURE0+re-1:ve=F);let we=O[ve];we===void 0&&(we={type:void 0,texture:void 0},O[ve]=we),(we.type!==te||we.texture!==Be)&&(F!==ve&&(s.activeTexture(ve),F=ve),s.bindTexture(te,Be||ce[te]),we.type=te,we.texture=Be)}function J(){const te=O[F];te!==void 0&&te.type!==void 0&&(s.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function fe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ee(){try{s.compressedTexImage3D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function he(){try{s.texSubImage2D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Pe(){try{s.texSubImage3D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function lt(){try{s.texStorage2D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Re(){try{s.texStorage3D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Je(){try{s.texImage2D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function it(){try{s.texImage3D.apply(s,arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function Xe(te){xe.equals(te)===!1&&(s.scissor(te.x,te.y,te.z,te.w),xe.copy(te))}function Ne(te){z.equals(te)===!1&&(s.viewport(te.x,te.y,te.z,te.w),z.copy(te))}function ot(te,Be){let ve=m.get(Be);ve===void 0&&(ve=new WeakMap,m.set(Be,ve));let we=ve.get(te);we===void 0&&(we=s.getUniformBlockIndex(Be,te.name),ve.set(te,we))}function Ye(te,Be){const we=m.get(Be).get(te);p.get(Be)!==we&&(s.uniformBlockBinding(Be,we,te.__bindingPointIndex),p.set(Be,we))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},F=null,O={},g={},_=new WeakMap,S=[],E=null,w=!1,y=null,M=null,N=null,k=null,D=null,ne=null,B=null,H=new Ut(0,0,0),$=0,P=!1,C=null,X=null,Q=null,j=null,q=null,xe.set(0,0,s.canvas.width,s.canvas.height),z.set(0,0,s.canvas.width,s.canvas.height),l.reset(),d.reset(),u.reset()}return{buffers:{color:l,depth:d,stencil:u},enable:le,disable:Se,bindFramebuffer:Ae,drawBuffers:We,useProgram:ft,setBlending:G,setMaterial:Ve,setFlipSided:Ke,setCullFace:xt,setLineWidth:qe,setPolygonOffset:ae,setScissorTest:Te,activeTexture:R,bindTexture:b,unbindTexture:J,compressedTexImage2D:fe,compressedTexImage3D:Ee,texImage2D:Je,texImage3D:it,updateUBOMapping:ot,uniformBlockBinding:Ye,texStorage2D:lt,texStorage3D:Re,texSubImage2D:he,texSubImage3D:Pe,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Ue,scissor:Xe,viewport:Ne,reset:Et}}function fg(s,e,n,r){const a=N2(r);switch(n){case Ug:return s*e;case zg:return s*e;case Og:return s*e*2;case Bg:return s*e/a.components*a.byteLength;case wf:return s*e/a.components*a.byteLength;case Hg:return s*e*2/a.components*a.byteLength;case bf:return s*e*2/a.components*a.byteLength;case Fg:return s*e*3/a.components*a.byteLength;case Ci:return s*e*4/a.components*a.byteLength;case Tf:return s*e*4/a.components*a.byteLength;case kl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fl:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zd:case Bd:return Math.max(s,16)*Math.max(e,8)/4;case Fd:case Od:return Math.max(s,8)*Math.max(e,8)/2;case Hd:case Vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case $d:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ol:case sf:case of:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vg:case af:return Math.ceil(s/4)*Math.ceil(e/4)*8;case lf:case cf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function N2(s){switch(s){case nr:case Ig:return{byteLength:1,components:1};case Qo:case Ng:case ea:return{byteLength:2,components:1};case Sf:case Ef:return{byteLength:2,components:4};case os:case Mf:case Qi:return{byteLength:4,components:1};case kg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function k2(s,e,n,r,a,l,d){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Ht,v=new WeakMap;let g;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(R,b){return S?new OffscreenCanvas(R,b):Jo("canvas")}function w(R,b,J){let fe=1;const Ee=Te(R);if((Ee.width>J||Ee.height>J)&&(fe=J/Math.max(Ee.width,Ee.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(fe*Ee.width),Pe=Math.floor(fe*Ee.height);g===void 0&&(g=E(he,Pe));const Ce=b?E(he,Pe):g;return Ce.width=he,Ce.height=Pe,Ce.getContext("2d").drawImage(R,0,0,he,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+he+"x"+Pe+")."),Ce}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),R;return R}function y(R){return R.generateMipmaps}function M(R){s.generateMipmap(R)}function N(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function k(R,b,J,fe,Ee=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he=b;if(b===s.RED&&(J===s.FLOAT&&(he=s.R32F),J===s.HALF_FLOAT&&(he=s.R16F),J===s.UNSIGNED_BYTE&&(he=s.R8)),b===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(he=s.R8UI),J===s.UNSIGNED_SHORT&&(he=s.R16UI),J===s.UNSIGNED_INT&&(he=s.R32UI),J===s.BYTE&&(he=s.R8I),J===s.SHORT&&(he=s.R16I),J===s.INT&&(he=s.R32I)),b===s.RG&&(J===s.FLOAT&&(he=s.RG32F),J===s.HALF_FLOAT&&(he=s.RG16F),J===s.UNSIGNED_BYTE&&(he=s.RG8)),b===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(he=s.RG8UI),J===s.UNSIGNED_SHORT&&(he=s.RG16UI),J===s.UNSIGNED_INT&&(he=s.RG32UI),J===s.BYTE&&(he=s.RG8I),J===s.SHORT&&(he=s.RG16I),J===s.INT&&(he=s.RG32I)),b===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(he=s.RGB8UI),J===s.UNSIGNED_SHORT&&(he=s.RGB16UI),J===s.UNSIGNED_INT&&(he=s.RGB32UI),J===s.BYTE&&(he=s.RGB8I),J===s.SHORT&&(he=s.RGB16I),J===s.INT&&(he=s.RGB32I)),b===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(he=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(he=s.RGBA16UI),J===s.UNSIGNED_INT&&(he=s.RGBA32UI),J===s.BYTE&&(he=s.RGBA8I),J===s.SHORT&&(he=s.RGBA16I),J===s.INT&&(he=s.RGBA32I)),b===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(he=s.RGB9_E5),b===s.RGBA){const Pe=Ee?Kl:Bt.getTransfer(fe);J===s.FLOAT&&(he=s.RGBA32F),J===s.HALF_FLOAT&&(he=s.RGBA16F),J===s.UNSIGNED_BYTE&&(he=Pe===Wt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(he=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(he=s.RGB5_A1)}return(he===s.R16F||he===s.R32F||he===s.RG16F||he===s.RG32F||he===s.RGBA16F||he===s.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function D(R,b){let J;return R?b===null||b===os||b===to?J=s.DEPTH24_STENCIL8:b===Qi?J=s.DEPTH32F_STENCIL8:b===Qo&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===to?J=s.DEPTH_COMPONENT24:b===Qi?J=s.DEPTH_COMPONENT32F:b===Qo&&(J=s.DEPTH_COMPONENT16),J}function ne(R,b){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ri&&R.minFilter!==ki?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function B(R){const b=R.target;b.removeEventListener("dispose",B),$(b),b.isVideoTexture&&v.delete(b)}function H(R){const b=R.target;b.removeEventListener("dispose",H),C(b)}function $(R){const b=r.get(R);if(b.__webglInit===void 0)return;const J=R.source,fe=_.get(J);if(fe){const Ee=fe[b.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&P(R),Object.keys(fe).length===0&&_.delete(J)}r.remove(R)}function P(R){const b=r.get(R);s.deleteTexture(b.__webglTexture);const J=R.source,fe=_.get(J);delete fe[b.__cacheKey],d.memory.textures--}function C(R){const b=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(b.__webglFramebuffer[fe]))for(let Ee=0;Ee<b.__webglFramebuffer[fe].length;Ee++)s.deleteFramebuffer(b.__webglFramebuffer[fe][Ee]);else s.deleteFramebuffer(b.__webglFramebuffer[fe]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[fe])}else{if(Array.isArray(b.__webglFramebuffer))for(let fe=0;fe<b.__webglFramebuffer.length;fe++)s.deleteFramebuffer(b.__webglFramebuffer[fe]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let fe=0;fe<b.__webglColorRenderbuffer.length;fe++)b.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[fe]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const J=R.textures;for(let fe=0,Ee=J.length;fe<Ee;fe++){const he=r.get(J[fe]);he.__webglTexture&&(s.deleteTexture(he.__webglTexture),d.memory.textures--),r.remove(J[fe])}r.remove(R)}let X=0;function Q(){X=0}function j(){const R=X;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),X+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function re(R,b){const J=r.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){const fe=R.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(J,R,b);return}}n.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+b)}function Z(R,b){const J=r.get(R);if(R.version>0&&J.__version!==R.version){z(J,R,b);return}n.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+b)}function U(R,b){const J=r.get(R);if(R.version>0&&J.__version!==R.version){z(J,R,b);return}n.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+b)}function I(R,b){const J=r.get(R);if(R.version>0&&J.__version!==R.version){K(J,R,b);return}n.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+b)}const F={[kd]:s.REPEAT,[ns]:s.CLAMP_TO_EDGE,[Ud]:s.MIRRORED_REPEAT},O={[Ri]:s.NEAREST,[Sy]:s.NEAREST_MIPMAP_NEAREST,[ol]:s.NEAREST_MIPMAP_LINEAR,[ki]:s.LINEAR,[Ou]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},A={[Ty]:s.NEVER,[Ly]:s.ALWAYS,[Ay]:s.LESS,[Gg]:s.LEQUAL,[Cy]:s.EQUAL,[Dy]:s.GEQUAL,[Ry]:s.GREATER,[Py]:s.NOTEQUAL};function Y(R,b){if(b.type===Qi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ki||b.magFilter===Ou||b.magFilter===ol||b.magFilter===is||b.minFilter===ki||b.minFilter===Ou||b.minFilter===ol||b.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,F[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,F[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,F[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,O[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,O[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,A[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ri||b.minFilter!==ol&&b.minFilter!==is||b.type===Qi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||r.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),r.get(b).__currentAnisotropy=b.anisotropy}}}function xe(R,b){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",B));const fe=b.source;let Ee=_.get(fe);Ee===void 0&&(Ee={},_.set(fe,Ee));const he=q(b);if(he!==R.__cacheKey){Ee[he]===void 0&&(Ee[he]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,J=!0),Ee[he].usedTimes++;const Pe=Ee[R.__cacheKey];Pe!==void 0&&(Ee[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&P(b)),R.__cacheKey=he,R.__webglTexture=Ee[he].texture}return J}function z(R,b,J){let fe=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=s.TEXTURE_3D);const Ee=xe(R,b),he=b.source;n.bindTexture(fe,R.__webglTexture,s.TEXTURE0+J);const Pe=r.get(he);if(he.version!==Pe.__version||Ee===!0){n.activeTexture(s.TEXTURE0+J);const Ce=Bt.getPrimaries(Bt.workingColorSpace),Ue=b.colorSpace===Rr?null:Bt.getPrimaries(b.colorSpace),lt=b.colorSpace===Rr||Ce===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Re=w(b.image,!1,a.maxTextureSize);Re=ae(b,Re);const Je=l.convert(b.format,b.colorSpace),it=l.convert(b.type);let Xe=k(b.internalFormat,Je,it,b.colorSpace,b.isVideoTexture);Y(fe,b);let Ne;const ot=b.mipmaps,Ye=b.isVideoTexture!==!0,Et=Pe.__version===void 0||Ee===!0,te=he.dataReady,Be=ne(b,Re);if(b.isDepthTexture)Xe=D(b.format===no,b.type),Et&&(Ye?n.texStorage2D(s.TEXTURE_2D,1,Xe,Re.width,Re.height):n.texImage2D(s.TEXTURE_2D,0,Xe,Re.width,Re.height,0,Je,it,null));else if(b.isDataTexture)if(ot.length>0){Ye&&Et&&n.texStorage2D(s.TEXTURE_2D,Be,Xe,ot[0].width,ot[0].height);for(let ve=0,we=ot.length;ve<we;ve++)Ne=ot[ve],Ye?te&&n.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,Je,it,Ne.data):n.texImage2D(s.TEXTURE_2D,ve,Xe,Ne.width,Ne.height,0,Je,it,Ne.data);b.generateMipmaps=!1}else Ye?(Et&&n.texStorage2D(s.TEXTURE_2D,Be,Xe,Re.width,Re.height),te&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Re.width,Re.height,Je,it,Re.data)):n.texImage2D(s.TEXTURE_2D,0,Xe,Re.width,Re.height,0,Je,it,Re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ye&&Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Xe,ot[0].width,ot[0].height,Re.depth);for(let ve=0,we=ot.length;ve<we;ve++)if(Ne=ot[ve],b.format!==Ci)if(Je!==null)if(Ye){if(te)if(b.layerUpdates.size>0){const be=fg(Ne.width,Ne.height,b.format,b.type);for(const _e of b.layerUpdates){const De=Ne.data.subarray(_e*be/Ne.data.BYTES_PER_ELEMENT,(_e+1)*be/Ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,_e,Ne.width,Ne.height,1,Je,De)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ne.width,Ne.height,Re.depth,Je,Ne.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,Xe,Ne.width,Ne.height,Re.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ye?te&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ne.width,Ne.height,Re.depth,Je,it,Ne.data):n.texImage3D(s.TEXTURE_2D_ARRAY,ve,Xe,Ne.width,Ne.height,Re.depth,0,Je,it,Ne.data)}else{Ye&&Et&&n.texStorage2D(s.TEXTURE_2D,Be,Xe,ot[0].width,ot[0].height);for(let ve=0,we=ot.length;ve<we;ve++)Ne=ot[ve],b.format!==Ci?Je!==null?Ye?te&&n.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,Je,Ne.data):n.compressedTexImage2D(s.TEXTURE_2D,ve,Xe,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?te&&n.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ne.width,Ne.height,Je,it,Ne.data):n.texImage2D(s.TEXTURE_2D,ve,Xe,Ne.width,Ne.height,0,Je,it,Ne.data)}else if(b.isDataArrayTexture)if(Ye){if(Et&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Xe,Re.width,Re.height,Re.depth),te)if(b.layerUpdates.size>0){const ve=fg(Re.width,Re.height,b.format,b.type);for(const we of b.layerUpdates){const be=Re.data.subarray(we*ve/Re.data.BYTES_PER_ELEMENT,(we+1)*ve/Re.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,we,Re.width,Re.height,1,Je,it,be)}b.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Je,it,Re.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,Re.width,Re.height,Re.depth,0,Je,it,Re.data);else if(b.isData3DTexture)Ye?(Et&&n.texStorage3D(s.TEXTURE_3D,Be,Xe,Re.width,Re.height,Re.depth),te&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Je,it,Re.data)):n.texImage3D(s.TEXTURE_3D,0,Xe,Re.width,Re.height,Re.depth,0,Je,it,Re.data);else if(b.isFramebufferTexture){if(Et)if(Ye)n.texStorage2D(s.TEXTURE_2D,Be,Xe,Re.width,Re.height);else{let ve=Re.width,we=Re.height;for(let be=0;be<Be;be++)n.texImage2D(s.TEXTURE_2D,be,Xe,ve,we,0,Je,it,null),ve>>=1,we>>=1}}else if(ot.length>0){if(Ye&&Et){const ve=Te(ot[0]);n.texStorage2D(s.TEXTURE_2D,Be,Xe,ve.width,ve.height)}for(let ve=0,we=ot.length;ve<we;ve++)Ne=ot[ve],Ye?te&&n.texSubImage2D(s.TEXTURE_2D,ve,0,0,Je,it,Ne):n.texImage2D(s.TEXTURE_2D,ve,Xe,Je,it,Ne);b.generateMipmaps=!1}else if(Ye){if(Et){const ve=Te(Re);n.texStorage2D(s.TEXTURE_2D,Be,Xe,ve.width,ve.height)}te&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Je,it,Re)}else n.texImage2D(s.TEXTURE_2D,0,Xe,Je,it,Re);y(b)&&M(fe),Pe.__version=he.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function K(R,b,J){if(b.image.length!==6)return;const fe=xe(R,b),Ee=b.source;n.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+J);const he=r.get(Ee);if(Ee.version!==he.__version||fe===!0){n.activeTexture(s.TEXTURE0+J);const Pe=Bt.getPrimaries(Bt.workingColorSpace),Ce=b.colorSpace===Rr?null:Bt.getPrimaries(b.colorSpace),Ue=b.colorSpace===Rr||Pe===Ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const lt=b.isCompressedTexture||b.image[0].isCompressedTexture,Re=b.image[0]&&b.image[0].isDataTexture,Je=[];for(let we=0;we<6;we++)!lt&&!Re?Je[we]=w(b.image[we],!0,a.maxCubemapSize):Je[we]=Re?b.image[we].image:b.image[we],Je[we]=ae(b,Je[we]);const it=Je[0],Xe=l.convert(b.format,b.colorSpace),Ne=l.convert(b.type),ot=k(b.internalFormat,Xe,Ne,b.colorSpace),Ye=b.isVideoTexture!==!0,Et=he.__version===void 0||fe===!0,te=Ee.dataReady;let Be=ne(b,it);Y(s.TEXTURE_CUBE_MAP,b);let ve;if(lt){Ye&&Et&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,it.width,it.height);for(let we=0;we<6;we++){ve=Je[we].mipmaps;for(let be=0;be<ve.length;be++){const _e=ve[be];b.format!==Ci?Xe!==null?Ye?te&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be,0,0,_e.width,_e.height,Xe,_e.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be,ot,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?te&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be,0,0,_e.width,_e.height,Xe,Ne,_e.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be,ot,_e.width,_e.height,0,Xe,Ne,_e.data)}}}else{if(ve=b.mipmaps,Ye&&Et){ve.length>0&&Be++;const we=Te(Je[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,we.width,we.height)}for(let we=0;we<6;we++)if(Re){Ye?te&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Je[we].width,Je[we].height,Xe,Ne,Je[we].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ot,Je[we].width,Je[we].height,0,Xe,Ne,Je[we].data);for(let be=0;be<ve.length;be++){const De=ve[be].image[we].image;Ye?te&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be+1,0,0,De.width,De.height,Xe,Ne,De.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be+1,ot,De.width,De.height,0,Xe,Ne,De.data)}}else{Ye?te&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Xe,Ne,Je[we]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,ot,Xe,Ne,Je[we]);for(let be=0;be<ve.length;be++){const _e=ve[be];Ye?te&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be+1,0,0,Xe,Ne,_e.image[we]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+we,be+1,ot,Xe,Ne,_e.image[we])}}}y(b)&&M(s.TEXTURE_CUBE_MAP),he.__version=Ee.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ce(R,b,J,fe,Ee,he){const Pe=l.convert(J.format,J.colorSpace),Ce=l.convert(J.type),Ue=k(J.internalFormat,Pe,Ce,J.colorSpace),lt=r.get(b),Re=r.get(J);if(Re.__renderTarget=b,!lt.__hasExternalTextures){const Je=Math.max(1,b.width>>he),it=Math.max(1,b.height>>he);Ee===s.TEXTURE_3D||Ee===s.TEXTURE_2D_ARRAY?n.texImage3D(Ee,he,Ue,Je,it,b.depth,0,Pe,Ce,null):n.texImage2D(Ee,he,Ue,Je,it,0,Pe,Ce,null)}n.bindFramebuffer(s.FRAMEBUFFER,R),xt(b)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,Ee,Re.__webglTexture,0,Ke(b)):(Ee===s.TEXTURE_2D||Ee>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,Ee,Re.__webglTexture,he),n.bindFramebuffer(s.FRAMEBUFFER,null)}function le(R,b,J){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const fe=b.depthTexture,Ee=fe&&fe.isDepthTexture?fe.type:null,he=D(b.stencilBuffer,Ee),Pe=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=Ke(b);xt(b)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce,he,b.width,b.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce,he,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,he,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,R)}else{const fe=b.textures;for(let Ee=0;Ee<fe.length;Ee++){const he=fe[Ee],Pe=l.convert(he.format,he.colorSpace),Ce=l.convert(he.type),Ue=k(he.internalFormat,Pe,Ce,he.colorSpace),lt=Ke(b);J&&xt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Ue,b.width,b.height):xt(b)?u.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Ue,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=r.get(b.depthTexture);fe.__renderTarget=b,(!fe.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),re(b.depthTexture,0);const Ee=fe.__webglTexture,he=Ke(b);if(b.depthTexture.format===Ks)xt(b)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Ee,0);else if(b.depthTexture.format===no)xt(b)?u.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0,he):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Ae(R){const b=r.get(R),J=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const fe=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){const Ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",Ee)};fe.addEventListener("dispose",Ee),b.__depthDisposeCallback=Ee}b.__boundDepthTexture=fe}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Se(b.__webglFramebuffer,R)}else if(J){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=s.createRenderbuffer(),le(b.__webglDepthbuffer[fe],R,!1);else{const Ee=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,he),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,he)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),le(b.__webglDepthbuffer,R,!1);else{const fe=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,Ee)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function We(R,b,J){const fe=r.get(R);b!==void 0&&ce(fe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Ae(R)}function ft(R){const b=R.texture,J=r.get(R),fe=r.get(b);R.addEventListener("dispose",H);const Ee=R.textures,he=R.isWebGLCubeRenderTarget===!0,Pe=Ee.length>1;if(Pe||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=b.version,d.memory.textures++),he){J.__webglFramebuffer=[];for(let Ce=0;Ce<6;Ce++)if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer[Ce]=[];for(let Ue=0;Ue<b.mipmaps.length;Ue++)J.__webglFramebuffer[Ce][Ue]=s.createFramebuffer()}else J.__webglFramebuffer[Ce]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ce=0;Ce<b.mipmaps.length;Ce++)J.__webglFramebuffer[Ce]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let Ce=0,Ue=Ee.length;Ce<Ue;Ce++){const lt=r.get(Ee[Ce]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),d.memory.textures++)}if(R.samples>0&&xt(R)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ce=0;Ce<Ee.length;Ce++){const Ue=Ee[Ce];J.__webglColorRenderbuffer[Ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[Ce]);const lt=l.convert(Ue.format,Ue.colorSpace),Re=l.convert(Ue.type),Je=k(Ue.internalFormat,lt,Re,Ue.colorSpace,R.isXRRenderTarget===!0),it=Ke(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,Je,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ce,s.RENDERBUFFER,J.__webglColorRenderbuffer[Ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),le(J.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(he){n.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),Y(s.TEXTURE_CUBE_MAP,b);for(let Ce=0;Ce<6;Ce++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)ce(J.__webglFramebuffer[Ce][Ue],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Ue);else ce(J.__webglFramebuffer[Ce],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0);y(b)&&M(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Pe){for(let Ce=0,Ue=Ee.length;Ce<Ue;Ce++){const lt=Ee[Ce],Re=r.get(lt);n.bindTexture(s.TEXTURE_2D,Re.__webglTexture),Y(s.TEXTURE_2D,lt),ce(J.__webglFramebuffer,R,lt,s.COLOR_ATTACHMENT0+Ce,s.TEXTURE_2D,0),y(lt)&&M(s.TEXTURE_2D)}n.unbindTexture()}else{let Ce=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ce=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Ce,fe.__webglTexture),Y(Ce,b),b.mipmaps&&b.mipmaps.length>0)for(let Ue=0;Ue<b.mipmaps.length;Ue++)ce(J.__webglFramebuffer[Ue],R,b,s.COLOR_ATTACHMENT0,Ce,Ue);else ce(J.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,Ce,0);y(b)&&M(Ce),n.unbindTexture()}R.depthBuffer&&Ae(R)}function gt(R){const b=R.textures;for(let J=0,fe=b.length;J<fe;J++){const Ee=b[J];if(y(Ee)){const he=N(R),Pe=r.get(Ee).__webglTexture;n.bindTexture(he,Pe),M(he),n.unbindTexture()}}}const He=[],G=[];function Ve(R){if(R.samples>0){if(xt(R)===!1){const b=R.textures,J=R.width,fe=R.height;let Ee=s.COLOR_BUFFER_BIT;const he=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(R),Ce=b.length>1;if(Ce)for(let Ue=0;Ue<b.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ue=0;Ue<b.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Ee|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Ee|=s.STENCIL_BUFFER_BIT)),Ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const lt=r.get(b[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,J,fe,0,0,J,fe,Ee,s.NEAREST),p===!0&&(He.length=0,G.length=0,He.push(s.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(He.push(he),G.push(he),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ce)for(let Ue=0;Ue<b.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ue]);const lt=r.get(b[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,lt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&p){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Ke(R){return Math.min(a.maxSamples,R.samples)}function xt(R){const b=r.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(R){const b=d.render.frame;v.get(R)!==b&&(v.set(R,b),R.update())}function ae(R,b){const J=R.colorSpace,fe=R.format,Ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==ro&&J!==Rr&&(Bt.getTransfer(J)===Wt?(fe!==Ci||Ee!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),b}function Te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(m.width=R.naturalWidth||R.width,m.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(m.width=R.displayWidth,m.height=R.displayHeight):(m.width=R.width,m.height=R.height),m}this.allocateTextureUnit=j,this.resetTextureUnits=Q,this.setTexture2D=re,this.setTexture2DArray=Z,this.setTexture3D=U,this.setTextureCube=I,this.rebindTextures=We,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=xt}function U2(s,e){function n(r,a=Rr){let l;const d=Bt.getTransfer(a);if(r===nr)return s.UNSIGNED_BYTE;if(r===Sf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ef)return s.UNSIGNED_SHORT_5_5_5_1;if(r===kg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Ig)return s.BYTE;if(r===Ng)return s.SHORT;if(r===Qo)return s.UNSIGNED_SHORT;if(r===Mf)return s.INT;if(r===os)return s.UNSIGNED_INT;if(r===Qi)return s.FLOAT;if(r===ea)return s.HALF_FLOAT;if(r===Ug)return s.ALPHA;if(r===Fg)return s.RGB;if(r===Ci)return s.RGBA;if(r===zg)return s.LUMINANCE;if(r===Og)return s.LUMINANCE_ALPHA;if(r===Ks)return s.DEPTH_COMPONENT;if(r===no)return s.DEPTH_STENCIL;if(r===Bg)return s.RED;if(r===wf)return s.RED_INTEGER;if(r===Hg)return s.RG;if(r===bf)return s.RG_INTEGER;if(r===Tf)return s.RGBA_INTEGER;if(r===kl||r===Ul||r===Fl||r===zl)if(d===Wt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===kl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===kl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ul)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Fl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fd||r===zd||r===Od||r===Bd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Fd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Od)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Bd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hd||r===Vd||r===jd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Hd||r===Vd)return d===Wt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===jd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Gd||r===Wd||r===Xd||r===$d||r===Yd||r===qd||r===Kd||r===Zd||r===Qd||r===Jd||r===ef||r===tf||r===nf||r===rf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Gd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Wd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Xd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===$d)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===qd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jd)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ef)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===tf)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nf)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rf)return d===Wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ol||r===sf||r===of)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ol)return d===Wt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===sf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===of)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Vg||r===af||r===lf||r===cf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ol)return l.COMPRESSED_RED_RGTC1_EXT;if(r===af)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===lf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===cf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===to?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}class F2 extends gi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class rs extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z2={type:"move"};class hd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new de,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new de),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new de,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new de),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let a=null,l=null,d=null;const u=this._targetRay,p=this._grip,m=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const w of e.hand.values()){const y=n.getJointPose(w,r),M=this._getHandJoint(m,w);y!==null&&(M.matrix.fromArray(y.transform.matrix),M.matrix.decompose(M.position,M.rotation,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=y.radius),M.visible=y!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],_=v.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&_>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=n.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1));u!==null&&(a=n.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(z2)))}return u!==null&&(u.visible=a!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new rs;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}const O2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class H2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const a=new Wn,l=e.properties.get(a);l.__webglTexture=n.texture,(n.depthNear!=r.depthNear||n.depthFar!=r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Ir({vertexShader:O2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new yn(new ss(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class V2 extends so{constructor(e,n){super();const r=this;let a=null,l=1,d=null,u="local-floor",p=1,m=null,v=null,g=null,_=null,S=null,E=null;const w=new H2,y=n.getContextAttributes();let M=null,N=null;const k=[],D=[],ne=new Ht;let B=null;const H=new gi;H.viewport=new ln;const $=new gi;$.viewport=new ln;const P=[H,$],C=new F2;let X=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let K=k[z];return K===void 0&&(K=new hd,k[z]=K),K.getTargetRaySpace()},this.getControllerGrip=function(z){let K=k[z];return K===void 0&&(K=new hd,k[z]=K),K.getGripSpace()},this.getHand=function(z){let K=k[z];return K===void 0&&(K=new hd,k[z]=K),K.getHandSpace()};function j(z){const K=D.indexOf(z.inputSource);if(K===-1)return;const ce=k[K];ce!==void 0&&(ce.update(z.inputSource,z.frame,m||d),ce.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){a.removeEventListener("select",j),a.removeEventListener("selectstart",j),a.removeEventListener("selectend",j),a.removeEventListener("squeeze",j),a.removeEventListener("squeezestart",j),a.removeEventListener("squeezeend",j),a.removeEventListener("end",q),a.removeEventListener("inputsourceschange",re);for(let z=0;z<k.length;z++){const K=D[z];K!==null&&(D[z]=null,k[z].disconnect(K))}X=null,Q=null,w.reset(),e.setRenderTarget(M),S=null,_=null,g=null,a=null,N=null,xe.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(ne.width,ne.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){l=z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){u=z,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(z){m=z},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(z){if(a=z,a!==null){if(M=e.getRenderTarget(),a.addEventListener("select",j),a.addEventListener("selectstart",j),a.addEventListener("selectend",j),a.addEventListener("squeeze",j),a.addEventListener("squeezestart",j),a.addEventListener("squeezeend",j),a.addEventListener("end",q),a.addEventListener("inputsourceschange",re),y.xrCompatible!==!0&&await n.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(ne),a.renderState.layers===void 0){const K={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,n,K),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new as(S.framebufferWidth,S.framebufferHeight,{format:Ci,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let K=null,ce=null,le=null;y.depth&&(le=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=y.stencil?no:Ks,ce=y.stencil?to:os);const Se={colorFormat:n.RGBA8,depthFormat:le,scaleFactor:l};g=new XRWebGLBinding(a,n),_=g.createProjectionLayer(Se),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),N=new as(_.textureWidth,_.textureHeight,{format:Ci,type:nr,depthTexture:new n0(_.textureWidth,_.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,d=await a.requestReferenceSpace(u),xe.setContext(a),xe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function re(z){for(let K=0;K<z.removed.length;K++){const ce=z.removed[K],le=D.indexOf(ce);le>=0&&(D[le]=null,k[le].disconnect(ce))}for(let K=0;K<z.added.length;K++){const ce=z.added[K];let le=D.indexOf(ce);if(le===-1){for(let Ae=0;Ae<k.length;Ae++)if(Ae>=D.length){D.push(ce),le=Ae;break}else if(D[Ae]===null){D[Ae]=ce,le=Ae;break}if(le===-1)break}const Se=k[le];Se&&Se.connect(ce)}}const Z=new de,U=new de;function I(z,K,ce){Z.setFromMatrixPosition(K.matrixWorld),U.setFromMatrixPosition(ce.matrixWorld);const le=Z.distanceTo(U),Se=K.projectionMatrix.elements,Ae=ce.projectionMatrix.elements,We=Se[14]/(Se[10]-1),ft=Se[14]/(Se[10]+1),gt=(Se[9]+1)/Se[5],He=(Se[9]-1)/Se[5],G=(Se[8]-1)/Se[0],Ve=(Ae[8]+1)/Ae[0],Ke=We*G,xt=We*Ve,qe=le/(-G+Ve),ae=qe*-G;if(K.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(ae),z.translateZ(qe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),Se[10]===-1)z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Te=We+qe,R=ft+qe,b=Ke-ae,J=xt+(le-ae),fe=gt*ft/R*Te,Ee=He*ft/R*Te;z.projectionMatrix.makePerspective(b,J,fe,Ee,Te,R),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function F(z,K){K===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(K.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(a===null)return;let K=z.near,ce=z.far;w.texture!==null&&(w.depthNear>0&&(K=w.depthNear),w.depthFar>0&&(ce=w.depthFar)),C.near=$.near=H.near=K,C.far=$.far=H.far=ce,(X!==C.near||Q!==C.far)&&(a.updateRenderState({depthNear:C.near,depthFar:C.far}),X=C.near,Q=C.far),H.layers.mask=z.layers.mask|2,$.layers.mask=z.layers.mask|4,C.layers.mask=H.layers.mask|$.layers.mask;const le=z.parent,Se=C.cameras;F(C,le);for(let Ae=0;Ae<Se.length;Ae++)F(Se[Ae],le);Se.length===2?I(C,H,$):C.projectionMatrix.copy(H.projectionMatrix),O(z,C,le)};function O(z,K,ce){ce===null?z.matrix.copy(K.matrixWorld):(z.matrix.copy(ce.matrixWorld),z.matrix.invert(),z.matrix.multiply(K.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(K.projectionMatrix),z.projectionMatrixInverse.copy(K.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=uf*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(_===null&&S===null))return p},this.setFoveation=function(z){p=z,_!==null&&(_.fixedFoveation=z),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=z)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let A=null;function Y(z,K){if(v=K.getViewerPose(m||d),E=K,v!==null){const ce=v.views;S!==null&&(e.setRenderTargetFramebuffer(N,S.framebuffer),e.setRenderTarget(N));let le=!1;ce.length!==C.cameras.length&&(C.cameras.length=0,le=!0);for(let Ae=0;Ae<ce.length;Ae++){const We=ce[Ae];let ft=null;if(S!==null)ft=S.getViewport(We);else{const He=g.getViewSubImage(_,We);ft=He.viewport,Ae===0&&(e.setRenderTargetTextures(N,He.colorTexture,_.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(N))}let gt=P[Ae];gt===void 0&&(gt=new gi,gt.layers.enable(Ae),gt.viewport=new ln,P[Ae]=gt),gt.matrix.fromArray(We.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(We.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ft.x,ft.y,ft.width,ft.height),Ae===0&&(C.matrix.copy(gt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),le===!0&&C.cameras.push(gt)}const Se=a.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const Ae=g.getDepthInformation(ce[0]);Ae&&Ae.isValid&&Ae.texture&&w.init(e,Ae,a.renderState)}}for(let ce=0;ce<k.length;ce++){const le=D[ce],Se=k[ce];le!==null&&Se!==void 0&&Se.update(le,K,m||d)}A&&A(z,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),E=null}const xe=new e0;xe.setAnimationLoop(Y),this.setAnimationLoop=function(z){A=z},this.dispose=function(){}}}const Zr=new Fi,j2=new rn;function G2(s,e){function n(y,M){y.matrixAutoUpdate===!0&&y.updateMatrix(),M.value.copy(y.matrix)}function r(y,M){M.color.getRGB(y.fogColor.value,Zg(s)),M.isFog?(y.fogNear.value=M.near,y.fogFar.value=M.far):M.isFogExp2&&(y.fogDensity.value=M.density)}function a(y,M,N,k,D){M.isMeshBasicMaterial||M.isMeshLambertMaterial?l(y,M):M.isMeshToonMaterial?(l(y,M),g(y,M)):M.isMeshPhongMaterial?(l(y,M),v(y,M)):M.isMeshStandardMaterial?(l(y,M),_(y,M),M.isMeshPhysicalMaterial&&S(y,M,D)):M.isMeshMatcapMaterial?(l(y,M),E(y,M)):M.isMeshDepthMaterial?l(y,M):M.isMeshDistanceMaterial?(l(y,M),w(y,M)):M.isMeshNormalMaterial?l(y,M):M.isLineBasicMaterial?(d(y,M),M.isLineDashedMaterial&&u(y,M)):M.isPointsMaterial?p(y,M,N,k):M.isSpriteMaterial?m(y,M):M.isShadowMaterial?(y.color.value.copy(M.color),y.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function l(y,M){y.opacity.value=M.opacity,M.color&&y.diffuse.value.copy(M.color),M.emissive&&y.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(y.map.value=M.map,n(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,n(M.alphaMap,y.alphaMapTransform)),M.bumpMap&&(y.bumpMap.value=M.bumpMap,n(M.bumpMap,y.bumpMapTransform),y.bumpScale.value=M.bumpScale,M.side===ti&&(y.bumpScale.value*=-1)),M.normalMap&&(y.normalMap.value=M.normalMap,n(M.normalMap,y.normalMapTransform),y.normalScale.value.copy(M.normalScale),M.side===ti&&y.normalScale.value.negate()),M.displacementMap&&(y.displacementMap.value=M.displacementMap,n(M.displacementMap,y.displacementMapTransform),y.displacementScale.value=M.displacementScale,y.displacementBias.value=M.displacementBias),M.emissiveMap&&(y.emissiveMap.value=M.emissiveMap,n(M.emissiveMap,y.emissiveMapTransform)),M.specularMap&&(y.specularMap.value=M.specularMap,n(M.specularMap,y.specularMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest);const N=e.get(M),k=N.envMap,D=N.envMapRotation;k&&(y.envMap.value=k,Zr.copy(D),Zr.x*=-1,Zr.y*=-1,Zr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(Zr.y*=-1,Zr.z*=-1),y.envMapRotation.value.setFromMatrix4(j2.makeRotationFromEuler(Zr)),y.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=M.reflectivity,y.ior.value=M.ior,y.refractionRatio.value=M.refractionRatio),M.lightMap&&(y.lightMap.value=M.lightMap,y.lightMapIntensity.value=M.lightMapIntensity,n(M.lightMap,y.lightMapTransform)),M.aoMap&&(y.aoMap.value=M.aoMap,y.aoMapIntensity.value=M.aoMapIntensity,n(M.aoMap,y.aoMapTransform))}function d(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,M.map&&(y.map.value=M.map,n(M.map,y.mapTransform))}function u(y,M){y.dashSize.value=M.dashSize,y.totalSize.value=M.dashSize+M.gapSize,y.scale.value=M.scale}function p(y,M,N,k){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.size.value=M.size*N,y.scale.value=k*.5,M.map&&(y.map.value=M.map,n(M.map,y.uvTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,n(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function m(y,M){y.diffuse.value.copy(M.color),y.opacity.value=M.opacity,y.rotation.value=M.rotation,M.map&&(y.map.value=M.map,n(M.map,y.mapTransform)),M.alphaMap&&(y.alphaMap.value=M.alphaMap,n(M.alphaMap,y.alphaMapTransform)),M.alphaTest>0&&(y.alphaTest.value=M.alphaTest)}function v(y,M){y.specular.value.copy(M.specular),y.shininess.value=Math.max(M.shininess,1e-4)}function g(y,M){M.gradientMap&&(y.gradientMap.value=M.gradientMap)}function _(y,M){y.metalness.value=M.metalness,M.metalnessMap&&(y.metalnessMap.value=M.metalnessMap,n(M.metalnessMap,y.metalnessMapTransform)),y.roughness.value=M.roughness,M.roughnessMap&&(y.roughnessMap.value=M.roughnessMap,n(M.roughnessMap,y.roughnessMapTransform)),M.envMap&&(y.envMapIntensity.value=M.envMapIntensity)}function S(y,M,N){y.ior.value=M.ior,M.sheen>0&&(y.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),y.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(y.sheenColorMap.value=M.sheenColorMap,n(M.sheenColorMap,y.sheenColorMapTransform)),M.sheenRoughnessMap&&(y.sheenRoughnessMap.value=M.sheenRoughnessMap,n(M.sheenRoughnessMap,y.sheenRoughnessMapTransform))),M.clearcoat>0&&(y.clearcoat.value=M.clearcoat,y.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(y.clearcoatMap.value=M.clearcoatMap,n(M.clearcoatMap,y.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,n(M.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(y.clearcoatNormalMap.value=M.clearcoatNormalMap,n(M.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===ti&&y.clearcoatNormalScale.value.negate())),M.dispersion>0&&(y.dispersion.value=M.dispersion),M.iridescence>0&&(y.iridescence.value=M.iridescence,y.iridescenceIOR.value=M.iridescenceIOR,y.iridescenceThicknessMinimum.value=M.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=M.iridescenceThicknessRange[1],M.iridescenceMap&&(y.iridescenceMap.value=M.iridescenceMap,n(M.iridescenceMap,y.iridescenceMapTransform)),M.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=M.iridescenceThicknessMap,n(M.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),M.transmission>0&&(y.transmission.value=M.transmission,y.transmissionSamplerMap.value=N.texture,y.transmissionSamplerSize.value.set(N.width,N.height),M.transmissionMap&&(y.transmissionMap.value=M.transmissionMap,n(M.transmissionMap,y.transmissionMapTransform)),y.thickness.value=M.thickness,M.thicknessMap&&(y.thicknessMap.value=M.thicknessMap,n(M.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=M.attenuationDistance,y.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(y.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(y.anisotropyMap.value=M.anisotropyMap,n(M.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=M.specularIntensity,y.specularColor.value.copy(M.specularColor),M.specularColorMap&&(y.specularColorMap.value=M.specularColorMap,n(M.specularColorMap,y.specularColorMapTransform)),M.specularIntensityMap&&(y.specularIntensityMap.value=M.specularIntensityMap,n(M.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,M){M.matcap&&(y.matcap.value=M.matcap)}function w(y,M){const N=e.get(M).light;y.referencePosition.value.setFromMatrixPosition(N.matrixWorld),y.nearDistance.value=N.shadow.camera.near,y.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function W2(s,e,n,r){let a={},l={},d=[];const u=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,k){const D=k.program;r.uniformBlockBinding(N,D)}function m(N,k){let D=a[N.id];D===void 0&&(E(N),D=v(N),a[N.id]=D,N.addEventListener("dispose",y));const ne=k.program;r.updateUBOMapping(N,ne);const B=e.render.frame;l[N.id]!==B&&(_(N),l[N.id]=B)}function v(N){const k=g();N.__bindingPointIndex=k;const D=s.createBuffer(),ne=N.__size,B=N.usage;return s.bindBuffer(s.UNIFORM_BUFFER,D),s.bufferData(s.UNIFORM_BUFFER,ne,B),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,k,D),D}function g(){for(let N=0;N<u;N++)if(d.indexOf(N)===-1)return d.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const k=a[N.id],D=N.uniforms,ne=N.__cache;s.bindBuffer(s.UNIFORM_BUFFER,k);for(let B=0,H=D.length;B<H;B++){const $=Array.isArray(D[B])?D[B]:[D[B]];for(let P=0,C=$.length;P<C;P++){const X=$[P];if(S(X,B,P,ne)===!0){const Q=X.__offset,j=Array.isArray(X.value)?X.value:[X.value];let q=0;for(let re=0;re<j.length;re++){const Z=j[re],U=w(Z);typeof Z=="number"||typeof Z=="boolean"?(X.__data[0]=Z,s.bufferSubData(s.UNIFORM_BUFFER,Q+q,X.__data)):Z.isMatrix3?(X.__data[0]=Z.elements[0],X.__data[1]=Z.elements[1],X.__data[2]=Z.elements[2],X.__data[3]=0,X.__data[4]=Z.elements[3],X.__data[5]=Z.elements[4],X.__data[6]=Z.elements[5],X.__data[7]=0,X.__data[8]=Z.elements[6],X.__data[9]=Z.elements[7],X.__data[10]=Z.elements[8],X.__data[11]=0):(Z.toArray(X.__data,q),q+=U.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Q,X.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(N,k,D,ne){const B=N.value,H=k+"_"+D;if(ne[H]===void 0)return typeof B=="number"||typeof B=="boolean"?ne[H]=B:ne[H]=B.clone(),!0;{const $=ne[H];if(typeof B=="number"||typeof B=="boolean"){if($!==B)return ne[H]=B,!0}else if($.equals(B)===!1)return $.copy(B),!0}return!1}function E(N){const k=N.uniforms;let D=0;const ne=16;for(let H=0,$=k.length;H<$;H++){const P=Array.isArray(k[H])?k[H]:[k[H]];for(let C=0,X=P.length;C<X;C++){const Q=P[C],j=Array.isArray(Q.value)?Q.value:[Q.value];for(let q=0,re=j.length;q<re;q++){const Z=j[q],U=w(Z),I=D%ne,F=I%U.boundary,O=I+F;D+=F,O!==0&&ne-O<U.storage&&(D+=ne-O),Q.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=D,D+=U.storage}}}const B=D%ne;return B>0&&(D+=ne-B),N.__size=D,N.__cache={},this}function w(N){const k={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(k.boundary=4,k.storage=4):N.isVector2?(k.boundary=8,k.storage=8):N.isVector3||N.isColor?(k.boundary=16,k.storage=12):N.isVector4?(k.boundary=16,k.storage=16):N.isMatrix3?(k.boundary=48,k.storage=48):N.isMatrix4?(k.boundary=64,k.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),k}function y(N){const k=N.target;k.removeEventListener("dispose",y);const D=d.indexOf(k.__bindingPointIndex);d.splice(D,1),s.deleteBuffer(a[k.id]),delete a[k.id],delete l[k.id]}function M(){for(const N in a)s.deleteBuffer(a[N]);d=[],a={},l={}}return{bind:p,update:m,dispose:M}}class X2{constructor(e={}){const{canvas:n=Ny(),context:r=null,depth:a=!0,stencil:l=!1,alpha:d=!1,antialias:u=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=d;const E=new Uint32Array(4),w=new Int32Array(4);let y=null,M=null;const N=[],k=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Jn,this.toneMapping=Dr,this.toneMappingExposure=1;const D=this;let ne=!1,B=0,H=0,$=null,P=-1,C=null;const X=new ln,Q=new ln;let j=null;const q=new Ut(0);let re=0,Z=n.width,U=n.height,I=1,F=null,O=null;const A=new ln(0,0,Z,U),Y=new ln(0,0,Z,U);let xe=!1;const z=new Rf;let K=!1,ce=!1;const le=new rn,Se=new rn,Ae=new de,We=new ln,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function He(){return $===null?I:1}let G=r;function Ve(L,se){return n.getContext(L,se)}try{const L={alpha:!0,depth:a,stencil:l,antialias:u,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${_f}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",be,!1),n.addEventListener("webglcontextcreationerror",_e,!1),G===null){const se="webgl2";if(G=Ve(se,L),G===null)throw Ve(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ke,xt,qe,ae,Te,R,b,J,fe,Ee,he,Pe,Ce,Ue,lt,Re,Je,it,Xe,Ne,ot,Ye,Et,te;function Be(){Ke=new ZM(G),Ke.init(),Ye=new U2(G,Ke),xt=new WM(G,Ke,e,Ye),qe=new I2(G,Ke),xt.reverseDepthBuffer&&_&&qe.buffers.depth.setReversed(!0),ae=new eS(G),Te=new v2,R=new k2(G,Ke,qe,Te,xt,Ye,ae),b=new $M(D),J=new KM(D),fe=new a_(G),Et=new jM(G,fe),Ee=new QM(G,fe,ae,Et),he=new nS(G,Ee,fe,ae),Xe=new tS(G,xt,R),Re=new XM(Te),Pe=new x2(D,b,J,Ke,xt,Et,Re),Ce=new G2(D,Te),Ue=new _2,lt=new T2(Ke),it=new VM(D,b,J,qe,he,S,p),Je=new D2(D,he,xt),te=new W2(G,ae,xt,qe),Ne=new GM(G,Ke,ae),ot=new JM(G,Ke,ae),ae.programs=Pe.programs,D.capabilities=xt,D.extensions=Ke,D.properties=Te,D.renderLists=Ue,D.shadowMap=Je,D.state=qe,D.info=ae}Be();const ve=new V2(D,G);this.xr=ve,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const L=Ke.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Ke.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(L){L!==void 0&&(I=L,this.setSize(Z,U,!1))},this.getSize=function(L){return L.set(Z,U)},this.setSize=function(L,se,ye=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=L,U=se,n.width=Math.floor(L*I),n.height=Math.floor(se*I),ye===!0&&(n.style.width=L+"px",n.style.height=se+"px"),this.setViewport(0,0,L,se)},this.getDrawingBufferSize=function(L){return L.set(Z*I,U*I).floor()},this.setDrawingBufferSize=function(L,se,ye){Z=L,U=se,I=ye,n.width=Math.floor(L*ye),n.height=Math.floor(se*ye),this.setViewport(0,0,L,se)},this.getCurrentViewport=function(L){return L.copy(X)},this.getViewport=function(L){return L.copy(A)},this.setViewport=function(L,se,ye,ge){L.isVector4?A.set(L.x,L.y,L.z,L.w):A.set(L,se,ye,ge),qe.viewport(X.copy(A).multiplyScalar(I).round())},this.getScissor=function(L){return L.copy(Y)},this.setScissor=function(L,se,ye,ge){L.isVector4?Y.set(L.x,L.y,L.z,L.w):Y.set(L,se,ye,ge),qe.scissor(Q.copy(Y).multiplyScalar(I).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(L){qe.setScissorTest(xe=L)},this.setOpaqueSort=function(L){F=L},this.setTransparentSort=function(L){O=L},this.getClearColor=function(L){return L.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(L=!0,se=!0,ye=!0){let ge=0;if(L){let oe=!1;if($!==null){const je=$.texture.format;oe=je===Tf||je===bf||je===wf}if(oe){const je=$.texture.type,ze=je===nr||je===os||je===Qo||je===to||je===Sf||je===Ef,ct=it.getClearColor(),rt=it.getClearAlpha(),Mt=ct.r,St=ct.g,ut=ct.b;ze?(E[0]=Mt,E[1]=St,E[2]=ut,E[3]=rt,G.clearBufferuiv(G.COLOR,0,E)):(w[0]=Mt,w[1]=St,w[2]=ut,w[3]=rt,G.clearBufferiv(G.COLOR,0,w))}else ge|=G.COLOR_BUFFER_BIT}se&&(ge|=G.DEPTH_BUFFER_BIT),ye&&(ge|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",be,!1),n.removeEventListener("webglcontextcreationerror",_e,!1),Ue.dispose(),lt.dispose(),Te.dispose(),b.dispose(),J.dispose(),he.dispose(),Et.dispose(),te.dispose(),Pe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",dn),ve.removeEventListener("sessionend",jt),Jt.stop()};function we(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),ne=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),ne=!1;const L=ae.autoReset,se=Je.enabled,ye=Je.autoUpdate,ge=Je.needsUpdate,oe=Je.type;Be(),ae.autoReset=L,Je.enabled=se,Je.autoUpdate=ye,Je.needsUpdate=ge,Je.type=oe}function _e(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function De(L){const se=L.target;se.removeEventListener("dispose",De),bt(se)}function bt(L){Ct(L),Te.remove(L)}function Ct(L){const se=Te.get(L).programs;se!==void 0&&(se.forEach(function(ye){Pe.releaseProgram(ye)}),L.isShaderMaterial&&Pe.releaseShaderCache(L))}this.renderBufferDirect=function(L,se,ye,ge,oe,je){se===null&&(se=ft);const ze=oe.isMesh&&oe.matrixWorld.determinant()<0,ct=fn(L,se,ye,ge,oe);qe.setMaterial(ge,ze);let rt=ye.index,Mt=1;if(ge.wireframe===!0){if(rt=Ee.getWireframeAttribute(ye),rt===void 0)return;Mt=2}const St=ye.drawRange,ut=ye.attributes.position;let Lt=St.start*Mt,zt=(St.start+St.count)*Mt;je!==null&&(Lt=Math.max(Lt,je.start*Mt),zt=Math.min(zt,(je.start+je.count)*Mt)),rt!==null?(Lt=Math.max(Lt,0),zt=Math.min(zt,rt.count)):ut!=null&&(Lt=Math.max(Lt,0),zt=Math.min(zt,ut.count));const It=zt-Lt;if(It<0||It===1/0)return;Et.setup(oe,ge,ct,ye,rt);let En,Tt=Ne;if(rt!==null&&(En=fe.get(rt),Tt=ot,Tt.setIndex(En)),oe.isMesh)ge.wireframe===!0?(qe.setLineWidth(ge.wireframeLinewidth*He()),Tt.setMode(G.LINES)):Tt.setMode(G.TRIANGLES);else if(oe.isLine){let pt=ge.linewidth;pt===void 0&&(pt=1),qe.setLineWidth(pt*He()),oe.isLineSegments?Tt.setMode(G.LINES):oe.isLineLoop?Tt.setMode(G.LINE_LOOP):Tt.setMode(G.LINE_STRIP)}else oe.isPoints?Tt.setMode(G.POINTS):oe.isSprite&&Tt.setMode(G.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Tt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))Tt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const pt=oe._multiDrawStarts,V=oe._multiDrawCounts,pe=oe._multiDrawCount,ke=rt?fe.get(rt).bytesPerElement:1,Ze=Te.get(ge).currentProgram.getUniforms();for(let nt=0;nt<pe;nt++)Ze.setValue(G,"_gl_DrawID",nt),Tt.render(pt[nt]/ke,V[nt])}else if(oe.isInstancedMesh)Tt.renderInstances(Lt,It,oe.count);else if(ye.isInstancedBufferGeometry){const pt=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,V=Math.min(ye.instanceCount,pt);Tt.renderInstances(Lt,It,V)}else Tt.render(Lt,It)};function ht(L,se,ye){L.transparent===!0&&L.side===Ai&&L.forceSinglePass===!1?(L.side=ti,L.needsUpdate=!0,qt(L,se,ye),L.side=tr,L.needsUpdate=!0,qt(L,se,ye),L.side=Ai):qt(L,se,ye)}this.compile=function(L,se,ye=null){ye===null&&(ye=L),M=lt.get(ye),M.init(se),k.push(M),ye.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),L!==ye&&L.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(M.pushLight(oe),oe.castShadow&&M.pushShadow(oe))}),M.setupLights();const ge=new Set;return L.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const je=oe.material;if(je)if(Array.isArray(je))for(let ze=0;ze<je.length;ze++){const ct=je[ze];ht(ct,ye,oe),ge.add(ct)}else ht(je,ye,oe),ge.add(je)}),k.pop(),M=null,ge},this.compileAsync=function(L,se,ye=null){const ge=this.compile(L,se,ye);return new Promise(oe=>{function je(){if(ge.forEach(function(ze){Te.get(ze).currentProgram.isReady()&&ge.delete(ze)}),ge.size===0){oe(L);return}setTimeout(je,10)}Ke.get("KHR_parallel_shader_compile")!==null?je():setTimeout(je,10)})};let tt=null;function Dt(L){tt&&tt(L)}function dn(){Jt.stop()}function jt(){Jt.start()}const Jt=new e0;Jt.setAnimationLoop(Dt),typeof self<"u"&&Jt.setContext(self),this.setAnimationLoop=function(L){tt=L,ve.setAnimationLoop(L),L===null?Jt.stop():Jt.start()},ve.addEventListener("sessionstart",dn),ve.addEventListener("sessionend",jt),this.render=function(L,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(ne===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(se),se=ve.getCamera()),L.isScene===!0&&L.onBeforeRender(D,L,se,$),M=lt.get(L,k.length),M.init(se),k.push(M),Se.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),z.setFromProjectionMatrix(Se),ce=this.localClippingEnabled,K=Re.init(this.clippingPlanes,ce),y=Ue.get(L,N.length),y.init(),N.push(y),ve.enabled===!0&&ve.isPresenting===!0){const je=D.xr.getDepthSensingMesh();je!==null&&Yt(je,se,-1/0,D.sortObjects)}Yt(L,se,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(F,O),gt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,gt&&it.addToRenderList(y,L),this.info.render.frame++,K===!0&&Re.beginShadows();const ye=M.state.shadowsArray;Je.render(ye,L,se),K===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ge=y.opaque,oe=y.transmissive;if(M.setupLights(),se.isArrayCamera){const je=se.cameras;if(oe.length>0)for(let ze=0,ct=je.length;ze<ct;ze++){const rt=je[ze];Rn(ge,oe,L,rt)}gt&&it.render(L);for(let ze=0,ct=je.length;ze<ct;ze++){const rt=je[ze];en(y,L,rt,rt.viewport)}}else oe.length>0&&Rn(ge,oe,L,se),gt&&it.render(L),en(y,L,se);$!==null&&(R.updateMultisampleRenderTarget($),R.updateRenderTargetMipmap($)),L.isScene===!0&&L.onAfterRender(D,L,se),Et.resetDefaultState(),P=-1,C=null,k.pop(),k.length>0?(M=k[k.length-1],K===!0&&Re.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,N.pop(),N.length>0?y=N[N.length-1]:y=null};function Yt(L,se,ye,ge){if(L.visible===!1)return;if(L.layers.test(se.layers)){if(L.isGroup)ye=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(se);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||z.intersectsSprite(L)){ge&&We.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Se);const ze=he.update(L),ct=L.material;ct.visible&&y.push(L,ze,ct,ye,We.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||z.intersectsObject(L))){const ze=he.update(L),ct=L.material;if(ge&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),We.copy(L.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),We.copy(ze.boundingSphere.center)),We.applyMatrix4(L.matrixWorld).applyMatrix4(Se)),Array.isArray(ct)){const rt=ze.groups;for(let Mt=0,St=rt.length;Mt<St;Mt++){const ut=rt[Mt],Lt=ct[ut.materialIndex];Lt&&Lt.visible&&y.push(L,ze,Lt,ye,We.z,ut)}}else ct.visible&&y.push(L,ze,ct,ye,We.z,null)}}const je=L.children;for(let ze=0,ct=je.length;ze<ct;ze++)Yt(je[ze],se,ye,ge)}function en(L,se,ye,ge){const oe=L.opaque,je=L.transmissive,ze=L.transparent;M.setupLightsView(ye),K===!0&&Re.setGlobalState(D.clippingPlanes,ye),ge&&qe.viewport(X.copy(ge)),oe.length>0&&Xt(oe,se,ye),je.length>0&&Xt(je,se,ye),ze.length>0&&Xt(ze,se,ye),qe.buffers.depth.setTest(!0),qe.buffers.depth.setMask(!0),qe.buffers.color.setMask(!0),qe.setPolygonOffset(!1)}function Rn(L,se,ye,ge){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;M.state.transmissionRenderTarget[ge.id]===void 0&&(M.state.transmissionRenderTarget[ge.id]=new as(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?ea:nr,minFilter:is,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const je=M.state.transmissionRenderTarget[ge.id],ze=ge.viewport||X;je.setSize(ze.z,ze.w);const ct=D.getRenderTarget();D.setRenderTarget(je),D.getClearColor(q),re=D.getClearAlpha(),re<1&&D.setClearColor(16777215,.5),D.clear(),gt&&it.render(ye);const rt=D.toneMapping;D.toneMapping=Dr;const Mt=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),M.setupLightsView(ge),K===!0&&Re.setGlobalState(D.clippingPlanes,ge),Xt(L,ye,ge),R.updateMultisampleRenderTarget(je),R.updateRenderTargetMipmap(je),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ut=0,Lt=se.length;ut<Lt;ut++){const zt=se[ut],It=zt.object,En=zt.geometry,Tt=zt.material,pt=zt.group;if(Tt.side===Ai&&It.layers.test(ge.layers)){const V=Tt.side;Tt.side=ti,Tt.needsUpdate=!0,gn(It,ye,ge,En,Tt,pt),Tt.side=V,Tt.needsUpdate=!0,St=!0}}St===!0&&(R.updateMultisampleRenderTarget(je),R.updateRenderTargetMipmap(je))}D.setRenderTarget(ct),D.setClearColor(q,re),Mt!==void 0&&(ge.viewport=Mt),D.toneMapping=rt}function Xt(L,se,ye){const ge=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,je=L.length;oe<je;oe++){const ze=L[oe],ct=ze.object,rt=ze.geometry,Mt=ge===null?ze.material:ge,St=ze.group;ct.layers.test(ye.layers)&&gn(ct,se,ye,rt,Mt,St)}}function gn(L,se,ye,ge,oe,je){L.onBeforeRender(D,se,ye,ge,oe,je),L.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),oe.onBeforeRender(D,se,ye,ge,L,je),oe.transparent===!0&&oe.side===Ai&&oe.forceSinglePass===!1?(oe.side=ti,oe.needsUpdate=!0,D.renderBufferDirect(ye,se,ge,oe,L,je),oe.side=tr,oe.needsUpdate=!0,D.renderBufferDirect(ye,se,ge,oe,L,je),oe.side=Ai):D.renderBufferDirect(ye,se,ge,oe,L,je),L.onAfterRender(D,se,ye,ge,oe,je)}function qt(L,se,ye){se.isScene!==!0&&(se=ft);const ge=Te.get(L),oe=M.state.lights,je=M.state.shadowsArray,ze=oe.state.version,ct=Pe.getParameters(L,oe.state,je,se,ye),rt=Pe.getProgramCacheKey(ct);let Mt=ge.programs;ge.environment=L.isMeshStandardMaterial?se.environment:null,ge.fog=se.fog,ge.envMap=(L.isMeshStandardMaterial?J:b).get(L.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&L.envMap===null?se.environmentRotation:L.envMapRotation,Mt===void 0&&(L.addEventListener("dispose",De),Mt=new Map,ge.programs=Mt);let St=Mt.get(rt);if(St!==void 0){if(ge.currentProgram===St&&ge.lightsStateVersion===ze)return tn(L,ct),St}else ct.uniforms=Pe.getUniforms(L),L.onBeforeCompile(ct,D),St=Pe.acquireProgram(ct,rt),Mt.set(rt,St),ge.uniforms=ct.uniforms;const ut=ge.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ut.clippingPlanes=Re.uniform),tn(L,ct),ge.needsLights=Ft(L),ge.lightsStateVersion=ze,ge.needsLights&&(ut.ambientLightColor.value=oe.state.ambient,ut.lightProbe.value=oe.state.probe,ut.directionalLights.value=oe.state.directional,ut.directionalLightShadows.value=oe.state.directionalShadow,ut.spotLights.value=oe.state.spot,ut.spotLightShadows.value=oe.state.spotShadow,ut.rectAreaLights.value=oe.state.rectArea,ut.ltc_1.value=oe.state.rectAreaLTC1,ut.ltc_2.value=oe.state.rectAreaLTC2,ut.pointLights.value=oe.state.point,ut.pointLightShadows.value=oe.state.pointShadow,ut.hemisphereLights.value=oe.state.hemi,ut.directionalShadowMap.value=oe.state.directionalShadowMap,ut.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ut.spotShadowMap.value=oe.state.spotShadowMap,ut.spotLightMatrix.value=oe.state.spotLightMatrix,ut.spotLightMap.value=oe.state.spotLightMap,ut.pointShadowMap.value=oe.state.pointShadowMap,ut.pointShadowMatrix.value=oe.state.pointShadowMatrix),ge.currentProgram=St,ge.uniformsList=null,St}function Sn(L){if(L.uniformsList===null){const se=L.currentProgram.getUniforms();L.uniformsList=Hl.seqWithValue(se.seq,L.uniforms)}return L.uniformsList}function tn(L,se){const ye=Te.get(L);ye.outputColorSpace=se.outputColorSpace,ye.batching=se.batching,ye.batchingColor=se.batchingColor,ye.instancing=se.instancing,ye.instancingColor=se.instancingColor,ye.instancingMorph=se.instancingMorph,ye.skinning=se.skinning,ye.morphTargets=se.morphTargets,ye.morphNormals=se.morphNormals,ye.morphColors=se.morphColors,ye.morphTargetsCount=se.morphTargetsCount,ye.numClippingPlanes=se.numClippingPlanes,ye.numIntersection=se.numClipIntersection,ye.vertexAlphas=se.vertexAlphas,ye.vertexTangents=se.vertexTangents,ye.toneMapping=se.toneMapping}function fn(L,se,ye,ge,oe){se.isScene!==!0&&(se=ft),R.resetTextureUnits();const je=se.fog,ze=ge.isMeshStandardMaterial?se.environment:null,ct=$===null?D.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ro,rt=(ge.isMeshStandardMaterial?J:b).get(ge.envMap||ze),Mt=ge.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,St=!!ye.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),ut=!!ye.morphAttributes.position,Lt=!!ye.morphAttributes.normal,zt=!!ye.morphAttributes.color;let It=Dr;ge.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(It=D.toneMapping);const En=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Tt=En!==void 0?En.length:0,pt=Te.get(ge),V=M.state.lights;if(K===!0&&(ce===!0||L!==C)){const Kt=L===C&&ge.id===P;Re.setState(ge,L,Kt)}let pe=!1;ge.version===pt.__version?(pt.needsLights&&pt.lightsStateVersion!==V.state.version||pt.outputColorSpace!==ct||oe.isBatchedMesh&&pt.batching===!1||!oe.isBatchedMesh&&pt.batching===!0||oe.isBatchedMesh&&pt.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&pt.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&pt.instancing===!1||!oe.isInstancedMesh&&pt.instancing===!0||oe.isSkinnedMesh&&pt.skinning===!1||!oe.isSkinnedMesh&&pt.skinning===!0||oe.isInstancedMesh&&pt.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&pt.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&pt.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&pt.instancingMorph===!1&&oe.morphTexture!==null||pt.envMap!==rt||ge.fog===!0&&pt.fog!==je||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==Re.numPlanes||pt.numIntersection!==Re.numIntersection)||pt.vertexAlphas!==Mt||pt.vertexTangents!==St||pt.morphTargets!==ut||pt.morphNormals!==Lt||pt.morphColors!==zt||pt.toneMapping!==It||pt.morphTargetsCount!==Tt)&&(pe=!0):(pe=!0,pt.__version=ge.version);let ke=pt.currentProgram;pe===!0&&(ke=qt(ge,se,oe));let Ze=!1,nt=!1,Nt=!1;const $e=ke.getUniforms(),At=pt.uniforms;if(qe.useProgram(ke.program)&&(Ze=!0,nt=!0,Nt=!0),ge.id!==P&&(P=ge.id,nt=!0),Ze||C!==L){qe.buffers.depth.getReversed()?(le.copy(L.projectionMatrix),Uy(le),Fy(le),$e.setValue(G,"projectionMatrix",le)):$e.setValue(G,"projectionMatrix",L.projectionMatrix),$e.setValue(G,"viewMatrix",L.matrixWorldInverse);const Hn=$e.map.cameraPosition;Hn!==void 0&&Hn.setValue(G,Ae.setFromMatrixPosition(L.matrixWorld)),xt.logarithmicDepthBuffer&&$e.setValue(G,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&$e.setValue(G,"isOrthographic",L.isOrthographicCamera===!0),C!==L&&(C=L,nt=!0,Nt=!0)}if(oe.isSkinnedMesh){$e.setOptional(G,oe,"bindMatrix"),$e.setOptional(G,oe,"bindMatrixInverse");const Kt=oe.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),$e.setValue(G,"boneTexture",Kt.boneTexture,R))}oe.isBatchedMesh&&($e.setOptional(G,oe,"batchingTexture"),$e.setValue(G,"batchingTexture",oe._matricesTexture,R),$e.setOptional(G,oe,"batchingIdTexture"),$e.setValue(G,"batchingIdTexture",oe._indirectTexture,R),$e.setOptional(G,oe,"batchingColorTexture"),oe._colorsTexture!==null&&$e.setValue(G,"batchingColorTexture",oe._colorsTexture,R));const cn=ye.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&Xe.update(oe,ye,ke),(nt||pt.receiveShadow!==oe.receiveShadow)&&(pt.receiveShadow=oe.receiveShadow,$e.setValue(G,"receiveShadow",oe.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(At.envMap.value=rt,At.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&se.environment!==null&&(At.envMapIntensity.value=se.environmentIntensity),nt&&($e.setValue(G,"toneMappingExposure",D.toneMappingExposure),pt.needsLights&&hn(At,Nt),je&&ge.fog===!0&&Ce.refreshFogUniforms(At,je),Ce.refreshMaterialUniforms(At,ge,I,U,M.state.transmissionRenderTarget[L.id]),Hl.upload(G,Sn(pt),At,R)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(Hl.upload(G,Sn(pt),At,R),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&$e.setValue(G,"center",oe.center),$e.setValue(G,"modelViewMatrix",oe.modelViewMatrix),$e.setValue(G,"normalMatrix",oe.normalMatrix),$e.setValue(G,"modelMatrix",oe.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){const Kt=ge.uniformsGroups;for(let Hn=0,In=Kt.length;Hn<In;Hn++){const ra=Kt[Hn];te.update(ra,ke),te.bind(ra,ke)}}return ke}function hn(L,se){L.ambientLightColor.needsUpdate=se,L.lightProbe.needsUpdate=se,L.directionalLights.needsUpdate=se,L.directionalLightShadows.needsUpdate=se,L.pointLights.needsUpdate=se,L.pointLightShadows.needsUpdate=se,L.spotLights.needsUpdate=se,L.spotLightShadows.needsUpdate=se,L.rectAreaLights.needsUpdate=se,L.hemisphereLights.needsUpdate=se}function Ft(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(L,se,ye){Te.get(L.texture).__webglTexture=se,Te.get(L.depthTexture).__webglTexture=ye;const ge=Te.get(L);ge.__hasExternalTextures=!0,ge.__autoAllocateDepthBuffer=ye===void 0,ge.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ge.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,se){const ye=Te.get(L);ye.__webglFramebuffer=se,ye.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(L,se=0,ye=0){$=L,B=se,H=ye;let ge=!0,oe=null,je=!1,ze=!1;if(L){const rt=Te.get(L);if(rt.__useDefaultFramebuffer!==void 0)qe.bindFramebuffer(G.FRAMEBUFFER,null),ge=!1;else if(rt.__webglFramebuffer===void 0)R.setupRenderTarget(L);else if(rt.__hasExternalTextures)R.rebindTextures(L,Te.get(L.texture).__webglTexture,Te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ut=L.depthTexture;if(rt.__boundDepthTexture!==ut){if(ut!==null&&Te.has(ut)&&(L.width!==ut.image.width||L.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(L)}}const Mt=L.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ze=!0);const St=Te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(St[se])?oe=St[se][ye]:oe=St[se],je=!0):L.samples>0&&R.useMultisampledRTT(L)===!1?oe=Te.get(L).__webglMultisampledFramebuffer:Array.isArray(St)?oe=St[ye]:oe=St,X.copy(L.viewport),Q.copy(L.scissor),j=L.scissorTest}else X.copy(A).multiplyScalar(I).floor(),Q.copy(Y).multiplyScalar(I).floor(),j=xe;if(qe.bindFramebuffer(G.FRAMEBUFFER,oe)&&ge&&qe.drawBuffers(L,oe),qe.viewport(X),qe.scissor(Q),qe.setScissorTest(j),je){const rt=Te.get(L.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+se,rt.__webglTexture,ye)}else if(ze){const rt=Te.get(L.texture),Mt=se||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,rt.__webglTexture,ye||0,Mt)}P=-1},this.readRenderTargetPixels=function(L,se,ye,ge,oe,je,ze){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ze!==void 0&&(ct=ct[ze]),ct){qe.bindFramebuffer(G.FRAMEBUFFER,ct);try{const rt=L.texture,Mt=rt.format,St=rt.type;if(!xt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=L.width-ge&&ye>=0&&ye<=L.height-oe&&G.readPixels(se,ye,ge,oe,Ye.convert(Mt),Ye.convert(St),je)}finally{const rt=$!==null?Te.get($).__webglFramebuffer:null;qe.bindFramebuffer(G.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(L,se,ye,ge,oe,je,ze){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ze!==void 0&&(ct=ct[ze]),ct){const rt=L.texture,Mt=rt.format,St=rt.type;if(!xt.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=L.width-ge&&ye>=0&&ye<=L.height-oe){qe.bindFramebuffer(G.FRAMEBUFFER,ct);const ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.bufferData(G.PIXEL_PACK_BUFFER,je.byteLength,G.STREAM_READ),G.readPixels(se,ye,ge,oe,Ye.convert(Mt),Ye.convert(St),0);const Lt=$!==null?Te.get($).__webglFramebuffer:null;qe.bindFramebuffer(G.FRAMEBUFFER,Lt);const zt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ky(G,zt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,je),G.deleteBuffer(ut),G.deleteSync(zt),je}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,se=null,ye=0){L.isTexture!==!0&&(qo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,L=arguments[1]);const ge=Math.pow(2,-ye),oe=Math.floor(L.image.width*ge),je=Math.floor(L.image.height*ge),ze=se!==null?se.x:0,ct=se!==null?se.y:0;R.setTexture2D(L,0),G.copyTexSubImage2D(G.TEXTURE_2D,ye,0,0,ze,ct,oe,je),qe.unbindTexture()},this.copyTextureToTexture=function(L,se,ye=null,ge=null,oe=0){L.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture function signature has changed."),ge=arguments[0]||null,L=arguments[1],se=arguments[2],oe=arguments[3]||0,ye=null);let je,ze,ct,rt,Mt,St,ut,Lt,zt;const It=L.isCompressedTexture?L.mipmaps[oe]:L.image;ye!==null?(je=ye.max.x-ye.min.x,ze=ye.max.y-ye.min.y,ct=ye.isBox3?ye.max.z-ye.min.z:1,rt=ye.min.x,Mt=ye.min.y,St=ye.isBox3?ye.min.z:0):(je=It.width,ze=It.height,ct=It.depth||1,rt=0,Mt=0,St=0),ge!==null?(ut=ge.x,Lt=ge.y,zt=ge.z):(ut=0,Lt=0,zt=0);const En=Ye.convert(se.format),Tt=Ye.convert(se.type);let pt;se.isData3DTexture?(R.setTexture3D(se,0),pt=G.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(R.setTexture2DArray(se,0),pt=G.TEXTURE_2D_ARRAY):(R.setTexture2D(se,0),pt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,se.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,se.unpackAlignment);const V=G.getParameter(G.UNPACK_ROW_LENGTH),pe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ke=G.getParameter(G.UNPACK_SKIP_PIXELS),Ze=G.getParameter(G.UNPACK_SKIP_ROWS),nt=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,It.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,It.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,rt),G.pixelStorei(G.UNPACK_SKIP_ROWS,Mt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,St);const Nt=L.isDataArrayTexture||L.isData3DTexture,$e=se.isDataArrayTexture||se.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const At=Te.get(L),cn=Te.get(se),Kt=Te.get(At.__renderTarget),Hn=Te.get(cn.__renderTarget);qe.bindFramebuffer(G.READ_FRAMEBUFFER,Kt.__webglFramebuffer),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let In=0;In<ct;In++)Nt&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,oe,St+In),L.isDepthTexture?($e&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Te.get(se).__webglTexture,oe,zt+In),G.blitFramebuffer(rt,Mt,je,ze,ut,Lt,je,ze,G.DEPTH_BUFFER_BIT,G.NEAREST)):$e?G.copyTexSubImage3D(pt,oe,ut,Lt,zt+In,rt,Mt,je,ze):G.copyTexSubImage2D(pt,oe,ut,Lt,zt+In,rt,Mt,je,ze);qe.bindFramebuffer(G.READ_FRAMEBUFFER,null),qe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else $e?L.isDataTexture||L.isData3DTexture?G.texSubImage3D(pt,oe,ut,Lt,zt,je,ze,ct,En,Tt,It.data):se.isCompressedArrayTexture?G.compressedTexSubImage3D(pt,oe,ut,Lt,zt,je,ze,ct,En,It.data):G.texSubImage3D(pt,oe,ut,Lt,zt,je,ze,ct,En,Tt,It):L.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,oe,ut,Lt,je,ze,En,Tt,It.data):L.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,oe,ut,Lt,It.width,It.height,En,It.data):G.texSubImage2D(G.TEXTURE_2D,oe,ut,Lt,je,ze,En,Tt,It);G.pixelStorei(G.UNPACK_ROW_LENGTH,V),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ze),G.pixelStorei(G.UNPACK_SKIP_IMAGES,nt),oe===0&&se.generateMipmaps&&G.generateMipmap(pt),qe.unbindTexture()},this.copyTextureToTexture3D=function(L,se,ye=null,ge=null,oe=0){return L.isTexture!==!0&&(qo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ye=arguments[0]||null,ge=arguments[1]||null,L=arguments[2],se=arguments[3],oe=arguments[4]||0),qo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,se,ye,ge,oe)},this.initRenderTarget=function(L){Te.get(L).__webglFramebuffer===void 0&&R.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?R.setTextureCube(L,0):L.isData3DTexture?R.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?R.setTexture2DArray(L,0):R.setTexture2D(L,0),qe.unbindTexture()},this.resetState=function(){B=0,H=0,$=null,qe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Bt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Bt._getUnpackColorSpace()}}class $2 extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Gl extends oo{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wl=new de,Xl=new de,hg=new rn,Yo=new Af,Al=new Zl,pd=new de,pg=new de;class a0 extends Ln{constructor(e=new li,n=new Gl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[0];for(let a=1,l=n.count;a<l;a++)Wl.fromBufferAttribute(n,a-1),Xl.fromBufferAttribute(n,a),r[a]=r[a-1],r[a]+=Wl.distanceTo(Xl);e.setAttribute("lineDistance",new Cn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Al.copy(r.boundingSphere),Al.applyMatrix4(a),Al.radius+=l,e.ray.intersectsSphere(Al)===!1)return;hg.copy(a).invert(),Yo.copy(e.ray).applyMatrix4(hg);const u=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=u*u,m=this.isLineSegments?2:1,v=r.index,_=r.attributes.position;if(v!==null){const S=Math.max(0,d.start),E=Math.min(v.count,d.start+d.count);for(let w=S,y=E-1;w<y;w+=m){const M=v.getX(w),N=v.getX(w+1),k=Cl(this,e,Yo,p,M,N);k&&n.push(k)}if(this.isLineLoop){const w=v.getX(E-1),y=v.getX(S),M=Cl(this,e,Yo,p,w,y);M&&n.push(M)}}else{const S=Math.max(0,d.start),E=Math.min(_.count,d.start+d.count);for(let w=S,y=E-1;w<y;w+=m){const M=Cl(this,e,Yo,p,w,w+1);M&&n.push(M)}if(this.isLineLoop){const w=Cl(this,e,Yo,p,E-1,S);w&&n.push(w)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const a=n[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,d=a.length;l<d;l++){const u=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=l}}}}}function Cl(s,e,n,r,a,l){const d=s.geometry.attributes.position;if(Wl.fromBufferAttribute(d,a),Xl.fromBufferAttribute(d,l),n.distanceSqToSegment(Wl,Xl,pd,pg)>r)return;pd.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(pd);if(!(p<e.near||p>e.far))return{distance:p,point:pg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const mg=new de,gg=new de;class l0 extends a0{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,r=[];for(let a=0,l=n.count;a<l;a+=2)mg.fromBufferAttribute(n,a),gg.fromBufferAttribute(n,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+mg.distanceTo(gg);e.setAttribute("lineDistance",new Cn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $l extends li{constructor(e=1,n=1,r=1,a=32,l=1,d=!1,u=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:a,heightSegments:l,openEnded:d,thetaStart:u,thetaLength:p};const m=this;a=Math.floor(a),l=Math.floor(l);const v=[],g=[],_=[],S=[];let E=0;const w=[],y=r/2;let M=0;N(),d===!1&&(e>0&&k(!0),n>0&&k(!1)),this.setIndex(v),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(_,3)),this.setAttribute("uv",new Cn(S,2));function N(){const D=new de,ne=new de;let B=0;const H=(n-e)/r;for(let $=0;$<=l;$++){const P=[],C=$/l,X=C*(n-e)+e;for(let Q=0;Q<=a;Q++){const j=Q/a,q=j*p+u,re=Math.sin(q),Z=Math.cos(q);ne.x=X*re,ne.y=-C*r+y,ne.z=X*Z,g.push(ne.x,ne.y,ne.z),D.set(re,H,Z).normalize(),_.push(D.x,D.y,D.z),S.push(j,1-C),P.push(E++)}w.push(P)}for(let $=0;$<a;$++)for(let P=0;P<l;P++){const C=w[P][$],X=w[P+1][$],Q=w[P+1][$+1],j=w[P][$+1];(e>0||P!==0)&&(v.push(C,X,j),B+=3),(n>0||P!==l-1)&&(v.push(X,Q,j),B+=3)}m.addGroup(M,B,0),M+=B}function k(D){const ne=E,B=new Ht,H=new de;let $=0;const P=D===!0?e:n,C=D===!0?1:-1;for(let Q=1;Q<=a;Q++)g.push(0,y*C,0),_.push(0,C,0),S.push(.5,.5),E++;const X=E;for(let Q=0;Q<=a;Q++){const q=Q/a*p+u,re=Math.cos(q),Z=Math.sin(q);H.x=P*Z,H.y=y*C,H.z=P*re,g.push(H.x,H.y,H.z),_.push(0,C,0),B.x=re*.5+.5,B.y=Z*.5*C+.5,S.push(B.x,B.y),E++}for(let Q=0;Q<a;Q++){const j=ne+Q,q=X+Q;D===!0?v.push(q,q+1,j):v.push(q+1,q,j),$+=3}m.addGroup(M,$,D===!0?1:2),M+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $l(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Rl=new de,Pl=new de,md=new de,Dl=new xi;class Y2 extends li{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const a=Math.pow(10,4),l=Math.cos(Bl*n),d=e.getIndex(),u=e.getAttribute("position"),p=d?d.count:u.count,m=[0,0,0],v=["a","b","c"],g=new Array(3),_={},S=[];for(let E=0;E<p;E+=3){d?(m[0]=d.getX(E),m[1]=d.getX(E+1),m[2]=d.getX(E+2)):(m[0]=E,m[1]=E+1,m[2]=E+2);const{a:w,b:y,c:M}=Dl;if(w.fromBufferAttribute(u,m[0]),y.fromBufferAttribute(u,m[1]),M.fromBufferAttribute(u,m[2]),Dl.getNormal(md),g[0]=`${Math.round(w.x*a)},${Math.round(w.y*a)},${Math.round(w.z*a)}`,g[1]=`${Math.round(y.x*a)},${Math.round(y.y*a)},${Math.round(y.z*a)}`,g[2]=`${Math.round(M.x*a)},${Math.round(M.y*a)},${Math.round(M.z*a)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let N=0;N<3;N++){const k=(N+1)%3,D=g[N],ne=g[k],B=Dl[v[N]],H=Dl[v[k]],$=`${D}_${ne}`,P=`${ne}_${D}`;P in _&&_[P]?(md.dot(_[P].normal)<=l&&(S.push(B.x,B.y,B.z),S.push(H.x,H.y,H.z)),_[P]=null):$ in _||(_[$]={index0:m[N],index1:m[k],normal:md.clone()})}}for(const E in _)if(_[E]){const{index0:w,index1:y}=_[E];Rl.fromBufferAttribute(u,w),Pl.fromBufferAttribute(u,y),S.push(Rl.x,Rl.y,Rl.z),S.push(Pl.x,Pl.y,Pl.z)}this.setAttribute("position",new Cn(S,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Yl extends li{constructor(e=.5,n=1,r=32,a=1,l=0,d=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:r,phiSegments:a,thetaStart:l,thetaLength:d},r=Math.max(3,r),a=Math.max(1,a);const u=[],p=[],m=[],v=[];let g=e;const _=(n-e)/a,S=new de,E=new Ht;for(let w=0;w<=a;w++){for(let y=0;y<=r;y++){const M=l+y/r*d;S.x=g*Math.cos(M),S.y=g*Math.sin(M),p.push(S.x,S.y,S.z),m.push(0,0,1),E.x=(S.x/n+1)/2,E.y=(S.y/n+1)/2,v.push(E.x,E.y)}g+=_}for(let w=0;w<a;w++){const y=w*(r+1);for(let M=0;M<r;M++){const N=M+y,k=N,D=N+r+1,ne=N+r+2,B=N+1;u.push(k,D,B),u.push(D,ne,B)}}this.setIndex(u),this.setAttribute("position",new Cn(p,3)),this.setAttribute("normal",new Cn(m,3)),this.setAttribute("uv",new Cn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gs extends oo{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jg,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const xg={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class q2{constructor(e,n,r){const a=this;let l=!1,d=0,u=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=r,this.itemStart=function(v){u++,l===!1&&a.onStart!==void 0&&a.onStart(v,d,u),l=!0},this.itemEnd=function(v){d++,a.onProgress!==void 0&&a.onProgress(v,d,u),d===u&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(v){a.onError!==void 0&&a.onError(v)},this.resolveURL=function(v){return p?p(v):v},this.setURLModifier=function(v){return p=v,this},this.addHandler=function(v,g){return m.push(v,g),this},this.removeHandler=function(v){const g=m.indexOf(v);return g!==-1&&m.splice(g,2),this},this.getHandler=function(v){for(let g=0,_=m.length;g<_;g+=2){const S=m[g],E=m[g+1];if(S.global&&(S.lastIndex=0),S.test(v))return E}return null}}}const K2=new q2;class Df{constructor(e){this.manager=e!==void 0?e:K2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const r=this;return new Promise(function(a,l){r.load(e,a,n,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Df.DEFAULT_MATERIAL_NAME="__DEFAULT";class Z2 extends Df{constructor(e){super(e)}load(e,n,r,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,d=xg.get(e);if(d!==void 0)return l.manager.itemStart(e),setTimeout(function(){n&&n(d),l.manager.itemEnd(e)},0),d;const u=Jo("img");function p(){v(),xg.add(e,this),n&&n(this),l.manager.itemEnd(e)}function m(g){v(),a&&a(g),l.manager.itemError(e),l.manager.itemEnd(e)}function v(){u.removeEventListener("load",p,!1),u.removeEventListener("error",m,!1)}return u.addEventListener("load",p,!1),u.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),l.manager.itemStart(e),u.src=e,u}}class Q2 extends Df{constructor(e){super(e)}load(e,n,r,a){const l=new Wn,d=new Z2(this.manager);return d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(e,function(u){l.image=u,l.needsUpdate=!0,n!==void 0&&n(l)},r,a),l}}class c0 extends Ln{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const gd=new rn,vg=new de,yg=new de;class J2{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rf,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;vg.setFromMatrixPosition(e.matrixWorld),n.position.copy(vg),yg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(yg),n.updateMatrixWorld(),gd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class eE extends J2{constructor(){super(new t0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _g extends c0{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new eE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class tE extends c0{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Mg=new rn;class nE{constructor(e,n,r=0,a=1/0){this.ray=new Af(e,n),this.near=r,this.far=a,this.camera=null,this.layers=new Cf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Mg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mg),this}intersectObject(e,n=!0,r=[]){return ff(e,this,r,n),r.sort(Sg),r}intersectObjects(e,n=!0,r=[]){for(let a=0,l=e.length;a<l;a++)ff(e[a],this,r,n);return r.sort(Sg),r}}function Sg(s,e){return s.distance-e.distance}function ff(s,e,n,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,n)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let d=0,u=l.length;d<u;d++)ff(l[d],e,n,!0)}}class iE extends l0{constructor(e=10,n=10,r=4473924,a=8947848){r=new Ut(r),a=new Ut(a);const l=n/2,d=e/n,u=e/2,p=[],m=[];for(let _=0,S=0,E=-u;_<=n;_++,E+=d){p.push(-u,0,E,u,0,E),p.push(E,0,-u,E,0,u);const w=_===l?r:a;w.toArray(m,S),S+=3,w.toArray(m,S),S+=3,w.toArray(m,S),S+=3,w.toArray(m,S),S+=3}const v=new li;v.setAttribute("position",new Cn(p,3)),v.setAttribute("color",new Cn(m,3));const g=new Gl({vertexColors:!0,toneMapped:!1});super(v,g),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_f}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_f);function rE({floors:s=[],activeFloorIndex:e=0,otherFloors:n=[],slabAttenuationDb:r=20,walls:a,wallSpecs:l,accessPoints:d,apCatalog:u=Bn,rfBand:p="5GHz",rooms:m=[],floorPlanDataUrl:v,heatmapDataUrl:g,showHeatmap:_,widthMeters:S=28,heightMeters:E=18,selectedWallId:w,onSelectWall:y}){var We,ft,gt;const M=Fe.useRef(null),N=Fe.useRef(null),k=Fe.useRef(null),D=Fe.useRef([]),ne=Fe.useRef(null),B=Fe.useRef(null),H=Fe.useRef(null),$=Fe.useRef(null),[P,C]=Fe.useState("orbit"),X=Fe.useRef(P);X.current=P;const[Q,j]=Fe.useState("stacked"),q=Fe.useRef(Q);q.current=Q;const re=Q==="exploded"?6.8:3.4,Z=Q==="active"?0:e*re,[U,I]=Fe.useState(null),[F,O]=Fe.useState(null),[A,Y]=Fe.useState(!1),xe=Fe.useRef({walls:a,wallSpecs:l,accessPoints:d,otherFloors:n,activeFloorIndex:e,activeFloorBaseY:Z,slabAttenuationDb:r,apCatalog:u,rfBand:p,widthMeters:S,heightMeters:E,onSelectWall:y}),z=q.current==="exploded"?6.8:3.4;xe.current={walls:a,wallSpecs:l,accessPoints:d,otherFloors:n,activeFloorIndex:e,activeFloorBaseY:Z,storyStepM:z,storyViewMode:Q,slabAttenuationDb:r,apCatalog:u,rfBand:p,widthMeters:S,heightMeters:E,onSelectWall:y};const K=Fe.useRef({theta:.45,phi:.85,radius:26,target:new de(0,0,0),fpPos:new de(-4.5,1.65,-3.5),fpTargetPos:null,fpYaw:-.75,fpPitch:-.05,isDragging:!1,isPanning:!1,lastX:0,lastY:0,pointerDownPos:{x:0,y:0},keys:new Set,lastStandingProbeTime:0}),ce=()=>{const He=k.current;if(!He)return;const G=K.current;if(X.current==="walk"){He.fov!==68&&(He.fov=68,He.updateProjectionMatrix()),He.position.copy(G.fpPos);const Ve=new de(-Math.sin(G.fpYaw)*Math.cos(G.fpPitch),Math.sin(G.fpPitch),-Math.cos(G.fpYaw)*Math.cos(G.fpPitch));He.lookAt(G.fpPos.x+Ve.x,G.fpPos.y+Ve.y,G.fpPos.z+Ve.z)}else{He.fov!==45&&(He.fov=45,He.updateProjectionMatrix());const Ve=G.target.x+G.radius*Math.sin(G.phi)*Math.sin(G.theta),Ke=G.target.y+G.radius*Math.cos(G.phi),xt=G.target.z+G.radius*Math.sin(G.phi)*Math.cos(G.theta);He.position.set(Ve,Math.max(2,Ke),xt),He.lookAt(G.target)}},le=()=>{if(X.current!=="walk")return;const He=K.current,G=xe.current,Ve=Math.max(0,Math.min(1e3,He.fpPos.x/G.widthMeters*1e3+500)),Ke=Math.max(0,Math.min(1e3,He.fpPos.z/G.heightMeters*1e3+500)),xt=Ed({normX:Ve,normY:Ke,walls:G.walls,wallSpecs:G.wallSpecs,accessPoints:G.accessPoints,otherFloors:G.otherFloors,currentFloorIndex:G.activeFloorIndex,currentElevationM:G.activeFloorIndex*3.4,slabAttenuationDb:G.slabAttenuationDb,apCatalog:G.apCatalog,band:G.rfBand,widthMeters:G.widthMeters,heightMeters:G.heightMeters});O(xt)},Se=He=>{const G=xe.current,Ve=(He.x-500)/1e3*G.widthMeters,Ke=(He.y-500)/1e3*G.heightMeters;K.current.fpTargetPos=new de(Ve,G.activeFloorBaseY+1.65,Ke),K.current.fpYaw=Math.atan2(Ve,Ke),K.current.fpPitch=-.04};Fe.useEffect(()=>{const He=K.current;He.target.y=Z,He.fpPos.y=Z+1.65,He.fpTargetPos&&(He.fpTargetPos.y=Z+1.65),ce(),P==="walk"&&le()},[Z,e,Q]),Fe.useEffect(()=>{if($.current&&($.current.visible=P==="walk"),P==="walk"){if(I(null),B.current&&(B.current.visible=!1),H.current)for(;H.current.children.length>0;){const Ve=H.current.children[0];H.current.remove(Ve),Ve.geometry&&Ve.geometry.dispose(),Ve.material&&Ve.material.dispose()}const He=xe.current,G=m.find(Ve=>Ve.roomType!=="core")||m[0];if(G&&!K.current.hasEnteredWalk){const Ve=(G.x-500)/1e3*He.widthMeters,Ke=(G.y-500)/1e3*He.heightMeters;K.current.fpPos.set(Ve,He.activeFloorBaseY+1.65,Ke),K.current.fpYaw=Math.atan2(Ve,Ke),K.current.fpPitch=-.04,K.current.hasEnteredWalk=!0}else K.current.fpPos.y=He.activeFloorBaseY+1.65;ce(),le()}else K.current.fpTargetPos=null,O(null),ce()},[P]),Fe.useEffect(()=>{P==="walk"&&le()},[a,l,d,p,S,E,P]),Fe.useEffect(()=>{const He=M.current;if(!He)return;const G=new $2;G.background=new Ut("#0b101b"),N.current=G;const Ve=new gi(45,He.clientWidth/Math.max(1,He.clientHeight),.1,200);k.current=Ve;const Ke=new X2({antialias:!0});Ke.setSize(He.clientWidth,He.clientHeight),Ke.setPixelRatio(Math.min(window.devicePixelRatio,2)),Ke.shadowMap.enabled=!1,Ke.domElement.style.display="block",He.innerHTML="",He.appendChild(Ke.domElement);const xt=new tE(16777215,.88);G.add(xt);const qe=new _g(16777215,.75);qe.position.set(16,28,18),qe.castShadow=!1,G.add(qe);const ae=new _g(9684477,.35);ae.position.set(-18,15,-14),G.add(ae);const Te=new iE(60,60,1976635,1976635);Te.position.y=-.04,G.add(Te);const R=new Yl(.25,.42,32);R.rotateX(-Math.PI/2);const b=new $s({color:3718648,side:Ai}),J=new yn(R,b);J.position.y=.08,J.visible=!1,G.add(J),B.current=J;const fe=new rs;fe.name="probeRaysGroup",G.add(fe),H.current=fe;const Ee=()=>{if(H.current)for(;H.current.children.length>0;){const be=H.current.children[0];H.current.remove(be),be.geometry&&be.geometry.dispose(),be.material&&be.material.dispose()}},he=new rs;he.name="floorPlanContent",G.add(he),ce();const Pe=new nE,Ce=new Ht,Ue=be=>{const _e=K.current;_e.isDragging=!0,_e.isPanning=be.button===2||be.shiftKey,_e.lastX=be.clientX,_e.lastY=be.clientY,_e.pointerDownPos={x:be.clientX,y:be.clientY}},lt=be=>{const _e=K.current,De=Ke.domElement.getBoundingClientRect(),bt=be.clientX>=De.left&&be.clientX<=De.right&&be.clientY>=De.top&&be.clientY<=De.bottom;if(_e.isDragging){I(null),B.current&&(B.current.visible=!1),Ee();const Ct=be.clientX-_e.lastX,ht=be.clientY-_e.lastY;if(_e.lastX=be.clientX,_e.lastY=be.clientY,X.current==="walk")_e.fpYaw+=Ct*.0045,_e.fpPitch=Math.max(-1.25,Math.min(1.25,_e.fpPitch+ht*.0045));else if(_e.isPanning){const tt=_e.radius*.0015;_e.target.x-=Ct*Math.cos(_e.theta)*tt,_e.target.z+=Ct*Math.sin(_e.theta)*tt,_e.target.z-=ht*Math.cos(_e.theta)*tt,_e.target.x-=ht*Math.sin(_e.theta)*tt}else _e.theta-=Ct*.007,_e.phi=Math.max(.18,Math.min(1.42,_e.phi-ht*.007));ce();return}if(X.current==="orbit"&&bt&&ne.current){Ce.x=(be.clientX-De.left)/De.width*2-1,Ce.y=-((be.clientY-De.top)/De.height)*2+1,Pe.setFromCamera(Ce,Ve);const Ct=Pe.intersectObject(ne.current,!1);if(Ct.length>0){const ht=Ct[0].point,tt=xe.current,Dt=Math.max(0,Math.min(1e3,ht.x/tt.widthMeters*1e3+500)),dn=Math.max(0,Math.min(1e3,ht.z/tt.heightMeters*1e3+500)),jt=Ed({normX:Dt,normY:dn,walls:tt.walls,wallSpecs:tt.wallSpecs,accessPoints:tt.accessPoints,otherFloors:tt.otherFloors,currentFloorIndex:tt.activeFloorIndex,currentElevationM:tt.activeFloorIndex*3.4,slabAttenuationDb:tt.slabAttenuationDb,apCatalog:tt.apCatalog,band:tt.rfBand,widthMeters:tt.widthMeters,heightMeters:tt.heightMeters});if(jt){if(B.current&&(B.current.position.set(ht.x,tt.activeFloorBaseY+.07,ht.z),B.current.material.color.set(jt.qualityColor),B.current.visible=!0),Ee(),H.current&&jt.servingCount>0){const Jt=new de(ht.x,tt.activeFloorBaseY+.08,ht.z);(jt.servingLinks||[]).forEach((Yt,en)=>{if(tt.storyViewMode==="active"&&Yt.fromOtherFloor)return;const Rn=(Yt.ap.x-500)/1e3*tt.widthMeters,Xt=(Yt.ap.y-500)/1e3*tt.heightMeters,qt=(tt.storyViewMode==="active"?0:Yt.floorIndex*(tt.storyStepM||3.4))+2.75,Sn=new li().setFromPoints([new de(Rn,qt,Xt),Jt]),tn=en===0,fn=new Gl({color:tn?new Ut(jt.qualityColor):new Ut(3718648),transparent:!0,opacity:tn?.95:.45}),hn=new a0(Sn,fn);H.current.add(hn)})}I({probe:jt,screenX:be.clientX,screenY:be.clientY});return}}}B.current&&(B.current.visible=!1),Ee(),I(null)},Re=be=>{var bt,Ct,ht;const _e=K.current;if(_e.isDragging=!1,Math.hypot(be.clientX-_e.pointerDownPos.x,be.clientY-_e.pointerDownPos.y)<5&&be.button===0){const tt=Ke.domElement.getBoundingClientRect();if(Ce.x=(be.clientX-tt.left)/tt.width*2-1,Ce.y=-((be.clientY-tt.top)/tt.height)*2+1,Pe.setFromCamera(Ce,Ve),X.current==="walk"&&ne.current){const dn=Pe.intersectObject(ne.current,!1);if(dn.length>0){const jt=dn[0].point;_e.fpTargetPos=new de(jt.x,xe.current.activeFloorBaseY+1.65,jt.z);return}}const Dt=Pe.intersectObjects(D.current,!1);Dt.length>0&&((bt=Dt[0].object.userData)!=null&&bt.wallId)&&((ht=(Ct=xe.current).onSelectWall)==null||ht.call(Ct,Dt[0].object.userData.wallId))}},Je=()=>{B.current&&(B.current.visible=!1),Ee(),I(null)},it=be=>{be.preventDefault();const _e=K.current;if(X.current==="walk"){const De=be.deltaY>0?-.9:.9;_e.fpTargetPos=null;const bt=xe.current,Ct=bt.widthMeters/2-.5,ht=bt.heightMeters/2-.5;_e.fpPos.x=Math.max(-Ct,Math.min(Ct,_e.fpPos.x-Math.sin(_e.fpYaw)*De)),_e.fpPos.z=Math.max(-ht,Math.min(ht,_e.fpPos.z-Math.cos(_e.fpYaw)*De)),ce(),le()}else _e.radius=Math.max(8,Math.min(65,_e.radius+be.deltaY*.02)),ce()},Xe=be=>{if(X.current!=="walk"||be.target&&["INPUT","TEXTAREA","SELECT"].includes(be.target.tagName))return;const _e=be.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(_e)&&(K.current.keys.add(_e),K.current.fpTargetPos=null)},Ne=be=>{K.current.keys.delete(be.key.toLowerCase())},ot=be=>be.preventDefault(),Ye=Ke.domElement;Ye.addEventListener("pointerdown",Ue),Ye.addEventListener("pointerleave",Je),window.addEventListener("pointermove",lt),window.addEventListener("pointerup",Re),window.addEventListener("keydown",Xe),window.addEventListener("keyup",Ne),Ye.addEventListener("wheel",it,{passive:!1}),Ye.addEventListener("contextmenu",ot);const Et=()=>{if(!He)return;const be=He.clientWidth,_e=He.clientHeight;be<=0||_e<=0||(Ve.aspect=be/_e,Ve.updateProjectionMatrix(),Ke.setSize(be,_e))};window.addEventListener("resize",Et);const te=typeof ResizeObserver<"u"?new ResizeObserver(()=>Et()):null;te&&te.observe(He);let Be,ve=performance.now();const we=be=>{Be=requestAnimationFrame(we);const _e=Math.min(.05,(be-ve)/1e3);if(ve=be,X.current==="walk"){const De=K.current,bt=xe.current,Ct=bt.widthMeters/2-.5,ht=bt.heightMeters/2-.5;let tt=!1;const Dt=4.2*_e,dn=-Math.sin(De.fpYaw),jt=-Math.cos(De.fpYaw),Jt=Math.cos(De.fpYaw),Yt=-Math.sin(De.fpYaw);(De.keys.has("w")||De.keys.has("arrowup"))&&(De.fpPos.x+=dn*Dt,De.fpPos.z+=jt*Dt,tt=!0),(De.keys.has("s")||De.keys.has("arrowdown"))&&(De.fpPos.x-=dn*Dt,De.fpPos.z-=jt*Dt,tt=!0),(De.keys.has("d")||De.keys.has("arrowright"))&&(De.fpPos.x+=Jt*Dt,De.fpPos.z+=Yt*Dt,tt=!0),(De.keys.has("a")||De.keys.has("arrowleft"))&&(De.fpPos.x-=Jt*Dt,De.fpPos.z-=Yt*Dt,tt=!0),De.fpTargetPos&&(De.fpPos.distanceTo(De.fpTargetPos)<.08?(De.fpPos.copy(De.fpTargetPos),De.fpTargetPos=null):De.fpPos.lerp(De.fpTargetPos,Math.min(1,_e*6)),tt=!0),tt&&(De.fpPos.x=Math.max(-Ct,Math.min(Ct,De.fpPos.x)),De.fpPos.z=Math.max(-ht,Math.min(ht,De.fpPos.z)),ce(),be-De.lastStandingProbeTime>80&&(De.lastStandingProbeTime=be,le()))}Ke.render(G,Ve)};return Be=requestAnimationFrame(we),()=>{cancelAnimationFrame(Be),Ye.removeEventListener("pointerdown",Ue),Ye.removeEventListener("pointerleave",Je),window.removeEventListener("pointermove",lt),window.removeEventListener("pointerup",Re),window.removeEventListener("keydown",Xe),window.removeEventListener("keyup",Ne),Ye.removeEventListener("wheel",it),Ye.removeEventListener("contextmenu",ot),window.removeEventListener("resize",Et),te&&te.disconnect(),Ke.dispose()}},[]),Fe.useEffect(()=>{const He=N.current;if(!He)return;const G=He.getObjectByName("floorPlanContent");if(!G)return;for(;G.children.length>0;){const qe=G.children[0];G.remove(qe)}D.current=[],ne.current=null,$.current=null;const Ve=new Map(l.map(qe=>[qe.specId,qe])),Ke=new Q2,xt=s&&s.length>0?s:[{id:"floor_0",name:"Floor 1",walls:a,accessPoints:d,rooms:m,floorPlanDataUrl:v,heatmapDataUrl:g,widthMeters:S,heightMeters:E}];xt.forEach((qe,ae)=>{const Te=ae===e;if(Q==="active"&&!Te)return;const R=qe.widthMeters||S,b=qe.heightMeters||E,J=Te?a:qe.walls||[],fe=Te?d:qe.accessPoints||[],Ee=Te?v:qe.floorPlanDataUrl,he=Te?g:qe.heatmapDataUrl,Pe=Q==="active"?0:ae*re,Ce=new rs;if(Ce.position.y=Pe,G.add(Ce),xt.length>1){const Xe=new Lr(R+.2,.14,b+.2),Ne=new Gs({color:Te?3359061:1976635,roughness:.8,transparent:!Te&&Q==="stacked",opacity:!Te&&Q==="stacked"?.55:.95}),ot=new yn(Xe,Ne);ot.position.y=-.08,Ce.add(ot)}const Ue=new ss(R,b);Ue.rotateX(-Math.PI/2);const lt=new Gs({color:16317180,roughness:.85,metalness:.05,transparent:!Te&&Q==="stacked",opacity:!Te&&Q==="stacked"?.72:1});Ee&&Ke.load(Ee,Xe=>{Xe.colorSpace=Jn,lt.map=Xe,lt.needsUpdate=!0});const Re=new yn(Ue,lt);if(Re.receiveShadow=!1,Ce.add(Re),Te&&(ne.current=Re),Te){const Xe=new ss(R,b);Xe.rotateX(Math.PI/2);const Ne=new Gs({color:1976635,roughness:.9,transparent:!0,opacity:.55,side:tr}),ot=new yn(Xe,Ne);ot.position.y=3.22,ot.visible=X.current==="walk",Ce.add(ot),$.current=ot}if(_&&he){const Xe=new ss(R,b);Xe.rotateX(-Math.PI/2);const Ne=new $s({transparent:!0,opacity:Te?.82:.65,depthWrite:!1});Ke.load(he,Ye=>{Ye.colorSpace=Jn,Ne.map=Ye,Ne.needsUpdate=!0});const ot=new yn(Xe,Ne);ot.position.y=.03,Ce.add(ot)}const Je=Xe=>(Xe-500)/1e3*R,it=Xe=>(Xe-500)/1e3*b;J.forEach(Xe=>{const Ne=Ve.get(Xe.specId)||l[0],ot=(Ne==null?void 0:Ne.thicknessM)||.15,Ye=(Ne==null?void 0:Ne.heightM)||3,Et=Te&&Xe.id===w,te=Te&&(Xe.confidence??1)<.75,Be=Je(Xe.x1),ve=it(Xe.y1),we=Je(Xe.x2),be=it(Xe.y2),_e=Math.hypot(we-Be,be-ve);if(_e<.05)return;const De=Math.atan2(be-ve,we-Be),bt=(Be+we)/2,Ct=(ve+be)/2,ht=Et?"#facc15":te?"#f97316":(Ne==null?void 0:Ne.color)||"#64748b",tt=Et?.98:(Ne==null?void 0:Ne.opacity3D)??.92,Dt=!Te&&Q==="stacked"?tt*.45:tt,dn=new Gs({color:new Ut(ht),roughness:Dt<.6?.15:.55,metalness:Dt<.6?.2:.1,transparent:Dt<.99,opacity:Dt}),jt=(gn,qt,Sn,tn)=>{if(gn<=.05)return;const fn=new Lr(gn,qt,ot),hn=new yn(fn,dn);hn.castShadow=!1,hn.receiveShadow=!1;const Ft=Math.cos(De)*Sn,L=Math.sin(De)*Sn;hn.position.set(bt+Ft,tn,Ct+L),hn.rotation.y=-De,hn.userData={wallId:Xe.id,floorIndex:ae};const se=new Y2(fn),ye=new Gl({color:Et?16707722:988970,transparent:!0,opacity:Et?1:Te?.45:.2}),ge=new l0(se,ye);hn.add(ge),Ce.add(hn),Te&&D.current.push(hn)},Jt=1.05,Yt=Math.min(2.15,Ye*.72),en=1.35,Rn=.95,Xt=Math.min(2.2,Ye*.75);if(Xe.hasDoor&&_e>Jt+.4){const gn=Math.max(.2,Math.min(.8,Xe.doorPos??.5)),qt=(gn-.5)*_e,Sn=Math.max(.1,_e*gn-Jt/2),tn=Math.max(.1,_e*(1-gn)-Jt/2);jt(Sn,Ye,-_e/2+Sn/2,Ye/2),jt(tn,Ye,_e/2-tn/2,Ye/2);const fn=Ye-Yt;fn>.1&&jt(Jt,fn,qt,Yt+fn/2)}else if(Xe.hasWindow&&_e>en+.4){const gn=Math.max(.2,Math.min(.8,Xe.windowPos??.5)),qt=(gn-.5)*_e,Sn=Math.max(.1,_e*gn-en/2),tn=Math.max(.1,_e*(1-gn)-en/2);jt(Sn,Ye,-_e/2+Sn/2,Ye/2),jt(tn,Ye,_e/2-tn/2,Ye/2),jt(en,Rn,qt,Rn/2);const fn=Ye-Xt;fn>.1&&jt(en,fn,qt,Xt+fn/2);const hn=Math.max(.2,Xt-Rn),Ft=new Lr(en,hn,Math.min(.05,ot)),L=new Gs({color:3718648,transparent:!0,opacity:.36,roughness:.1,metalness:.25}),se=new yn(Ft,L);se.position.set(bt+Math.cos(De)*qt,Rn+hn/2,Ct+Math.sin(De)*qt),se.rotation.y=-De,Ce.add(se)}else jt(_e,Ye,0,Ye/2)}),fe.forEach(Xe=>{const Ne=Je(Xe.x),ot=it(Xe.y),Ye=2.75,Et=new $l(.32,.38,.14,24),te=new Gs({color:Te?1096065:3718648,emissive:Te?366185:165063,emissiveIntensity:.7,roughness:.2}),Be=new yn(Et,te);Be.position.set(Ne,Ye,ot),Ce.add(Be);const ve=new $l(.03,.03,Ye,8),we=new $s({color:Te?3462041:3718648,transparent:!0,opacity:Te?.5:.25}),be=new yn(ve,we);be.position.set(Ne,Ye/2,ot),Ce.add(be);const _e=new Yl(.45,.62,32);_e.rotateX(-Math.PI/2);const De=new $s({color:Te?1096065:3718648,side:Ai}),bt=new yn(_e,De);bt.position.set(Ne,.06,ot),Ce.add(bt)})})},[s,e,Q,re,a,l,d,m,v,g,_,S,E,w]);const Ae=[{id:"stacked",label:`Stacked (${(s==null?void 0:s.length)||1}F)`,Icon:mf},{id:"exploded",label:"Exploded",Icon:Lv},{id:"active",label:`Floor ${e+1} Only`,Icon:Pv}];return f.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",background:"#0b101b"},children:[f.jsx("div",{ref:M,style:{width:"100%",height:"100%",cursor:P==="walk"?"grab":"crosshair"}}),f.jsxs("div",{style:{position:"absolute",top:12,right:12,zIndex:20,display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6},children:[f.jsxs("div",{className:"canvas-glass-pill",children:[f.jsxs("button",{type:"button",onClick:()=>C("orbit"),className:`canvas-mode-btn ${P==="orbit"?"active-sky":""}`,title:"Bird's-Eye Orbit Overview",children:[f.jsx(Sv,{size:13,strokeWidth:2.1}),f.jsx("span",{children:"Orbit"})]}),f.jsxs("button",{type:"button",onClick:()=>C("walk"),className:`canvas-mode-btn ${P==="walk"?"active-emerald":""}`,title:"First-Person 360° Walk-Through",children:[f.jsx(hv,{size:13,strokeWidth:2.1}),f.jsx("span",{children:"Inside Room 360°"})]})]}),s&&s.length>1&&f.jsx("div",{className:"canvas-glass-pill",children:Ae.map(({id:He,label:G,Icon:Ve})=>f.jsxs("button",{type:"button",onClick:()=>j(He),className:`canvas-mode-btn compact ${Q===He?"active-indigo":""}`,children:[f.jsx(Ve,{size:12,strokeWidth:2.1}),f.jsx("span",{children:G})]},He))})]}),P==="walk"&&m&&m.length>0&&f.jsx("div",{style:{position:"absolute",top:12,left:12,right:268,zIndex:20,display:"flex",flexWrap:"wrap",gap:5,pointerEvents:"auto"},children:m.map((He,G)=>f.jsxs("button",{type:"button",onClick:()=>Se(He),className:"canvas-room-chip",title:`Teleport inside ${He.name}`,children:[f.jsx(xv,{size:11.5,strokeWidth:2.2,color:"#38bdf8"}),f.jsx("span",{children:He.name})]},G))}),P==="walk"&&F&&f.jsxs("div",{style:{position:"absolute",bottom:44,right:12,zIndex:20,background:"rgba(15, 23, 42, 0.92)",backdropFilter:"blur(10px)",border:"1px solid rgba(148, 163, 184, 0.2)",borderTop:`2.5px solid ${F.qualityColor}`,borderRadius:10,padding:"9px 12px",color:"#f8fafc",fontSize:11,fontVariantNumeric:"tabular-nums",minWidth:224,boxShadow:"0 12px 28px rgba(0, 0, 0, 0.45)",pointerEvents:"none"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,fontSize:9.5,color:"#94a3b8",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em"},children:[f.jsx(gf,{size:11,strokeWidth:2.2}),f.jsx("span",{children:"Live Standing Signal"})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginTop:4},children:[f.jsxs("strong",{style:{fontSize:17,fontWeight:700,color:F.qualityColor,letterSpacing:"-0.02em"},children:[F.rssiDbm," dBm"]}),f.jsx("span",{style:{background:F.qualityColor,color:"#0b101b",padding:"2px 8px",borderRadius:999,fontWeight:700,fontSize:10,letterSpacing:"0.02em"},children:F.qualityLabel})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:5,marginTop:6,paddingTop:6,borderTop:"1px solid rgba(148, 163, 184, 0.14)",color:F.servingCount===0?"#f87171":"#38bdf8",fontWeight:600,fontSize:11},children:[f.jsx(Zo,{size:11.5,strokeWidth:2.2}),F.servingCount===0?f.jsx("span",{children:"No Serving AP (< -75 dBm)"}):f.jsxs(f.Fragment,{children:[f.jsx("span",{children:(We=F.servingAp)==null?void 0:We.name}),f.jsx("span",{style:{color:"#64748b"},children:"·"}),f.jsx("span",{style:{color:"#cbd5e1",fontWeight:500},children:(ft=F.skuProfile)==null?void 0:ft.sku}),((gt=F.secondaryLinks)==null?void 0:gt.length)>0&&f.jsxs("span",{style:{color:"#34d399",fontSize:10,marginLeft:"auto"},children:["(+",F.secondaryLinks.length," backup)"]})]})]}),f.jsxs("div",{style:{color:"#94a3b8",fontSize:10.5,marginTop:3},children:["PHY"," ",f.jsx("strong",{style:{color:"#e2e8f0",fontWeight:600},children:F.servingCount===0?"0 Mbps":`~${F.estimatedPhyMbps} Mbps`}),f.jsx("span",{style:{margin:"0 5px",opacity:.5},children:"·"}),"Dist ",f.jsxs("strong",{style:{color:"#e2e8f0",fontWeight:600},children:[F.distance3dMeters,"m"]})]})]}),P==="orbit"&&U&&f.jsx(Rg,{probe:U.probe,screenX:U.screenX,screenY:U.screenY}),f.jsxs("div",{className:`canvas-help-anchor ${A?"open":""}`,children:[f.jsx("button",{type:"button",onClick:()=>Y(He=>!He),onBlur:()=>Y(!1),className:`canvas-help-btn ${A?"active":""}`,title:"3D Viewport Controls","aria-label":"3D Viewport Controls",children:f.jsx(bg,{size:15})}),f.jsxs("div",{className:"canvas-help-popover",children:[f.jsx("div",{style:{fontWeight:600,color:"#f8fafc",marginBottom:2},children:P==="walk"?"360° Walk Controls":"3D Orbit Controls"}),P==="walk"?f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Look around 360°"}),f.jsx("span",{className:"canvas-help-key",children:"Drag"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Move / step"}),f.jsx("span",{className:"canvas-help-key",children:"WASD / Scroll"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Glide to point"}),f.jsx("span",{className:"canvas-help-key",children:"Click Floor"})]})]}):f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Orbit camera"}),f.jsx("span",{className:"canvas-help-key",children:"Left-Drag"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Pan camera"}),f.jsx("span",{className:"canvas-help-key",children:"Right-Drag"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Live RF probe"}),f.jsx("span",{className:"canvas-help-key",children:"Hover Floor"})]}),f.jsxs("div",{className:"canvas-help-row",children:[f.jsx("span",{children:"Inspect wall"}),f.jsx("span",{className:"canvas-help-key",children:"Click Wall"})]})]})]})]})]})}function sE({report:s,rfBand:e,currentApCount:n,onApplyPlan:r,onClose:a}){const[l,d]=Fe.useState(null),[u,p]=Fe.useState(!1);if(Fe.useEffect(()=>{if(!s)return;const y=M=>{M.key==="Escape"&&(a==null||a())};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[s,a]),!s)return null;const{floorAreaSqM:m,currentStats:v,minRequiredCount:g,extraNeeded:_,diagnostics:S=[],plans:E=[]}=s,w=[{label:"Good Coverage",value:`${v.goodPercent}%`,target:"Target: ≥ 98% (≥ -65 dBm)",valueColor:v.goodPercent>=95?"#34d399":"#fbbf24",icon:Rv,iconColor:v.goodPercent>=95?"#34d399":"#fbbf24"},{label:"Worst Indoor Spot",value:`${v.minRssiDbm} dBm`,target:"Target: ≥ -60 dBm",valueColor:v.minRssiDbm>=-62?"#34d399":"#f87171",icon:Zo,iconColor:v.minRssiDbm>=-62?"#34d399":"#f87171"},{label:"Avg Floor PHY Speed",value:`~${v.avgPhyMbps} Mbps`,target:`Multi-stream ${e} rate`,valueColor:"#38bdf8",icon:mv,iconColor:"#38bdf8"},{label:"AP Count Assessment",value:`${n} / ${g} APs`,target:_>0?`Need +${_} more AP${_>1?"s":""}`:"Hardware count sufficient",valueColor:n>=g?"#34d399":"#fb923c",icon:dv,iconColor:n>=g?"#34d399":"#fb923c"}];return f.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"Enterprise RF Coverage & Speed Advisor",style:{position:"fixed",inset:0,background:"rgba(7, 11, 20, 0.80)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e4,padding:20},onClick:a,children:f.jsxs("div",{style:{width:"100%",maxWidth:860,maxHeight:"90vh",background:"#0f172a",border:"1px solid rgba(148, 163, 184, 0.18)",borderRadius:16,boxShadow:"0 24px 64px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.04)",color:"#f8fafc",display:"flex",flexDirection:"column",overflow:"hidden"},onClick:y=>y.stopPropagation(),children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,padding:"18px 22px",background:"rgba(17, 24, 39, 0.72)",borderBottom:"1px solid rgba(148, 163, 184, 0.14)",flexShrink:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,minWidth:0},children:[f.jsx("div",{style:{width:38,height:38,borderRadius:10,background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.24)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:f.jsx(gf,{size:18,color:"#38bdf8"})}),f.jsxs("div",{style:{minWidth:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:10},children:[f.jsx("h2",{style:{margin:0,fontSize:16,fontWeight:700,letterSpacing:"-0.015em",color:"#f8fafc"},children:"Enterprise RF Coverage & Speed Advisor"}),f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5,background:_>0?"rgba(239, 68, 68, 0.14)":"rgba(16, 185, 129, 0.14)",border:_>0?"1px solid rgba(239, 68, 68, 0.30)":"1px solid rgba(16, 185, 129, 0.30)",color:_>0?"#fca5a5":"#6ee7b7",fontSize:11,fontWeight:600,padding:"3px 9px",borderRadius:999,fontVariantNumeric:"tabular-nums"},children:[_>0?f.jsx(Vl,{size:12}):f.jsx(Sd,{size:12}),_>0?`Action Needed: Add +${_} AP${_>1?"s":""}`:`${g} AP${g===1?"":"s"} Sufficient`]})]}),f.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginTop:4,fontVariantNumeric:"tabular-nums",display:"flex",flexWrap:"wrap",alignItems:"center",gap:6},children:[f.jsxs("span",{children:["Floor Area: ",f.jsxs("strong",{style:{color:"#cbd5e1",fontWeight:600},children:[m," m²"]})]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:["Band: ",f.jsx("strong",{style:{color:"#cbd5e1",fontWeight:600},children:e})]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:["Placed:"," ",f.jsxs("strong",{style:{color:"#cbd5e1",fontWeight:600},children:[n," AP",n===1?"":"s"]})]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:["Recommended Min:"," ",f.jsxs("strong",{style:{color:"#34d399",fontWeight:600},children:[g," AP",g===1?"":"s"]})]})]})]})]}),f.jsx("button",{type:"button",onClick:a,onMouseEnter:()=>p(!0),onMouseLeave:()=>p(!1),"aria-label":"Close RF Advisor",title:"Close (Esc)",style:{width:34,height:34,borderRadius:8,background:u?"rgba(51, 65, 85, 0.85)":"rgba(30, 41, 59, 0.65)",border:"1px solid rgba(148, 163, 184, 0.18)",color:u?"#f8fafc":"#94a3b8",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"background 140ms ease, color 140ms ease",flexShrink:0},children:f.jsx(Cr,{size:16})})]}),f.jsxs("div",{style:{padding:"20px 22px 22px",overflowY:"auto",display:"flex",flexDirection:"column",gap:22},children:[f.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:12},children:w.map(y=>{const M=y.icon;return f.jsxs("div",{style:lE,children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[f.jsx("span",{style:{fontSize:11.5,fontWeight:500,color:"#94a3b8"},children:y.label}),f.jsx(M,{size:14,color:y.iconColor,style:{opacity:.85,flexShrink:0}})]}),f.jsx("div",{style:{fontSize:21,fontWeight:700,letterSpacing:"-0.02em",color:y.valueColor,fontVariantNumeric:"tabular-nums",lineHeight:1.2},children:y.value}),f.jsx("div",{style:{fontSize:11,color:"#64748b",fontVariantNumeric:"tabular-nums"},children:y.target})]},y.label)})}),f.jsxs("div",{children:[f.jsxs("div",{style:Eg,children:[f.jsx(pf,{size:13,color:"#94a3b8"}),f.jsx("span",{children:"Root-Cause Diagnosis"}),S.length>0&&f.jsx("span",{style:{fontSize:10.5,fontWeight:600,color:"#94a3b8",background:"rgba(148, 163, 184, 0.12)",padding:"1px 7px",borderRadius:999,fontVariantNumeric:"tabular-nums"},children:S.length})]}),S.length===0?f.jsxs("div",{style:{background:"#111827",border:"1px solid rgba(16, 185, 129, 0.24)",borderRadius:10,padding:"13px 15px",display:"flex",alignItems:"center",gap:10,fontSize:12.5,color:"#cbd5e1"},children:[f.jsx(Sd,{size:16,color:"#34d399"}),f.jsx("span",{children:"Current AP placement and radio headroom meet enterprise coverage targets across this floor."})]}):f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:10},children:S.map((y,M)=>{const N=oE(y.severity),k=N.icon;return f.jsxs("div",{style:{background:"#111827",border:"1px solid rgba(148, 163, 184, 0.16)",borderLeft:`3px solid ${N.accent}`,borderRadius:10,padding:"12px 14px",display:"flex",alignItems:"flex-start",gap:12},children:[f.jsx("div",{style:{width:26,height:26,borderRadius:7,background:N.softBg,border:`1px solid ${N.softBorder}`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1},children:f.jsx(k,{size:14,color:N.iconColor})}),f.jsxs("div",{style:{flex:1,minWidth:0},children:[f.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#f1f5f9",marginBottom:3,lineHeight:1.35},children:y.title}),f.jsx("div",{style:{fontSize:12.5,color:"#94a3b8",lineHeight:1.5},children:y.detail})]})]},M)})})]}),f.jsxs("div",{children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10},children:[f.jsxs("div",{style:{...Eg,marginBottom:0},children:[f.jsx(Ll,{size:13,color:"#38bdf8"}),f.jsx("span",{children:"Recommended Plans"})]}),f.jsx("span",{style:{fontSize:11.5,color:"#64748b"},children:"Apply directly to active floor plan"})]}),f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:E.map(y=>{const M=aE(y.badgeColor),N=l===y.id,k=y.id==="recommended_coverage";return f.jsxs("div",{onMouseEnter:()=>d(y.id),onMouseLeave:()=>d(null),style:{background:N?"rgba(21, 31, 49, 0.96)":"#111827",border:`1px solid ${N||k?M.cardBorder:"rgba(148, 163, 184, 0.16)"}`,borderRadius:12,padding:"16px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",gap:18,flexWrap:"wrap",transition:"border-color 150ms ease, background 150ms ease"},children:[f.jsxs("div",{style:{flex:1,minWidth:260},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:8,marginBottom:6},children:[f.jsx("span",{style:{background:M.badgeBg,border:`1px solid ${M.badgeBorder}`,color:M.badgeText,fontSize:11,fontWeight:600,padding:"2px 9px",borderRadius:999,whiteSpace:"nowrap"},children:y.badge}),f.jsx("strong",{style:{fontSize:14,fontWeight:700,color:"#f8fafc",letterSpacing:"-0.01em"},children:y.title})]}),f.jsx("div",{style:{fontSize:12.5,color:"#cbd5e1",lineHeight:1.45},children:y.summary}),f.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginTop:5,lineHeight:1.45},children:[f.jsx("strong",{style:{color:"#cbd5e1",fontWeight:600},children:"Why:"})," ",y.why]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,flexShrink:0},children:[f.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.78)",border:"1px solid rgba(148, 163, 184, 0.14)",borderRadius:10,padding:"8px 12px",minWidth:174,fontSize:11.5,lineHeight:1.65,fontVariantNumeric:"tabular-nums"},children:[f.jsxs("div",{style:xd,children:[f.jsx("span",{style:{color:"#94a3b8"},children:"Good Coverage"}),f.jsxs("strong",{style:{color:"#34d399",fontWeight:700},children:[y.stats.goodPercent,"%"]})]}),f.jsxs("div",{style:xd,children:[f.jsx("span",{style:{color:"#94a3b8"},children:"Worst Spot"}),f.jsxs("strong",{style:{color:"#38bdf8",fontWeight:700},children:[y.stats.minRssiDbm," dBm"]})]}),f.jsxs("div",{style:xd,children:[f.jsx("span",{style:{color:"#94a3b8"},children:"Avg Speed"}),f.jsxs("strong",{style:{color:"#fbbf24",fontWeight:700},children:["~",y.stats.avgPhyMbps," Mbps"]})]})]}),f.jsxs("button",{type:"button",onClick:()=>r(y),style:{background:N?M.btnHover:M.btnBg,color:"#ffffff",border:`1px solid ${M.btnBorder}`,padding:"10px 15px",borderRadius:9,fontSize:12.5,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",display:"inline-flex",alignItems:"center",gap:6,boxShadow:"0 2px 8px rgba(0, 0, 0, 0.25)",transition:"background 140ms ease, transform 120ms ease"},children:[f.jsx("span",{children:"Apply Plan"}),f.jsx(sv,{size:14})]})]})]},y.id)})})]})]})]})})}function oE(s){return s==="critical"?{accent:"rgba(239, 68, 68, 0.78)",iconColor:"#f87171",softBg:"rgba(239, 68, 68, 0.12)",softBorder:"rgba(239, 68, 68, 0.24)",icon:pf}:s==="warning"?{accent:"rgba(245, 158, 11, 0.78)",iconColor:"#fbbf24",softBg:"rgba(245, 158, 11, 0.12)",softBorder:"rgba(245, 158, 11, 0.24)",icon:Vl}:{accent:"rgba(56, 189, 248, 0.72)",iconColor:"#38bdf8",softBg:"rgba(56, 189, 248, 0.12)",softBorder:"rgba(56, 189, 248, 0.24)",icon:Tg}}function aE(s){const e=(s||"").toLowerCase();return e==="#10b981"?{badgeBg:"rgba(16, 185, 129, 0.14)",badgeBorder:"rgba(16, 185, 129, 0.30)",badgeText:"#6ee7b7",cardBorder:"rgba(16, 185, 129, 0.34)",btnBg:"#059669",btnHover:"#10b981",btnBorder:"rgba(52, 211, 153, 0.35)"}:e==="#a855f7"?{badgeBg:"rgba(168, 85, 247, 0.14)",badgeBorder:"rgba(168, 85, 247, 0.30)",badgeText:"#d8b4fe",cardBorder:"rgba(168, 85, 247, 0.34)",btnBg:"#7c3aed",btnHover:"#8b5cf6",btnBorder:"rgba(192, 132, 252, 0.35)"}:{badgeBg:"rgba(56, 189, 248, 0.14)",badgeBorder:"rgba(56, 189, 248, 0.30)",badgeText:"#7dd3fc",cardBorder:"rgba(56, 189, 248, 0.34)",btnBg:"#0284c7",btnHover:"#0ea5e9",btnBorder:"rgba(56, 189, 248, 0.35)"}}const lE={background:"#111827",border:"1px solid rgba(148, 163, 184, 0.16)",borderRadius:12,padding:"13px 15px",display:"flex",flexDirection:"column",gap:6},Eg={display:"flex",alignItems:"center",gap:7,fontSize:11,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.06em",color:"#94a3b8",marginBottom:10},xd={display:"flex",alignItems:"center",justifyContent:"space-between",gap:12};function cE({sheetDataUrl:s,sheetFileName:e,onConfirmCrops:n,onUseWholeImage:r,onClose:a}){const l=Fe.useRef(null),[d,u]=Fe.useState([]),[p,m]=Fe.useState(null),[v,g]=Fe.useState(null),[_,S]=Fe.useState(null),[E,w]=Fe.useState(null);Fe.useEffect(()=>{const j=q=>{q.key==="Escape"&&!v&&(a==null||a())};return window.addEventListener("keydown",j),()=>window.removeEventListener("keydown",j)},[v,a]);const y=j=>{const q=l.current;if(!q)return{x:0,y:0};const re=q.getBoundingClientRect(),Z=Math.max(0,Math.min(1,(j.clientX-re.left)/re.width)),U=Math.max(0,Math.min(1,(j.clientY-re.top)/re.height));return{x:Z,y:U}},M=j=>{if(j.button!==0)return;const q=y(j);m(null),g({type:"draw",startPt:q}),S({x1:q.x,y1:q.y,x2:q.x,y2:q.y})},N=(j,q)=>{if(j.stopPropagation(),j.button!==0)return;const re=y(j);m(q.id),g({type:"move",boxId:q.id,startPt:re,origBox:{...q}})},k=(j,q,re)=>{if(j.stopPropagation(),j.button!==0)return;const Z=y(j);m(q.id),g({type:"resize",boxId:q.id,handle:re,startPt:Z,origBox:{...q}})},D=j=>{if(!v)return;const q=y(j);if(v.type==="draw"){S(F=>F?{...F,x2:q.x,y2:q.y}:null);return}const re=q.x-v.startPt.x,Z=q.y-v.startPt.y,U=v.origBox,I=.04;if(v.type==="move"){const F=Math.max(0,Math.min(1-U.w,U.x+re)),O=Math.max(0,Math.min(1-U.h,U.y+Z));u(A=>A.map(Y=>Y.id===v.boxId?{...Y,x:F,y:O}:Y));return}if(v.type==="resize"){const F=v.handle;let O=U.x,A=U.y,Y=U.x+U.w,xe=U.y+U.h;F.includes("w")&&(O=Math.max(0,Math.min(Y-I,U.x+re))),F.includes("e")&&(Y=Math.min(1,Math.max(O+I,U.x+U.w+re))),F.includes("n")&&(A=Math.max(0,Math.min(xe-I,U.y+Z))),F.includes("s")&&(xe=Math.min(1,Math.max(A+I,U.y+U.h+Z))),u(z=>z.map(K=>K.id===v.boxId?{...K,x:O,y:A,w:Y-O,h:xe-A}:K))}},ne=()=>{if((v==null?void 0:v.type)==="draw"&&_){const j=Math.min(_.x1,_.x2),q=Math.min(_.y1,_.y2),re=Math.abs(_.x2-_.x1),Z=Math.abs(_.y2-_.y1);if(re>=.04&&Z>=.04){const U=`crop_${Date.now()}`;u(I=>[...I,{id:U,name:I.length===0?"Ground Floor":`Floor ${I.length+1}`,x:j,y:q,w:re,h:Z,repeatCount:1}]),m(U)}}S(null),g(null)},B=()=>{const q=d.length%4*.06,re=`crop_${Date.now()}`;u(Z=>[...Z,{id:re,name:Z.length===0?"Ground Floor":`Floor ${Z.length+1}`,x:Math.min(.65,.08+q),y:Math.min(.55,.08+q),w:.26,h:.36,repeatCount:1}]),m(re)},H=(j,q)=>{const re=j+q;re<0||re>=d.length||u(Z=>{const U=[...Z],[I]=U.splice(j,1);return U.splice(re,0,I),U})},$=(j,q)=>{u(re=>re.map(Z=>Z.id===j?{...Z,...q}:Z))},P=j=>{u(q=>q.filter(re=>re.id!==j)),p===j&&m(null)},C=d.reduce((j,q)=>j+(q.repeatCount||1),0),X=async()=>{if(d.length===0)return;const j=new Image;j.src=s,await new Promise(Z=>{j.onload=Z});const q=[];let re=1;d.forEach(Z=>{const U=Math.round(Z.x*j.naturalWidth),I=Math.round(Z.y*j.naturalHeight),F=Math.max(20,Math.round(Z.w*j.naturalWidth)),O=Math.max(20,Math.round(Z.h*j.naturalHeight)),A=document.createElement("canvas");A.width=F,A.height=O;const Y=A.getContext("2d");Y.fillStyle="#ffffff",Y.fillRect(0,0,F,O),Y.drawImage(j,U,I,F,O,0,0,F,O);const xe=A.toDataURL("image/png"),z=Math.max(1,Math.min(10,Z.repeatCount||1));for(let K=0;K<z;K++)q.push({name:z>1?`Floor ${re} (${Z.name})`:`Floor ${re}: ${Z.name}`,dataUrl:xe}),re++}),n(q)},Q=[{id:"nw",style:{top:-5,left:-5,cursor:"nwse-resize"}},{id:"n",style:{top:-5,left:"50%",transform:"translateX(-50%)",cursor:"ns-resize"}},{id:"ne",style:{top:-5,right:-5,cursor:"nesw-resize"}},{id:"e",style:{top:"50%",right:-5,transform:"translateY(-50%)",cursor:"ew-resize"}},{id:"se",style:{bottom:-5,right:-5,cursor:"nwse-resize"}},{id:"s",style:{bottom:-5,left:"50%",transform:"translateX(-50%)",cursor:"ns-resize"}},{id:"sw",style:{bottom:-5,left:-5,cursor:"nesw-resize"}},{id:"w",style:{top:"50%",left:-5,transform:"translateY(-50%)",cursor:"ew-resize"}}];return f.jsx("div",{role:"dialog","aria-modal":"true","aria-label":"Multi-Floor Blueprint Cropper",style:{position:"fixed",inset:0,background:"rgba(7, 11, 20, 0.86)",backdropFilter:"blur(8px)",WebkitBackdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:10001,padding:18},onPointerMove:D,onPointerUp:ne,children:f.jsxs("div",{style:{width:"100%",maxWidth:1240,height:"92vh",background:"#0f172a",border:"1px solid rgba(148, 163, 184, 0.18)",borderRadius:16,color:"#f8fafc",display:"flex",flexDirection:"column",overflow:"hidden",boxShadow:"0 24px 64px rgba(0, 0, 0, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.04)"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,padding:"14px 20px",background:"rgba(17, 24, 39, 0.78)",borderBottom:"1px solid rgba(148, 163, 184, 0.14)",flexShrink:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,minWidth:0},children:[f.jsx("div",{style:{width:36,height:36,borderRadius:10,background:"rgba(16, 185, 129, 0.12)",border:"1px solid rgba(16, 185, 129, 0.25)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:f.jsx(fm,{size:17,color:"#34d399"})}),f.jsxs("div",{style:{minWidth:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",flexWrap:"wrap",gap:8},children:[f.jsx("h2",{style:{margin:0,fontSize:15.5,fontWeight:700,letterSpacing:"-0.015em",color:"#f8fafc"},children:"Multi-Floor Blueprint Cropper"}),e&&f.jsx("span",{title:e,style:{fontSize:11,fontWeight:500,color:"#cbd5e1",background:"rgba(30, 41, 59, 0.75)",border:"1px solid rgba(148, 163, 184, 0.16)",borderRadius:6,padding:"2px 8px",maxWidth:260,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:e})]}),f.jsxs("div",{style:{fontSize:12,color:"#94a3b8",marginTop:3,display:"flex",alignItems:"center",flexWrap:"wrap",gap:6},children:[f.jsxs("span",{children:[f.jsx("strong",{style:{color:"#cbd5e1",fontWeight:600},children:"Drag"})," to draw floor boxes"]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:[f.jsx("strong",{style:{color:"#cbd5e1",fontWeight:600},children:"Resize"})," via edges & corners"]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:[f.jsx("strong",{style:{color:"#cbd5e1",fontWeight:600},children:"Stack"})," bottom-to-top (Level 1 = Ground)"]})]})]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[f.jsxs("button",{type:"button",onClick:B,onMouseEnter:()=>w("add"),onMouseLeave:()=>w(null),style:{background:E==="add"?"rgba(16, 185, 129, 0.22)":"rgba(16, 185, 129, 0.12)",border:"1px solid rgba(16, 185, 129, 0.32)",color:"#6ee7b7",padding:"7px 11px",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,transition:"background 140ms ease"},children:[f.jsx(Ws,{size:14}),f.jsx("span",{children:"Add Floor Box"})]}),f.jsxs("button",{type:"button",onClick:r,onMouseEnter:()=>w("whole"),onMouseLeave:()=>w(null),style:{background:E==="whole"?"rgba(51, 65, 85, 0.85)":"rgba(30, 41, 59, 0.72)",border:"1px solid rgba(148, 163, 184, 0.20)",color:"#e2e8f0",padding:"7px 11px",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,transition:"background 140ms ease"},children:[f.jsx(yv,{size:13,color:"#94a3b8"}),f.jsx("span",{children:"Use Whole Image"})]}),f.jsx("button",{type:"button",onClick:a,onMouseEnter:()=>w("close"),onMouseLeave:()=>w(null),"aria-label":"Close Blueprint Cropper",title:"Cancel (Esc)",style:{width:32,height:32,borderRadius:8,background:E==="close"?"rgba(51, 65, 85, 0.85)":"rgba(30, 41, 59, 0.60)",border:"1px solid rgba(148, 163, 184, 0.18)",color:E==="close"?"#f8fafc":"#94a3b8",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"background 140ms ease, color 140ms ease"},children:f.jsx(Cr,{size:16})})]})]}),f.jsxs("div",{style:{display:"flex",flex:1,minHeight:0,gap:16,padding:"16px 20px",overflow:"hidden"},children:[f.jsx("div",{style:{flex:1,background:"#070b14",borderRadius:12,border:"1px solid rgba(148, 163, 184, 0.16)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",userSelect:"none",padding:16,position:"relative"},children:f.jsxs("div",{style:{position:"relative",display:"inline-block",maxHeight:"100%",maxWidth:"100%",boxShadow:"0 12px 32px rgba(0, 0, 0, 0.5)"},onPointerDown:M,children:[f.jsx("img",{ref:l,src:s,alt:"Uploaded Blueprint Sheet",draggable:!1,style:{display:"block",maxHeight:"68vh",maxWidth:"100%",cursor:"crosshair",borderRadius:4}}),d.map((j,q)=>{const re=j.id===p;return f.jsxs("div",{onPointerDown:Z=>N(Z,j),style:{position:"absolute",left:`${j.x*100}%`,top:`${j.y*100}%`,width:`${j.w*100}%`,height:`${j.h*100}%`,border:re?"2px solid #fbbf24":"2px solid #10b981",background:re?"rgba(251, 191, 36, 0.14)":"rgba(16, 185, 129, 0.13)",boxShadow:re?"0 0 0 1px rgba(15, 23, 42, 0.7), 0 4px 16px rgba(251, 191, 36, 0.18)":"0 0 0 1px rgba(15, 23, 42, 0.55)",boxSizing:"border-box",cursor:"move"},children:[f.jsx("div",{style:{position:"absolute",top:-25,left:-2,background:re?"#f59e0b":"#059669",color:re?"#0b0f19":"#ffffff",fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:5,whiteSpace:"nowrap",display:"flex",alignItems:"center",gap:5,boxShadow:"0 2px 8px rgba(0, 0, 0, 0.45)",fontVariantNumeric:"tabular-nums"},children:f.jsxs("span",{children:["L",q+1,": ",j.name,(j.repeatCount||1)>1?` ×${j.repeatCount}`:""]})}),Q.map(Z=>f.jsx("div",{onPointerDown:U=>k(U,j,Z.id),style:{position:"absolute",width:10,height:10,background:re?"#fde047":"#34d399",border:"1.5px solid #0b101b",borderRadius:3,boxShadow:"0 1px 4px rgba(0, 0, 0, 0.6)",zIndex:5,...Z.style}},Z.id))]},j.id)}),_&&f.jsx("div",{style:{position:"absolute",left:`${Math.min(_.x1,_.x2)*100}%`,top:`${Math.min(_.y1,_.y2)*100}%`,width:`${Math.abs(_.x2-_.x1)*100}%`,height:`${Math.abs(_.y2-_.y1)*100}%`,border:"2px dashed #38bdf8",background:"rgba(56, 189, 248, 0.16)",pointerEvents:"none"}})]})}),f.jsxs("div",{style:{width:326,flexShrink:0,background:"#111827",border:"1px solid rgba(148, 163, 184, 0.16)",borderRadius:12,display:"flex",flexDirection:"column",overflow:"hidden"},children:[f.jsxs("div",{style:{padding:"12px 14px",borderBottom:"1px solid rgba(148, 163, 184, 0.12)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,flexShrink:0},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,fontSize:11.5,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",color:"#e2e8f0"},children:[f.jsx(mf,{size:14,color:"#38bdf8"}),f.jsx("span",{children:"Floor Stacking Order"})]}),f.jsxs("span",{style:{fontSize:11,fontWeight:600,color:"#7dd3fc",background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.22)",borderRadius:999,padding:"2px 8px",fontVariantNumeric:"tabular-nums"},children:[C," ",C===1?"Story":"Stories"]})]}),f.jsx("div",{style:{padding:12,flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:10},children:d.length===0?f.jsxs("div",{style:{background:"rgba(15, 23, 42, 0.7)",border:"1px dashed rgba(148, 163, 184, 0.22)",borderRadius:10,padding:"18px 14px",display:"flex",flexDirection:"column",gap:12},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[f.jsx("div",{style:{width:32,height:32,borderRadius:8,background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.22)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:f.jsx(fm,{size:15,color:"#38bdf8"})}),f.jsxs("div",{children:[f.jsx("div",{style:{fontSize:13,fontWeight:600,color:"#f1f5f9"},children:"No floors selected yet"}),f.jsx("div",{style:{fontSize:11.5,color:"#64748b"},children:"Mark each story on the sheet"})]})]}),f.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:9,fontSize:12,color:"#94a3b8",lineHeight:1.45},children:[f.jsxs("div",{style:yd,children:[f.jsx("span",{style:_d,children:"1"}),f.jsxs("span",{children:["Drag a box over the ",f.jsx("strong",{style:{color:"#e2e8f0"},children:"Ground Floor"})," on the sheet."]})]}),f.jsxs("div",{style:yd,children:[f.jsx("span",{style:_d,children:"2"}),f.jsxs("span",{children:["Draw boxes for upper stories, or click"," ",f.jsx("strong",{style:{color:"#6ee7b7"},children:"Add Floor Box"}),"."]})]}),f.jsxs("div",{style:yd,children:[f.jsx("span",{style:_d,children:"3"}),f.jsxs("span",{children:["Fine-tune with the 8 handles, then click"," ",f.jsx("strong",{style:{color:"#e2e8f0"},children:"Build 3D Building"}),"."]})]})]})]}):f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:9},children:d.map((j,q)=>{const re=j.id===p,Z=q===0,U=q===d.length-1;return f.jsxs("div",{onClick:()=>m(j.id),style:{background:re?"rgba(30, 41, 59, 0.9)":"#0f172a",border:re?"1px solid rgba(251, 191, 36, 0.55)":"1px solid rgba(148, 163, 184, 0.16)",borderRadius:10,padding:"10px 11px",display:"flex",flexDirection:"column",gap:8,cursor:"pointer",transition:"border-color 140ms ease, background 140ms ease"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[f.jsxs("span",{style:{background:re?"rgba(251, 191, 36, 0.16)":"rgba(16, 185, 129, 0.14)",border:re?"1px solid rgba(251, 191, 36, 0.40)":"1px solid rgba(16, 185, 129, 0.30)",color:re?"#fcd34d":"#6ee7b7",fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:6,fontVariantNumeric:"tabular-nums"},children:["Level ",q+1]}),Z&&f.jsx("span",{style:{fontSize:10,fontWeight:600,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.04em"},children:"Base"})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[f.jsx("button",{type:"button",onClick:I=>{I.stopPropagation(),H(q,-1)},disabled:Z,title:"Move Lower (Toward Ground Floor)","aria-label":"Move floor lower",style:{...vd,opacity:Z?.35:1,cursor:Z?"not-allowed":"pointer"},children:f.jsx(rv,{size:13})}),f.jsx("button",{type:"button",onClick:I=>{I.stopPropagation(),H(q,1)},disabled:U,title:"Move Higher (Upper Story)","aria-label":"Move floor higher",style:{...vd,opacity:U?.35:1,cursor:U?"not-allowed":"pointer"},children:f.jsx(ov,{size:13})}),f.jsx("button",{type:"button",onClick:I=>{I.stopPropagation(),P(j.id)},title:"Remove Floor Box","aria-label":"Remove floor box",style:{...vd,color:"#fca5a5",borderColor:"rgba(239, 68, 68, 0.24)",background:"rgba(239, 68, 68, 0.08)"},children:f.jsx(Il,{size:13})})]})]}),f.jsx("input",{type:"text",value:j.name,onClick:I=>I.stopPropagation(),onChange:I=>$(j.id,{name:I.target.value}),placeholder:"Floor Name (e.g. Ground Floor)",style:{width:"100%",boxSizing:"border-box",background:"#090f1d",border:"1px solid rgba(148, 163, 184, 0.20)",color:"#f8fafc",padding:"6px 9px",borderRadius:7,fontSize:12.5,fontWeight:500,outline:"none"}}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:11.5,color:"#94a3b8"},children:[f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[f.jsx(uv,{size:12,color:"#64748b"}),f.jsx("span",{children:"Repeat Typical Floor"})]}),f.jsx("select",{value:j.repeatCount||1,onClick:I=>I.stopPropagation(),onChange:I=>$(j.id,{repeatCount:Number(I.target.value)}),style:{background:"#090f1d",border:"1px solid rgba(148, 163, 184, 0.22)",color:"#7dd3fc",borderRadius:6,padding:"3px 7px",fontSize:11.5,fontWeight:600,fontVariantNumeric:"tabular-nums",cursor:"pointer"},children:[1,2,3,4,5].map(I=>f.jsxs("option",{value:I,children:["×",I," ",I===1?"story":"stories"]},I))})]})]},j.id)})})})]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10,padding:"12px 20px",background:"rgba(17, 24, 39, 0.78)",borderTop:"1px solid rgba(148, 163, 184, 0.14)",flexShrink:0},children:[f.jsxs("div",{style:{fontSize:12,color:"#94a3b8",display:"flex",alignItems:"center",gap:10,fontVariantNumeric:"tabular-nums"},children:[f.jsxs("span",{children:["Crop Boxes:"," ",f.jsx("strong",{style:{color:"#34d399",fontWeight:700},children:d.length})]}),f.jsx("span",{style:{color:"#475569"},children:"•"}),f.jsxs("span",{children:["Total 3D Stories:"," ",f.jsx("strong",{style:{color:"#38bdf8",fontWeight:700},children:C})]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[d.length>0&&f.jsxs("button",{type:"button",onClick:()=>{u([]),m(null)},onMouseEnter:()=>w("clear"),onMouseLeave:()=>w(null),style:{background:E==="clear"?"rgba(239, 68, 68, 0.16)":"rgba(239, 68, 68, 0.08)",border:"1px solid rgba(239, 68, 68, 0.26)",color:"#fca5a5",padding:"8px 12px",borderRadius:8,fontSize:12,fontWeight:600,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,transition:"background 140ms ease"},children:[f.jsx(Ag,{size:13}),f.jsx("span",{children:"Clear All"})]}),f.jsxs("button",{type:"button",onClick:X,disabled:d.length===0,onMouseEnter:()=>w("build"),onMouseLeave:()=>w(null),style:{background:d.length>0?E==="build"?"#10b981":"#059669":"rgba(51, 65, 85, 0.65)",border:d.length>0?"1px solid rgba(52, 211, 153, 0.35)":"1px solid rgba(148, 163, 184, 0.14)",color:d.length>0?"#ffffff":"#64748b",padding:"8px 16px",borderRadius:8,fontSize:12.5,fontWeight:700,cursor:d.length>0?"pointer":"not-allowed",display:"inline-flex",alignItems:"center",gap:7,transition:"background 140ms ease"},children:[f.jsx(Md,{size:15}),f.jsx("span",{children:C>0?`Build ${C}-Story 3D Building`:"Build 3D Building"})]})]})]})]})})}const vd={width:26,height:26,background:"rgba(30, 41, 59, 0.72)",border:"1px solid rgba(148, 163, 184, 0.18)",color:"#cbd5e1",borderRadius:6,padding:0,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},yd={display:"flex",alignItems:"flex-start",gap:8},_d={width:18,height:18,borderRadius:999,background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.25)",color:"#7dd3fc",fontSize:10.5,fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1,fontVariantNumeric:"tabular-nums"},uE={ext_concrete:"Exterior Concrete",core_reinforced:"Reinforced Core",int_drywall:"Interior Drywall",int_glass:"Glass Partition"},dE=s=>uE[s.specId]||s.name;function fE(){const[s,e]=Fe.useState(Fv),[n,r]=Fe.useState(!1),[a,l]=Fe.useState({name:"Fire-Rated Brick Wall",thicknessM:.22,heightM:3.1,loss24:10,loss5:16,loss6:20,color:"#a855f7"}),d=Cg.tech_hq,[u,p]=Fe.useState([{id:"floor_1",name:"Floor 1",floorPlanDataUrl:"",floorPlanMimeType:"image/png",walls:d.walls,rooms:d.rooms,accessPoints:d.recommendedAccessPoints,widthMeters:d.estimatedWidthMeters,heightMeters:d.estimatedHeightMeters,scaleReasoning:d.scaleReasoning}]),[m,v]=Fe.useState(0),[g,_]=Fe.useState("slab_concrete"),[S,E]=Fe.useState(!0),w=Math.min(m,Math.max(0,u.length-1)),y=u[w]||u[0],M=(V,pe)=>{p(ke=>ke.map((Ze,nt)=>nt===w?{...Ze,[V]:typeof pe=="function"?pe(Ze[V]):pe}:Ze))},N=y.floorPlanDataUrl,k=y.floorPlanMimeType,D=y.walls,ne=y.rooms,B=y.accessPoints,H=y.widthMeters,$=y.heightMeters;y.scaleReasoning;const P=V=>M("floorPlanDataUrl",V),C=V=>M("floorPlanMimeType",V),X=V=>M("walls",V),Q=V=>M("rooms",V),j=V=>M("accessPoints",V),q=V=>M("widthMeters",V),re=V=>M("heightMeters",V),Z=V=>M("scaleReasoning",V),[U,I]=Fe.useState(null),[F,O]=Fe.useState(null),[A,Y]=Fe.useState("inspector"),[xe,z]=Fe.useState(!1),[K,ce]=Fe.useState("select"),[le,Se]=Fe.useState("int_drywall"),[Ae,We]=Fe.useState("split"),[ft,gt]=Fe.useState(.5),[He,G]=Fe.useState(!1),[Ve,Ke]=Fe.useState([]),[xt,qe]=Fe.useState([]),ae=Fe.useRef(u);ae.current=u;const Te=Fe.useRef(0),[R,b]=Fe.useState("5GHz"),[J,fe]=Fe.useState(!0),[Ee,he]=Fe.useState(null),[Pe,Ce]=Fe.useState(null),[Ue,lt]=Fe.useState("gemini-3.8-flash"),[Re,Je]=Fe.useState(""),[it,Xe]=Fe.useState(!1),[Ne,ot]=Fe.useState(!1),[Ye,Et]=Fe.useState(!1),[te,Be]=Fe.useState(!1),[ve,we]=Fe.useState(null),be=Fe.useRef(null),_e=Fe.useRef(null),De=Fe.useRef(null),bt=Fe.useRef(null),Ct=Fe.useRef(null),ht=V=>V.map(pe=>({...pe,walls:pe.walls.map(ke=>({...ke})),rooms:(pe.rooms||[]).map(ke=>({...ke})),accessPoints:pe.accessPoints.map(ke=>({...ke}))})),tt=(V=!0)=>{const pe=Date.now();if(!V&&pe-Te.current<450)return;Te.current=pe;const ke=ht(ae.current);Ke(Ze=>[...Ze.slice(-29),ke]),qe([])},Dt=()=>{Ke(V=>{if(V.length===0)return V;const pe=V[V.length-1];return qe(ke=>[...ke.slice(-29),ht(ae.current)]),p(pe),v(ke=>Math.max(0,Math.min(ke,pe.length-1))),I(null),O(null),V.slice(0,-1)})},dn=()=>{qe(V=>{if(V.length===0)return V;const pe=V[V.length-1];return Ke(ke=>[...ke.slice(-29),ht(ae.current)]),p(pe),v(ke=>Math.max(0,Math.min(ke,pe.length-1))),I(null),O(null),V.slice(0,-1)})};Fe.useEffect(()=>{const V=zv(d);p(pe=>pe.map((ke,Ze)=>Ze===0?{...ke,floorPlanDataUrl:V}:ke))},[]),Fe.useEffect(()=>{if(!ve||ve.type!=="info"&&ve.type!=="success")return;const V=setTimeout(()=>{we(null)},3800);return()=>clearTimeout(V)},[ve]),Fe.useEffect(()=>{if(!it&&!Ne&&!Ye)return;const V=pe=>{it&&_e.current&&!_e.current.contains(pe.target)&&Xe(!1),Ne&&De.current&&!De.current.contains(pe.target)&&ot(!1),Ye&&bt.current&&!bt.current.contains(pe.target)&&Et(!1)};return document.addEventListener("mousedown",V),()=>document.removeEventListener("mousedown",V)},[it,Ne,Ye]),Fe.useEffect(()=>{if(!He)return;const V=ke=>{const Ze=Ct.current;if(!Ze)return;const nt=Ze.getBoundingClientRect();if(nt.width<=0)return;const Nt=Math.max(.25,Math.min(.75,(ke.clientX-nt.left)/nt.width));gt(Nt)},pe=()=>G(!1);return window.addEventListener("pointermove",V),window.addEventListener("pointerup",pe),()=>{window.removeEventListener("pointermove",V),window.removeEventListener("pointerup",pe)}},[He]),Fe.useEffect(()=>{const V=pe=>{var Nt,$e;const ke=(Nt=pe.target)==null?void 0:Nt.tagName;if(ke==="INPUT"||ke==="TEXTAREA"||ke==="SELECT"||($e=pe.target)!=null&&$e.isContentEditable)return;const Ze=pe.ctrlKey||pe.metaKey;if(Ze&&pe.key.toLowerCase()==="z"){pe.preventDefault(),pe.shiftKey?dn():Dt();return}if(Ze&&pe.key.toLowerCase()==="y"){pe.preventDefault(),dn();return}if(Ze||pe.altKey)return;const nt=pe.key.toLowerCase();nt==="v"?ce("select"):nt==="w"?ce("draw_wall"):nt==="a"?ce("add_ap"):pe.key==="Delete"||pe.key==="Backspace"?U?(pe.preventDefault(),oe(U)):F&&(pe.preventDefault(),rt(F)):pe.key==="Escape"&&(I(null),O(null),ce("select"),Xe(!1),ot(!1),Et(!1))};return window.addEventListener("keydown",V),()=>window.removeEventListener("keydown",V)},[U,F]);const Jt=Fe.useMemo(()=>Uu.find(V=>V.slabId===g)||Uu[1],[g]).attenuationDb[R]??20,Yt=Fe.useMemo(()=>u.map((V,pe)=>{const ke=S?u.map((Nt,$e)=>({floorIndex:$e,name:Nt.name,elevationM:$e*3.4,accessPoints:Nt.accessPoints})).filter(Nt=>Nt.floorIndex!==pe):[],{heatmapDataUrl:Ze,stats:nt}=Xs({walls:V.walls,wallSpecs:s,accessPoints:V.accessPoints,otherFloors:ke,currentFloorIndex:pe,currentElevationM:pe*3.4,slabAttenuationDb:Jt,apCatalog:Bn,band:R,widthMeters:V.widthMeters,heightMeters:V.heightMeters,gridResolution:pe===w?96:64});return{...V,floorIndex:pe,elevationM:pe*3.4,heatmapDataUrl:Ze,stats:nt}}),[u,s,R,w,S,Jt]),en=Yt[w]||Yt[0],Rn=(en==null?void 0:en.heatmapDataUrl)||"",Xt=(en==null?void 0:en.stats)||{goodPercent:0,fairPercent:0,deadZonePercent:0,avgRssiDbm:-100,minRssiDbm:-100},gn=Fe.useMemo(()=>!S||u.length<=1?[]:u.map((V,pe)=>({floorIndex:pe,name:V.name,elevationM:pe*3.4,accessPoints:V.accessPoints})).filter(V=>V.floorIndex!==w),[u,w,S]),qt=V=>{I(V),V&&(O(null),Y("inspector"))},Sn=V=>{O(V),V&&(I(null),Y("aps"))},tn=()=>{tt(!0);const V=u.length+1,pe=y.accessPoints.map((Ze,nt)=>({...Ze,id:`ap_f${V}_${Date.now()}_${nt}`,name:`F${V}-AP${nt+1}`,x:Math.max(120,Math.min(880,Ze.x+(nt%2===0?70:-70))),y:Math.max(120,Math.min(880,Ze.y+(nt%2===0?-50:50)))})),ke={...y,id:`floor_${Date.now()}`,name:`Floor ${V}`,walls:y.walls.map((Ze,nt)=>({...Ze,id:`f${V}_${Ze.id}_${nt}`})),rooms:y.rooms.map(Ze=>({...Ze})),accessPoints:pe};p(Ze=>[...Ze,ke]),v(u.length),I(null),O(null),we({type:"success",text:`Added ${ke.name} (duplicated from ${y.name}). Use Stacked / Exploded View in 3D to inspect all ${V} stories.`})},fn=()=>{tt(!0);const V=u.length+1,pe={id:`floor_${Date.now()}`,name:`Floor ${V}`,floorPlanDataUrl:"",floorPlanMimeType:"image/png",walls:[{id:`f${V}_n`,x1:70,y1:80,x2:930,y2:80,specId:"ext_concrete",confidence:1,hasDoor:!1,reason:"Perimeter"},{id:`f${V}_e`,x1:930,y1:80,x2:930,y2:920,specId:"ext_concrete",confidence:1,hasDoor:!1,reason:"Perimeter"},{id:`f${V}_s`,x1:70,y1:920,x2:930,y2:920,specId:"ext_concrete",confidence:1,hasDoor:!1,reason:"Perimeter"},{id:`f${V}_w`,x1:70,y1:80,x2:70,y2:920,specId:"ext_concrete",confidence:1,hasDoor:!1,reason:"Perimeter"}],rooms:[],accessPoints:[],widthMeters:y.widthMeters,heightMeters:y.heightMeters,scaleReasoning:"Blank floor ready for uploading a 2D floor plan or drawing walls."};p(ke=>[...ke,pe]),v(u.length),I(null),O(null),we({type:"info",text:`Created blank ${pe.name}. Upload a 2D floor plan image for this story or place APs (inter-floor signal bleed from Floor ${V-1} is already visible).`})},hn=V=>{u.length<=1||(tt(!0),p(pe=>pe.filter((ke,Ze)=>Ze!==V).map((ke,Ze)=>({...ke,name:`Floor ${Ze+1}`}))),v(pe=>Math.max(0,Math.min(pe,u.length-2))),I(null),O(null))},Ft=Fe.useMemo(()=>D.find(V=>V.id===U)||null,[D,U]),L=Fe.useMemo(()=>D.filter(V=>(V.confidence??1)<.75),[D]),se=L.length,ye=Xt.goodPercent<98||Xt.minRssiDbm<-58||B.length<3,ge=(V,pe)=>{const ke=pe.specId!==void 0||pe.hasDoor!==void 0||pe.hasWindow!==void 0;tt(ke),X(Ze=>Ze.map(nt=>nt.id===V?{...nt,...pe,confidence:pe.specId?1:nt.confidence,reason:pe.specId?"Verified & corrected by user":nt.reason}:nt))},oe=V=>{tt(!0),X(pe=>pe.filter(ke=>ke.id!==V)),U===V&&I(null)},je=V=>{tt(!0),X(pe=>[...pe,V]),qt(V.id),ce("select")},ze=(V,pe)=>{tt(pe.sku!==void 0),j(ke=>ke.map(Ze=>Ze.id===V?{...Ze,...pe}:Ze))},ct=V=>{tt(!0),j(pe=>[...pe,V]),Sn(V.id),ce("select")},rt=V=>{tt(!0),j(pe=>pe.filter(ke=>ke.id!==V)),F===V&&O(null)},Mt=()=>{tt(!0);const V=Xt.goodPercent,pe=Xt.avgRssiDbm,ke=Nl({walls:D,wallSpecs:s,accessPoints:B,apCatalog:Bn,band:R,widthMeters:H,heightMeters:$}),Ze=Xs({walls:D,wallSpecs:s,accessPoints:ke,apCatalog:Bn,band:R,widthMeters:H,heightMeters:$,gridResolution:96});j(ke),we({type:"success",text:`Auto-Optimized ${ke.length} APs for ${R}: Good Coverage (≥ -65 dBm) ${V}% → ${Ze.stats.goodPercent}% • Avg Signal ${pe} dBm → ${Ze.stats.avgRssiDbm} dBm • Dead Zones ${Ze.stats.deadZonePercent}%`})},St=()=>{const V=Vv({walls:D,wallSpecs:s,accessPoints:B,apCatalog:Bn,band:R,widthMeters:H,heightMeters:$});he(V)},ut=V=>{tt(!0),j(V.accessPoints),he(null),we({type:"success",text:`Applied "${V.title}": ${V.accessPoints.length} APs deployed • Good Coverage: ${V.stats.goodPercent}% • Worst Spot: ${V.stats.minRssiDbm} dBm • Avg PHY Speed: ~${V.stats.avgPhyMbps} Mbps`})},Lt=async(V,pe="Current Floor Plan")=>{var ke,Ze,nt,Nt;Be(!0),we({type:"loading",text:`Running Local Browser CV Wall & Thickness Detector on "${pe}" (No API Key required)...`});try{const $e=await pm(V,s);X($e.walls||[]),Q($e.rooms||[]),((ke=$e.recommendedAccessPoints)==null?void 0:ke.length)>0&&j($e.recommendedAccessPoints),$e.estimatedWidthMeters&&q($e.estimatedWidthMeters),$e.estimatedHeightMeters&&re($e.estimatedHeightMeters),$e.scaleReasoning&&Z($e.scaleReasoning),qt(((nt=(Ze=$e.walls)==null?void 0:Ze[0])==null?void 0:nt.id)||null),we({type:"success",text:`Local CV Auto-Detector extracted ${((Nt=$e.walls)==null?void 0:Nt.length)||0} wall segments from "${pe}", assigned Custom Wall Specs by stroke thickness & perimeter hull, and extruded to 3D.`})}catch($e){we({type:"error",text:`Local CV extraction error: ${$e.message}`})}finally{Be(!1)}},zt=V=>{var Ze;const pe=(Ze=V.target.files)==null?void 0:Ze[0];if(!pe)return;const ke=new FileReader;ke.onload=()=>{const nt=ke.result;Ce({dataUrl:nt,mimeType:pe.type||"image/png",fileName:pe.name})},ke.readAsDataURL(pe),V.target.value=""},It=async()=>{if(!Pe)return;const{dataUrl:V,mimeType:pe,fileName:ke}=Pe;Ce(null),P(V),C(pe),await Lt(V,ke)},En=async V=>{var pe,ke,Ze;Ce(null),Be(!0),we({type:"loading",text:`Extracting walls & specs for ${V.length} cropped floor plan(s) to build Multi-Story 3D...`});try{const nt=await Promise.all(V.map(async(Nt,$e)=>{const At=await pm(Nt.dataUrl,s);return{id:`floor_crop_${Date.now()}_${$e}`,name:Nt.name||`Floor ${$e+1}`,floorPlanDataUrl:Nt.dataUrl,floorPlanMimeType:"image/png",walls:(At.walls||[]).map((cn,Kt)=>({...cn,id:`f${$e+1}_${cn.id||Kt}`})),rooms:At.rooms||[],accessPoints:(At.recommendedAccessPoints||[]).map((cn,Kt)=>({...cn,id:`ap_f${$e+1}_${Date.now()}_${Kt}`,name:`F${$e+1}-AP${Kt+1}`})),widthMeters:At.estimatedWidthMeters||24,heightMeters:At.estimatedHeightMeters||18,scaleReasoning:At.scaleReasoning}}));p(nt),v(0),qt(((Ze=(ke=(pe=nt[0])==null?void 0:pe.walls)==null?void 0:ke[0])==null?void 0:Ze.id)||null),we({type:"success",text:`Built a ${nt.length}-Story 3D Building from your blueprint sheet. Switch between Floor tabs above or use Stacked / Exploded View in 3D.`})}catch(nt){we({type:"error",text:`Multi-floor sheet extraction error: ${nt.message}`})}finally{Be(!1)}},Tt=async()=>{var V,pe,ke,Ze,nt;if(N){Xe(!1),Be(!0),we({type:"loading",text:`Calling Gemini Vision (${Ue}) with Structured Output Schema & ${s.length} Custom Wall Specs...`});try{const Nt=N.includes(",")?N.split(",")[1]:N,$e=await fetch("/api/analyze-floorplan",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({base64Image:Nt,mimeType:k,wallSpecs:s,model:Ue,apiKey:Re.trim()||void 0})}),At=await $e.json();if(!$e.ok)throw new Error(At.error||"Gemini API request failed");X(At.walls||[]),Q(At.rooms||[]),((V=At.recommendedAccessPoints)==null?void 0:V.length)>0&&j(At.recommendedAccessPoints.map((cn,Kt)=>({...cn,sku:cn.sku||(Kt===0?"NW-400":"NW-200"),azimuthDeg:0}))),At.estimatedWidthMeters&&q(At.estimatedWidthMeters),At.estimatedHeightMeters&&re(At.estimatedHeightMeters),At.scaleReasoning&&Z(At.scaleReasoning),qt(((ke=(pe=At.walls)==null?void 0:pe[0])==null?void 0:ke.id)||null),we({type:"success",text:`Gemini Vision (${Ue}) extracted ${((Ze=At.walls)==null?void 0:Ze.length)||0} wall segments, matched them to your Custom Wall Specs, and placed ${((nt=At.recommendedAccessPoints)==null?void 0:nt.length)||0} Wi-Fi APs.`})}catch(Nt){we({type:"error",text:`${Nt.message} (Open AI Vision Scan in the header to configure your GEMINI_API_KEY, or use local Auto-Detect.)`})}finally{Be(!1)}}},pt=V=>{V.preventDefault();const pe=`custom_${Date.now()}`,ke={specId:pe,name:a.name,thicknessM:Number(a.thicknessM)||.18,heightM:Number(a.heightM)||3,attenuationDb:{"2.4GHz":Number(a.loss24)||8,"5GHz":Number(a.loss5)||12,"6GHz":Number(a.loss6)||15},color:a.color||"#a855f7",opacity3D:.92,visualCues:"Custom enterprise wall specification added by user."};e(Ze=>[...Ze,ke]),Se(pe),r(!1)};return f.jsxs("div",{className:"app-shell",children:[f.jsxs("header",{className:"app-header",children:[f.jsxs("div",{className:"app-brand",children:[f.jsx("div",{className:"app-brand-mark","aria-hidden":"true",children:f.jsx(cm,{size:16,strokeWidth:2.2})}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,minWidth:0},children:[f.jsx("div",{className:"app-brand-title",children:"2D → 3D Wi-Fi Planner"}),f.jsxs("div",{className:"popover-anchor",ref:De,children:[f.jsxs("button",{type:"button",onClick:()=>ot(V=>!V),className:`scale-pill tabular-nums ${Ne?"active":""}`,title:"Calibrate building width and height in meters",children:[f.jsx(Av,{size:11}),f.jsxs("span",{children:[H,"m × ",$,"m"]})]}),Ne&&f.jsxs("div",{className:"popover-panel popover-panel-left",role:"dialog","aria-label":"Floor plan dimensions",children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[f.jsx("span",{style:{fontSize:12,fontWeight:600,color:"#f8fafc"},children:"Calibrate Floor Scale"}),f.jsx("button",{type:"button",className:"icon-btn",onClick:()=>ot(!1),"aria-label":"Close scale calibration",children:f.jsx(Cr,{size:13})})]}),f.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8},children:[f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Width (m)"}),f.jsx("input",{type:"number",min:"5",max:"150",step:"1",value:H,onChange:V=>{const pe=Math.max(5,Math.min(150,Number(V.target.value)||24));q(pe)},className:"input input-sm tabular-nums"})]}),f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Depth (m)"}),f.jsx("input",{type:"number",min:"5",max:"150",step:"1",value:$,onChange:V=>{const pe=Math.max(5,Math.min(150,Number(V.target.value)||18));re(pe)},className:"input input-sm tabular-nums"})]})]})]})]})]})]}),f.jsxs("div",{className:"header-actions",children:[f.jsx("input",{ref:be,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:zt,style:{display:"none"}}),f.jsxs("button",{type:"button",onClick:()=>{var V;return(V=be.current)==null?void 0:V.click()},className:"btn btn-success",title:"Upload a 2D floor plan image or multi-story blueprint sheet",children:[f.jsx(Iv,{size:14}),f.jsx("span",{children:"Upload Floor Plan"})]}),f.jsxs("button",{type:"button",onClick:()=>N&&Lt(N,"Floor Plan"),disabled:te,className:"btn btn-secondary",title:"Runs 100% in browser using adaptive thresholding & line-thickness scanning without any API key",children:[f.jsx(Cv,{size:14}),f.jsx("span",{children:"Auto-Detect"})]}),f.jsxs("div",{className:"popover-anchor",ref:_e,children:[f.jsxs("button",{type:"button",onClick:()=>Xe(V=>!V),className:`btn ${it||te?"btn-accent-subtle":"btn-secondary"}`,"aria-expanded":it,"aria-haspopup":"dialog",title:"Optional Gemini Vision AI floor plan scan settings",children:[te?f.jsx(ku,{size:14,className:"spin"}):f.jsx(Ll,{size:14}),f.jsx("span",{children:"AI Vision Scan"}),Re.trim()&&f.jsx("span",{className:"badge-dot badge-dot-success",title:"API Key configured"}),f.jsx(um,{size:13,style:{transform:it?"rotate(180deg)":"none",transition:"transform 140ms ease",opacity:.75}})]}),it&&f.jsxs("div",{className:"popover-panel",role:"dialog","aria-label":"Gemini Vision Scan configuration",children:[f.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8},children:[f.jsxs("div",{children:[f.jsxs("div",{style:{fontSize:12.5,fontWeight:600,color:"#f8fafc",display:"flex",alignItems:"center",gap:6},children:[f.jsx(Ll,{size:13,color:"#38bdf8"}),"Gemini Vision Scan"]}),f.jsxs("div",{style:{fontSize:11,color:"#94a3b8",marginTop:2,lineHeight:1.35},children:["Optional cloud AI extraction mapped to your"," ",s.length," custom wall specs."]})]}),f.jsx("button",{type:"button",className:"icon-btn",onClick:()=>Xe(!1),"aria-label":"Close AI Vision Scan popover",children:f.jsx(Cr,{size:14})})]}),f.jsxs("label",{className:"field-label",children:[f.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[f.jsx(gv,{size:11}),"Gemini API Key (optional)"]}),f.jsx("input",{type:"password",placeholder:"GEMINI_API_KEY",value:Re,onChange:V=>Je(V.target.value),className:"input"})]}),f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Vision Model"}),f.jsxs("select",{value:Ue,onChange:V=>lt(V.target.value),className:"select",children:[f.jsx("option",{value:"gemini-3.8-flash",children:"gemini-3.8-flash (Fast)"}),f.jsx("option",{value:"gemini-4-argon",children:"gemini-4-argon (Reasoning)"}),f.jsx("option",{value:"gemini-4-carbon",children:"gemini-4-carbon (Max Accuracy)"})]})]}),f.jsx("button",{type:"button",onClick:Tt,disabled:te||!N,className:"btn btn-primary",style:{width:"100%",height:34},children:te?f.jsxs(f.Fragment,{children:[f.jsx(ku,{size:14,className:"spin"}),f.jsx("span",{children:"Analyzing Floor Plan..."})]}):f.jsxs(f.Fragment,{children:[f.jsx(Ll,{size:14}),f.jsx("span",{children:"Gemini Vision Scan"})]})})]})]}),f.jsx("div",{className:"header-divider"}),f.jsx("div",{className:"segmented",role:"group","aria-label":"Viewport layout",children:[{id:"split",label:"Split",Icon:cv},{id:"2d",label:"2D",Icon:vv},{id:"3d",label:"3D",Icon:cm}].map(({id:V,label:pe,Icon:ke})=>f.jsxs("button",{type:"button",onClick:()=>We(V),className:`segmented-item ${Ae===V?"active":""}`,children:[f.jsx(ke,{size:13}),f.jsx("span",{children:pe})]},V))})]})]}),u.length>1&&f.jsxs("div",{className:"stories-bar",children:[f.jsxs("div",{className:"stories-left",children:[f.jsxs("span",{className:"stories-label",children:[f.jsx(Md,{size:13}),f.jsxs("span",{children:["Stories (",u.length,")"]})]}),f.jsx("div",{className:"stories-list",children:Yt.map((V,pe)=>{const ke=pe===w;return f.jsxs("div",{className:`floor-pill ${ke?"active":""}`,children:[f.jsxs("button",{type:"button",onClick:()=>{v(pe),I(null),O(null)},className:"floor-pill-btn",children:[f.jsx("span",{children:V.name}),f.jsxs("span",{className:"floor-pill-meta",children:[V.accessPoints.length," AP · ",V.stats.goodPercent,"%"]})]}),f.jsx("button",{type:"button",onClick:()=>hn(pe),title:`Delete ${V.name}`,"aria-label":`Delete ${V.name}`,className:"floor-pill-del",children:f.jsx(Cr,{size:11})})]},V.id)})}),f.jsxs("button",{type:"button",onClick:tn,className:"btn btn-xs btn-success-subtle",title:"Duplicate active floor as the next story above",children:[f.jsx(dm,{size:12}),f.jsx("span",{children:"Duplicate"})]}),f.jsxs("button",{type:"button",onClick:fn,className:"btn btn-xs btn-secondary",title:"Add a blank upper story ready to upload a new 2D floor plan",children:[f.jsx(Ws,{size:12}),f.jsx("span",{children:"Blank Floor"})]})]}),f.jsxs("div",{className:"stories-right",children:[f.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:11.5,color:"#94a3b8",whiteSpace:"nowrap"},children:[f.jsx(mf,{size:12}),f.jsx("span",{children:"Slab:"}),f.jsx("select",{value:g,onChange:V=>_(V.target.value),className:"select select-sm tabular-nums",style:{color:"#e2e8f0",fontWeight:500},children:Uu.map(V=>f.jsxs("option",{value:V.slabId,children:[V.name," (-",V.attenuationDb[R]," dB)"]},V.slabId))})]}),f.jsxs("label",{className:"checkbox-pill",title:"Simulate 3D vertical Wi-Fi signal attenuation across floor slabs",children:[f.jsx("input",{type:"checkbox",checked:S,onChange:V=>E(V.target.checked)}),f.jsx("span",{children:"Inter-Floor RF Bleed"})]})]})]}),f.jsxs("div",{className:"workspace-body",children:[f.jsxs("aside",{className:`sidebar ${xe?"collapsed":""}`,children:[f.jsxs("div",{className:"sidebar-tabs-wrap",children:[f.jsxs("div",{className:"sidebar-tabs",role:"tablist","aria-label":"Inspector sections",children:[f.jsxs("button",{type:"button",role:"tab","aria-selected":A==="inspector",onClick:()=>Y("inspector"),className:`sidebar-tab ${A==="inspector"?"active":""}`,children:[f.jsx("span",{children:"Wall Inspector"}),Ft&&f.jsx("span",{className:"badge-dot"})]}),f.jsxs("button",{type:"button",role:"tab","aria-selected":A==="aps",onClick:()=>Y("aps"),className:`sidebar-tab ${A==="aps"?"active":""}`,children:[f.jsx("span",{children:"Access Points"}),f.jsx("span",{className:"sidebar-tab-badge",children:B.length})]}),f.jsxs("button",{type:"button",role:"tab","aria-selected":A==="catalog",onClick:()=>Y("catalog"),className:`sidebar-tab ${A==="catalog"?"active":""}`,children:[f.jsx("span",{children:"Wall Catalog"}),f.jsx("span",{className:"sidebar-tab-badge",children:s.length})]})]}),f.jsx("button",{type:"button",onClick:()=>z(!0),className:"icon-btn sidebar-collapse-btn",title:"Collapse inspector sidebar","aria-label":"Collapse inspector sidebar",children:f.jsx(Ev,{size:15})})]}),f.jsxs("div",{className:"sidebar-content",children:[A==="inspector"&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"panel-header",children:[f.jsx("span",{className:"panel-title",children:"Selected Wall"}),Ft&&f.jsx("span",{style:{fontSize:11,fontWeight:600,color:"#38bdf8",background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.28)",padding:"2px 7px",borderRadius:5},children:Ft.id})]}),Ft?f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"card",children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:11.5},children:[f.jsx("span",{style:{color:"#94a3b8"},children:"Detection Confidence"}),f.jsxs("span",{className:"tabular-nums",style:{fontWeight:700,fontSize:11.5,padding:"1px 7px",borderRadius:999,background:(Ft.confidence??1)<.75?"rgba(245, 158, 11, 0.16)":"rgba(16, 185, 129, 0.16)",color:(Ft.confidence??1)<.75?"#fbbf24":"#34d399"},children:[Math.round((Ft.confidence??1)*100),"%"]})]}),Ft.reason&&f.jsx("div",{style:{fontSize:11.5,color:"#cbd5e1",lineHeight:1.45},children:Ft.reason})]}),f.jsxs("div",{style:{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.04em",color:"#64748b",marginTop:2},children:["Wall Material (",R," Attenuation)"]}),f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:s.map(V=>{const pe=Ft.specId===V.specId;return f.jsxs("button",{type:"button",onClick:()=>ge(Ft.id,{specId:V.specId}),className:`spec-choice ${pe?"active":""}`,children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9,minWidth:0},children:[f.jsx("span",{style:{width:11,height:11,borderRadius:3,background:V.color,flexShrink:0,boxShadow:"inset 0 0 0 1px rgba(255,255,255,0.2)"}}),f.jsxs("div",{style:{minWidth:0},children:[f.jsx("div",{style:{fontSize:12,fontWeight:600,color:pe?"#f8fafc":"#e2e8f0",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:V.name}),f.jsxs("div",{className:"tabular-nums",style:{fontSize:10.5,color:"#94a3b8"},children:[V.thicknessM,"m thick × ",V.heightM,"m high"]})]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexShrink:0},children:[f.jsxs("span",{className:"tabular-nums",style:{fontSize:11,fontWeight:600,color:"#fbbf24"},children:["-",V.attenuationDb[R]," dB"]}),pe&&f.jsx(av,{size:13,color:"#38bdf8"})]})]},V.specId)})}),f.jsxs("div",{className:"card",style:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",padding:"9px 11px"},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[f.jsxs("label",{className:"checkbox-pill",children:[f.jsx("input",{type:"checkbox",checked:!!Ft.hasDoor,onChange:V=>ge(Ft.id,{hasDoor:V.target.checked,hasWindow:V.target.checked?!1:Ft.hasWindow})}),f.jsx(fv,{size:13,color:"#94a3b8"}),f.jsx("span",{children:"Doorway"})]}),f.jsxs("label",{className:"checkbox-pill",children:[f.jsx("input",{type:"checkbox",checked:!!Ft.hasWindow,onChange:V=>ge(Ft.id,{hasWindow:V.target.checked,hasDoor:V.target.checked?!1:Ft.hasDoor})}),f.jsx(iv,{size:13,color:"#38bdf8"}),f.jsx("span",{children:"Window"})]})]}),f.jsxs("button",{type:"button",onClick:()=>oe(Ft.id),className:"btn btn-xs btn-danger-subtle",children:[f.jsx(Il,{size:12}),f.jsx("span",{children:"Delete"})]})]})]}):f.jsxs("div",{className:"empty-state",children:[f.jsx(Mv,{size:22,color:"#64748b"}),f.jsx("div",{style:{fontSize:12.5,fontWeight:600,color:"#cbd5e1"},children:"No wall selected"}),f.jsx("div",{style:{fontSize:11.5,lineHeight:1.45},children:"Click any wall segment in the 2D or 3D viewport to inspect its RF attenuation or assign a different wall material."})]})]}),A==="aps"&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"panel-header",children:[f.jsxs("span",{className:"panel-title",children:["Wi-Fi Access Points (",B.length,")"]}),f.jsxs("button",{type:"button",onClick:()=>ce("add_ap"),className:"btn btn-xs btn-success",title:"Place a new Wi-Fi Access Point (A)",children:[f.jsx(Ws,{size:12}),f.jsx("span",{children:"Place AP"})]})]}),B.length===0?f.jsxs("div",{className:"empty-state",children:[f.jsx(Zo,{size:22,color:"#64748b"}),f.jsxs("div",{style:{fontSize:12.5,fontWeight:600,color:"#cbd5e1"},children:["No APs on ",y.name]}),f.jsx("div",{style:{fontSize:11.5,lineHeight:1.45},children:"Click “Place AP” and click on the 2D floor plan to deploy an enterprise access point."})]}):f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:B.map(V=>{var Nt;const pe=Bn.find($e=>$e.sku===V.sku)||Bn[2],ke=pe.radios[R],Ze=((Nt=pe.pattern)==null?void 0:Nt.type)==="directional",nt=V.id===F;return f.jsxs("div",{className:`card ${nt?"ap-card-selected":""}`,children:[f.jsxs("div",{className:"ap-card-row",onClick:()=>O($e=>$e===V.id?null:V.id),role:"button",tabIndex:0,onKeyDown:$e=>{($e.key==="Enter"||$e.key===" ")&&($e.preventDefault(),O(At=>At===V.id?null:V.id))},children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:7,minWidth:0},children:[nt?f.jsx(um,{size:13,color:"#38bdf8",style:{flexShrink:0}}):f.jsx(lv,{size:13,color:"#64748b",style:{flexShrink:0}}),f.jsx(Zo,{size:13,color:"#10b981",style:{flexShrink:0}}),f.jsx("strong",{style:{color:"#f8fafc",fontSize:12,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:V.name})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,flexShrink:0},children:[!nt&&f.jsxs("span",{className:"tabular-nums",style:{fontSize:10.5,color:"#94a3b8"},children:[pe.sku," · ",V.txPowerDbm??20," dBm"]}),f.jsx("button",{type:"button",onClick:$e=>{$e.stopPropagation(),rt(V.id)},className:"icon-btn icon-btn-danger",title:`Remove ${V.name}`,"aria-label":`Remove ${V.name}`,children:f.jsx(Il,{size:13})})]})]}),nt&&f.jsxs(f.Fragment,{children:[f.jsx("select",{value:V.sku||"NW-400",onChange:$e=>{var Kt,Hn;const At=$e.target.value,cn=Bn.find(In=>In.sku===At);ze(V.id,{sku:At,txPowerDbm:((Hn=(Kt=cn==null?void 0:cn.radios)==null?void 0:Kt[R])==null?void 0:Hn.defaultTxDbm)??20})},className:"select select-sm",style:{width:"100%",color:"#38bdf8",fontWeight:500},children:Bn.map($e=>f.jsx("option",{value:$e.sku,children:$e.name},$e.sku))}),f.jsxs("div",{className:"tabular-nums",style:{display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:11,color:"#94a3b8",gap:6},children:[f.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[f.jsx("span",{children:"TX:"}),f.jsx("input",{type:"number",min:"8",max:(ke==null?void 0:ke.maxTxDbm)||25,value:V.txPowerDbm??20,onChange:$e=>ze(V.id,{txPowerDbm:Number($e.target.value)||18}),className:"input input-sm input-num",style:{width:48,color:"#34d399",fontWeight:600}}),f.jsx("span",{children:"dBm"})]}),f.jsxs("span",{children:["Gain"," ",f.jsxs("strong",{style:{color:"#e2e8f0"},children:["+",ke==null?void 0:ke.gainDbi," dBi"]})]}),f.jsxs("span",{style:{color:"#fbbf24"},children:["EIRP"," ",f.jsxs("strong",{children:["+",(V.txPowerDbm??20)+((ke==null?void 0:ke.gainDbi)??4.5)]})]})]}),Ze&&f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,paddingTop:2,fontSize:11},children:[f.jsxs("span",{className:"tabular-nums",style:{color:"#38bdf8",whiteSpace:"nowrap"},children:["Beam (",V.azimuthDeg??0,"°)"]}),f.jsx("input",{type:"range",min:"0",max:"359",value:V.azimuthDeg??0,onChange:$e=>ze(V.id,{azimuthDeg:Number($e.target.value)}),style:{flex:1,accentColor:"#38bdf8"}})]})]})]},V.id)})})]}),A==="catalog"&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"panel-header",children:[f.jsxs("span",{className:"panel-title",children:["Wall Specifications (",s.length,")"]}),f.jsx("button",{type:"button",onClick:()=>r(V=>!V),className:`btn btn-xs ${n?"btn-secondary":"btn-accent-subtle"}`,children:n?f.jsxs(f.Fragment,{children:[f.jsx(Cr,{size:11}),f.jsx("span",{children:"Cancel"})]}):f.jsxs(f.Fragment,{children:[f.jsx(Ws,{size:12}),f.jsx("span",{children:"New Spec"})]})})]}),n&&f.jsxs("form",{onSubmit:pt,className:"card",style:{background:"#131c2e",borderColor:"rgba(56, 189, 248, 0.35)"},children:[f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Specification Name"}),f.jsx("input",{type:"text",placeholder:"Wall Spec Name",value:a.name,onChange:V=>l({...a,name:V.target.value}),className:"input input-sm",required:!0})]}),f.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6},children:[f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Thick (m)"}),f.jsx("input",{type:"number",step:"0.02",value:a.thicknessM,onChange:V=>l({...a,thicknessM:V.target.value}),className:"input input-sm tabular-nums"})]}),f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"Height (m)"}),f.jsx("input",{type:"number",step:"0.1",value:a.heightM,onChange:V=>l({...a,heightM:V.target.value}),className:"input input-sm tabular-nums"})]}),f.jsxs("label",{className:"field-label",children:[f.jsx("span",{children:"5GHz dB"}),f.jsx("input",{type:"number",step:"1",value:a.loss5,onChange:V=>l({...a,loss5:V.target.value}),className:"input input-sm tabular-nums"})]})]}),f.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",style:{width:"100%"},children:"Save Custom Wall Spec"})]}),f.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:s.map((V,pe)=>{const ke=D.filter(Ze=>Ze.specId===V.specId).length;return f.jsxs("div",{className:"card",children:[f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[f.jsxs("span",{style:{display:"flex",alignItems:"center",gap:7,fontSize:12,fontWeight:600,color:"#f8fafc",minWidth:0},children:[f.jsx("span",{style:{width:10,height:10,borderRadius:2,background:V.color,flexShrink:0}}),f.jsx("span",{style:{whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:V.name})]}),f.jsxs("span",{className:"tabular-nums",style:{fontSize:10.5,color:"#94a3b8",background:"#162033",padding:"1px 6px",borderRadius:999,flexShrink:0},children:[ke," ",ke===1?"wall":"walls"]})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,fontSize:11,color:"#94a3b8"},children:[f.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[f.jsxs("span",{children:[R," Loss:"]}),f.jsx("input",{type:"number",step:"0.5",value:V.attenuationDb[R],onChange:Ze=>{const nt=Number(Ze.target.value)||0;e(Nt=>Nt.map(($e,At)=>At===pe?{...$e,attenuationDb:{...$e.attenuationDb,[R]:nt}}:$e))},className:"input input-sm input-num",style:{width:50,color:"#fbbf24",fontWeight:600}}),f.jsx("span",{children:"dB"})]}),f.jsxs("label",{style:{display:"inline-flex",alignItems:"center",gap:5},children:[f.jsx("span",{children:"Height:"}),f.jsx("input",{type:"number",step:"0.1",value:V.heightM,onChange:Ze=>{const nt=Number(Ze.target.value)||2.5;e(Nt=>Nt.map(($e,At)=>At===pe?{...$e,heightM:nt}:$e))},className:"input input-sm input-num",style:{width:48,color:"#38bdf8",fontWeight:600}}),f.jsx("span",{children:"m"})]})]})]},V.specId)})})]})]})]}),f.jsxs("main",{className:"workspace-main",children:[f.jsxs("div",{className:"rf-toolbar",children:[f.jsxs("div",{className:"rf-toolbar-group",children:[xe&&f.jsxs(f.Fragment,{children:[f.jsxs("button",{type:"button",onClick:()=>z(!1),className:"btn btn-sm btn-secondary",title:"Expand inspector sidebar",children:[f.jsx(wv,{size:13}),f.jsx("span",{children:"Inspector"})]}),f.jsx("div",{className:"header-divider"})]}),u.length===1&&f.jsxs(f.Fragment,{children:[f.jsxs("div",{className:"popover-anchor",ref:bt,children:[f.jsxs("button",{type:"button",onClick:()=>Et(V=>!V),className:`btn btn-sm ${Ye?"btn-accent-subtle":"btn-secondary"}`,title:"Add upper stories to simulate a multi-story building",children:[f.jsx(Md,{size:12}),f.jsx("span",{children:"Floor 1"}),f.jsx(Ws,{size:11})]}),Ye&&f.jsxs("div",{className:"popover-panel popover-panel-left",role:"dialog","aria-label":"Add floor options",style:{width:220,padding:8,gap:6},children:[f.jsxs("button",{type:"button",onClick:()=>{Et(!1),tn()},className:"btn btn-sm btn-success-subtle",style:{justifyContent:"flex-start"},children:[f.jsx(dm,{size:13}),f.jsx("span",{children:"Duplicate as Floor 2"})]}),f.jsxs("button",{type:"button",onClick:()=>{Et(!1),fn()},className:"btn btn-sm btn-secondary",style:{justifyContent:"flex-start"},children:[f.jsx(Ws,{size:13}),f.jsx("span",{children:"Add Blank Floor 2"})]})]})]}),f.jsx("div",{className:"header-divider"})]}),f.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:2},children:[f.jsx("button",{type:"button",onClick:Dt,disabled:Ve.length===0,className:"icon-btn",title:"Undo (Ctrl+Z)","aria-label":"Undo",children:f.jsx(Dv,{size:14})}),f.jsx("button",{type:"button",onClick:dn,disabled:xt.length===0,className:"icon-btn",title:"Redo (Ctrl+Y)","aria-label":"Redo",children:f.jsx(Tv,{size:14})})]}),f.jsx("div",{className:"header-divider"}),f.jsx("div",{className:"segmented",role:"group","aria-label":"Wi-Fi RF Band",children:["2.4GHz","5GHz","6GHz"].map(V=>f.jsx("button",{type:"button",onClick:()=>b(V),className:`segmented-item tabular-nums ${R===V?"active-success":""}`,children:V},V))}),f.jsxs("button",{type:"button",onClick:()=>fe(V=>!V),className:`btn btn-sm ${J?"btn-success-subtle":"btn-secondary"}`,"aria-pressed":J,title:"Toggle live RF propagation heatmap overlay",children:[f.jsx(pv,{size:12}),f.jsx("span",{children:"Heatmap"})]}),f.jsx("div",{className:"header-divider"}),f.jsxs("button",{type:"button",onClick:Mt,className:"btn btn-sm btn-accent-subtle",title:"Auto-Optimize AP placement for maximum floor coverage and signal strength",children:[f.jsx(Nv,{size:12}),f.jsx("span",{children:"Optimize"})]}),f.jsxs("button",{type:"button",onClick:St,className:`btn btn-sm ${ye?"btn-warn-subtle":"btn-secondary"}`,title:ye?"Coverage or signal strength can be improved — open RF Advisor for AP sizing & placement recommendations":"Open RF Advisor to evaluate AP count and speed targets",children:[ye?f.jsx(Vl,{size:12}):f.jsx(nv,{size:12}),f.jsx("span",{children:"RF Advisor"})]}),se>0&&f.jsxs("button",{type:"button",onClick:()=>{const V=L[0];V&&(z(!1),qt(V.id))},className:"btn btn-xs btn-warn-subtle",title:"Jump to first low-confidence wall in Wall Inspector",children:[f.jsx(Vl,{size:11}),f.jsxs("span",{className:"tabular-nums",children:[se," flagged"]})]})]}),f.jsxs("div",{className:"coverage-meter-wrap",tabIndex:0,children:[f.jsxs("div",{className:"coverage-meter","aria-label":"Floor Wi-Fi coverage summary",children:[f.jsxs("div",{className:"coverage-bar","aria-hidden":"true",children:[f.jsx("div",{style:{width:`${Xt.goodPercent}%`,background:"#10b981"}}),f.jsx("div",{style:{width:`${Xt.fairPercent}%`,background:"#f59e0b"}}),f.jsx("div",{style:{width:`${Xt.deadZonePercent}%`,background:"#ef4444"}})]}),f.jsxs("span",{className:"kpi-val tabular-nums",style:{color:"#34d399"},children:[Xt.goodPercent,"% Good"]})]}),f.jsxs("div",{className:"coverage-popover tabular-nums",children:[f.jsxs("div",{style:{fontSize:11,fontWeight:600,color:"#f8fafc",display:"flex",justifyContent:"space-between"},children:[f.jsxs("span",{children:[R," Coverage Breakdown"]}),f.jsxs("span",{style:{color:"#38bdf8"},children:[Xt.avgRssiDbm," dBm avg"]})]}),f.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[f.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[f.jsxs("span",{className:"kpi-pill",children:[f.jsx("span",{className:"kpi-dot",style:{background:"#10b981"}}),"Good (≥ -65 dBm)"]}),f.jsxs("strong",{style:{color:"#34d399"},children:[Xt.goodPercent,"%"]})]}),f.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[f.jsxs("span",{className:"kpi-pill",children:[f.jsx("span",{className:"kpi-dot",style:{background:"#f59e0b"}}),"Fair (-65 to -75 dBm)"]}),f.jsxs("strong",{style:{color:"#fbbf24"},children:[Xt.fairPercent,"%"]})]}),f.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[f.jsxs("span",{className:"kpi-pill",children:[f.jsx("span",{className:"kpi-dot",style:{background:"#ef4444"}}),"Weak (< -75 dBm)"]}),f.jsxs("strong",{style:{color:"#f87171"},children:[Xt.deadZonePercent,"%"]})]})]}),f.jsxs("div",{style:{borderTop:"1px solid #1f2937",paddingTop:7,display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:10.5,color:"#94a3b8"},children:[f.jsx("span",{children:"-85 dBm"}),f.jsx("div",{style:{flex:1,height:6,margin:"0 8px",borderRadius:999,background:"linear-gradient(90deg, #b91c1c, #f97316, #facc15, #10b981)"}}),f.jsx("span",{children:"-40 dBm"})]})]})]})]}),Ft&&xe&&f.jsxs("div",{className:"wall-quick-bar",children:[f.jsxs("div",{className:"wall-quick-specs",children:[f.jsx("span",{style:{fontSize:10.5,fontWeight:700,color:"#38bdf8",background:"rgba(56, 189, 248, 0.12)",border:"1px solid rgba(56, 189, 248, 0.25)",padding:"2px 7px",borderRadius:4,whiteSpace:"nowrap",flexShrink:0},children:Ft.id}),s.map(V=>{const pe=Ft.specId===V.specId;return f.jsxs("button",{type:"button",onClick:()=>ge(Ft.id,{specId:V.specId}),title:`${V.name} (${V.thicknessM}m × ${V.heightM}m, -${V.attenuationDb[R]} dB @ ${R})`,className:`wall-chip ${pe?"active":""}`,children:[f.jsx("span",{style:{width:8,height:8,borderRadius:2,background:V.color,display:"inline-block",flexShrink:0}}),f.jsx("span",{className:"wall-chip-label",children:dE(V)}),f.jsxs("span",{className:"tabular-nums",style:{color:"#fbbf24",fontSize:10},children:["-",V.attenuationDb[R],"dB"]})]},V.specId)})]}),f.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,flexShrink:0},children:[f.jsxs("label",{className:"checkbox-pill",style:{fontSize:11},children:[f.jsx("input",{type:"checkbox",checked:!!Ft.hasDoor,onChange:V=>ge(Ft.id,{hasDoor:V.target.checked,hasWindow:V.target.checked?!1:Ft.hasWindow})}),f.jsx("span",{children:"Door"})]}),f.jsxs("label",{className:"checkbox-pill",style:{fontSize:11},children:[f.jsx("input",{type:"checkbox",checked:!!Ft.hasWindow,onChange:V=>ge(Ft.id,{hasWindow:V.target.checked,hasDoor:V.target.checked?!1:Ft.hasDoor})}),f.jsx("span",{children:"Window"})]}),f.jsx("button",{type:"button",onClick:()=>oe(Ft.id),className:"icon-btn icon-btn-danger",title:"Delete selected wall","aria-label":"Delete selected wall",children:f.jsx(Il,{size:13})}),f.jsx("button",{type:"button",onClick:()=>I(null),className:"icon-btn",title:"Deselect wall","aria-label":"Deselect wall",children:f.jsx(Cr,{size:13})})]})]}),f.jsxs("div",{ref:Ct,style:{flex:1,display:"flex",minHeight:0,overflow:"hidden"},children:[(Ae==="split"||Ae==="2d")&&f.jsx("div",{style:{flex:Ae==="split"?`0 0 ${ft*100}%`:1,minWidth:0,height:"100%",position:"relative"},children:f.jsx(Wv,{walls:D,wallSpecs:s,accessPoints:B,otherFloors:gn,currentFloorIndex:w,currentElevationM:w*3.4,slabAttenuationDb:Jt,apCatalog:Bn,rfBand:R,widthMeters:H,heightMeters:$,rooms:ne,floorPlanDataUrl:N,heatmapDataUrl:Rn,showHeatmap:J,selectedWallId:U,onSelectWall:qt,selectedApId:F,onSelectAp:Sn,onUpdateWall:ge,onAddWall:je,onUpdateAp:ze,onAddAp:ct,onDeleteAp:rt,activeTool:K,onSelectTool:ce,defaultDrawSpecId:le})}),Ae==="split"&&f.jsx("div",{role:"separator","aria-orientation":"vertical","aria-label":"Resize 2D and 3D panes",title:"Drag to resize panes · Double-click to reset 50/50",className:`split-resizer ${He?"dragging":""}`,onPointerDown:V=>{V.preventDefault(),G(!0)},onDoubleClick:()=>gt(.5)}),(Ae==="split"||Ae==="3d")&&f.jsx("div",{style:{flex:1,minWidth:0,height:"100%",position:"relative"},children:f.jsx(rE,{floors:Yt,activeFloorIndex:w,otherFloors:gn,slabAttenuationDb:Jt,walls:D,wallSpecs:s,accessPoints:B,apCatalog:Bn,rfBand:R,rooms:ne,floorPlanDataUrl:N,heatmapDataUrl:Rn,showHeatmap:J,widthMeters:H,heightMeters:$,selectedWallId:U,onSelectWall:qt})})]})]})]}),ve&&f.jsx("div",{className:"toast-container",role:"status","aria-live":"polite",children:f.jsxs("div",{className:`toast-card toast-${ve.type||"info"}`,children:[ve.type==="loading"?f.jsx(ku,{size:15,color:"#38bdf8",className:"spin",style:{flexShrink:0,marginTop:2}}):ve.type==="success"?f.jsx(Sd,{size:15,color:"#10b981",style:{flexShrink:0,marginTop:2}}):ve.type==="error"?f.jsx(pf,{size:15,color:"#f87171",style:{flexShrink:0,marginTop:2}}):f.jsx(Tg,{size:15,color:"#38bdf8",style:{flexShrink:0,marginTop:2}}),f.jsx("span",{style:{flex:1},children:ve.text}),f.jsx("button",{type:"button",onClick:()=>we(null),className:"icon-btn",style:{width:20,height:20,flexShrink:0},title:"Dismiss notification","aria-label":"Dismiss notification",children:f.jsx(Cr,{size:12})})]})}),f.jsx(sE,{report:Ee,rfBand:R,currentApCount:B.length,onApplyPlan:ut,onClose:()=>he(null)}),Pe&&f.jsx(cE,{sheetDataUrl:Pe.dataUrl,sheetFileName:Pe.fileName,onConfirmCrops:En,onUseWholeImage:It,onClose:()=>Ce(null)})]})}Qx.createRoot(document.getElementById("root")).render(f.jsx(Xx.StrictMode,{children:f.jsx(fE,{})}));
