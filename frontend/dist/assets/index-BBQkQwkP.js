function W0(r,e){for(var t=0;t<e.length;t++){const s=e[t];if(typeof s!="string"&&!Array.isArray(s)){for(const a in s)if(a!=="default"&&!(a in r)){const l=Object.getOwnPropertyDescriptor(s,a);l&&Object.defineProperty(r,a,l.get?l:{enumerable:!0,get:()=>s[a]})}}}return Object.freeze(Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function X0(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var ed={exports:{}},eo={},td={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm;function q0(){if(Cm)return _t;Cm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function S(k){return k===null||typeof k!="object"?null:(k=x&&k[x]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function y(k,Z,ve){this.props=k,this.context=Z,this.refs=T,this.updater=ve||M}y.prototype.isReactComponent={},y.prototype.setState=function(k,Z){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,Z,"setState")},y.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function _(){}_.prototype=y.prototype;function R(k,Z,ve){this.props=k,this.context=Z,this.refs=T,this.updater=ve||M}var L=R.prototype=new _;L.constructor=R,E(L,y.prototype),L.isPureReactComponent=!0;var N=Array.isArray,W=Object.prototype.hasOwnProperty,O={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function j(k,Z,ve){var Y,de={},Se=null,ye=null;if(Z!=null)for(Y in Z.ref!==void 0&&(ye=Z.ref),Z.key!==void 0&&(Se=""+Z.key),Z)W.call(Z,Y)&&!I.hasOwnProperty(Y)&&(de[Y]=Z[Y]);var Re=arguments.length-2;if(Re===1)de.children=ve;else if(1<Re){for(var Ce=Array(Re),Oe=0;Oe<Re;Oe++)Ce[Oe]=arguments[Oe+2];de.children=Ce}if(k&&k.defaultProps)for(Y in Re=k.defaultProps,Re)de[Y]===void 0&&(de[Y]=Re[Y]);return{$$typeof:r,type:k,key:Se,ref:ye,props:de,_owner:O.current}}function w(k,Z){return{$$typeof:r,type:k.type,key:Z,ref:k.ref,props:k.props,_owner:k._owner}}function A(k){return typeof k=="object"&&k!==null&&k.$$typeof===r}function F(k){var Z={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(ve){return Z[ve]})}var oe=/\/+/g;function K(k,Z){return typeof k=="object"&&k!==null&&k.key!=null?F(""+k.key):Z.toString(36)}function pe(k,Z,ve,Y,de){var Se=typeof k;(Se==="undefined"||Se==="boolean")&&(k=null);var ye=!1;if(k===null)ye=!0;else switch(Se){case"string":case"number":ye=!0;break;case"object":switch(k.$$typeof){case r:case e:ye=!0}}if(ye)return ye=k,de=de(ye),k=Y===""?"."+K(ye,0):Y,N(de)?(ve="",k!=null&&(ve=k.replace(oe,"$&/")+"/"),pe(de,Z,ve,"",function(Oe){return Oe})):de!=null&&(A(de)&&(de=w(de,ve+(!de.key||ye&&ye.key===de.key?"":(""+de.key).replace(oe,"$&/")+"/")+k)),Z.push(de)),1;if(ye=0,Y=Y===""?".":Y+":",N(k))for(var Re=0;Re<k.length;Re++){Se=k[Re];var Ce=Y+K(Se,Re);ye+=pe(Se,Z,ve,Ce,de)}else if(Ce=S(k),typeof Ce=="function")for(k=Ce.call(k),Re=0;!(Se=k.next()).done;)Se=Se.value,Ce=Y+K(Se,Re++),ye+=pe(Se,Z,ve,Ce,de);else if(Se==="object")throw Z=String(k),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.");return ye}function ce(k,Z,ve){if(k==null)return k;var Y=[],de=0;return pe(k,Y,"","",function(Se){return Z.call(ve,Se,de++)}),Y}function ue(k){if(k._status===-1){var Z=k._result;Z=Z(),Z.then(function(ve){(k._status===0||k._status===-1)&&(k._status=1,k._result=ve)},function(ve){(k._status===0||k._status===-1)&&(k._status=2,k._result=ve)}),k._status===-1&&(k._status=0,k._result=Z)}if(k._status===1)return k._result.default;throw k._result}var me={current:null},B={transition:null},fe={ReactCurrentDispatcher:me,ReactCurrentBatchConfig:B,ReactCurrentOwner:O};function le(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:ce,forEach:function(k,Z,ve){ce(k,function(){Z.apply(this,arguments)},ve)},count:function(k){var Z=0;return ce(k,function(){Z++}),Z},toArray:function(k){return ce(k,function(Z){return Z})||[]},only:function(k){if(!A(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},_t.Component=y,_t.Fragment=t,_t.Profiler=a,_t.PureComponent=R,_t.StrictMode=s,_t.Suspense=f,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fe,_t.act=le,_t.cloneElement=function(k,Z,ve){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Y=E({},k.props),de=k.key,Se=k.ref,ye=k._owner;if(Z!=null){if(Z.ref!==void 0&&(Se=Z.ref,ye=O.current),Z.key!==void 0&&(de=""+Z.key),k.type&&k.type.defaultProps)var Re=k.type.defaultProps;for(Ce in Z)W.call(Z,Ce)&&!I.hasOwnProperty(Ce)&&(Y[Ce]=Z[Ce]===void 0&&Re!==void 0?Re[Ce]:Z[Ce])}var Ce=arguments.length-2;if(Ce===1)Y.children=ve;else if(1<Ce){Re=Array(Ce);for(var Oe=0;Oe<Ce;Oe++)Re[Oe]=arguments[Oe+2];Y.children=Re}return{$$typeof:r,type:k.type,key:de,ref:Se,props:Y,_owner:ye}},_t.createContext=function(k){return k={$$typeof:u,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},_t.createElement=j,_t.createFactory=function(k){var Z=j.bind(null,k);return Z.type=k,Z},_t.createRef=function(){return{current:null}},_t.forwardRef=function(k){return{$$typeof:h,render:k}},_t.isValidElement=A,_t.lazy=function(k){return{$$typeof:g,_payload:{_status:-1,_result:k},_init:ue}},_t.memo=function(k,Z){return{$$typeof:m,type:k,compare:Z===void 0?null:Z}},_t.startTransition=function(k){var Z=B.transition;B.transition={};try{k()}finally{B.transition=Z}},_t.unstable_act=le,_t.useCallback=function(k,Z){return me.current.useCallback(k,Z)},_t.useContext=function(k){return me.current.useContext(k)},_t.useDebugValue=function(){},_t.useDeferredValue=function(k){return me.current.useDeferredValue(k)},_t.useEffect=function(k,Z){return me.current.useEffect(k,Z)},_t.useId=function(){return me.current.useId()},_t.useImperativeHandle=function(k,Z,ve){return me.current.useImperativeHandle(k,Z,ve)},_t.useInsertionEffect=function(k,Z){return me.current.useInsertionEffect(k,Z)},_t.useLayoutEffect=function(k,Z){return me.current.useLayoutEffect(k,Z)},_t.useMemo=function(k,Z){return me.current.useMemo(k,Z)},_t.useReducer=function(k,Z,ve){return me.current.useReducer(k,Z,ve)},_t.useRef=function(k){return me.current.useRef(k)},_t.useState=function(k){return me.current.useState(k)},_t.useSyncExternalStore=function(k,Z,ve){return me.current.useSyncExternalStore(k,Z,ve)},_t.useTransition=function(){return me.current.useTransition()},_t.version="18.3.1",_t}var Rm;function zh(){return Rm||(Rm=1,td.exports=q0()),td.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function $0(){if(Nm)return eo;Nm=1;var r=zh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,m){var g,x={},S=null,M=null;m!==void 0&&(S=""+m),f.key!==void 0&&(S=""+f.key),f.ref!==void 0&&(M=f.ref);for(g in f)s.call(f,g)&&!l.hasOwnProperty(g)&&(x[g]=f[g]);if(h&&h.defaultProps)for(g in f=h.defaultProps,f)x[g]===void 0&&(x[g]=f[g]);return{$$typeof:e,type:h,key:S,ref:M,props:x,_owner:a.current}}return eo.Fragment=t,eo.jsx=u,eo.jsxs=u,eo}var Pm;function Y0(){return Pm||(Pm=1,ed.exports=$0()),ed.exports}var d=Y0(),ne=zh();const K0=X0(ne),Z0=W0({__proto__:null,default:K0},[ne]);var Al={},nd={exports:{}},On={},id={exports:{}},rd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function J0(){return Lm||(Lm=1,(function(r){function e(B,fe){var le=B.length;B.push(fe);e:for(;0<le;){var k=le-1>>>1,Z=B[k];if(0<a(Z,fe))B[k]=fe,B[le]=Z,le=k;else break e}}function t(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var fe=B[0],le=B.pop();if(le!==fe){B[0]=le;e:for(var k=0,Z=B.length,ve=Z>>>1;k<ve;){var Y=2*(k+1)-1,de=B[Y],Se=Y+1,ye=B[Se];if(0>a(de,le))Se<Z&&0>a(ye,de)?(B[k]=ye,B[Se]=le,k=Se):(B[k]=de,B[Y]=le,k=Y);else if(Se<Z&&0>a(ye,le))B[k]=ye,B[Se]=le,k=Se;else break e}}return fe}function a(B,fe){var le=B.sortIndex-fe.sortIndex;return le!==0?le:B.id-fe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();r.unstable_now=function(){return u.now()-h}}var f=[],m=[],g=1,x=null,S=3,M=!1,E=!1,T=!1,y=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function L(B){for(var fe=t(m);fe!==null;){if(fe.callback===null)s(m);else if(fe.startTime<=B)s(m),fe.sortIndex=fe.expirationTime,e(f,fe);else break;fe=t(m)}}function N(B){if(T=!1,L(B),!E)if(t(f)!==null)E=!0,ue(W);else{var fe=t(m);fe!==null&&me(N,fe.startTime-B)}}function W(B,fe){E=!1,T&&(T=!1,_(j),j=-1),M=!0;var le=S;try{for(L(fe),x=t(f);x!==null&&(!(x.expirationTime>fe)||B&&!F());){var k=x.callback;if(typeof k=="function"){x.callback=null,S=x.priorityLevel;var Z=k(x.expirationTime<=fe);fe=r.unstable_now(),typeof Z=="function"?x.callback=Z:x===t(f)&&s(f),L(fe)}else s(f);x=t(f)}if(x!==null)var ve=!0;else{var Y=t(m);Y!==null&&me(N,Y.startTime-fe),ve=!1}return ve}finally{x=null,S=le,M=!1}}var O=!1,I=null,j=-1,w=5,A=-1;function F(){return!(r.unstable_now()-A<w)}function oe(){if(I!==null){var B=r.unstable_now();A=B;var fe=!0;try{fe=I(!0,B)}finally{fe?K():(O=!1,I=null)}}else O=!1}var K;if(typeof R=="function")K=function(){R(oe)};else if(typeof MessageChannel<"u"){var pe=new MessageChannel,ce=pe.port2;pe.port1.onmessage=oe,K=function(){ce.postMessage(null)}}else K=function(){y(oe,0)};function ue(B){I=B,O||(O=!0,K())}function me(B,fe){j=y(function(){B(r.unstable_now())},fe)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_continueExecution=function(){E||M||(E=!0,ue(W))},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return S},r.unstable_getFirstCallbackNode=function(){return t(f)},r.unstable_next=function(B){switch(S){case 1:case 2:case 3:var fe=3;break;default:fe=S}var le=S;S=fe;try{return B()}finally{S=le}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(B,fe){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var le=S;S=B;try{return fe()}finally{S=le}},r.unstable_scheduleCallback=function(B,fe,le){var k=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?k+le:k):le=k,B){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=le+Z,B={id:g++,callback:fe,priorityLevel:B,startTime:le,expirationTime:Z,sortIndex:-1},le>k?(B.sortIndex=le,e(m,B),t(f)===null&&B===t(m)&&(T?(_(j),j=-1):T=!0,me(N,le-k))):(B.sortIndex=Z,e(f,B),E||M||(E=!0,ue(W))),B},r.unstable_shouldYield=F,r.unstable_wrapCallback=function(B){var fe=S;return function(){var le=S;S=fe;try{return B.apply(this,arguments)}finally{S=le}}}})(rd)),rd}var Dm;function Q0(){return Dm||(Dm=1,id.exports=J0()),id.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Im;function ex(){if(Im)return On;Im=1;var r=zh(),e=Q0();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)s.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function S(n){return f.call(x,n)?!0:f.call(g,n)?!1:m.test(n)?x[n]=!0:(g[n]=!0,!1)}function M(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,c){if(i===null||typeof i>"u"||M(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,o,c,p,v,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=b}var y={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){y[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];y[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){y[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){y[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){y[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){y[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){y[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){y[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){y[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function R(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,R);y[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,R);y[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,R);y[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),y.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){y[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function L(n,i,o,c){var p=y.hasOwnProperty(i)?y[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,p,c)&&(o=null),c||p===null?S(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):p.mustUseProperty?n[p.propertyName]=o===null?p.type===3?!1:"":o:(i=p.attributeName,c=p.attributeNamespace,o===null?n.removeAttribute(i):(p=p.type,o=p===3||p===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var N=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),O=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),F=Symbol.for("react.context"),oe=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),pe=Symbol.for("react.suspense_list"),ce=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),me=Symbol.for("react.offscreen"),B=Symbol.iterator;function fe(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,k;function Z(n){if(k===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var ve=!1;function Y(n,i){if(!n||ve)return"";ve=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ie){var c=ie}Reflect.construct(n,[],i)}else{try{i.call()}catch(ie){c=ie}n.call(i.prototype)}else{try{throw Error()}catch(ie){c=ie}n()}}catch(ie){if(ie&&c&&typeof ie.stack=="string"){for(var p=ie.stack.split(`
`),v=c.stack.split(`
`),b=p.length-1,U=v.length-1;1<=b&&0<=U&&p[b]!==v[U];)U--;for(;1<=b&&0<=U;b--,U--)if(p[b]!==v[U]){if(b!==1||U!==1)do if(b--,U--,0>U||p[b]!==v[U]){var z=`
`+p[b].replace(" at new "," at ");return n.displayName&&z.includes("<anonymous>")&&(z=z.replace("<anonymous>",n.displayName)),z}while(1<=b&&0<=U);break}}}finally{ve=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?Z(n):""}function de(n){switch(n.tag){case 5:return Z(n.type);case 16:return Z("Lazy");case 13:return Z("Suspense");case 19:return Z("SuspenseList");case 0:case 2:case 15:return n=Y(n.type,!1),n;case 11:return n=Y(n.type.render,!1),n;case 1:return n=Y(n.type,!0),n;default:return""}}function Se(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case O:return"Portal";case w:return"Profiler";case j:return"StrictMode";case K:return"Suspense";case pe:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case oe:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ce:return i=n.displayName||null,i!==null?i:Se(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return Se(n(i))}catch{}}return null}function ye(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Se(i);case 8:return i===j?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ce(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Oe(n){var i=Ce(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,v=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(b){c=""+b,v.call(this,b)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function rt(n){n._valueTracker||(n._valueTracker=Oe(n))}function it(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Ce(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function xt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function V(n,i){var o=i.checked;return le({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function Wt(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Re(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function lt(n,i){i=i.checked,i!=null&&L(n,"checked",i,!1)}function De(n,i){lt(n,i);var o=Re(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Le(n,i.type,o):i.hasOwnProperty("defaultValue")&&Le(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function te(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Le(n,i,o){(i!=="number"||xt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var ae=Array.isArray;function D(n,i,o,c){if(n=n.options,i){i={};for(var p=0;p<o.length;p++)i["$"+o[p]]=!0;for(o=0;o<n.length;o++)p=i.hasOwnProperty("$"+n[o].value),n[o].selected!==p&&(n[o].selected=p),p&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Re(o),i=null,p=0;p<n.length;p++){if(n[p].value===o){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(ae(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Re(o)}}function xe(n,i){var o=Re(i.value),c=Re(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function Ee(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $e(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ie,je=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Ie=Ie||document.createElement("div"),Ie.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Ie.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function mt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(n){Ve.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),be[i]=be[n]})});function nt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(n)&&be[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,p=nt(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,p):n[o]=p}}var Ge=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gt(n,i){if(i){if(Ge[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ut(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rt=null;function X(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,he=null,_e=null;function ze(n){if(n=za(n)){if(typeof Ue!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ho(i),Ue(n.stateNode,n.type,i))}}function Fe(n){he?_e?_e.push(n):_e=[n]:he=n}function dt(){if(he){var n=he,i=_e;if(_e=he=null,ze(n),i)for(n=0;n<i.length;n++)ze(i[n])}}function kt(n,i){return n(i)}function Jt(){}var Et=!1;function Pn(n,i,o){if(Et)return n(i,o);Et=!0;try{return kt(n,i,o)}finally{Et=!1,(he!==null||_e!==null)&&(Jt(),dt())}}function wn(n,i){var o=n.stateNode;if(o===null)return null;var c=Ho(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var xs=!1;if(h)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){xs=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{xs=!1}function Li(n,i,o,c,p,v,b,U,z){var ie=Array.prototype.slice.call(arguments,3);try{i.apply(o,ie)}catch(we){this.onError(we)}}var Di=!1,Vr=null,Gr=!1,nr=null,Mo={onError:function(n){Di=!0,Vr=n}};function ys(n,i,o,c,p,v,b,U,z){Di=!1,Vr=null,Li.apply(Mo,arguments)}function Eo(n,i,o,c,p,v,b,U,z){if(ys.apply(this,arguments),Di){if(Di){var ie=Vr;Di=!1,Vr=null}else throw Error(t(198));Gr||(Gr=!0,nr=ie)}}function xi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function wo(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function To(n){if(xi(n)!==n)throw Error(t(188))}function Mc(n){var i=n.alternate;if(!i){if(i=xi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var p=o.return;if(p===null)break;var v=p.alternate;if(v===null){if(c=p.return,c!==null){o=c;continue}break}if(p.child===v.child){for(v=p.child;v;){if(v===o)return To(p),n;if(v===c)return To(p),i;v=v.sibling}throw Error(t(188))}if(o.return!==c.return)o=p,c=v;else{for(var b=!1,U=p.child;U;){if(U===o){b=!0,o=p,c=v;break}if(U===c){b=!0,c=p,o=v;break}U=U.sibling}if(!b){for(U=v.child;U;){if(U===o){b=!0,o=v,c=p;break}if(U===c){b=!0,c=v,o=p;break}U=U.sibling}if(!b)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function P(n){return n=Mc(n),n!==null?q(n):null}function q(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=q(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,$=e.unstable_shouldYield,Pe=e.unstable_requestPaint,Ae=e.unstable_now,Ye=e.unstable_getCurrentPriorityLevel,Xe=e.unstable_ImmediatePriority,at=e.unstable_UserBlockingPriority,ct=e.unstable_NormalPriority,Ke=e.unstable_LowPriority,St=e.unstable_IdlePriority,Ct=null,yt=null;function fn(n){if(yt&&typeof yt.onCommitFiberRoot=="function")try{yt.onCommitFiberRoot(Ct,n,void 0,(n.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:bt,Je=Math.log,si=Math.LN2;function bt(n){return n>>>=0,n===0?32:31-(Je(n)/si|0)|0}var pn=64,ai=4194304;function Qt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function yi(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,p=n.suspendedLanes,v=n.pingedLanes,b=o&268435455;if(b!==0){var U=b&~p;U!==0?c=Qt(U):(v&=b,v!==0&&(c=Qt(v)))}else b=o&~p,b!==0?c=Qt(b):v!==0&&(c=Qt(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,v=i&-i,p>=v||p===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-ht(i),p=1<<o,c|=n[o],i&=~p;return c}function Dt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,v=n.pendingLanes;0<v;){var b=31-ht(v),U=1<<b,z=p[b];z===-1?((U&o)===0||(U&c)!==0)&&(p[b]=Dt(U,i)):z<=i&&(n.expiredLanes|=U),v&=~U}}function Ii(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Tn(){var n=pn;return pn<<=1,(pn&4194240)===0&&(pn=64),n}function $n(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Ln(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ht(i),n[i]=o}function bo(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var p=31-ht(o),v=1<<p;i[p]=0,c[p]=-1,n[p]=-1,o&=~v}}function Ec(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-ht(o),p=1<<c;p&i|n[c]&i&&(n[c]|=i),o&=~p}}var Nt=0;function af(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var of,wc,lf,cf,uf,Tc=!1,Ao=[],ir=null,rr=null,sr=null,Ea=new Map,wa=new Map,ar=[],fv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function df(n,i){switch(n){case"focusin":case"focusout":ir=null;break;case"dragenter":case"dragleave":rr=null;break;case"mouseover":case"mouseout":sr=null;break;case"pointerover":case"pointerout":Ea.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wa.delete(i.pointerId)}}function Ta(n,i,o,c,p,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:v,targetContainers:[p]},i!==null&&(i=za(i),i!==null&&wc(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function pv(n,i,o,c,p){switch(i){case"focusin":return ir=Ta(ir,n,i,o,c,p),!0;case"dragenter":return rr=Ta(rr,n,i,o,c,p),!0;case"mouseover":return sr=Ta(sr,n,i,o,c,p),!0;case"pointerover":var v=p.pointerId;return Ea.set(v,Ta(Ea.get(v)||null,n,i,o,c,p)),!0;case"gotpointercapture":return v=p.pointerId,wa.set(v,Ta(wa.get(v)||null,n,i,o,c,p)),!0}return!1}function hf(n){var i=Wr(n.target);if(i!==null){var o=xi(i);if(o!==null){if(i=o.tag,i===13){if(i=wo(o),i!==null){n.blockedOn=i,uf(n.priority,function(){lf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Co(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Ac(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Rt=c,o.target.dispatchEvent(c),Rt=null}else return i=za(o),i!==null&&wc(i),n.blockedOn=o,!1;i.shift()}return!0}function ff(n,i,o){Co(n)&&o.delete(i)}function mv(){Tc=!1,ir!==null&&Co(ir)&&(ir=null),rr!==null&&Co(rr)&&(rr=null),sr!==null&&Co(sr)&&(sr=null),Ea.forEach(ff),wa.forEach(ff)}function ba(n,i){n.blockedOn===i&&(n.blockedOn=null,Tc||(Tc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,mv)))}function Aa(n){function i(p){return ba(p,n)}if(0<Ao.length){ba(Ao[0],n);for(var o=1;o<Ao.length;o++){var c=Ao[o];c.blockedOn===n&&(c.blockedOn=null)}}for(ir!==null&&ba(ir,n),rr!==null&&ba(rr,n),sr!==null&&ba(sr,n),Ea.forEach(i),wa.forEach(i),o=0;o<ar.length;o++)c=ar[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<ar.length&&(o=ar[0],o.blockedOn===null);)hf(o),o.blockedOn===null&&ar.shift()}var Ss=N.ReactCurrentBatchConfig,Ro=!0;function gv(n,i,o,c){var p=Nt,v=Ss.transition;Ss.transition=null;try{Nt=1,bc(n,i,o,c)}finally{Nt=p,Ss.transition=v}}function _v(n,i,o,c){var p=Nt,v=Ss.transition;Ss.transition=null;try{Nt=4,bc(n,i,o,c)}finally{Nt=p,Ss.transition=v}}function bc(n,i,o,c){if(Ro){var p=Ac(n,i,o,c);if(p===null)Gc(n,i,c,No,o),df(n,c);else if(pv(p,n,i,o,c))c.stopPropagation();else if(df(n,c),i&4&&-1<fv.indexOf(n)){for(;p!==null;){var v=za(p);if(v!==null&&of(v),v=Ac(n,i,o,c),v===null&&Gc(n,i,c,No,o),v===p)break;p=v}p!==null&&c.stopPropagation()}else Gc(n,i,c,null,o)}}var No=null;function Ac(n,i,o,c){if(No=null,n=X(c),n=Wr(n),n!==null)if(i=xi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=wo(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return No=n,null}function pf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Ye()){case Xe:return 1;case at:return 4;case ct:case Ke:return 16;case St:return 536870912;default:return 16}default:return 16}}var or=null,Cc=null,Po=null;function mf(){if(Po)return Po;var n,i=Cc,o=i.length,c,p="value"in or?or.value:or.textContent,v=p.length;for(n=0;n<o&&i[n]===p[n];n++);var b=o-n;for(c=1;c<=b&&i[o-c]===p[v-c];c++);return Po=p.slice(n,1<c?1-c:void 0)}function Lo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Do(){return!0}function gf(){return!1}function Bn(n){function i(o,c,p,v,b){this._reactName=o,this._targetInst=p,this.type=c,this.nativeEvent=v,this.target=b,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(o=n[U],this[U]=o?o(v):v[U]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Do:gf,this.isPropagationStopped=gf,this}return le(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Do)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Do)},persist:function(){},isPersistent:Do}),i}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=Bn(Ms),Ca=le({},Ms,{view:0,detail:0}),vv=Bn(Ca),Nc,Pc,Ra,Io=le({},Ca,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ra&&(Ra&&n.type==="mousemove"?(Nc=n.screenX-Ra.screenX,Pc=n.screenY-Ra.screenY):Pc=Nc=0,Ra=n),Nc)},movementY:function(n){return"movementY"in n?n.movementY:Pc}}),_f=Bn(Io),xv=le({},Io,{dataTransfer:0}),yv=Bn(xv),Sv=le({},Ca,{relatedTarget:0}),Lc=Bn(Sv),Mv=le({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),Ev=Bn(Mv),wv=le({},Ms,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Tv=Bn(wv),bv=le({},Ms,{data:0}),vf=Bn(bv),Av={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Rv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Nv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Rv[n])?!!i[n]:!1}function Dc(){return Nv}var Pv=le({},Ca,{key:function(n){if(n.key){var i=Av[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Lo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Cv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dc,charCode:function(n){return n.type==="keypress"?Lo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Lo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Lv=Bn(Pv),Dv=le({},Io,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),xf=Bn(Dv),Iv=le({},Ca,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dc}),Uv=Bn(Iv),kv=le({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fv=Bn(kv),Ov=le({},Io,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),zv=Bn(Ov),Bv=[9,13,27,32],Ic=h&&"CompositionEvent"in window,Na=null;h&&"documentMode"in document&&(Na=document.documentMode);var jv=h&&"TextEvent"in window&&!Na,yf=h&&(!Ic||Na&&8<Na&&11>=Na),Sf=" ",Mf=!1;function Ef(n,i){switch(n){case"keyup":return Bv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Es=!1;function Hv(n,i){switch(n){case"compositionend":return wf(i);case"keypress":return i.which!==32?null:(Mf=!0,Sf);case"textInput":return n=i.data,n===Sf&&Mf?null:n;default:return null}}function Vv(n,i){if(Es)return n==="compositionend"||!Ic&&Ef(n,i)?(n=mf(),Po=Cc=or=null,Es=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return yf&&i.locale!=="ko"?null:i.data;default:return null}}var Gv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Gv[n.type]:i==="textarea"}function bf(n,i,o,c){Fe(c),i=zo(i,"onChange"),0<i.length&&(o=new Rc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var Pa=null,La=null;function Wv(n){Gf(n,0)}function Uo(n){var i=Cs(n);if(it(i))return n}function Xv(n,i){if(n==="change")return i}var Af=!1;if(h){var Uc;if(h){var kc="oninput"in document;if(!kc){var Cf=document.createElement("div");Cf.setAttribute("oninput","return;"),kc=typeof Cf.oninput=="function"}Uc=kc}else Uc=!1;Af=Uc&&(!document.documentMode||9<document.documentMode)}function Rf(){Pa&&(Pa.detachEvent("onpropertychange",Nf),La=Pa=null)}function Nf(n){if(n.propertyName==="value"&&Uo(La)){var i=[];bf(i,La,n,X(n)),Pn(Wv,i)}}function qv(n,i,o){n==="focusin"?(Rf(),Pa=i,La=o,Pa.attachEvent("onpropertychange",Nf)):n==="focusout"&&Rf()}function $v(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Uo(La)}function Yv(n,i){if(n==="click")return Uo(i)}function Kv(n,i){if(n==="input"||n==="change")return Uo(i)}function Zv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var oi=typeof Object.is=="function"?Object.is:Zv;function Da(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var p=o[c];if(!f.call(i,p)||!oi(n[p],i[p]))return!1}return!0}function Pf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Lf(n,i){var o=Pf(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Pf(o)}}function Df(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Df(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function If(){for(var n=window,i=xt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=xt(n.document)}return i}function Fc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Jv(n){var i=If(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Df(o.ownerDocument.documentElement,o)){if(c!==null&&Fc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=o.textContent.length,v=Math.min(c.start,p);c=c.end===void 0?v:Math.min(c.end,p),!n.extend&&v>c&&(p=c,c=v,v=p),p=Lf(o,v);var b=Lf(o,c);p&&b&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Qv=h&&"documentMode"in document&&11>=document.documentMode,ws=null,Oc=null,Ia=null,zc=!1;function Uf(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;zc||ws==null||ws!==xt(c)||(c=ws,"selectionStart"in c&&Fc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ia&&Da(Ia,c)||(Ia=c,c=zo(Oc,"onSelect"),0<c.length&&(i=new Rc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=ws)))}function ko(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Ts={animationend:ko("Animation","AnimationEnd"),animationiteration:ko("Animation","AnimationIteration"),animationstart:ko("Animation","AnimationStart"),transitionend:ko("Transition","TransitionEnd")},Bc={},kf={};h&&(kf=document.createElement("div").style,"AnimationEvent"in window||(delete Ts.animationend.animation,delete Ts.animationiteration.animation,delete Ts.animationstart.animation),"TransitionEvent"in window||delete Ts.transitionend.transition);function Fo(n){if(Bc[n])return Bc[n];if(!Ts[n])return n;var i=Ts[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in kf)return Bc[n]=i[o];return n}var Ff=Fo("animationend"),Of=Fo("animationiteration"),zf=Fo("animationstart"),Bf=Fo("transitionend"),jf=new Map,Hf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function lr(n,i){jf.set(n,i),l(i,[n])}for(var jc=0;jc<Hf.length;jc++){var Hc=Hf[jc],e0=Hc.toLowerCase(),t0=Hc[0].toUpperCase()+Hc.slice(1);lr(e0,"on"+t0)}lr(Ff,"onAnimationEnd"),lr(Of,"onAnimationIteration"),lr(zf,"onAnimationStart"),lr("dblclick","onDoubleClick"),lr("focusin","onFocus"),lr("focusout","onBlur"),lr(Bf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ua="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),n0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ua));function Vf(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,Eo(c,i,void 0,n),n.currentTarget=null}function Gf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],p=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var b=c.length-1;0<=b;b--){var U=c[b],z=U.instance,ie=U.currentTarget;if(U=U.listener,z!==v&&p.isPropagationStopped())break e;Vf(p,U,ie),v=z}else for(b=0;b<c.length;b++){if(U=c[b],z=U.instance,ie=U.currentTarget,U=U.listener,z!==v&&p.isPropagationStopped())break e;Vf(p,U,ie),v=z}}}if(Gr)throw n=nr,Gr=!1,nr=null,n}function Ft(n,i){var o=i[Kc];o===void 0&&(o=i[Kc]=new Set);var c=n+"__bubble";o.has(c)||(Wf(i,n,2,!1),o.add(c))}function Vc(n,i,o){var c=0;i&&(c|=4),Wf(o,n,c,i)}var Oo="_reactListening"+Math.random().toString(36).slice(2);function ka(n){if(!n[Oo]){n[Oo]=!0,s.forEach(function(o){o!=="selectionchange"&&(n0.has(o)||Vc(o,!1,n),Vc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Oo]||(i[Oo]=!0,Vc("selectionchange",!1,i))}}function Wf(n,i,o,c){switch(pf(i)){case 1:var p=gv;break;case 4:p=_v;break;default:p=bc}o=p.bind(null,i,o,n),p=void 0,!xs||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,o,{capture:!0,passive:p}):n.addEventListener(i,o,!0):p!==void 0?n.addEventListener(i,o,{passive:p}):n.addEventListener(i,o,!1)}function Gc(n,i,o,c,p){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var U=c.stateNode.containerInfo;if(U===p||U.nodeType===8&&U.parentNode===p)break;if(b===4)for(b=c.return;b!==null;){var z=b.tag;if((z===3||z===4)&&(z=b.stateNode.containerInfo,z===p||z.nodeType===8&&z.parentNode===p))return;b=b.return}for(;U!==null;){if(b=Wr(U),b===null)return;if(z=b.tag,z===5||z===6){c=v=b;continue e}U=U.parentNode}}c=c.return}Pn(function(){var ie=v,we=X(o),Te=[];e:{var Me=jf.get(n);if(Me!==void 0){var Be=Rc,We=n;switch(n){case"keypress":if(Lo(o)===0)break e;case"keydown":case"keyup":Be=Lv;break;case"focusin":We="focus",Be=Lc;break;case"focusout":We="blur",Be=Lc;break;case"beforeblur":case"afterblur":Be=Lc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=_f;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=yv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=Uv;break;case Ff:case Of:case zf:Be=Ev;break;case Bf:Be=Fv;break;case"scroll":Be=vv;break;case"wheel":Be=zv;break;case"copy":case"cut":case"paste":Be=Tv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=xf}var qe=(i&4)!==0,$t=!qe&&n==="scroll",J=qe?Me!==null?Me+"Capture":null:Me;qe=[];for(var H=ie,Q;H!==null;){Q=H;var Ne=Q.stateNode;if(Q.tag===5&&Ne!==null&&(Q=Ne,J!==null&&(Ne=wn(H,J),Ne!=null&&qe.push(Fa(H,Ne,Q)))),$t)break;H=H.return}0<qe.length&&(Me=new Be(Me,We,null,o,we),Te.push({event:Me,listeners:qe}))}}if((i&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",Me&&o!==Rt&&(We=o.relatedTarget||o.fromElement)&&(Wr(We)||We[Ui]))break e;if((Be||Me)&&(Me=we.window===we?we:(Me=we.ownerDocument)?Me.defaultView||Me.parentWindow:window,Be?(We=o.relatedTarget||o.toElement,Be=ie,We=We?Wr(We):null,We!==null&&($t=xi(We),We!==$t||We.tag!==5&&We.tag!==6)&&(We=null)):(Be=null,We=ie),Be!==We)){if(qe=_f,Ne="onMouseLeave",J="onMouseEnter",H="mouse",(n==="pointerout"||n==="pointerover")&&(qe=xf,Ne="onPointerLeave",J="onPointerEnter",H="pointer"),$t=Be==null?Me:Cs(Be),Q=We==null?Me:Cs(We),Me=new qe(Ne,H+"leave",Be,o,we),Me.target=$t,Me.relatedTarget=Q,Ne=null,Wr(we)===ie&&(qe=new qe(J,H+"enter",We,o,we),qe.target=Q,qe.relatedTarget=$t,Ne=qe),$t=Ne,Be&&We)t:{for(qe=Be,J=We,H=0,Q=qe;Q;Q=bs(Q))H++;for(Q=0,Ne=J;Ne;Ne=bs(Ne))Q++;for(;0<H-Q;)qe=bs(qe),H--;for(;0<Q-H;)J=bs(J),Q--;for(;H--;){if(qe===J||J!==null&&qe===J.alternate)break t;qe=bs(qe),J=bs(J)}qe=null}else qe=null;Be!==null&&Xf(Te,Me,Be,qe,!1),We!==null&&$t!==null&&Xf(Te,$t,We,qe,!0)}}e:{if(Me=ie?Cs(ie):window,Be=Me.nodeName&&Me.nodeName.toLowerCase(),Be==="select"||Be==="input"&&Me.type==="file")var Ze=Xv;else if(Tf(Me))if(Af)Ze=Kv;else{Ze=$v;var et=qv}else(Be=Me.nodeName)&&Be.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(Ze=Yv);if(Ze&&(Ze=Ze(n,ie))){bf(Te,Ze,o,we);break e}et&&et(n,Me,ie),n==="focusout"&&(et=Me._wrapperState)&&et.controlled&&Me.type==="number"&&Le(Me,"number",Me.value)}switch(et=ie?Cs(ie):window,n){case"focusin":(Tf(et)||et.contentEditable==="true")&&(ws=et,Oc=ie,Ia=null);break;case"focusout":Ia=Oc=ws=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,Uf(Te,o,we);break;case"selectionchange":if(Qv)break;case"keydown":case"keyup":Uf(Te,o,we)}var tt;if(Ic)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else Es?Ef(n,o)&&(ot="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(ot="onCompositionStart");ot&&(yf&&o.locale!=="ko"&&(Es||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&Es&&(tt=mf()):(or=we,Cc="value"in or?or.value:or.textContent,Es=!0)),et=zo(ie,ot),0<et.length&&(ot=new vf(ot,n,null,o,we),Te.push({event:ot,listeners:et}),tt?ot.data=tt:(tt=wf(o),tt!==null&&(ot.data=tt)))),(tt=jv?Hv(n,o):Vv(n,o))&&(ie=zo(ie,"onBeforeInput"),0<ie.length&&(we=new vf("onBeforeInput","beforeinput",null,o,we),Te.push({event:we,listeners:ie}),we.data=tt))}Gf(Te,i)})}function Fa(n,i,o){return{instance:n,listener:i,currentTarget:o}}function zo(n,i){for(var o=i+"Capture",c=[];n!==null;){var p=n,v=p.stateNode;p.tag===5&&v!==null&&(p=v,v=wn(n,o),v!=null&&c.unshift(Fa(n,v,p)),v=wn(n,i),v!=null&&c.push(Fa(n,v,p))),n=n.return}return c}function bs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Xf(n,i,o,c,p){for(var v=i._reactName,b=[];o!==null&&o!==c;){var U=o,z=U.alternate,ie=U.stateNode;if(z!==null&&z===c)break;U.tag===5&&ie!==null&&(U=ie,p?(z=wn(o,v),z!=null&&b.unshift(Fa(o,z,U))):p||(z=wn(o,v),z!=null&&b.push(Fa(o,z,U)))),o=o.return}b.length!==0&&n.push({event:i,listeners:b})}var i0=/\r\n?/g,r0=/\u0000|\uFFFD/g;function qf(n){return(typeof n=="string"?n:""+n).replace(i0,`
`).replace(r0,"")}function Bo(n,i,o){if(i=qf(i),qf(n)!==i&&o)throw Error(t(425))}function jo(){}var Wc=null,Xc=null;function qc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var $c=typeof setTimeout=="function"?setTimeout:void 0,s0=typeof clearTimeout=="function"?clearTimeout:void 0,$f=typeof Promise=="function"?Promise:void 0,a0=typeof queueMicrotask=="function"?queueMicrotask:typeof $f<"u"?function(n){return $f.resolve(null).then(n).catch(o0)}:$c;function o0(n){setTimeout(function(){throw n})}function Yc(n,i){var o=i,c=0;do{var p=o.nextSibling;if(n.removeChild(o),p&&p.nodeType===8)if(o=p.data,o==="/$"){if(c===0){n.removeChild(p),Aa(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=p}while(o);Aa(i)}function cr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Yf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var As=Math.random().toString(36).slice(2),Si="__reactFiber$"+As,Oa="__reactProps$"+As,Ui="__reactContainer$"+As,Kc="__reactEvents$"+As,l0="__reactListeners$"+As,c0="__reactHandles$"+As;function Wr(n){var i=n[Si];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ui]||o[Si]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Yf(n);n!==null;){if(o=n[Si])return o;n=Yf(n)}return i}n=o,o=n.parentNode}return null}function za(n){return n=n[Si]||n[Ui],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Cs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ho(n){return n[Oa]||null}var Zc=[],Rs=-1;function ur(n){return{current:n}}function Ot(n){0>Rs||(n.current=Zc[Rs],Zc[Rs]=null,Rs--)}function It(n,i){Rs++,Zc[Rs]=n.current,n.current=i}var dr={},mn=ur(dr),Dn=ur(!1),Xr=dr;function Ns(n,i){var o=n.type.contextTypes;if(!o)return dr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},v;for(v in o)p[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function In(n){return n=n.childContextTypes,n!=null}function Vo(){Ot(Dn),Ot(mn)}function Kf(n,i,o){if(mn.current!==dr)throw Error(t(168));It(mn,i),It(Dn,o)}function Zf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,ye(n)||"Unknown",p));return le({},o,c)}function Go(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||dr,Xr=mn.current,It(mn,n),It(Dn,Dn.current),!0}function Jf(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Zf(n,i,Xr),c.__reactInternalMemoizedMergedChildContext=n,Ot(Dn),Ot(mn),It(mn,n)):Ot(Dn),It(Dn,o)}var ki=null,Wo=!1,Jc=!1;function Qf(n){ki===null?ki=[n]:ki.push(n)}function u0(n){Wo=!0,Qf(n)}function hr(){if(!Jc&&ki!==null){Jc=!0;var n=0,i=Nt;try{var o=ki;for(Nt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}ki=null,Wo=!1}catch(p){throw ki!==null&&(ki=ki.slice(n+1)),re(Xe,hr),p}finally{Nt=i,Jc=!1}}return null}var Ps=[],Ls=0,Xo=null,qo=0,Yn=[],Kn=0,qr=null,Fi=1,Oi="";function $r(n,i){Ps[Ls++]=qo,Ps[Ls++]=Xo,Xo=n,qo=i}function ep(n,i,o){Yn[Kn++]=Fi,Yn[Kn++]=Oi,Yn[Kn++]=qr,qr=n;var c=Fi;n=Oi;var p=32-ht(c)-1;c&=~(1<<p),o+=1;var v=32-ht(i)+p;if(30<v){var b=p-p%5;v=(c&(1<<b)-1).toString(32),c>>=b,p-=b,Fi=1<<32-ht(i)+p|o<<p|c,Oi=v+n}else Fi=1<<v|o<<p|c,Oi=n}function Qc(n){n.return!==null&&($r(n,1),ep(n,1,0))}function eu(n){for(;n===Xo;)Xo=Ps[--Ls],Ps[Ls]=null,qo=Ps[--Ls],Ps[Ls]=null;for(;n===qr;)qr=Yn[--Kn],Yn[Kn]=null,Oi=Yn[--Kn],Yn[Kn]=null,Fi=Yn[--Kn],Yn[Kn]=null}var jn=null,Hn=null,jt=!1,li=null;function tp(n,i){var o=ei(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function np(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,Hn=cr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,Hn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=qr!==null?{id:Fi,overflow:Oi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=ei(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,jn=n,Hn=null,!0):!1;default:return!1}}function tu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function nu(n){if(jt){var i=Hn;if(i){var o=i;if(!np(n,i)){if(tu(n))throw Error(t(418));i=cr(o.nextSibling);var c=jn;i&&np(n,i)?tp(c,o):(n.flags=n.flags&-4097|2,jt=!1,jn=n)}}else{if(tu(n))throw Error(t(418));n.flags=n.flags&-4097|2,jt=!1,jn=n}}}function ip(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function $o(n){if(n!==jn)return!1;if(!jt)return ip(n),jt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!qc(n.type,n.memoizedProps)),i&&(i=Hn)){if(tu(n))throw rp(),Error(t(418));for(;i;)tp(n,i),i=cr(i.nextSibling)}if(ip(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Hn=cr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Hn=null}}else Hn=jn?cr(n.stateNode.nextSibling):null;return!0}function rp(){for(var n=Hn;n;)n=cr(n.nextSibling)}function Ds(){Hn=jn=null,jt=!1}function iu(n){li===null?li=[n]:li.push(n)}var d0=N.ReactCurrentBatchConfig;function Ba(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var p=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(b){var U=p.refs;b===null?delete U[v]:U[v]=b},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function Yo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function sp(n){var i=n._init;return i(n._payload)}function ap(n){function i(J,H){if(n){var Q=J.deletions;Q===null?(J.deletions=[H],J.flags|=16):Q.push(H)}}function o(J,H){if(!n)return null;for(;H!==null;)i(J,H),H=H.sibling;return null}function c(J,H){for(J=new Map;H!==null;)H.key!==null?J.set(H.key,H):J.set(H.index,H),H=H.sibling;return J}function p(J,H){return J=yr(J,H),J.index=0,J.sibling=null,J}function v(J,H,Q){return J.index=Q,n?(Q=J.alternate,Q!==null?(Q=Q.index,Q<H?(J.flags|=2,H):Q):(J.flags|=2,H)):(J.flags|=1048576,H)}function b(J){return n&&J.alternate===null&&(J.flags|=2),J}function U(J,H,Q,Ne){return H===null||H.tag!==6?(H=$u(Q,J.mode,Ne),H.return=J,H):(H=p(H,Q),H.return=J,H)}function z(J,H,Q,Ne){var Ze=Q.type;return Ze===I?we(J,H,Q.props.children,Ne,Q.key):H!==null&&(H.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&sp(Ze)===H.type)?(Ne=p(H,Q.props),Ne.ref=Ba(J,H,Q),Ne.return=J,Ne):(Ne=xl(Q.type,Q.key,Q.props,null,J.mode,Ne),Ne.ref=Ba(J,H,Q),Ne.return=J,Ne)}function ie(J,H,Q,Ne){return H===null||H.tag!==4||H.stateNode.containerInfo!==Q.containerInfo||H.stateNode.implementation!==Q.implementation?(H=Yu(Q,J.mode,Ne),H.return=J,H):(H=p(H,Q.children||[]),H.return=J,H)}function we(J,H,Q,Ne,Ze){return H===null||H.tag!==7?(H=ns(Q,J.mode,Ne,Ze),H.return=J,H):(H=p(H,Q),H.return=J,H)}function Te(J,H,Q){if(typeof H=="string"&&H!==""||typeof H=="number")return H=$u(""+H,J.mode,Q),H.return=J,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case W:return Q=xl(H.type,H.key,H.props,null,J.mode,Q),Q.ref=Ba(J,null,H),Q.return=J,Q;case O:return H=Yu(H,J.mode,Q),H.return=J,H;case ue:var Ne=H._init;return Te(J,Ne(H._payload),Q)}if(ae(H)||fe(H))return H=ns(H,J.mode,Q,null),H.return=J,H;Yo(J,H)}return null}function Me(J,H,Q,Ne){var Ze=H!==null?H.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Ze!==null?null:U(J,H,""+Q,Ne);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case W:return Q.key===Ze?z(J,H,Q,Ne):null;case O:return Q.key===Ze?ie(J,H,Q,Ne):null;case ue:return Ze=Q._init,Me(J,H,Ze(Q._payload),Ne)}if(ae(Q)||fe(Q))return Ze!==null?null:we(J,H,Q,Ne,null);Yo(J,Q)}return null}function Be(J,H,Q,Ne,Ze){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return J=J.get(Q)||null,U(H,J,""+Ne,Ze);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case W:return J=J.get(Ne.key===null?Q:Ne.key)||null,z(H,J,Ne,Ze);case O:return J=J.get(Ne.key===null?Q:Ne.key)||null,ie(H,J,Ne,Ze);case ue:var et=Ne._init;return Be(J,H,Q,et(Ne._payload),Ze)}if(ae(Ne)||fe(Ne))return J=J.get(Q)||null,we(H,J,Ne,Ze,null);Yo(H,Ne)}return null}function We(J,H,Q,Ne){for(var Ze=null,et=null,tt=H,ot=H=0,ln=null;tt!==null&&ot<Q.length;ot++){tt.index>ot?(ln=tt,tt=null):ln=tt.sibling;var At=Me(J,tt,Q[ot],Ne);if(At===null){tt===null&&(tt=ln);break}n&&tt&&At.alternate===null&&i(J,tt),H=v(At,H,ot),et===null?Ze=At:et.sibling=At,et=At,tt=ln}if(ot===Q.length)return o(J,tt),jt&&$r(J,ot),Ze;if(tt===null){for(;ot<Q.length;ot++)tt=Te(J,Q[ot],Ne),tt!==null&&(H=v(tt,H,ot),et===null?Ze=tt:et.sibling=tt,et=tt);return jt&&$r(J,ot),Ze}for(tt=c(J,tt);ot<Q.length;ot++)ln=Be(tt,J,ot,Q[ot],Ne),ln!==null&&(n&&ln.alternate!==null&&tt.delete(ln.key===null?ot:ln.key),H=v(ln,H,ot),et===null?Ze=ln:et.sibling=ln,et=ln);return n&&tt.forEach(function(Sr){return i(J,Sr)}),jt&&$r(J,ot),Ze}function qe(J,H,Q,Ne){var Ze=fe(Q);if(typeof Ze!="function")throw Error(t(150));if(Q=Ze.call(Q),Q==null)throw Error(t(151));for(var et=Ze=null,tt=H,ot=H=0,ln=null,At=Q.next();tt!==null&&!At.done;ot++,At=Q.next()){tt.index>ot?(ln=tt,tt=null):ln=tt.sibling;var Sr=Me(J,tt,At.value,Ne);if(Sr===null){tt===null&&(tt=ln);break}n&&tt&&Sr.alternate===null&&i(J,tt),H=v(Sr,H,ot),et===null?Ze=Sr:et.sibling=Sr,et=Sr,tt=ln}if(At.done)return o(J,tt),jt&&$r(J,ot),Ze;if(tt===null){for(;!At.done;ot++,At=Q.next())At=Te(J,At.value,Ne),At!==null&&(H=v(At,H,ot),et===null?Ze=At:et.sibling=At,et=At);return jt&&$r(J,ot),Ze}for(tt=c(J,tt);!At.done;ot++,At=Q.next())At=Be(tt,J,ot,At.value,Ne),At!==null&&(n&&At.alternate!==null&&tt.delete(At.key===null?ot:At.key),H=v(At,H,ot),et===null?Ze=At:et.sibling=At,et=At);return n&&tt.forEach(function(G0){return i(J,G0)}),jt&&$r(J,ot),Ze}function $t(J,H,Q,Ne){if(typeof Q=="object"&&Q!==null&&Q.type===I&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case W:e:{for(var Ze=Q.key,et=H;et!==null;){if(et.key===Ze){if(Ze=Q.type,Ze===I){if(et.tag===7){o(J,et.sibling),H=p(et,Q.props.children),H.return=J,J=H;break e}}else if(et.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===ue&&sp(Ze)===et.type){o(J,et.sibling),H=p(et,Q.props),H.ref=Ba(J,et,Q),H.return=J,J=H;break e}o(J,et);break}else i(J,et);et=et.sibling}Q.type===I?(H=ns(Q.props.children,J.mode,Ne,Q.key),H.return=J,J=H):(Ne=xl(Q.type,Q.key,Q.props,null,J.mode,Ne),Ne.ref=Ba(J,H,Q),Ne.return=J,J=Ne)}return b(J);case O:e:{for(et=Q.key;H!==null;){if(H.key===et)if(H.tag===4&&H.stateNode.containerInfo===Q.containerInfo&&H.stateNode.implementation===Q.implementation){o(J,H.sibling),H=p(H,Q.children||[]),H.return=J,J=H;break e}else{o(J,H);break}else i(J,H);H=H.sibling}H=Yu(Q,J.mode,Ne),H.return=J,J=H}return b(J);case ue:return et=Q._init,$t(J,H,et(Q._payload),Ne)}if(ae(Q))return We(J,H,Q,Ne);if(fe(Q))return qe(J,H,Q,Ne);Yo(J,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,H!==null&&H.tag===6?(o(J,H.sibling),H=p(H,Q),H.return=J,J=H):(o(J,H),H=$u(Q,J.mode,Ne),H.return=J,J=H),b(J)):o(J,H)}return $t}var Is=ap(!0),op=ap(!1),Ko=ur(null),Zo=null,Us=null,ru=null;function su(){ru=Us=Zo=null}function au(n){var i=Ko.current;Ot(Ko),n._currentValue=i}function ou(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function ks(n,i){Zo=n,ru=Us=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Un=!0),n.firstContext=null)}function Zn(n){var i=n._currentValue;if(ru!==n)if(n={context:n,memoizedValue:i,next:null},Us===null){if(Zo===null)throw Error(t(308));Us=n,Zo.dependencies={lanes:0,firstContext:n}}else Us=Us.next=n;return i}var Yr=null;function lu(n){Yr===null?Yr=[n]:Yr.push(n)}function lp(n,i,o,c){var p=i.interleaved;return p===null?(o.next=o,lu(i)):(o.next=p.next,p.next=o),i.interleaved=o,zi(n,c)}function zi(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var fr=!1;function cu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function cp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Bi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function pr(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(wt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,zi(n,o)}return p=c.interleaved,p===null?(i.next=i,lu(c)):(i.next=p.next,p.next=i),c.interleaved=i,zi(n,o)}function Jo(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Ec(n,o)}}function up(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var p=null,v=null;if(o=o.firstBaseUpdate,o!==null){do{var b={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};v===null?p=v=b:v=v.next=b,o=o.next}while(o!==null);v===null?p=v=i:v=v.next=i}else p=v=i;o={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Qo(n,i,o,c){var p=n.updateQueue;fr=!1;var v=p.firstBaseUpdate,b=p.lastBaseUpdate,U=p.shared.pending;if(U!==null){p.shared.pending=null;var z=U,ie=z.next;z.next=null,b===null?v=ie:b.next=ie,b=z;var we=n.alternate;we!==null&&(we=we.updateQueue,U=we.lastBaseUpdate,U!==b&&(U===null?we.firstBaseUpdate=ie:U.next=ie,we.lastBaseUpdate=z))}if(v!==null){var Te=p.baseState;b=0,we=ie=z=null,U=v;do{var Me=U.lane,Be=U.eventTime;if((c&Me)===Me){we!==null&&(we=we.next={eventTime:Be,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var We=n,qe=U;switch(Me=i,Be=o,qe.tag){case 1:if(We=qe.payload,typeof We=="function"){Te=We.call(Be,Te,Me);break e}Te=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=qe.payload,Me=typeof We=="function"?We.call(Be,Te,Me):We,Me==null)break e;Te=le({},Te,Me);break e;case 2:fr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,Me=p.effects,Me===null?p.effects=[U]:Me.push(U))}else Be={eventTime:Be,lane:Me,tag:U.tag,payload:U.payload,callback:U.callback,next:null},we===null?(ie=we=Be,z=Te):we=we.next=Be,b|=Me;if(U=U.next,U===null){if(U=p.shared.pending,U===null)break;Me=U,U=Me.next,Me.next=null,p.lastBaseUpdate=Me,p.shared.pending=null}}while(!0);if(we===null&&(z=Te),p.baseState=z,p.firstBaseUpdate=ie,p.lastBaseUpdate=we,i=p.shared.interleaved,i!==null){p=i;do b|=p.lane,p=p.next;while(p!==i)}else v===null&&(p.shared.lanes=0);Jr|=b,n.lanes=b,n.memoizedState=Te}}function dp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=o,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var ja={},Mi=ur(ja),Ha=ur(ja),Va=ur(ja);function Kr(n){if(n===ja)throw Error(t(174));return n}function uu(n,i){switch(It(Va,i),It(Ha,n),It(Mi,ja),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:$e(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=$e(i,n)}Ot(Mi),It(Mi,i)}function Fs(){Ot(Mi),Ot(Ha),Ot(Va)}function hp(n){Kr(Va.current);var i=Kr(Mi.current),o=$e(i,n.type);i!==o&&(It(Ha,n),It(Mi,o))}function du(n){Ha.current===n&&(Ot(Mi),Ot(Ha))}var Vt=ur(0);function el(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var hu=[];function fu(){for(var n=0;n<hu.length;n++)hu[n]._workInProgressVersionPrimary=null;hu.length=0}var tl=N.ReactCurrentDispatcher,pu=N.ReactCurrentBatchConfig,Zr=0,Gt=null,en=null,an=null,nl=!1,Ga=!1,Wa=0,h0=0;function gn(){throw Error(t(321))}function mu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!oi(n[o],i[o]))return!1;return!0}function gu(n,i,o,c,p,v){if(Zr=v,Gt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,tl.current=n===null||n.memoizedState===null?g0:_0,n=o(c,p),Ga){v=0;do{if(Ga=!1,Wa=0,25<=v)throw Error(t(301));v+=1,an=en=null,i.updateQueue=null,tl.current=v0,n=o(c,p)}while(Ga)}if(tl.current=sl,i=en!==null&&en.next!==null,Zr=0,an=en=Gt=null,nl=!1,i)throw Error(t(300));return n}function _u(){var n=Wa!==0;return Wa=0,n}function Ei(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Gt.memoizedState=an=n:an=an.next=n,an}function Jn(){if(en===null){var n=Gt.alternate;n=n!==null?n.memoizedState:null}else n=en.next;var i=an===null?Gt.memoizedState:an.next;if(i!==null)an=i,en=n;else{if(n===null)throw Error(t(310));en=n,n={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},an===null?Gt.memoizedState=an=n:an=an.next=n}return an}function Xa(n,i){return typeof i=="function"?i(n):i}function vu(n){var i=Jn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=en,p=c.baseQueue,v=o.pending;if(v!==null){if(p!==null){var b=p.next;p.next=v.next,v.next=b}c.baseQueue=p=v,o.pending=null}if(p!==null){v=p.next,c=c.baseState;var U=b=null,z=null,ie=v;do{var we=ie.lane;if((Zr&we)===we)z!==null&&(z=z.next={lane:0,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null}),c=ie.hasEagerState?ie.eagerState:n(c,ie.action);else{var Te={lane:we,action:ie.action,hasEagerState:ie.hasEagerState,eagerState:ie.eagerState,next:null};z===null?(U=z=Te,b=c):z=z.next=Te,Gt.lanes|=we,Jr|=we}ie=ie.next}while(ie!==null&&ie!==v);z===null?b=c:z.next=U,oi(c,i.memoizedState)||(Un=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=z,o.lastRenderedState=c}if(n=o.interleaved,n!==null){p=n;do v=p.lane,Gt.lanes|=v,Jr|=v,p=p.next;while(p!==n)}else p===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function xu(n){var i=Jn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,p=o.pending,v=i.memoizedState;if(p!==null){o.pending=null;var b=p=p.next;do v=n(v,b.action),b=b.next;while(b!==p);oi(v,i.memoizedState)||(Un=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),o.lastRenderedState=v}return[v,c]}function fp(){}function pp(n,i){var o=Gt,c=Jn(),p=i(),v=!oi(c.memoizedState,p);if(v&&(c.memoizedState=p,Un=!0),c=c.queue,yu(_p.bind(null,o,c,n),[n]),c.getSnapshot!==i||v||an!==null&&an.memoizedState.tag&1){if(o.flags|=2048,qa(9,gp.bind(null,o,c,p,i),void 0,null),on===null)throw Error(t(349));(Zr&30)!==0||mp(o,i,p)}return p}function mp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function gp(n,i,o,c){i.value=o,i.getSnapshot=c,vp(i)&&xp(n)}function _p(n,i,o){return o(function(){vp(i)&&xp(n)})}function vp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!oi(n,o)}catch{return!0}}function xp(n){var i=zi(n,1);i!==null&&hi(i,n,1,-1)}function yp(n){var i=Ei();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xa,lastRenderedState:n},i.queue=n,n=n.dispatch=m0.bind(null,Gt,n),[i.memoizedState,n]}function qa(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Gt.updateQueue,i===null?(i={lastEffect:null,stores:null},Gt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function Sp(){return Jn().memoizedState}function il(n,i,o,c){var p=Ei();Gt.flags|=n,p.memoizedState=qa(1|i,o,void 0,c===void 0?null:c)}function rl(n,i,o,c){var p=Jn();c=c===void 0?null:c;var v=void 0;if(en!==null){var b=en.memoizedState;if(v=b.destroy,c!==null&&mu(c,b.deps)){p.memoizedState=qa(i,o,v,c);return}}Gt.flags|=n,p.memoizedState=qa(1|i,o,v,c)}function Mp(n,i){return il(8390656,8,n,i)}function yu(n,i){return rl(2048,8,n,i)}function Ep(n,i){return rl(4,2,n,i)}function wp(n,i){return rl(4,4,n,i)}function Tp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function bp(n,i,o){return o=o!=null?o.concat([n]):null,rl(4,4,Tp.bind(null,i,n),o)}function Su(){}function Ap(n,i){var o=Jn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&mu(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function Cp(n,i){var o=Jn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&mu(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Rp(n,i,o){return(Zr&21)===0?(n.baseState&&(n.baseState=!1,Un=!0),n.memoizedState=o):(oi(o,i)||(o=Tn(),Gt.lanes|=o,Jr|=o,n.baseState=!0),i)}function f0(n,i){var o=Nt;Nt=o!==0&&4>o?o:4,n(!0);var c=pu.transition;pu.transition={};try{n(!1),i()}finally{Nt=o,pu.transition=c}}function Np(){return Jn().memoizedState}function p0(n,i,o){var c=vr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Pp(n))Lp(i,o);else if(o=lp(n,i,o,c),o!==null){var p=An();hi(o,n,c,p),Dp(o,i,c)}}function m0(n,i,o){var c=vr(n),p={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Pp(n))Lp(i,p);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var b=i.lastRenderedState,U=v(b,o);if(p.hasEagerState=!0,p.eagerState=U,oi(U,b)){var z=i.interleaved;z===null?(p.next=p,lu(i)):(p.next=z.next,z.next=p),i.interleaved=p;return}}catch{}finally{}o=lp(n,i,p,c),o!==null&&(p=An(),hi(o,n,c,p),Dp(o,i,c))}}function Pp(n){var i=n.alternate;return n===Gt||i!==null&&i===Gt}function Lp(n,i){Ga=nl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Dp(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,Ec(n,o)}}var sl={readContext:Zn,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useInsertionEffect:gn,useLayoutEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useMutableSource:gn,useSyncExternalStore:gn,useId:gn,unstable_isNewReconciler:!1},g0={readContext:Zn,useCallback:function(n,i){return Ei().memoizedState=[n,i===void 0?null:i],n},useContext:Zn,useEffect:Mp,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,il(4194308,4,Tp.bind(null,i,n),o)},useLayoutEffect:function(n,i){return il(4194308,4,n,i)},useInsertionEffect:function(n,i){return il(4,2,n,i)},useMemo:function(n,i){var o=Ei();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=Ei();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=p0.bind(null,Gt,n),[c.memoizedState,n]},useRef:function(n){var i=Ei();return n={current:n},i.memoizedState=n},useState:yp,useDebugValue:Su,useDeferredValue:function(n){return Ei().memoizedState=n},useTransition:function(){var n=yp(!1),i=n[0];return n=f0.bind(null,n[1]),Ei().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Gt,p=Ei();if(jt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),on===null)throw Error(t(349));(Zr&30)!==0||mp(c,i,o)}p.memoizedState=o;var v={value:o,getSnapshot:i};return p.queue=v,Mp(_p.bind(null,c,v,n),[n]),c.flags|=2048,qa(9,gp.bind(null,c,v,o,i),void 0,null),o},useId:function(){var n=Ei(),i=on.identifierPrefix;if(jt){var o=Oi,c=Fi;o=(c&~(1<<32-ht(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=Wa++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=h0++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},_0={readContext:Zn,useCallback:Ap,useContext:Zn,useEffect:yu,useImperativeHandle:bp,useInsertionEffect:Ep,useLayoutEffect:wp,useMemo:Cp,useReducer:vu,useRef:Sp,useState:function(){return vu(Xa)},useDebugValue:Su,useDeferredValue:function(n){var i=Jn();return Rp(i,en.memoizedState,n)},useTransition:function(){var n=vu(Xa)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:pp,useId:Np,unstable_isNewReconciler:!1},v0={readContext:Zn,useCallback:Ap,useContext:Zn,useEffect:yu,useImperativeHandle:bp,useInsertionEffect:Ep,useLayoutEffect:wp,useMemo:Cp,useReducer:xu,useRef:Sp,useState:function(){return xu(Xa)},useDebugValue:Su,useDeferredValue:function(n){var i=Jn();return en===null?i.memoizedState=n:Rp(i,en.memoizedState,n)},useTransition:function(){var n=xu(Xa)[0],i=Jn().memoizedState;return[n,i]},useMutableSource:fp,useSyncExternalStore:pp,useId:Np,unstable_isNewReconciler:!1};function ci(n,i){if(n&&n.defaultProps){i=le({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Mu(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:le({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var al={isMounted:function(n){return(n=n._reactInternals)?xi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=An(),p=vr(n),v=Bi(c,p);v.payload=i,o!=null&&(v.callback=o),i=pr(n,v,p),i!==null&&(hi(i,n,p,c),Jo(i,n,p))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=An(),p=vr(n),v=Bi(c,p);v.tag=1,v.payload=i,o!=null&&(v.callback=o),i=pr(n,v,p),i!==null&&(hi(i,n,p,c),Jo(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=An(),c=vr(n),p=Bi(o,c);p.tag=2,i!=null&&(p.callback=i),i=pr(n,p,c),i!==null&&(hi(i,n,c,o),Jo(i,n,c))}};function Ip(n,i,o,c,p,v,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,b):i.prototype&&i.prototype.isPureReactComponent?!Da(o,c)||!Da(p,v):!0}function Up(n,i,o){var c=!1,p=dr,v=i.contextType;return typeof v=="object"&&v!==null?v=Zn(v):(p=In(i)?Xr:mn.current,c=i.contextTypes,v=(c=c!=null)?Ns(n,p):dr),i=new i(o,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=al,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=v),i}function kp(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&al.enqueueReplaceState(i,i.state,null)}function Eu(n,i,o,c){var p=n.stateNode;p.props=o,p.state=n.memoizedState,p.refs={},cu(n);var v=i.contextType;typeof v=="object"&&v!==null?p.context=Zn(v):(v=In(i)?Xr:mn.current,p.context=Ns(n,v)),p.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Mu(n,i,v,o),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&al.enqueueReplaceState(p,p.state,null),Qo(n,o,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function Os(n,i){try{var o="",c=i;do o+=de(c),c=c.return;while(c);var p=o}catch(v){p=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:p,digest:null}}function wu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Tu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var x0=typeof WeakMap=="function"?WeakMap:Map;function Fp(n,i,o){o=Bi(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){fl||(fl=!0,Bu=c),Tu(n,i)},o}function Op(n,i,o){o=Bi(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;o.payload=function(){return c(p)},o.callback=function(){Tu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(o.callback=function(){Tu(n,i),typeof c!="function"&&(gr===null?gr=new Set([this]):gr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),o}function zp(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new x0;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(o)||(p.add(o),n=D0.bind(null,n,i,o),i.then(n,n))}function Bp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function jp(n,i,o,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Bi(-1,1),i.tag=2,pr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var y0=N.ReactCurrentOwner,Un=!1;function bn(n,i,o,c){i.child=n===null?op(i,null,o,c):Is(i,n.child,o,c)}function Hp(n,i,o,c,p){o=o.render;var v=i.ref;return ks(i,p),c=gu(n,i,o,c,v,p),o=_u(),n!==null&&!Un?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,ji(n,i,p)):(jt&&o&&Qc(i),i.flags|=1,bn(n,i,c,p),i.child)}function Vp(n,i,o,c,p){if(n===null){var v=o.type;return typeof v=="function"&&!qu(v)&&v.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=v,Gp(n,i,v,c,p)):(n=xl(o.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&p)===0){var b=v.memoizedProps;if(o=o.compare,o=o!==null?o:Da,o(b,c)&&n.ref===i.ref)return ji(n,i,p)}return i.flags|=1,n=yr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Gp(n,i,o,c,p){if(n!==null){var v=n.memoizedProps;if(Da(v,c)&&n.ref===i.ref)if(Un=!1,i.pendingProps=c=v,(n.lanes&p)!==0)(n.flags&131072)!==0&&(Un=!0);else return i.lanes=n.lanes,ji(n,i,p)}return bu(n,i,o,c,p)}function Wp(n,i,o){var c=i.pendingProps,p=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},It(Bs,Vn),Vn|=o;else{if((o&1073741824)===0)return n=v!==null?v.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,It(Bs,Vn),Vn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:o,It(Bs,Vn),Vn|=c}else v!==null?(c=v.baseLanes|o,i.memoizedState=null):c=o,It(Bs,Vn),Vn|=c;return bn(n,i,p,o),i.child}function Xp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function bu(n,i,o,c,p){var v=In(o)?Xr:mn.current;return v=Ns(i,v),ks(i,p),o=gu(n,i,o,c,v,p),c=_u(),n!==null&&!Un?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,ji(n,i,p)):(jt&&c&&Qc(i),i.flags|=1,bn(n,i,o,p),i.child)}function qp(n,i,o,c,p){if(In(o)){var v=!0;Go(i)}else v=!1;if(ks(i,p),i.stateNode===null)ll(n,i),Up(i,o,c),Eu(i,o,c,p),c=!0;else if(n===null){var b=i.stateNode,U=i.memoizedProps;b.props=U;var z=b.context,ie=o.contextType;typeof ie=="object"&&ie!==null?ie=Zn(ie):(ie=In(o)?Xr:mn.current,ie=Ns(i,ie));var we=o.getDerivedStateFromProps,Te=typeof we=="function"||typeof b.getSnapshotBeforeUpdate=="function";Te||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(U!==c||z!==ie)&&kp(i,b,c,ie),fr=!1;var Me=i.memoizedState;b.state=Me,Qo(i,c,b,p),z=i.memoizedState,U!==c||Me!==z||Dn.current||fr?(typeof we=="function"&&(Mu(i,o,we,c),z=i.memoizedState),(U=fr||Ip(i,o,U,c,Me,z,ie))?(Te||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=z),b.props=c,b.state=z,b.context=ie,c=U):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,cp(n,i),U=i.memoizedProps,ie=i.type===i.elementType?U:ci(i.type,U),b.props=ie,Te=i.pendingProps,Me=b.context,z=o.contextType,typeof z=="object"&&z!==null?z=Zn(z):(z=In(o)?Xr:mn.current,z=Ns(i,z));var Be=o.getDerivedStateFromProps;(we=typeof Be=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(U!==Te||Me!==z)&&kp(i,b,c,z),fr=!1,Me=i.memoizedState,b.state=Me,Qo(i,c,b,p);var We=i.memoizedState;U!==Te||Me!==We||Dn.current||fr?(typeof Be=="function"&&(Mu(i,o,Be,c),We=i.memoizedState),(ie=fr||Ip(i,o,ie,c,Me,We,z)||!1)?(we||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,We,z),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,We,z)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||U===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=We),b.props=c,b.state=We,b.context=z,c=ie):(typeof b.componentDidUpdate!="function"||U===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),c=!1)}return Au(n,i,o,c,v,p)}function Au(n,i,o,c,p,v){Xp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return p&&Jf(i,o,!1),ji(n,i,v);c=i.stateNode,y0.current=i;var U=b&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Is(i,n.child,null,v),i.child=Is(i,null,U,v)):bn(n,i,U,v),i.memoizedState=c.state,p&&Jf(i,o,!0),i.child}function $p(n){var i=n.stateNode;i.pendingContext?Kf(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Kf(n,i.context,!1),uu(n,i.containerInfo)}function Yp(n,i,o,c,p){return Ds(),iu(p),i.flags|=256,bn(n,i,o,c),i.child}var Cu={dehydrated:null,treeContext:null,retryLane:0};function Ru(n){return{baseLanes:n,cachePool:null,transitions:null}}function Kp(n,i,o){var c=i.pendingProps,p=Vt.current,v=!1,b=(i.flags&128)!==0,U;if((U=b)||(U=n!==null&&n.memoizedState===null?!1:(p&2)!==0),U?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),It(Vt,p&1),n===null)return nu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,v?(c=i.mode,v=i.child,b={mode:"hidden",children:b},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=b):v=yl(b,c,0,null),n=ns(n,c,o,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Ru(o),i.memoizedState=Cu,n):Nu(i,b));if(p=n.memoizedState,p!==null&&(U=p.dehydrated,U!==null))return S0(n,i,b,c,U,p,o);if(v){v=c.fallback,b=i.mode,p=n.child,U=p.sibling;var z={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=z,i.deletions=null):(c=yr(p,z),c.subtreeFlags=p.subtreeFlags&14680064),U!==null?v=yr(U,v):(v=ns(v,b,o,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,b=n.child.memoizedState,b=b===null?Ru(o):{baseLanes:b.baseLanes|o,cachePool:null,transitions:b.transitions},v.memoizedState=b,v.childLanes=n.childLanes&~o,i.memoizedState=Cu,c}return v=n.child,n=v.sibling,c=yr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function Nu(n,i){return i=yl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function ol(n,i,o,c){return c!==null&&iu(c),Is(i,n.child,null,o),n=Nu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function S0(n,i,o,c,p,v,b){if(o)return i.flags&256?(i.flags&=-257,c=wu(Error(t(422))),ol(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,p=i.mode,c=yl({mode:"visible",children:c.children},p,0,null),v=ns(v,p,b,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Is(i,n.child,null,b),i.child.memoizedState=Ru(b),i.memoizedState=Cu,v);if((i.mode&1)===0)return ol(n,i,b,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var U=c.dgst;return c=U,v=Error(t(419)),c=wu(v,c,void 0),ol(n,i,b,c)}if(U=(b&n.childLanes)!==0,Un||U){if(c=on,c!==null){switch(b&-b){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|b))!==0?0:p,p!==0&&p!==v.retryLane&&(v.retryLane=p,zi(n,p),hi(c,n,p,-1))}return Xu(),c=wu(Error(t(421))),ol(n,i,b,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=I0.bind(null,n),p._reactRetry=i,null):(n=v.treeContext,Hn=cr(p.nextSibling),jn=i,jt=!0,li=null,n!==null&&(Yn[Kn++]=Fi,Yn[Kn++]=Oi,Yn[Kn++]=qr,Fi=n.id,Oi=n.overflow,qr=i),i=Nu(i,c.children),i.flags|=4096,i)}function Zp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),ou(n.return,i,o)}function Pu(n,i,o,c,p){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:p}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=o,v.tailMode=p)}function Jp(n,i,o){var c=i.pendingProps,p=c.revealOrder,v=c.tail;if(bn(n,i,c.children,o),c=Vt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Zp(n,o,i);else if(n.tag===19)Zp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(It(Vt,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(o=i.child,p=null;o!==null;)n=o.alternate,n!==null&&el(n)===null&&(p=o),o=o.sibling;o=p,o===null?(p=i.child,i.child=null):(p=o.sibling,o.sibling=null),Pu(i,!1,p,o,v);break;case"backwards":for(o=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&el(n)===null){i.child=p;break}n=p.sibling,p.sibling=o,o=p,p=n}Pu(i,!0,o,null,v);break;case"together":Pu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ll(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ji(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Jr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=yr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=yr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function M0(n,i,o){switch(i.tag){case 3:$p(i),Ds();break;case 5:hp(i);break;case 1:In(i.type)&&Go(i);break;case 4:uu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;It(Ko,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(It(Vt,Vt.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?Kp(n,i,o):(It(Vt,Vt.current&1),n=ji(n,i,o),n!==null?n.sibling:null);It(Vt,Vt.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Jp(n,i,o);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),It(Vt,Vt.current),c)break;return null;case 22:case 23:return i.lanes=0,Wp(n,i,o)}return ji(n,i,o)}var Qp,Lu,em,tm;Qp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Lu=function(){},em=function(n,i,o,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Kr(Mi.current);var v=null;switch(o){case"input":p=V(n,p),c=V(n,c),v=[];break;case"select":p=le({},p,{value:void 0}),c=le({},c,{value:void 0}),v=[];break;case"textarea":p=C(n,p),c=C(n,c),v=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=jo)}gt(o,c);var b;o=null;for(ie in p)if(!c.hasOwnProperty(ie)&&p.hasOwnProperty(ie)&&p[ie]!=null)if(ie==="style"){var U=p[ie];for(b in U)U.hasOwnProperty(b)&&(o||(o={}),o[b]="")}else ie!=="dangerouslySetInnerHTML"&&ie!=="children"&&ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&ie!=="autoFocus"&&(a.hasOwnProperty(ie)?v||(v=[]):(v=v||[]).push(ie,null));for(ie in c){var z=c[ie];if(U=p!=null?p[ie]:void 0,c.hasOwnProperty(ie)&&z!==U&&(z!=null||U!=null))if(ie==="style")if(U){for(b in U)!U.hasOwnProperty(b)||z&&z.hasOwnProperty(b)||(o||(o={}),o[b]="");for(b in z)z.hasOwnProperty(b)&&U[b]!==z[b]&&(o||(o={}),o[b]=z[b])}else o||(v||(v=[]),v.push(ie,o)),o=z;else ie==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,U=U?U.__html:void 0,z!=null&&U!==z&&(v=v||[]).push(ie,z)):ie==="children"?typeof z!="string"&&typeof z!="number"||(v=v||[]).push(ie,""+z):ie!=="suppressContentEditableWarning"&&ie!=="suppressHydrationWarning"&&(a.hasOwnProperty(ie)?(z!=null&&ie==="onScroll"&&Ft("scroll",n),v||U===z||(v=[])):(v=v||[]).push(ie,z))}o&&(v=v||[]).push("style",o);var ie=v;(i.updateQueue=ie)&&(i.flags|=4)}},tm=function(n,i,o,c){o!==c&&(i.flags|=4)};function $a(n,i){if(!jt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function _n(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var p=n.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function E0(n,i,o){var c=i.pendingProps;switch(eu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(i),null;case 1:return In(i.type)&&Vo(),_n(i),null;case 3:return c=i.stateNode,Fs(),Ot(Dn),Ot(mn),fu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&($o(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,li!==null&&(Vu(li),li=null))),Lu(n,i),_n(i),null;case 5:du(i);var p=Kr(Va.current);if(o=i.type,n!==null&&i.stateNode!=null)em(n,i,o,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return _n(i),null}if(n=Kr(Mi.current),$o(i)){c=i.stateNode,o=i.type;var v=i.memoizedProps;switch(c[Si]=i,c[Oa]=v,n=(i.mode&1)!==0,o){case"dialog":Ft("cancel",c),Ft("close",c);break;case"iframe":case"object":case"embed":Ft("load",c);break;case"video":case"audio":for(p=0;p<Ua.length;p++)Ft(Ua[p],c);break;case"source":Ft("error",c);break;case"img":case"image":case"link":Ft("error",c),Ft("load",c);break;case"details":Ft("toggle",c);break;case"input":Wt(c,v),Ft("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},Ft("invalid",c);break;case"textarea":ee(c,v),Ft("invalid",c)}gt(o,v),p=null;for(var b in v)if(v.hasOwnProperty(b)){var U=v[b];b==="children"?typeof U=="string"?c.textContent!==U&&(v.suppressHydrationWarning!==!0&&Bo(c.textContent,U,n),p=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(v.suppressHydrationWarning!==!0&&Bo(c.textContent,U,n),p=["children",""+U]):a.hasOwnProperty(b)&&U!=null&&b==="onScroll"&&Ft("scroll",c)}switch(o){case"input":rt(c),te(c,v,!0);break;case"textarea":rt(c),Ee(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=jo)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(o,{is:c.is}):(n=b.createElement(o),o==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,o),n[Si]=i,n[Oa]=c,Qp(n,i,!1,!1),i.stateNode=n;e:{switch(b=ut(o,c),o){case"dialog":Ft("cancel",n),Ft("close",n),p=c;break;case"iframe":case"object":case"embed":Ft("load",n),p=c;break;case"video":case"audio":for(p=0;p<Ua.length;p++)Ft(Ua[p],n);p=c;break;case"source":Ft("error",n),p=c;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),p=c;break;case"details":Ft("toggle",n),p=c;break;case"input":Wt(n,c),p=V(n,c),Ft("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=le({},c,{value:void 0}),Ft("invalid",n);break;case"textarea":ee(n,c),p=C(n,c),Ft("invalid",n);break;default:p=c}gt(o,p),U=p;for(v in U)if(U.hasOwnProperty(v)){var z=U[v];v==="style"?st(n,z):v==="dangerouslySetInnerHTML"?(z=z?z.__html:void 0,z!=null&&je(n,z)):v==="children"?typeof z=="string"?(o!=="textarea"||z!=="")&&mt(n,z):typeof z=="number"&&mt(n,""+z):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(a.hasOwnProperty(v)?z!=null&&v==="onScroll"&&Ft("scroll",n):z!=null&&L(n,v,z,b))}switch(o){case"input":rt(n),te(n,c,!1);break;case"textarea":rt(n),Ee(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Re(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?D(n,!!c.multiple,v,!1):c.defaultValue!=null&&D(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=jo)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return _n(i),null;case 6:if(n&&i.stateNode!=null)tm(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Kr(Va.current),Kr(Mi.current),$o(i)){if(c=i.stateNode,o=i.memoizedProps,c[Si]=i,(v=c.nodeValue!==o)&&(n=jn,n!==null))switch(n.tag){case 3:Bo(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Bo(c.nodeValue,o,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[Si]=i,i.stateNode=c}return _n(i),null;case 13:if(Ot(Vt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&Hn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)rp(),Ds(),i.flags|=98560,v=!1;else if(v=$o(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Si]=i}else Ds(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;_n(i),v=!1}else li!==null&&(Vu(li),li=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Vt.current&1)!==0?tn===0&&(tn=3):Xu())),i.updateQueue!==null&&(i.flags|=4),_n(i),null);case 4:return Fs(),Lu(n,i),n===null&&ka(i.stateNode.containerInfo),_n(i),null;case 10:return au(i.type._context),_n(i),null;case 17:return In(i.type)&&Vo(),_n(i),null;case 19:if(Ot(Vt),v=i.memoizedState,v===null)return _n(i),null;if(c=(i.flags&128)!==0,b=v.rendering,b===null)if(c)$a(v,!1);else{if(tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=el(n),b!==null){for(i.flags|=128,$a(v,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)v=o,n=c,v.flags&=14680066,b=v.alternate,b===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=b.childLanes,v.lanes=b.lanes,v.child=b.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=b.memoizedProps,v.memoizedState=b.memoizedState,v.updateQueue=b.updateQueue,v.type=b.type,n=b.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return It(Vt,Vt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Ae()>js&&(i.flags|=128,c=!0,$a(v,!1),i.lanes=4194304)}else{if(!c)if(n=el(b),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),$a(v,!0),v.tail===null&&v.tailMode==="hidden"&&!b.alternate&&!jt)return _n(i),null}else 2*Ae()-v.renderingStartTime>js&&o!==1073741824&&(i.flags|=128,c=!0,$a(v,!1),i.lanes=4194304);v.isBackwards?(b.sibling=i.child,i.child=b):(o=v.last,o!==null?o.sibling=b:i.child=b,v.last=b)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Ae(),i.sibling=null,o=Vt.current,It(Vt,c?o&1|2:o&1),i):(_n(i),null);case 22:case 23:return Wu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(_n(i),i.subtreeFlags&6&&(i.flags|=8192)):_n(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function w0(n,i){switch(eu(i),i.tag){case 1:return In(i.type)&&Vo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Fs(),Ot(Dn),Ot(mn),fu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return du(i),null;case 13:if(Ot(Vt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ds()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ot(Vt),null;case 4:return Fs(),null;case 10:return au(i.type._context),null;case 22:case 23:return Wu(),null;case 24:return null;default:return null}}var cl=!1,vn=!1,T0=typeof WeakSet=="function"?WeakSet:Set,He=null;function zs(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){Xt(n,i,c)}else o.current=null}function Du(n,i,o){try{o()}catch(c){Xt(n,i,c)}}var nm=!1;function b0(n,i){if(Wc=Ro,n=If(),Fc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var p=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{o.nodeType,v.nodeType}catch{o=null;break e}var b=0,U=-1,z=-1,ie=0,we=0,Te=n,Me=null;t:for(;;){for(var Be;Te!==o||p!==0&&Te.nodeType!==3||(U=b+p),Te!==v||c!==0&&Te.nodeType!==3||(z=b+c),Te.nodeType===3&&(b+=Te.nodeValue.length),(Be=Te.firstChild)!==null;)Me=Te,Te=Be;for(;;){if(Te===n)break t;if(Me===o&&++ie===p&&(U=b),Me===v&&++we===c&&(z=b),(Be=Te.nextSibling)!==null)break;Te=Me,Me=Te.parentNode}Te=Be}o=U===-1||z===-1?null:{start:U,end:z}}else o=null}o=o||{start:0,end:0}}else o=null;for(Xc={focusedElem:n,selectionRange:o},Ro=!1,He=i;He!==null;)if(i=He,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,He=n;else for(;He!==null;){i=He;try{var We=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var qe=We.memoizedProps,$t=We.memoizedState,J=i.stateNode,H=J.getSnapshotBeforeUpdate(i.elementType===i.type?qe:ci(i.type,qe),$t);J.__reactInternalSnapshotBeforeUpdate=H}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){Xt(i,i.return,Ne)}if(n=i.sibling,n!==null){n.return=i.return,He=n;break}He=i.return}return We=nm,nm=!1,We}function Ya(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var v=p.destroy;p.destroy=void 0,v!==void 0&&Du(i,o,v)}p=p.next}while(p!==c)}}function ul(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Iu(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function im(n){var i=n.alternate;i!==null&&(n.alternate=null,im(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Si],delete i[Oa],delete i[Kc],delete i[l0],delete i[c0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rm(n){return n.tag===5||n.tag===3||n.tag===4}function sm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Uu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=jo));else if(c!==4&&(n=n.child,n!==null))for(Uu(n,i,o),n=n.sibling;n!==null;)Uu(n,i,o),n=n.sibling}function ku(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(ku(n,i,o),n=n.sibling;n!==null;)ku(n,i,o),n=n.sibling}var un=null,ui=!1;function mr(n,i,o){for(o=o.child;o!==null;)am(n,i,o),o=o.sibling}function am(n,i,o){if(yt&&typeof yt.onCommitFiberUnmount=="function")try{yt.onCommitFiberUnmount(Ct,o)}catch{}switch(o.tag){case 5:vn||zs(o,i);case 6:var c=un,p=ui;un=null,mr(n,i,o),un=c,ui=p,un!==null&&(ui?(n=un,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):un.removeChild(o.stateNode));break;case 18:un!==null&&(ui?(n=un,o=o.stateNode,n.nodeType===8?Yc(n.parentNode,o):n.nodeType===1&&Yc(n,o),Aa(n)):Yc(un,o.stateNode));break;case 4:c=un,p=ui,un=o.stateNode.containerInfo,ui=!0,mr(n,i,o),un=c,ui=p;break;case 0:case 11:case 14:case 15:if(!vn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var v=p,b=v.destroy;v=v.tag,b!==void 0&&((v&2)!==0||(v&4)!==0)&&Du(o,i,b),p=p.next}while(p!==c)}mr(n,i,o);break;case 1:if(!vn&&(zs(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(U){Xt(o,i,U)}mr(n,i,o);break;case 21:mr(n,i,o);break;case 22:o.mode&1?(vn=(c=vn)||o.memoizedState!==null,mr(n,i,o),vn=c):mr(n,i,o);break;default:mr(n,i,o)}}function om(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new T0),i.forEach(function(c){var p=U0.bind(null,n,c);o.has(c)||(o.add(c),c.then(p,p))})}}function di(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var p=o[c];try{var v=n,b=i,U=b;e:for(;U!==null;){switch(U.tag){case 5:un=U.stateNode,ui=!1;break e;case 3:un=U.stateNode.containerInfo,ui=!0;break e;case 4:un=U.stateNode.containerInfo,ui=!0;break e}U=U.return}if(un===null)throw Error(t(160));am(v,b,p),un=null,ui=!1;var z=p.alternate;z!==null&&(z.return=null),p.return=null}catch(ie){Xt(p,i,ie)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)lm(i,n),i=i.sibling}function lm(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(di(i,n),wi(n),c&4){try{Ya(3,n,n.return),ul(3,n)}catch(qe){Xt(n,n.return,qe)}try{Ya(5,n,n.return)}catch(qe){Xt(n,n.return,qe)}}break;case 1:di(i,n),wi(n),c&512&&o!==null&&zs(o,o.return);break;case 5:if(di(i,n),wi(n),c&512&&o!==null&&zs(o,o.return),n.flags&32){var p=n.stateNode;try{mt(p,"")}catch(qe){Xt(n,n.return,qe)}}if(c&4&&(p=n.stateNode,p!=null)){var v=n.memoizedProps,b=o!==null?o.memoizedProps:v,U=n.type,z=n.updateQueue;if(n.updateQueue=null,z!==null)try{U==="input"&&v.type==="radio"&&v.name!=null&&lt(p,v),ut(U,b);var ie=ut(U,v);for(b=0;b<z.length;b+=2){var we=z[b],Te=z[b+1];we==="style"?st(p,Te):we==="dangerouslySetInnerHTML"?je(p,Te):we==="children"?mt(p,Te):L(p,we,Te,ie)}switch(U){case"input":De(p,v);break;case"textarea":xe(p,v);break;case"select":var Me=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!v.multiple;var Be=v.value;Be!=null?D(p,!!v.multiple,Be,!1):Me!==!!v.multiple&&(v.defaultValue!=null?D(p,!!v.multiple,v.defaultValue,!0):D(p,!!v.multiple,v.multiple?[]:"",!1))}p[Oa]=v}catch(qe){Xt(n,n.return,qe)}}break;case 6:if(di(i,n),wi(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,v=n.memoizedProps;try{p.nodeValue=v}catch(qe){Xt(n,n.return,qe)}}break;case 3:if(di(i,n),wi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{Aa(i.containerInfo)}catch(qe){Xt(n,n.return,qe)}break;case 4:di(i,n),wi(n);break;case 13:di(i,n),wi(n),p=n.child,p.flags&8192&&(v=p.memoizedState!==null,p.stateNode.isHidden=v,!v||p.alternate!==null&&p.alternate.memoizedState!==null||(zu=Ae())),c&4&&om(n);break;case 22:if(we=o!==null&&o.memoizedState!==null,n.mode&1?(vn=(ie=vn)||we,di(i,n),vn=ie):di(i,n),wi(n),c&8192){if(ie=n.memoizedState!==null,(n.stateNode.isHidden=ie)&&!we&&(n.mode&1)!==0)for(He=n,we=n.child;we!==null;){for(Te=He=we;He!==null;){switch(Me=He,Be=Me.child,Me.tag){case 0:case 11:case 14:case 15:Ya(4,Me,Me.return);break;case 1:zs(Me,Me.return);var We=Me.stateNode;if(typeof We.componentWillUnmount=="function"){c=Me,o=Me.return;try{i=c,We.props=i.memoizedProps,We.state=i.memoizedState,We.componentWillUnmount()}catch(qe){Xt(c,o,qe)}}break;case 5:zs(Me,Me.return);break;case 22:if(Me.memoizedState!==null){dm(Te);continue}}Be!==null?(Be.return=Me,He=Be):dm(Te)}we=we.sibling}e:for(we=null,Te=n;;){if(Te.tag===5){if(we===null){we=Te;try{p=Te.stateNode,ie?(v=p.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(U=Te.stateNode,z=Te.memoizedProps.style,b=z!=null&&z.hasOwnProperty("display")?z.display:null,U.style.display=nt("display",b))}catch(qe){Xt(n,n.return,qe)}}}else if(Te.tag===6){if(we===null)try{Te.stateNode.nodeValue=ie?"":Te.memoizedProps}catch(qe){Xt(n,n.return,qe)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;we===Te&&(we=null),Te=Te.return}we===Te&&(we=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:di(i,n),wi(n),c&4&&om(n);break;case 21:break;default:di(i,n),wi(n)}}function wi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(rm(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(mt(p,""),c.flags&=-33);var v=sm(n);ku(n,v,p);break;case 3:case 4:var b=c.stateNode.containerInfo,U=sm(n);Uu(n,U,b);break;default:throw Error(t(161))}}catch(z){Xt(n,n.return,z)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function A0(n,i,o){He=n,cm(n)}function cm(n,i,o){for(var c=(n.mode&1)!==0;He!==null;){var p=He,v=p.child;if(p.tag===22&&c){var b=p.memoizedState!==null||cl;if(!b){var U=p.alternate,z=U!==null&&U.memoizedState!==null||vn;U=cl;var ie=vn;if(cl=b,(vn=z)&&!ie)for(He=p;He!==null;)b=He,z=b.child,b.tag===22&&b.memoizedState!==null?hm(p):z!==null?(z.return=b,He=z):hm(p);for(;v!==null;)He=v,cm(v),v=v.sibling;He=p,cl=U,vn=ie}um(n)}else(p.subtreeFlags&8772)!==0&&v!==null?(v.return=p,He=v):um(n)}}function um(n){for(;He!==null;){var i=He;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:vn||ul(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!vn)if(o===null)c.componentDidMount();else{var p=i.elementType===i.type?o.memoizedProps:ci(i.type,o.memoizedProps);c.componentDidUpdate(p,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&dp(i,v,c);break;case 3:var b=i.updateQueue;if(b!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}dp(i,b,o)}break;case 5:var U=i.stateNode;if(o===null&&i.flags&4){o=U;var z=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":z.autoFocus&&o.focus();break;case"img":z.src&&(o.src=z.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ie=i.alternate;if(ie!==null){var we=ie.memoizedState;if(we!==null){var Te=we.dehydrated;Te!==null&&Aa(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}vn||i.flags&512&&Iu(i)}catch(Me){Xt(i,i.return,Me)}}if(i===n){He=null;break}if(o=i.sibling,o!==null){o.return=i.return,He=o;break}He=i.return}}function dm(n){for(;He!==null;){var i=He;if(i===n){He=null;break}var o=i.sibling;if(o!==null){o.return=i.return,He=o;break}He=i.return}}function hm(n){for(;He!==null;){var i=He;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{ul(4,i)}catch(z){Xt(i,o,z)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(z){Xt(i,p,z)}}var v=i.return;try{Iu(i)}catch(z){Xt(i,v,z)}break;case 5:var b=i.return;try{Iu(i)}catch(z){Xt(i,b,z)}}}catch(z){Xt(i,i.return,z)}if(i===n){He=null;break}var U=i.sibling;if(U!==null){U.return=i.return,He=U;break}He=i.return}}var C0=Math.ceil,dl=N.ReactCurrentDispatcher,Fu=N.ReactCurrentOwner,Qn=N.ReactCurrentBatchConfig,wt=0,on=null,Kt=null,dn=0,Vn=0,Bs=ur(0),tn=0,Ka=null,Jr=0,hl=0,Ou=0,Za=null,kn=null,zu=0,js=1/0,Hi=null,fl=!1,Bu=null,gr=null,pl=!1,_r=null,ml=0,Ja=0,ju=null,gl=-1,_l=0;function An(){return(wt&6)!==0?Ae():gl!==-1?gl:gl=Ae()}function vr(n){return(n.mode&1)===0?1:(wt&2)!==0&&dn!==0?dn&-dn:d0.transition!==null?(_l===0&&(_l=Tn()),_l):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:pf(n.type)),n)}function hi(n,i,o,c){if(50<Ja)throw Ja=0,ju=null,Error(t(185));Ln(n,o,c),((wt&2)===0||n!==on)&&(n===on&&((wt&2)===0&&(hl|=o),tn===4&&xr(n,dn)),Fn(n,c),o===1&&wt===0&&(i.mode&1)===0&&(js=Ae()+500,Wo&&hr()))}function Fn(n,i){var o=n.callbackNode;qn(n,i);var c=yi(n,n===on?dn:0);if(c===0)o!==null&&se(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&se(o),i===1)n.tag===0?u0(pm.bind(null,n)):Qf(pm.bind(null,n)),a0(function(){(wt&6)===0&&hr()}),o=null;else{switch(af(c)){case 1:o=Xe;break;case 4:o=at;break;case 16:o=ct;break;case 536870912:o=St;break;default:o=ct}o=Mm(o,fm.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function fm(n,i){if(gl=-1,_l=0,(wt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(Hs()&&n.callbackNode!==o)return null;var c=yi(n,n===on?dn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=vl(n,c);else{i=c;var p=wt;wt|=2;var v=gm();(on!==n||dn!==i)&&(Hi=null,js=Ae()+500,es(n,i));do try{P0();break}catch(U){mm(n,U)}while(!0);su(),dl.current=v,wt=p,Kt!==null?i=0:(on=null,dn=0,i=tn)}if(i!==0){if(i===2&&(p=Ii(n),p!==0&&(c=p,i=Hu(n,p))),i===1)throw o=Ka,es(n,0),xr(n,c),Fn(n,Ae()),o;if(i===6)xr(n,c);else{if(p=n.current.alternate,(c&30)===0&&!R0(p)&&(i=vl(n,c),i===2&&(v=Ii(n),v!==0&&(c=v,i=Hu(n,v))),i===1))throw o=Ka,es(n,0),xr(n,c),Fn(n,Ae()),o;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ts(n,kn,Hi);break;case 3:if(xr(n,c),(c&130023424)===c&&(i=zu+500-Ae(),10<i)){if(yi(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){An(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=$c(ts.bind(null,n,kn,Hi),i);break}ts(n,kn,Hi);break;case 4:if(xr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var b=31-ht(c);v=1<<b,b=i[b],b>p&&(p=b),c&=~v}if(c=p,c=Ae()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*C0(c/1960))-c,10<c){n.timeoutHandle=$c(ts.bind(null,n,kn,Hi),c);break}ts(n,kn,Hi);break;case 5:ts(n,kn,Hi);break;default:throw Error(t(329))}}}return Fn(n,Ae()),n.callbackNode===o?fm.bind(null,n):null}function Hu(n,i){var o=Za;return n.current.memoizedState.isDehydrated&&(es(n,i).flags|=256),n=vl(n,i),n!==2&&(i=kn,kn=o,i!==null&&Vu(i)),n}function Vu(n){kn===null?kn=n:kn.push.apply(kn,n)}function R0(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var p=o[c],v=p.getSnapshot;p=p.value;try{if(!oi(v(),p))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function xr(n,i){for(i&=~Ou,i&=~hl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-ht(i),c=1<<o;n[o]=-1,i&=~c}}function pm(n){if((wt&6)!==0)throw Error(t(327));Hs();var i=yi(n,0);if((i&1)===0)return Fn(n,Ae()),null;var o=vl(n,i);if(n.tag!==0&&o===2){var c=Ii(n);c!==0&&(i=c,o=Hu(n,c))}if(o===1)throw o=Ka,es(n,0),xr(n,i),Fn(n,Ae()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ts(n,kn,Hi),Fn(n,Ae()),null}function Gu(n,i){var o=wt;wt|=1;try{return n(i)}finally{wt=o,wt===0&&(js=Ae()+500,Wo&&hr())}}function Qr(n){_r!==null&&_r.tag===0&&(wt&6)===0&&Hs();var i=wt;wt|=1;var o=Qn.transition,c=Nt;try{if(Qn.transition=null,Nt=1,n)return n()}finally{Nt=c,Qn.transition=o,wt=i,(wt&6)===0&&hr()}}function Wu(){Vn=Bs.current,Ot(Bs)}function es(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,s0(o)),Kt!==null)for(o=Kt.return;o!==null;){var c=o;switch(eu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Vo();break;case 3:Fs(),Ot(Dn),Ot(mn),fu();break;case 5:du(c);break;case 4:Fs();break;case 13:Ot(Vt);break;case 19:Ot(Vt);break;case 10:au(c.type._context);break;case 22:case 23:Wu()}o=o.return}if(on=n,Kt=n=yr(n.current,null),dn=Vn=i,tn=0,Ka=null,Ou=hl=Jr=0,kn=Za=null,Yr!==null){for(i=0;i<Yr.length;i++)if(o=Yr[i],c=o.interleaved,c!==null){o.interleaved=null;var p=c.next,v=o.pending;if(v!==null){var b=v.next;v.next=p,c.next=b}o.pending=c}Yr=null}return n}function mm(n,i){do{var o=Kt;try{if(su(),tl.current=sl,nl){for(var c=Gt.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}nl=!1}if(Zr=0,an=en=Gt=null,Ga=!1,Wa=0,Fu.current=null,o===null||o.return===null){tn=1,Ka=i,Kt=null;break}e:{var v=n,b=o.return,U=o,z=i;if(i=dn,U.flags|=32768,z!==null&&typeof z=="object"&&typeof z.then=="function"){var ie=z,we=U,Te=we.tag;if((we.mode&1)===0&&(Te===0||Te===11||Te===15)){var Me=we.alternate;Me?(we.updateQueue=Me.updateQueue,we.memoizedState=Me.memoizedState,we.lanes=Me.lanes):(we.updateQueue=null,we.memoizedState=null)}var Be=Bp(b);if(Be!==null){Be.flags&=-257,jp(Be,b,U,v,i),Be.mode&1&&zp(v,ie,i),i=Be,z=ie;var We=i.updateQueue;if(We===null){var qe=new Set;qe.add(z),i.updateQueue=qe}else We.add(z);break e}else{if((i&1)===0){zp(v,ie,i),Xu();break e}z=Error(t(426))}}else if(jt&&U.mode&1){var $t=Bp(b);if($t!==null){($t.flags&65536)===0&&($t.flags|=256),jp($t,b,U,v,i),iu(Os(z,U));break e}}v=z=Os(z,U),tn!==4&&(tn=2),Za===null?Za=[v]:Za.push(v),v=b;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var J=Fp(v,z,i);up(v,J);break e;case 1:U=z;var H=v.type,Q=v.stateNode;if((v.flags&128)===0&&(typeof H.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(gr===null||!gr.has(Q)))){v.flags|=65536,i&=-i,v.lanes|=i;var Ne=Op(v,U,i);up(v,Ne);break e}}v=v.return}while(v!==null)}vm(o)}catch(Ze){i=Ze,Kt===o&&o!==null&&(Kt=o=o.return);continue}break}while(!0)}function gm(){var n=dl.current;return dl.current=sl,n===null?sl:n}function Xu(){(tn===0||tn===3||tn===2)&&(tn=4),on===null||(Jr&268435455)===0&&(hl&268435455)===0||xr(on,dn)}function vl(n,i){var o=wt;wt|=2;var c=gm();(on!==n||dn!==i)&&(Hi=null,es(n,i));do try{N0();break}catch(p){mm(n,p)}while(!0);if(su(),wt=o,dl.current=c,Kt!==null)throw Error(t(261));return on=null,dn=0,tn}function N0(){for(;Kt!==null;)_m(Kt)}function P0(){for(;Kt!==null&&!$();)_m(Kt)}function _m(n){var i=Sm(n.alternate,n,Vn);n.memoizedProps=n.pendingProps,i===null?vm(n):Kt=i,Fu.current=null}function vm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=E0(o,i,Vn),o!==null){Kt=o;return}}else{if(o=w0(o,i),o!==null){o.flags&=32767,Kt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{tn=6,Kt=null;return}}if(i=i.sibling,i!==null){Kt=i;return}Kt=i=n}while(i!==null);tn===0&&(tn=5)}function ts(n,i,o){var c=Nt,p=Qn.transition;try{Qn.transition=null,Nt=1,L0(n,i,o,c)}finally{Qn.transition=p,Nt=c}return null}function L0(n,i,o,c){do Hs();while(_r!==null);if((wt&6)!==0)throw Error(t(327));o=n.finishedWork;var p=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=o.lanes|o.childLanes;if(bo(n,v),n===on&&(Kt=on=null,dn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||pl||(pl=!0,Mm(ct,function(){return Hs(),null})),v=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||v){v=Qn.transition,Qn.transition=null;var b=Nt;Nt=1;var U=wt;wt|=4,Fu.current=null,b0(n,o),lm(o,n),Jv(Xc),Ro=!!Wc,Xc=Wc=null,n.current=o,A0(o),Pe(),wt=U,Nt=b,Qn.transition=v}else n.current=o;if(pl&&(pl=!1,_r=n,ml=p),v=n.pendingLanes,v===0&&(gr=null),fn(o.stateNode),Fn(n,Ae()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)p=i[o],c(p.value,{componentStack:p.stack,digest:p.digest});if(fl)throw fl=!1,n=Bu,Bu=null,n;return(ml&1)!==0&&n.tag!==0&&Hs(),v=n.pendingLanes,(v&1)!==0?n===ju?Ja++:(Ja=0,ju=n):Ja=0,hr(),null}function Hs(){if(_r!==null){var n=af(ml),i=Qn.transition,o=Nt;try{if(Qn.transition=null,Nt=16>n?16:n,_r===null)var c=!1;else{if(n=_r,_r=null,ml=0,(wt&6)!==0)throw Error(t(331));var p=wt;for(wt|=4,He=n.current;He!==null;){var v=He,b=v.child;if((He.flags&16)!==0){var U=v.deletions;if(U!==null){for(var z=0;z<U.length;z++){var ie=U[z];for(He=ie;He!==null;){var we=He;switch(we.tag){case 0:case 11:case 15:Ya(8,we,v)}var Te=we.child;if(Te!==null)Te.return=we,He=Te;else for(;He!==null;){we=He;var Me=we.sibling,Be=we.return;if(im(we),we===ie){He=null;break}if(Me!==null){Me.return=Be,He=Me;break}He=Be}}}var We=v.alternate;if(We!==null){var qe=We.child;if(qe!==null){We.child=null;do{var $t=qe.sibling;qe.sibling=null,qe=$t}while(qe!==null)}}He=v}}if((v.subtreeFlags&2064)!==0&&b!==null)b.return=v,He=b;else e:for(;He!==null;){if(v=He,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Ya(9,v,v.return)}var J=v.sibling;if(J!==null){J.return=v.return,He=J;break e}He=v.return}}var H=n.current;for(He=H;He!==null;){b=He;var Q=b.child;if((b.subtreeFlags&2064)!==0&&Q!==null)Q.return=b,He=Q;else e:for(b=H;He!==null;){if(U=He,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:ul(9,U)}}catch(Ze){Xt(U,U.return,Ze)}if(U===b){He=null;break e}var Ne=U.sibling;if(Ne!==null){Ne.return=U.return,He=Ne;break e}He=U.return}}if(wt=p,hr(),yt&&typeof yt.onPostCommitFiberRoot=="function")try{yt.onPostCommitFiberRoot(Ct,n)}catch{}c=!0}return c}finally{Nt=o,Qn.transition=i}}return!1}function xm(n,i,o){i=Os(o,i),i=Fp(n,i,1),n=pr(n,i,1),i=An(),n!==null&&(Ln(n,1,i),Fn(n,i))}function Xt(n,i,o){if(n.tag===3)xm(n,n,o);else for(;i!==null;){if(i.tag===3){xm(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(gr===null||!gr.has(c))){n=Os(o,n),n=Op(i,n,1),i=pr(i,n,1),n=An(),i!==null&&(Ln(i,1,n),Fn(i,n));break}}i=i.return}}function D0(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=An(),n.pingedLanes|=n.suspendedLanes&o,on===n&&(dn&o)===o&&(tn===4||tn===3&&(dn&130023424)===dn&&500>Ae()-zu?es(n,0):Ou|=o),Fn(n,i)}function ym(n,i){i===0&&((n.mode&1)===0?i=1:(i=ai,ai<<=1,(ai&130023424)===0&&(ai=4194304)));var o=An();n=zi(n,i),n!==null&&(Ln(n,i,o),Fn(n,o))}function I0(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),ym(n,o)}function U0(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(o=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),ym(n,o)}var Sm;Sm=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Dn.current)Un=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Un=!1,M0(n,i,o);Un=(n.flags&131072)!==0}else Un=!1,jt&&(i.flags&1048576)!==0&&ep(i,qo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ll(n,i),n=i.pendingProps;var p=Ns(i,mn.current);ks(i,o),p=gu(null,i,c,n,p,o);var v=_u();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,In(c)?(v=!0,Go(i)):v=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,cu(i),p.updater=al,i.stateNode=p,p._reactInternals=i,Eu(i,c,n,o),i=Au(null,i,c,!0,v,o)):(i.tag=0,jt&&v&&Qc(i),bn(null,i,p,o),i=i.child),i;case 16:c=i.elementType;e:{switch(ll(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=F0(c),n=ci(c,n),p){case 0:i=bu(null,i,c,n,o);break e;case 1:i=qp(null,i,c,n,o);break e;case 11:i=Hp(null,i,c,n,o);break e;case 14:i=Vp(null,i,c,ci(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ci(c,p),bu(n,i,c,p,o);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ci(c,p),qp(n,i,c,p,o);case 3:e:{if($p(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,p=v.element,cp(n,i),Qo(i,c,null,o);var b=i.memoizedState;if(c=b.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){p=Os(Error(t(423)),i),i=Yp(n,i,c,o,p);break e}else if(c!==p){p=Os(Error(t(424)),i),i=Yp(n,i,c,o,p);break e}else for(Hn=cr(i.stateNode.containerInfo.firstChild),jn=i,jt=!0,li=null,o=op(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Ds(),c===p){i=ji(n,i,o);break e}bn(n,i,c,o)}i=i.child}return i;case 5:return hp(i),n===null&&nu(i),c=i.type,p=i.pendingProps,v=n!==null?n.memoizedProps:null,b=p.children,qc(c,p)?b=null:v!==null&&qc(c,v)&&(i.flags|=32),Xp(n,i),bn(n,i,b,o),i.child;case 6:return n===null&&nu(i),null;case 13:return Kp(n,i,o);case 4:return uu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Is(i,null,c,o):bn(n,i,c,o),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ci(c,p),Hp(n,i,c,p,o);case 7:return bn(n,i,i.pendingProps,o),i.child;case 8:return bn(n,i,i.pendingProps.children,o),i.child;case 12:return bn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,v=i.memoizedProps,b=p.value,It(Ko,c._currentValue),c._currentValue=b,v!==null)if(oi(v.value,b)){if(v.children===p.children&&!Dn.current){i=ji(n,i,o);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var U=v.dependencies;if(U!==null){b=v.child;for(var z=U.firstContext;z!==null;){if(z.context===c){if(v.tag===1){z=Bi(-1,o&-o),z.tag=2;var ie=v.updateQueue;if(ie!==null){ie=ie.shared;var we=ie.pending;we===null?z.next=z:(z.next=we.next,we.next=z),ie.pending=z}}v.lanes|=o,z=v.alternate,z!==null&&(z.lanes|=o),ou(v.return,o,i),U.lanes|=o;break}z=z.next}}else if(v.tag===10)b=v.type===i.type?null:v.child;else if(v.tag===18){if(b=v.return,b===null)throw Error(t(341));b.lanes|=o,U=b.alternate,U!==null&&(U.lanes|=o),ou(b,o,i),b=v.sibling}else b=v.child;if(b!==null)b.return=v;else for(b=v;b!==null;){if(b===i){b=null;break}if(v=b.sibling,v!==null){v.return=b.return,b=v;break}b=b.return}v=b}bn(n,i,p.children,o),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,ks(i,o),p=Zn(p),c=c(p),i.flags|=1,bn(n,i,c,o),i.child;case 14:return c=i.type,p=ci(c,i.pendingProps),p=ci(c.type,p),Vp(n,i,c,p,o);case 15:return Gp(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:ci(c,p),ll(n,i),i.tag=1,In(c)?(n=!0,Go(i)):n=!1,ks(i,o),Up(i,c,p),Eu(i,c,p,o),Au(null,i,c,!0,n,o);case 19:return Jp(n,i,o);case 22:return Wp(n,i,o)}throw Error(t(156,i.tag))};function Mm(n,i){return re(n,i)}function k0(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(n,i,o,c){return new k0(n,i,o,c)}function qu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function F0(n){if(typeof n=="function")return qu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===oe)return 11;if(n===ce)return 14}return 2}function yr(n,i){var o=n.alternate;return o===null?(o=ei(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function xl(n,i,o,c,p,v){var b=2;if(c=n,typeof n=="function")qu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case I:return ns(o.children,p,v,i);case j:b=8,p|=8;break;case w:return n=ei(12,o,i,p|2),n.elementType=w,n.lanes=v,n;case K:return n=ei(13,o,i,p),n.elementType=K,n.lanes=v,n;case pe:return n=ei(19,o,i,p),n.elementType=pe,n.lanes=v,n;case me:return yl(o,p,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case F:b=9;break e;case oe:b=11;break e;case ce:b=14;break e;case ue:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ei(b,o,i,p),i.elementType=n,i.type=c,i.lanes=v,i}function ns(n,i,o,c){return n=ei(7,n,c,i),n.lanes=o,n}function yl(n,i,o,c){return n=ei(22,n,c,i),n.elementType=me,n.lanes=o,n.stateNode={isHidden:!1},n}function $u(n,i,o){return n=ei(6,n,null,i),n.lanes=o,n}function Yu(n,i,o){return i=ei(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function O0(n,i,o,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$n(0),this.expirationTimes=$n(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$n(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Ku(n,i,o,c,p,v,b,U,z){return n=new O0(n,i,o,U,z),i===1?(i=1,v===!0&&(i|=8)):i=0,v=ei(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},cu(v),n}function z0(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Em(n){if(!n)return dr;n=n._reactInternals;e:{if(xi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(In(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(In(o))return Zf(n,o,i)}return i}function wm(n,i,o,c,p,v,b,U,z){return n=Ku(o,c,!0,n,p,v,b,U,z),n.context=Em(null),o=n.current,c=An(),p=vr(o),v=Bi(c,p),v.callback=i??null,pr(o,v,p),n.current.lanes=p,Ln(n,p,c),Fn(n,c),n}function Sl(n,i,o,c){var p=i.current,v=An(),b=vr(p);return o=Em(o),i.context===null?i.context=o:i.pendingContext=o,i=Bi(v,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=pr(p,i,b),n!==null&&(hi(n,p,b,v),Jo(n,p,b)),b}function Ml(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Tm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Zu(n,i){Tm(n,i),(n=n.alternate)&&Tm(n,i)}function B0(){return null}var bm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ju(n){this._internalRoot=n}El.prototype.render=Ju.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Sl(n,i,null,null)},El.prototype.unmount=Ju.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Qr(function(){Sl(null,n,null,null)}),i[Ui]=null}};function El(n){this._internalRoot=n}El.prototype.unstable_scheduleHydration=function(n){if(n){var i=cf();n={blockedOn:null,target:n,priority:i};for(var o=0;o<ar.length&&i!==0&&i<ar[o].priority;o++);ar.splice(o,0,n),o===0&&hf(n)}};function Qu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function wl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Am(){}function j0(n,i,o,c,p){if(p){if(typeof c=="function"){var v=c;c=function(){var ie=Ml(b);v.call(ie)}}var b=wm(i,c,n,0,null,!1,!1,"",Am);return n._reactRootContainer=b,n[Ui]=b.current,ka(n.nodeType===8?n.parentNode:n),Qr(),b}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var U=c;c=function(){var ie=Ml(z);U.call(ie)}}var z=Ku(n,0,!1,null,null,!1,!1,"",Am);return n._reactRootContainer=z,n[Ui]=z.current,ka(n.nodeType===8?n.parentNode:n),Qr(function(){Sl(i,z,o,c)}),z}function Tl(n,i,o,c,p){var v=o._reactRootContainer;if(v){var b=v;if(typeof p=="function"){var U=p;p=function(){var z=Ml(b);U.call(z)}}Sl(i,b,n,p)}else b=j0(o,i,n,p,c);return Ml(b)}of=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=Qt(i.pendingLanes);o!==0&&(Ec(i,o|1),Fn(i,Ae()),(wt&6)===0&&(js=Ae()+500,hr()))}break;case 13:Qr(function(){var c=zi(n,1);if(c!==null){var p=An();hi(c,n,1,p)}}),Zu(n,1)}},wc=function(n){if(n.tag===13){var i=zi(n,134217728);if(i!==null){var o=An();hi(i,n,134217728,o)}Zu(n,134217728)}},lf=function(n){if(n.tag===13){var i=vr(n),o=zi(n,i);if(o!==null){var c=An();hi(o,n,i,c)}Zu(n,i)}},cf=function(){return Nt},uf=function(n,i){var o=Nt;try{return Nt=n,i()}finally{Nt=o}},Ue=function(n,i,o){switch(i){case"input":if(De(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var p=Ho(c);if(!p)throw Error(t(90));it(c),De(c,p)}}}break;case"textarea":xe(n,o);break;case"select":i=o.value,i!=null&&D(n,!!o.multiple,i,!1)}},kt=Gu,Jt=Qr;var H0={usingClientEntryPoint:!1,Events:[za,Cs,Ho,Fe,dt,Gu]},Qa={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},V0={bundleType:Qa.bundleType,version:Qa.version,rendererPackageName:Qa.rendererPackageName,rendererConfig:Qa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=P(n),n===null?null:n.stateNode},findFiberByHostInstance:Qa.findFiberByHostInstance||B0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{Ct=bl.inject(V0),yt=bl}catch{}}return On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=H0,On.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qu(i))throw Error(t(200));return z0(n,i,null,o)},On.createRoot=function(n,i){if(!Qu(n))throw Error(t(299));var o=!1,c="",p=bm;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Ku(n,1,!1,null,null,o,!1,c,p),n[Ui]=i.current,ka(n.nodeType===8?n.parentNode:n),new Ju(i)},On.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=P(i),n=n===null?null:n.stateNode,n},On.flushSync=function(n){return Qr(n)},On.hydrate=function(n,i,o){if(!wl(i))throw Error(t(200));return Tl(null,n,i,!0,o)},On.hydrateRoot=function(n,i,o){if(!Qu(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,p=!1,v="",b=bm;if(o!=null&&(o.unstable_strictMode===!0&&(p=!0),o.identifierPrefix!==void 0&&(v=o.identifierPrefix),o.onRecoverableError!==void 0&&(b=o.onRecoverableError)),i=wm(i,null,n,1,o??null,p,!1,v,b),n[Ui]=i.current,ka(n),c)for(n=0;n<c.length;n++)o=c[n],p=o._getVersion,p=p(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,p]:i.mutableSourceEagerHydrationData.push(o,p);return new El(i)},On.render=function(n,i,o){if(!wl(i))throw Error(t(200));return Tl(null,n,i,!1,o)},On.unmountComponentAtNode=function(n){if(!wl(n))throw Error(t(40));return n._reactRootContainer?(Qr(function(){Tl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ui]=null})}),!0):!1},On.unstable_batchedUpdates=Gu,On.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!wl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Tl(n,i,o,!1,c)},On.version="18.3.1-next-f1338f8080-20240426",On}var Um;function n_(){if(Um)return nd.exports;Um=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),nd.exports=ex(),nd.exports}var km;function tx(){if(km)return Al;km=1;var r=n_();return Al.createRoot=r.createRoot,Al.hydrateRoot=r.hydrateRoot,Al}var nx=tx();n_();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function go(){return go=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var s in t)({}).hasOwnProperty.call(t,s)&&(r[s]=t[s])}return r},go.apply(null,arguments)}var Rr;(function(r){r.Pop="POP",r.Push="PUSH",r.Replace="REPLACE"})(Rr||(Rr={}));const Fm="popstate";function ix(r){r===void 0&&(r={});function e(s,a){let{pathname:l,search:u,hash:h}=s.location;return Gd("",{pathname:l,search:u,hash:h},a.state&&a.state.usr||null,a.state&&a.state.key||"default")}function t(s,a){return typeof a=="string"?a:cc(a)}return sx(e,t,null,r)}function Yt(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function i_(r,e){if(!r){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function rx(){return Math.random().toString(36).substr(2,8)}function Om(r,e){return{usr:r.state,key:r.key,idx:e}}function Gd(r,e,t,s){return t===void 0&&(t=null),go({pathname:typeof r=="string"?r:r.pathname,search:"",hash:""},typeof e=="string"?_a(e):e,{state:t,key:e&&e.key||s||rx()})}function cc(r){let{pathname:e="/",search:t="",hash:s=""}=r;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),s&&s!=="#"&&(e+=s.charAt(0)==="#"?s:"#"+s),e}function _a(r){let e={};if(r){let t=r.indexOf("#");t>=0&&(e.hash=r.substr(t),r=r.substr(0,t));let s=r.indexOf("?");s>=0&&(e.search=r.substr(s),r=r.substr(0,s)),r&&(e.pathname=r)}return e}function sx(r,e,t,s){s===void 0&&(s={});let{window:a=document.defaultView,v5Compat:l=!1}=s,u=a.history,h=Rr.Pop,f=null,m=g();m==null&&(m=0,u.replaceState(go({},u.state,{idx:m}),""));function g(){return(u.state||{idx:null}).idx}function x(){h=Rr.Pop;let y=g(),_=y==null?null:y-m;m=y,f&&f({action:h,location:T.location,delta:_})}function S(y,_){h=Rr.Push;let R=Gd(T.location,y,_);m=g()+1;let L=Om(R,m),N=T.createHref(R);try{u.pushState(L,"",N)}catch(W){if(W instanceof DOMException&&W.name==="DataCloneError")throw W;a.location.assign(N)}l&&f&&f({action:h,location:T.location,delta:1})}function M(y,_){h=Rr.Replace;let R=Gd(T.location,y,_);m=g();let L=Om(R,m),N=T.createHref(R);u.replaceState(L,"",N),l&&f&&f({action:h,location:T.location,delta:0})}function E(y){let _=a.location.origin!=="null"?a.location.origin:a.location.href,R=typeof y=="string"?y:cc(y);return R=R.replace(/ $/,"%20"),Yt(_,"No window.location.(origin|href) available to create URL for href: "+R),new URL(R,_)}let T={get action(){return h},get location(){return r(a,u)},listen(y){if(f)throw new Error("A history only accepts one active listener");return a.addEventListener(Fm,x),f=y,()=>{a.removeEventListener(Fm,x),f=null}},createHref(y){return e(a,y)},createURL:E,encodeLocation(y){let _=E(y);return{pathname:_.pathname,search:_.search,hash:_.hash}},push:S,replace:M,go(y){return u.go(y)}};return T}var zm;(function(r){r.data="data",r.deferred="deferred",r.redirect="redirect",r.error="error"})(zm||(zm={}));function ax(r,e,t){return t===void 0&&(t="/"),ox(r,e,t)}function ox(r,e,t,s){let a=typeof e=="string"?_a(e):e,l=Bh(a.pathname||"/",t);if(l==null)return null;let u=r_(r);lx(u);let h=null,f=yx(l);for(let m=0;h==null&&m<u.length;++m)h=_x(u[m],f);return h}function r_(r,e,t,s){e===void 0&&(e=[]),t===void 0&&(t=[]),s===void 0&&(s="");let a=(l,u,h)=>{let f={relativePath:h===void 0?l.path||"":h,caseSensitive:l.caseSensitive===!0,childrenIndex:u,route:l};f.relativePath.startsWith("/")&&(Yt(f.relativePath.startsWith(s),'Absolute route path "'+f.relativePath+'" nested under path '+('"'+s+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),f.relativePath=f.relativePath.slice(s.length));let m=Pr([s,f.relativePath]),g=t.concat(f);l.children&&l.children.length>0&&(Yt(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+m+'".')),r_(l.children,e,g,m)),!(l.path==null&&!l.index)&&e.push({path:m,score:mx(m,l.index),routesMeta:g})};return r.forEach((l,u)=>{var h;if(l.path===""||!((h=l.path)!=null&&h.includes("?")))a(l,u);else for(let f of s_(l.path))a(l,u,f)}),e}function s_(r){let e=r.split("/");if(e.length===0)return[];let[t,...s]=e,a=t.endsWith("?"),l=t.replace(/\?$/,"");if(s.length===0)return a?[l,""]:[l];let u=s_(s.join("/")),h=[];return h.push(...u.map(f=>f===""?l:[l,f].join("/"))),a&&h.push(...u),h.map(f=>r.startsWith("/")&&f===""?"/":f)}function lx(r){r.sort((e,t)=>e.score!==t.score?t.score-e.score:gx(e.routesMeta.map(s=>s.childrenIndex),t.routesMeta.map(s=>s.childrenIndex)))}const cx=/^:[\w-]+$/,ux=3,dx=2,hx=1,fx=10,px=-2,Bm=r=>r==="*";function mx(r,e){let t=r.split("/"),s=t.length;return t.some(Bm)&&(s+=px),e&&(s+=dx),t.filter(a=>!Bm(a)).reduce((a,l)=>a+(cx.test(l)?ux:l===""?hx:fx),s)}function gx(r,e){return r.length===e.length&&r.slice(0,-1).every((s,a)=>s===e[a])?r[r.length-1]-e[e.length-1]:0}function _x(r,e,t){let{routesMeta:s}=r,a={},l="/",u=[];for(let h=0;h<s.length;++h){let f=s[h],m=h===s.length-1,g=l==="/"?e:e.slice(l.length)||"/",x=vx({path:f.relativePath,caseSensitive:f.caseSensitive,end:m},g),S=f.route;if(!x)return null;Object.assign(a,x.params),u.push({params:a,pathname:Pr([l,x.pathname]),pathnameBase:Ex(Pr([l,x.pathnameBase])),route:S}),x.pathnameBase!=="/"&&(l=Pr([l,x.pathnameBase]))}return u}function vx(r,e){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[t,s]=xx(r.path,r.caseSensitive,r.end),a=e.match(t);if(!a)return null;let l=a[0],u=l.replace(/(.)\/+$/,"$1"),h=a.slice(1);return{params:s.reduce((m,g,x)=>{let{paramName:S,isOptional:M}=g;if(S==="*"){let T=h[x]||"";u=l.slice(0,l.length-T.length).replace(/(.)\/+$/,"$1")}const E=h[x];return M&&!E?m[S]=void 0:m[S]=(E||"").replace(/%2F/g,"/"),m},{}),pathname:l,pathnameBase:u,pattern:r}}function xx(r,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),i_(r==="*"||!r.endsWith("*")||r.endsWith("/*"),'Route path "'+r+'" will be treated as if it were '+('"'+r.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+r.replace(/\*$/,"/*")+'".'));let s=[],a="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,h,f)=>(s.push({paramName:h,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)"));return r.endsWith("*")?(s.push({paramName:"*"}),a+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?a+="\\/*$":r!==""&&r!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,e?void 0:"i"),s]}function yx(r){try{return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return i_(!1,'The URL path "'+r+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),r}}function Bh(r,e){if(e==="/")return r;if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,s=r.charAt(t);return s&&s!=="/"?null:r.slice(t)||"/"}function Sx(r,e){e===void 0&&(e="/");let{pathname:t,search:s="",hash:a=""}=typeof r=="string"?_a(r):r,l;return t?(t=a_(t),t.startsWith("/")?l=jm(t.substring(1),"/"):l=jm(t,e)):l=e,{pathname:l,search:wx(s),hash:Tx(a)}}function jm(r,e){let t=e.replace(/\/+$/,"").split("/");return r.split("/").forEach(a=>{a===".."?t.length>1&&t.pop():a!=="."&&t.push(a)}),t.length>1?t.join("/"):"/"}function sd(r,e,t,s){return"Cannot include a '"+r+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(s)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Mx(r){return r.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function jh(r,e){let t=Mx(r);return e?t.map((s,a)=>a===t.length-1?s.pathname:s.pathnameBase):t.map(s=>s.pathnameBase)}function Hh(r,e,t,s){s===void 0&&(s=!1);let a;typeof r=="string"?a=_a(r):(a=go({},r),Yt(!a.pathname||!a.pathname.includes("?"),sd("?","pathname","search",a)),Yt(!a.pathname||!a.pathname.includes("#"),sd("#","pathname","hash",a)),Yt(!a.search||!a.search.includes("#"),sd("#","search","hash",a)));let l=r===""||a.pathname==="",u=l?"/":a.pathname,h;if(u==null)h=t;else{let x=e.length-1;if(!s&&u.startsWith("..")){let S=u.split("/");for(;S[0]==="..";)S.shift(),x-=1;a.pathname=S.join("/")}h=x>=0?e[x]:"/"}let f=Sx(a,h),m=u&&u!=="/"&&u.endsWith("/"),g=(l||u===".")&&t.endsWith("/");return!f.pathname.endsWith("/")&&(m||g)&&(f.pathname+="/"),f}const a_=r=>r.replace(/\/\/+/g,"/"),Pr=r=>a_(r.join("/")),Ex=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),wx=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,Tx=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function bx(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}const o_=["post","put","patch","delete"];new Set(o_);const Ax=["get",...o_];new Set(Ax);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function _o(){return _o=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var s in t)({}).hasOwnProperty.call(t,s)&&(r[s]=t[s])}return r},_o.apply(null,arguments)}const Vh=ne.createContext(null),Cx=ne.createContext(null),zr=ne.createContext(null),gc=ne.createContext(null),Br=ne.createContext({outlet:null,matches:[],isDataRoute:!1}),l_=ne.createContext(null);function Rx(r,e){let{relative:t}=e===void 0?{}:e;va()||Yt(!1);let{basename:s,navigator:a}=ne.useContext(zr),{hash:l,pathname:u,search:h}=u_(r,{relative:t}),f=u;return s!=="/"&&(f=u==="/"?s:Pr([s,u])),a.createHref({pathname:f,search:h,hash:l})}function va(){return ne.useContext(gc)!=null}function jr(){return va()||Yt(!1),ne.useContext(gc).location}function c_(r){ne.useContext(zr).static||ne.useLayoutEffect(r)}function _c(){let{isDataRoute:r}=ne.useContext(Br);return r?Hx():Nx()}function Nx(){va()||Yt(!1);let r=ne.useContext(Vh),{basename:e,future:t,navigator:s}=ne.useContext(zr),{matches:a}=ne.useContext(Br),{pathname:l}=jr(),u=JSON.stringify(jh(a,t.v7_relativeSplatPath)),h=ne.useRef(!1);return c_(()=>{h.current=!0}),ne.useCallback(function(m,g){if(g===void 0&&(g={}),!h.current)return;if(typeof m=="number"){s.go(m);return}let x=Hh(m,JSON.parse(u),l,g.relative==="path");r==null&&e!=="/"&&(x.pathname=x.pathname==="/"?e:Pr([e,x.pathname])),(g.replace?s.replace:s.push)(x,g.state,g)},[e,s,u,l,r])}function u_(r,e){let{relative:t}=e===void 0?{}:e,{future:s}=ne.useContext(zr),{matches:a}=ne.useContext(Br),{pathname:l}=jr(),u=JSON.stringify(jh(a,s.v7_relativeSplatPath));return ne.useMemo(()=>Hh(r,JSON.parse(u),l,t==="path"),[r,u,l,t])}function Px(r,e){return Lx(r,e)}function Lx(r,e,t,s){va()||Yt(!1);let{navigator:a}=ne.useContext(zr),{matches:l}=ne.useContext(Br),u=l[l.length-1],h=u?u.params:{};u&&u.pathname;let f=u?u.pathnameBase:"/";u&&u.route;let m=jr(),g;if(e){var x;let y=typeof e=="string"?_a(e):e;f==="/"||(x=y.pathname)!=null&&x.startsWith(f)||Yt(!1),g=y}else g=m;let S=g.pathname||"/",M=S;if(f!=="/"){let y=f.replace(/^\//,"").split("/");M="/"+S.replace(/^\//,"").split("/").slice(y.length).join("/")}let E=ax(r,{pathname:M}),T=Fx(E&&E.map(y=>Object.assign({},y,{params:Object.assign({},h,y.params),pathname:Pr([f,a.encodeLocation?a.encodeLocation(y.pathname).pathname:y.pathname]),pathnameBase:y.pathnameBase==="/"?f:Pr([f,a.encodeLocation?a.encodeLocation(y.pathnameBase).pathname:y.pathnameBase])})),l,t,s);return e&&T?ne.createElement(gc.Provider,{value:{location:_o({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:Rr.Pop}},T):T}function Dx(){let r=jx(),e=bx(r)?r.status+" "+r.statusText:r instanceof Error?r.message:JSON.stringify(r),t=r instanceof Error?r.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return ne.createElement(ne.Fragment,null,ne.createElement("h2",null,"Unexpected Application Error!"),ne.createElement("h3",{style:{fontStyle:"italic"}},e),t?ne.createElement("pre",{style:a},t):null,null)}const Ix=ne.createElement(Dx,null);class Ux extends ne.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?ne.createElement(Br.Provider,{value:this.props.routeContext},ne.createElement(l_.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function kx(r){let{routeContext:e,match:t,children:s}=r,a=ne.useContext(Vh);return a&&a.static&&a.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=t.route.id),ne.createElement(Br.Provider,{value:e},s)}function Fx(r,e,t,s){var a;if(e===void 0&&(e=[]),t===void 0&&(t=null),s===void 0&&(s=null),r==null){var l;if(!t)return null;if(t.errors)r=t.matches;else if((l=s)!=null&&l.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)r=t.matches;else return null}let u=r,h=(a=t)==null?void 0:a.errors;if(h!=null){let g=u.findIndex(x=>x.route.id&&(h==null?void 0:h[x.route.id])!==void 0);g>=0||Yt(!1),u=u.slice(0,Math.min(u.length,g+1))}let f=!1,m=-1;if(t&&s&&s.v7_partialHydration)for(let g=0;g<u.length;g++){let x=u[g];if((x.route.HydrateFallback||x.route.hydrateFallbackElement)&&(m=g),x.route.id){let{loaderData:S,errors:M}=t,E=x.route.loader&&S[x.route.id]===void 0&&(!M||M[x.route.id]===void 0);if(x.route.lazy||E){f=!0,m>=0?u=u.slice(0,m+1):u=[u[0]];break}}}return u.reduceRight((g,x,S)=>{let M,E=!1,T=null,y=null;t&&(M=h&&x.route.id?h[x.route.id]:void 0,T=x.route.errorElement||Ix,f&&(m<0&&S===0?(Vx("route-fallback"),E=!0,y=null):m===S&&(E=!0,y=x.route.hydrateFallbackElement||null)));let _=e.concat(u.slice(0,S+1)),R=()=>{let L;return M?L=T:E?L=y:x.route.Component?L=ne.createElement(x.route.Component,null):x.route.element?L=x.route.element:L=g,ne.createElement(kx,{match:x,routeContext:{outlet:g,matches:_,isDataRoute:t!=null},children:L})};return t&&(x.route.ErrorBoundary||x.route.errorElement||S===0)?ne.createElement(Ux,{location:t.location,revalidation:t.revalidation,component:T,error:M,children:R(),routeContext:{outlet:null,matches:_,isDataRoute:!0}}):R()},null)}var d_=(function(r){return r.UseBlocker="useBlocker",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r})(d_||{}),h_=(function(r){return r.UseBlocker="useBlocker",r.UseLoaderData="useLoaderData",r.UseActionData="useActionData",r.UseRouteError="useRouteError",r.UseNavigation="useNavigation",r.UseRouteLoaderData="useRouteLoaderData",r.UseMatches="useMatches",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r.UseRouteId="useRouteId",r})(h_||{});function Ox(r){let e=ne.useContext(Vh);return e||Yt(!1),e}function zx(r){let e=ne.useContext(Cx);return e||Yt(!1),e}function Bx(r){let e=ne.useContext(Br);return e||Yt(!1),e}function f_(r){let e=Bx(),t=e.matches[e.matches.length-1];return t.route.id||Yt(!1),t.route.id}function jx(){var r;let e=ne.useContext(l_),t=zx(),s=f_();return e!==void 0?e:(r=t.errors)==null?void 0:r[s]}function Hx(){let{router:r}=Ox(d_.UseNavigateStable),e=f_(h_.UseNavigateStable),t=ne.useRef(!1);return c_(()=>{t.current=!0}),ne.useCallback(function(a,l){l===void 0&&(l={}),t.current&&(typeof a=="number"?r.navigate(a):r.navigate(a,_o({fromRouteId:e},l)))},[r,e])}const Hm={};function Vx(r,e,t){Hm[r]||(Hm[r]=!0)}function Gx(r,e){r==null||r.v7_startTransition,r==null||r.v7_relativeSplatPath}function Vm(r){let{to:e,replace:t,state:s,relative:a}=r;va()||Yt(!1);let{future:l,static:u}=ne.useContext(zr),{matches:h}=ne.useContext(Br),{pathname:f}=jr(),m=_c(),g=Hh(e,jh(h,l.v7_relativeSplatPath),f,a==="path"),x=JSON.stringify(g);return ne.useEffect(()=>m(JSON.parse(x),{replace:t,state:s,relative:a}),[m,x,a,t,s]),null}function uo(r){Yt(!1)}function Wx(r){let{basename:e="/",children:t=null,location:s,navigationType:a=Rr.Pop,navigator:l,static:u=!1,future:h}=r;va()&&Yt(!1);let f=e.replace(/^\/*/,"/"),m=ne.useMemo(()=>({basename:f,navigator:l,static:u,future:_o({v7_relativeSplatPath:!1},h)}),[f,h,l,u]);typeof s=="string"&&(s=_a(s));let{pathname:g="/",search:x="",hash:S="",state:M=null,key:E="default"}=s,T=ne.useMemo(()=>{let y=Bh(g,f);return y==null?null:{location:{pathname:y,search:x,hash:S,state:M,key:E},navigationType:a}},[f,g,x,S,M,E,a]);return T==null?null:ne.createElement(zr.Provider,{value:m},ne.createElement(gc.Provider,{children:t,value:T}))}function Xx(r){let{children:e,location:t}=r;return Px(Wd(e),t)}new Promise(()=>{});function Wd(r,e){e===void 0&&(e=[]);let t=[];return ne.Children.forEach(r,(s,a)=>{if(!ne.isValidElement(s))return;let l=[...e,a];if(s.type===ne.Fragment){t.push.apply(t,Wd(s.props.children,l));return}s.type!==uo&&Yt(!1),!s.props.index||!s.props.children||Yt(!1);let u={id:s.props.id||l.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,loader:s.props.loader,action:s.props.action,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(u.children=Wd(s.props.children,l)),t.push(u)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Xd(){return Xd=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var s in t)({}).hasOwnProperty.call(t,s)&&(r[s]=t[s])}return r},Xd.apply(null,arguments)}function qx(r,e){if(r==null)return{};var t={};for(var s in r)if({}.hasOwnProperty.call(r,s)){if(e.indexOf(s)!==-1)continue;t[s]=r[s]}return t}function $x(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function Yx(r,e){return r.button===0&&(!e||e==="_self")&&!$x(r)}function qd(r){return r===void 0&&(r=""),new URLSearchParams(typeof r=="string"||Array.isArray(r)||r instanceof URLSearchParams?r:Object.keys(r).reduce((e,t)=>{let s=r[t];return e.concat(Array.isArray(s)?s.map(a=>[t,a]):[[t,s]])},[]))}function Kx(r,e){let t=qd(r);return e&&e.forEach((s,a)=>{t.has(a)||e.getAll(a).forEach(l=>{t.append(a,l)})}),t}const Zx=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],Jx="6";try{window.__reactRouterVersion=Jx}catch{}const Qx="startTransition",Gm=Z0[Qx];function ey(r){let{basename:e,children:t,future:s,window:a}=r,l=ne.useRef();l.current==null&&(l.current=ix({window:a,v5Compat:!0}));let u=l.current,[h,f]=ne.useState({action:u.action,location:u.location}),{v7_startTransition:m}=s||{},g=ne.useCallback(x=>{m&&Gm?Gm(()=>f(x)):f(x)},[f,m]);return ne.useLayoutEffect(()=>u.listen(g),[u,g]),ne.useEffect(()=>Gx(s),[s]),ne.createElement(Wx,{basename:e,children:t,location:h.location,navigationType:h.action,navigator:u,future:s})}const ty=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",ny=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Sn=ne.forwardRef(function(e,t){let{onClick:s,relative:a,reloadDocument:l,replace:u,state:h,target:f,to:m,preventScrollReset:g,viewTransition:x}=e,S=qx(e,Zx),{basename:M}=ne.useContext(zr),E,T=!1;if(typeof m=="string"&&ny.test(m)&&(E=m,ty))try{let L=new URL(window.location.href),N=m.startsWith("//")?new URL(L.protocol+m):new URL(m),W=Bh(N.pathname,M);N.origin===L.origin&&W!=null?m=W+N.search+N.hash:T=!0}catch{}let y=Rx(m,{relative:a}),_=iy(m,{replace:u,state:h,target:f,preventScrollReset:g,relative:a,viewTransition:x});function R(L){s&&s(L),L.defaultPrevented||_(L)}return ne.createElement("a",Xd({},S,{href:E||y,onClick:T||l?s:R,ref:t,target:f}))});var Wm;(function(r){r.UseScrollRestoration="useScrollRestoration",r.UseSubmit="useSubmit",r.UseSubmitFetcher="useSubmitFetcher",r.UseFetcher="useFetcher",r.useViewTransitionState="useViewTransitionState"})(Wm||(Wm={}));var Xm;(function(r){r.UseFetcher="useFetcher",r.UseFetchers="useFetchers",r.UseScrollRestoration="useScrollRestoration"})(Xm||(Xm={}));function iy(r,e){let{target:t,replace:s,state:a,preventScrollReset:l,relative:u,viewTransition:h}=e===void 0?{}:e,f=_c(),m=jr(),g=u_(r,{relative:u});return ne.useCallback(x=>{if(Yx(x,t)){x.preventDefault();let S=s!==void 0?s:cc(m)===cc(g);f(r,{replace:S,state:a,preventScrollReset:l,relative:u,viewTransition:h})}},[m,f,g,s,a,t,r,l,u,h])}function ry(r){let e=ne.useRef(qd(r)),t=ne.useRef(!1),s=jr(),a=ne.useMemo(()=>Kx(s.search,t.current?null:e.current),[s.search]),l=_c(),u=ne.useCallback((h,f)=>{const m=qd(typeof h=="function"?h(a):h);t.current=!0,l("?"+m,f)},[l,a]);return[a,u]}/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),p_=(...r)=>r.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ay={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=ne.forwardRef(({color:r="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:a="",children:l,iconNode:u,...h},f)=>ne.createElement("svg",{ref:f,...ay,width:e,height:e,stroke:r,strokeWidth:s?Number(t)*24/Number(e):t,className:p_("lucide",a),...h},[...u.map(([m,g])=>ne.createElement(m,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bt=(r,e)=>{const t=ne.forwardRef(({className:s,...a},l)=>ne.createElement(oy,{ref:l,iconNode:e,className:p_(`lucide-${sy(r)}`,s),...a}));return t.displayName=`${r}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=Bt("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=Bt("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=Bt("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=Bt("Boxes",[["path",{d:"M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z",key:"lc1i9w"}],["path",{d:"m7 16.5-4.74-2.85",key:"1o9zyk"}],["path",{d:"m7 16.5 5-3",key:"va8pkn"}],["path",{d:"M7 16.5v5.17",key:"jnp8gn"}],["path",{d:"M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z",key:"8zsnat"}],["path",{d:"m17 16.5-5-3",key:"8arw3v"}],["path",{d:"m17 16.5 4.74-2.85",key:"8rfmw"}],["path",{d:"M17 16.5v5.17",key:"k6z78m"}],["path",{d:"M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z",key:"1xygjf"}],["path",{d:"M12 8 7.26 5.15",key:"1vbdud"}],["path",{d:"m12 8 4.74-2.85",key:"3rx089"}],["path",{d:"M12 13.5V8",key:"1io7kd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=Bt("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=Bt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=Bt("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const py=Bt("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=Bt("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const my=Bt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gy=Bt("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m_=Bt("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uc=Bt("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _y=Bt("PackageCheck",[["path",{d:"m16 16 2 2 4-4",key:"gfu2re"}],["path",{d:"M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14",key:"e7tb2h"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["line",{x1:"12",x2:"12",y1:"22",y2:"12",key:"a4e8g8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g_=Bt("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const __=Bt("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vy=Bt("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v_=Bt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xy=Bt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yy=Bt("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x_=Bt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y_=Bt("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sy=Bt("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const My=Bt("Warehouse",[["path",{d:"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z",key:"gksnxg"}],["path",{d:"M6 18h12",key:"9pbo8z"}],["path",{d:"M6 14h12",key:"4cwo0f"}],["rect",{width:"12",height:"12",x:"6",y:"10",key:"apd30q"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qm=Bt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Ey={Optimal:{label:"Healthy Stock",shortLabel:"Healthy",tone:"good",pillClass:"optimal",hex:1472847,cssColor:"#16794f"},Understock:{label:"Running Low",shortLabel:"Low Stock",tone:"danger",pillClass:"understock",hex:12073774,cssColor:"#b83b2e"},Overstock:{label:"Overstocked",shortLabel:"Overstock",tone:"warn",pillClass:"overstock",hex:12022806,cssColor:"#b77416"}};function Lr(r){return Ey[r]||{label:r||"Checking",shortLabel:r||"—",tone:"brand",pillClass:"neutral",hex:1332043,cssColor:"#14534b"}}const Yd={Hold_Monitor:{label:"Hold & Monitor",note:"Current stock is well-paced for expected demand."},Standard_Replenish:{label:"Standard Restock",note:"Schedule a routine replenishment order with your primary supplier."},Proactive_Buffer_Build:{label:"Build Safety Buffer",note:"Order extra cushion ahead of volatile demand or delays."},Expedited_CrossWH_Transfer:{label:"Urgent Transfer",note:"Shift inventory from another warehouse to cover immediate need."},Clearance_Rebalance:{label:"Rebalance Excess",note:"Move surplus stock outward or slow incoming replenishment."}};function Dr(r){return r?Yd[r]?Yd[r].label:String(r).replace(/_/g," "):"—"}function wy(r){var e;return((e=Yd[r])==null?void 0:e.note)||"Balanced option based on current stock and demand."}function Ni(r){return r?String(r).replace(/_/g," "):"—"}function Hr(r){return r?String(r).replace(/^WH_0?/,"Warehouse "):"—"}function Ty(r,e){var u,h;const t=Hr((u=r==null?void 0:r.inputs)==null?void 0:u.warehouse_id),s=Ni((h=r==null?void 0:r.inputs)==null?void 0:h.storage_zone),a=Lr(r==null?void 0:r.actual_inventory_status).shortLabel,l=(r==null?void 0:r.actual_stockout_event)===1?" · Shortage":"";return`Example ${e+1}: ${t} (${s}) — ${a}${l}`}function by(r){return{shelf_occupancy_pct:"Shelf Space Used",stock_to_reorder_ratio:"Stock vs Reorder Level",days_of_supply:"Days of Stock Left",lead_time_coverage:"Lead-Time Coverage",anomaly_score:"Disruption Alert Level"}[r]||String(r||"").replace(/_/g," ")}function Ay(r,e){var f,m,g,x,S,M;if(!r)return"";const t=(f=r.inventory_status_full)==null?void 0:f.prediction,s=(m=r.engineered_snapshot)==null?void 0:m.days_of_supply,a=Dr((g=r.rl_recommendation)==null?void 0:g.recommended_action),l=((x=r.rl_recommendation)==null?void 0:x.recommended_unit_delta)??0,u=((S=r.engineered_snapshot)==null?void 0:S.stock_to_max_pct)??0,h=(((M=r.stockout_early_warning)==null?void 0:M.stockout_probability)??0)*100;return t==="Understock"?`${Hr(e.warehouse_id)} (${Ni(e.storage_zone)}) has about ${s} days of stock left with a ${h.toFixed(0)}% shortage risk. Best next step: ${a} (${l>0?`+${l.toLocaleString()}`:l.toLocaleString()} units).`:t==="Overstock"?`Shelves are ${u}% full—higher than needed for current demand. Best next step: ${a}${l<0?` (${l.toLocaleString()} units)`:""} to free up space and reduce holding costs.`:`Inventory is in a comfortable range with roughly ${s} days of supply on hand and low shortage risk. Suggested plan: ${a}.`}function Cy(r){return{"gemini-3.5-flash-lite":"Fast & balanced (Default)","gemini-3.1-flash-lite":"Lightweight & quick","gemini-3.5-flash":"Deeper analysis"}[r]||r}function Mn(r){const e=Number(r);return Number.isNaN(e)?"—":`$${Math.round(e).toLocaleString()}`}function S_(r){const e=Number(r);return Number.isNaN(e)?"—":e>=1e6?`${(e/1e6).toFixed(2)}M`:e>=1e3?`${Math.round(e/1e3)}K`:e.toLocaleString()}function Ry({overview:r,backendOnline:e}){var g;const{pathname:t,search:s}=jr(),a=t.startsWith("/dashboard"),l=a&&s.includes("tab=chat"),[u,h]=ne.useState(!1);ne.useEffect(()=>{const x=()=>h(window.scrollY>18);return x(),window.addEventListener("scroll",x,{passive:!0}),()=>window.removeEventListener("scroll",x)},[]);const f=(g=r==null?void 0:r.totals)!=null&&g.clean_rows?S_(r.totals.clean_rows):"6.47M",m=e?a?`Live · ${f} records`:"Live":"Connecting…";return d.jsxs("header",{className:`topbar ${u?"scrolled":""}`,children:[d.jsxs(Sn,{to:"/",className:"brand",children:[d.jsx("div",{className:"brand-mark","aria-hidden":"true",children:d.jsx(uy,{size:20,strokeWidth:2.1})}),d.jsxs("div",{className:"brand-text",children:[d.jsx("strong",{children:"Smart Warehouse"}),d.jsx("span",{children:"Inventory & Supply Operations"})]})]}),a?d.jsxs("nav",{className:"nav-links","aria-label":"Hub navigation",children:[d.jsxs(Sn,{to:"/",style:{display:"inline-flex",alignItems:"center",gap:6},children:[d.jsx(cy,{size:14})," Overview"]}),d.jsx(Sn,{to:"/dashboard",className:l?"":"active",children:"Operations Hub"}),d.jsx(Sn,{to:"/dashboard?tab=chat",className:l?"active":"",children:"Assistant"})]}):d.jsxs("nav",{className:"nav-links","aria-label":"Page sections",children:[d.jsx("a",{href:"#ch-hero",children:"Overview"}),d.jsx("a",{href:"#ch-challenge",children:"Challenge"}),d.jsx("a",{href:"#ch-zones",children:"Zones"}),d.jsx("a",{href:"#ch-impact",children:"Impact"}),d.jsx("a",{href:"#ch-try",children:"Quick Check"}),d.jsx(Sn,{to:"/dashboard?tab=chat",children:"Assistant"})]}),d.jsxs("div",{className:"nav-actions",children:[d.jsxs("div",{className:"status-pill desktop-only",title:e?"Connected and ready":"Connecting to service",children:[d.jsx("span",{className:`status-dot ${e?"":"offline"}`}),d.jsx("span",{children:m})]}),a?d.jsx(Sn,{to:"/",className:"btn btn-secondary btn-sm",children:"Home"}):d.jsxs(Sn,{to:"/dashboard",className:"btn btn-primary btn-sm",children:["Open Hub ",d.jsx($d,{size:14})]})]})]})}function Cl(r,e){const t=[],s=/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;let a=0,l,u=0;for(;(l=s.exec(r))!==null;){l.index>a&&t.push(r.slice(a,l.index));const h=l[0];h.startsWith("**")&&h.endsWith("**")?t.push(d.jsx("strong",{children:h.slice(2,-2)},`${e}-b-${u}`)):h.startsWith("`")&&h.endsWith("`")?t.push(d.jsx("code",{children:h.slice(1,-1)},`${e}-c-${u}`)):h.startsWith("*")&&h.endsWith("*")&&t.push(d.jsx("em",{children:h.slice(1,-1)},`${e}-i-${u}`)),a=l.index+h.length,u+=1}return a<r.length&&t.push(r.slice(a)),t}function M_({text:r}){const e=String(r||"").split(/\r?\n/),t=[];let s=[],a=!1;const l=u=>{s.length&&(a?t.push(d.jsx("ol",{children:s.map((h,f)=>d.jsx("li",{children:Cl(h,`ol-${u}-${f}`)},f))},`ol-${u}`)):t.push(d.jsx("ul",{children:s.map((h,f)=>d.jsx("li",{children:Cl(h,`ul-${u}-${f}`)},f))},`ul-${u}`)),s=[])};return e.forEach((u,h)=>{const f=u.trim();if(!f){l(h);return}const m=f.match(/^[-*•]\s+(.*)$/),g=f.match(/^\d+\.\s+(.*)$/),x=f.match(/^#{1,4}\s+(.*)$/);x?(l(h),t.push(d.jsx("h4",{children:Cl(x[1],`h-${h}`)},`h-${h}`))):m?(s.length&&a&&l(h),a=!1,s.push(m[1])):g?(s.length&&!a&&l(h),a=!0,s.push(g[1])):(l(h),t.push(d.jsx("p",{children:Cl(f,`p-${h}`)},`p-${h}`)))}),l(e.length),d.jsx("div",{className:"chat-md",children:t.length?t.map((u,h)=>d.jsx(ne.Fragment,{children:u},h)):d.jsx("p",{children:r})})}const Ny=["What should I do about my latest stock check?","How do I calculate safety stock simply?","Tips for avoiding sudden shortages"];function Py({chat:r,latestContext:e}){var y;const[t,s]=ne.useState(!1),[a,l]=ne.useState(""),[u,h]=ne.useState(""),f=ne.useRef(null),m=_c(),{pathname:g,search:x}=jr(),S=g.startsWith("/dashboard")&&x.includes("tab=chat"),M=!!(r.sessionKey||(y=r.serverStatus)!=null&&y.configured);if(ne.useEffect(()=>{var _;t&&((_=f.current)==null||_.scrollIntoView({behavior:"smooth"}))},[r.messages,r.sending,t]),S)return null;const E=async _=>{const R=(_??a).trim();!R||r.sending||(_||l(""),await r.sendMessage(R,e))},T=async _=>{_.preventDefault();const R=u.trim();if(!R)return;await r.connectAndVerifyKey(R)&&h("")};return d.jsxs(d.Fragment,{children:[d.jsxs("button",{type:"button",className:"chat-fab",onClick:()=>s(_=>!_),"aria-label":t?"Close assistant":"Open assistant",children:[t?d.jsx(qm,{size:17}):d.jsx(uc,{size:17}),d.jsx("span",{children:t?"Close":"Ask Assistant"}),d.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:M?"#5be0a4":"#f2c36b"}})]}),t&&d.jsxs("aside",{className:"chat-drawer","aria-label":"Warehouse assistant",children:[d.jsxs("div",{className:"chat-header",children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:9},children:[d.jsx("div",{className:"brand-mark",style:{width:32,height:32,borderRadius:9},children:d.jsx(uc,{size:15})}),d.jsxs("div",{children:[d.jsx("strong",{style:{fontSize:13.5,display:"block",lineHeight:1.2},children:"Warehouse Assistant"}),d.jsx("span",{style:{fontSize:11.5,color:"var(--ink-muted)"},children:M?"Ready to help":"Add key to connect"})]})]}),d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[d.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",style:{padding:"5px 9px",fontSize:11},onClick:()=>{s(!1),m("/dashboard?tab=chat")},title:"Expand to full view",children:["Expand ",d.jsx(gy,{size:11})]}),d.jsx("button",{type:"button",className:"icon-btn",onClick:r.clearMessages,title:"New chat","aria-label":"New chat",children:d.jsx(x_,{size:14})}),d.jsx("button",{type:"button",className:"icon-btn",onClick:()=>s(!1),"aria-label":"Close",children:d.jsx(qm,{size:16})})]})]}),!M&&d.jsxs("form",{onSubmit:T,style:{padding:"10px 13px",background:"var(--warn-soft)",borderBottom:"1px solid var(--line)",display:"flex",flexDirection:"column",gap:6},children:[d.jsxs("div",{style:{fontSize:11.5,fontWeight:700,color:"var(--ink)",display:"flex",alignItems:"center",gap:6},children:[d.jsx(m_,{size:12})," Add your Gemini key to start"]}),d.jsxs("div",{style:{display:"flex",gap:6},children:[d.jsx("input",{type:"password",autoComplete:"off",value:u,onChange:_=>h(_.target.value),placeholder:"Paste key…",style:{flex:1,padding:"6px 9px",borderRadius:8,border:"1px solid var(--line-strong)",fontSize:12}}),d.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",disabled:r.verifyingKey||!u.trim(),children:r.verifyingKey?"…":"Save"})]}),r.verifyFeedback&&d.jsx("div",{style:{fontSize:11,fontWeight:600,color:r.verifyFeedback.ok?"var(--good)":"var(--danger)"},children:r.verifyFeedback.text})]}),d.jsxs("label",{style:{padding:"8px 14px",borderBottom:"1px solid var(--line)",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:12,color:"var(--ink-secondary)",background:"var(--bg-white)",cursor:"pointer"},children:[d.jsx("span",{children:"Include my latest stock checks"}),d.jsx("input",{type:"checkbox",className:"switch-input",checked:r.includeContext,onChange:_=>r.setIncludeContext(_.target.checked),style:{transform:"scale(0.84)",transformOrigin:"right center"}})]}),d.jsxs("div",{className:"chat-messages",children:[r.messages.map((_,R)=>d.jsx("div",{className:`chat-bubble ${_.role} ${_.isSystemError?"error":""}`,children:_.role==="model"?d.jsx(M_,{text:_.text}):_.text},R)),r.sending&&d.jsx("div",{className:"chat-bubble model",children:d.jsxs("div",{className:"typing-dots","aria-label":"Replying",children:[d.jsx("span",{}),d.jsx("span",{}),d.jsx("span",{})]})}),r.messages.length<=1&&d.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6,marginTop:4},children:Ny.map(_=>d.jsx("button",{type:"button",className:"chat-quick-chip",onClick:()=>E(_),children:_},_))}),d.jsx("div",{ref:f})]}),d.jsxs("form",{className:"chat-input-row",onSubmit:_=>{_.preventDefault(),E()},children:[d.jsx("input",{type:"text",value:a,onChange:_=>l(_.target.value),placeholder:r.sending?"Replying…":"Ask a question…",disabled:r.sending}),d.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",style:{padding:"8px 12px"},disabled:r.sending||!a.trim(),"aria-label":"Send message",children:d.jsx(__,{size:14})})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gh="170",Ly=0,$m=1,Dy=2,E_=1,w_=2,Yi=3,Fr=0,zn=1,bi=2,Ir=0,la=1,Ym=2,Km=3,Zm=4,Iy=5,hs=100,Uy=101,ky=102,Fy=103,Oy=104,zy=200,By=201,jy=202,Hy=203,Kd=204,Zd=205,Vy=206,Gy=207,Wy=208,Xy=209,qy=210,$y=211,Yy=212,Ky=213,Zy=214,Jd=0,Qd=1,eh=2,da=3,th=4,nh=5,ih=6,rh=7,T_=0,Jy=1,Qy=2,Ur=0,eS=1,tS=2,nS=3,b_=4,iS=5,rS=6,sS=7,A_=300,ha=301,fa=302,sh=303,ah=304,vc=306,oh=1e3,ps=1001,lh=1002,_i=1003,aS=1004,Rl=1005,Ri=1006,od=1007,ms=1008,Qi=1009,C_=1010,R_=1011,vo=1012,Wh=1013,gs=1014,Ki=1015,xo=1016,Xh=1017,qh=1018,pa=1020,N_=35902,P_=1021,L_=1022,gi=1023,D_=1024,I_=1025,ca=1026,ma=1027,U_=1028,$h=1029,k_=1030,Yh=1031,Kh=1033,ic=33776,rc=33777,sc=33778,ac=33779,ch=35840,uh=35841,dh=35842,hh=35843,fh=36196,ph=37492,mh=37496,gh=37808,_h=37809,vh=37810,xh=37811,yh=37812,Sh=37813,Mh=37814,Eh=37815,wh=37816,Th=37817,bh=37818,Ah=37819,Ch=37820,Rh=37821,oc=36492,Nh=36494,Ph=36495,F_=36283,Lh=36284,Dh=36285,Ih=36286,oS=3200,lS=3201,O_=0,cS=1,Cr="",ni="srgb",xa="srgb-linear",xc="linear",Pt="srgb",Vs=7680,Jm=519,uS=512,dS=513,hS=514,z_=515,fS=516,pS=517,mS=518,gS=519,Uh=35044,Qm="300 es",Zi=2e3,dc=2001;class ya{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=Math.PI/180,kh=180/Math.PI;function kr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]).toLowerCase()}function En(r,e,t){return Math.max(e,Math.min(t,r))}function _S(r,e){return(r%e+e)%e}function cd(r,e,t){return(1-t)*r+t*e}function Ai(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(En(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*a+e.x,this.y=l*a+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ft{constructor(e,t,s,a,l,u,h,f,m){ft.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,h,f,m)}set(e,t,s,a,l,u,h,f,m){const g=this.elements;return g[0]=e,g[1]=a,g[2]=h,g[3]=t,g[4]=l,g[5]=f,g[6]=s,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],h=s[3],f=s[6],m=s[1],g=s[4],x=s[7],S=s[2],M=s[5],E=s[8],T=a[0],y=a[3],_=a[6],R=a[1],L=a[4],N=a[7],W=a[2],O=a[5],I=a[8];return l[0]=u*T+h*R+f*W,l[3]=u*y+h*L+f*O,l[6]=u*_+h*N+f*I,l[1]=m*T+g*R+x*W,l[4]=m*y+g*L+x*O,l[7]=m*_+g*N+x*I,l[2]=S*T+M*R+E*W,l[5]=S*y+M*L+E*O,l[8]=S*_+M*N+E*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],h=e[5],f=e[6],m=e[7],g=e[8];return t*u*g-t*h*m-s*l*g+s*h*f+a*l*m-a*u*f}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],h=e[5],f=e[6],m=e[7],g=e[8],x=g*u-h*m,S=h*f-g*l,M=m*l-u*f,E=t*x+s*S+a*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=x*T,e[1]=(a*m-g*s)*T,e[2]=(h*s-a*u)*T,e[3]=S*T,e[4]=(g*t-a*f)*T,e[5]=(a*l-h*t)*T,e[6]=M*T,e[7]=(s*f-m*t)*T,e[8]=(u*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,u,h){const f=Math.cos(l),m=Math.sin(l);return this.set(s*f,s*m,-s*(f*u+m*h)+u+e,-a*m,a*f,-a*(-m*u+f*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(ud.makeScale(e,t)),this}rotate(e){return this.premultiply(ud.makeRotation(-e)),this}translate(e,t){return this.premultiply(ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ud=new ft;function B_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function hc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function vS(){const r=hc("canvas");return r.style.display="block",r}const eg={};function ho(r){r in eg||(eg[r]=!0,console.warn(r))}function xS(r,e,t){return new Promise(function(s,a){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:a();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}function yS(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function SS(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Tt={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Pt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Pt&&(r.r=ua(r.r),r.g=ua(r.g),r.b=ua(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cr?xc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Ji(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ua(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const tg=[.64,.33,.3,.6,.15,.06],ng=[.2126,.7152,.0722],ig=[.3127,.329],rg=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sg=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Tt.define({[xa]:{primaries:tg,whitePoint:ig,transfer:xc,toXYZ:rg,fromXYZ:sg,luminanceCoefficients:ng,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:tg,whitePoint:ig,transfer:Pt,toXYZ:rg,fromXYZ:sg,luminanceCoefficients:ng,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}});let Gs;class MS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Gs===void 0&&(Gs=hc("canvas")),Gs.width=e.width,Gs.height=e.height;const s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),t=Gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Ji(l[u]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(Ji(t[s]/255)*255):t[s]=Ji(t[s]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ES=0;class j_{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ES++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,h=a.length;u<h;u++)a[u].isDataTexture?l.push(dd(a[u].image)):l.push(dd(a[u]))}else l=dd(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function dd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?MS.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wS=0;class Nn extends ya{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,s=ps,a=ps,l=Ri,u=ms,h=gi,f=Qi,m=Nn.DEFAULT_ANISOTROPY,g=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=kr(),this.name="",this.source=new j_(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==A_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oh:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case lh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oh:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case lh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=A_;Nn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,s=0,a=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const f=e.elements,m=f[0],g=f[4],x=f[8],S=f[1],M=f[5],E=f[9],T=f[2],y=f[6],_=f[10];if(Math.abs(g-S)<.01&&Math.abs(x-T)<.01&&Math.abs(E-y)<.01){if(Math.abs(g+S)<.1&&Math.abs(x+T)<.1&&Math.abs(E+y)<.1&&Math.abs(m+M+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(m+1)/2,N=(M+1)/2,W=(_+1)/2,O=(g+S)/4,I=(x+T)/4,j=(E+y)/4;return L>N&&L>W?L<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(L),a=O/s,l=I/s):N>W?N<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(N),s=O/a,l=j/a):W<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(W),s=I/l,a=j/l),this.set(s,a,l,t),this}let R=Math.sqrt((y-E)*(y-E)+(x-T)*(x-T)+(S-g)*(S-g));return Math.abs(R)<.001&&(R=1),this.x=(y-E)/R,this.y=(x-T)/R,this.z=(S-g)/R,this.w=Math.acos((m+M+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class TS extends ya{constructor(e=1,t=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const a={width:e,height:t,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const l=new Nn(a,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);l.flipY=!1,l.generateMipmaps=s.generateMipmaps,l.internalFormat=s.internalFormat,this.textures=[];const u=s.count;for(let h=0;h<u;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,a=e.textures.length;s<a;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new j_(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends TS{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class H_ extends Nn{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class bS extends Nn{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=_i,this.minFilter=_i,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yo{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,u,h){let f=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];const S=l[u+0],M=l[u+1],E=l[u+2],T=l[u+3];if(h===0){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h===1){e[t+0]=S,e[t+1]=M,e[t+2]=E,e[t+3]=T;return}if(x!==T||f!==S||m!==M||g!==E){let y=1-h;const _=f*S+m*M+g*E+x*T,R=_>=0?1:-1,L=1-_*_;if(L>Number.EPSILON){const W=Math.sqrt(L),O=Math.atan2(W,_*R);y=Math.sin(y*O)/W,h=Math.sin(h*O)/W}const N=h*R;if(f=f*y+S*N,m=m*y+M*N,g=g*y+E*N,x=x*y+T*N,y===1-h){const W=1/Math.sqrt(f*f+m*m+g*g+x*x);f*=W,m*=W,g*=W,x*=W}}e[t]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x}static multiplyQuaternionsFlat(e,t,s,a,l,u){const h=s[a],f=s[a+1],m=s[a+2],g=s[a+3],x=l[u],S=l[u+1],M=l[u+2],E=l[u+3];return e[t]=h*E+g*x+f*M-m*S,e[t+1]=f*E+g*S+m*x-h*M,e[t+2]=m*E+g*M+h*S-f*x,e[t+3]=g*E-h*x-f*S-m*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,m=h(s/2),g=h(a/2),x=h(l/2),S=f(s/2),M=f(a/2),E=f(l/2);switch(u){case"XYZ":this._x=S*g*x+m*M*E,this._y=m*M*x-S*g*E,this._z=m*g*E+S*M*x,this._w=m*g*x-S*M*E;break;case"YXZ":this._x=S*g*x+m*M*E,this._y=m*M*x-S*g*E,this._z=m*g*E-S*M*x,this._w=m*g*x+S*M*E;break;case"ZXY":this._x=S*g*x-m*M*E,this._y=m*M*x+S*g*E,this._z=m*g*E+S*M*x,this._w=m*g*x-S*M*E;break;case"ZYX":this._x=S*g*x-m*M*E,this._y=m*M*x+S*g*E,this._z=m*g*E-S*M*x,this._w=m*g*x+S*M*E;break;case"YZX":this._x=S*g*x+m*M*E,this._y=m*M*x+S*g*E,this._z=m*g*E-S*M*x,this._w=m*g*x-S*M*E;break;case"XZY":this._x=S*g*x-m*M*E,this._y=m*M*x-S*g*E,this._z=m*g*E+S*M*x,this._w=m*g*x+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],u=t[1],h=t[5],f=t[9],m=t[2],g=t[6],x=t[10],S=s+h+x;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(g-f)*M,this._y=(l-m)*M,this._z=(u-a)*M}else if(s>h&&s>x){const M=2*Math.sqrt(1+s-h-x);this._w=(g-f)/M,this._x=.25*M,this._y=(a+u)/M,this._z=(l+m)/M}else if(h>x){const M=2*Math.sqrt(1+h-s-x);this._w=(l-m)/M,this._x=(a+u)/M,this._y=.25*M,this._z=(f+g)/M}else{const M=2*Math.sqrt(1+x-s-h);this._w=(u-a)/M,this._x=(l+m)/M,this._y=(f+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(En(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,u=e._w,h=t._x,f=t._y,m=t._z,g=t._w;return this._x=s*g+u*h+a*m-l*f,this._y=a*g+u*f+l*h-s*m,this._z=l*g+u*m+s*f-a*h,this._w=u*g-s*h-a*f-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const s=this._x,a=this._y,l=this._z,u=this._w;let h=u*e._w+s*e._x+a*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=u,this._x=s,this._y=a,this._z=l,this;const f=1-h*h;if(f<=Number.EPSILON){const M=1-t;return this._w=M*u+t*this._w,this._x=M*s+t*this._x,this._y=M*a+t*this._y,this._z=M*l+t*this._z,this.normalize(),this}const m=Math.sqrt(f),g=Math.atan2(m,h),x=Math.sin((1-t)*g)/m,S=Math.sin(t*g)/m;return this._w=u*x+this._w*S,this._x=s*x+this._x*S,this._y=a*x+this._y*S,this._z=l*x+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,s=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ag.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,u=e.y,h=e.z,f=e.w,m=2*(u*a-h*s),g=2*(h*t-l*a),x=2*(l*s-u*t);return this.x=t+f*m+u*x-h*g,this.y=s+f*g+h*m-l*x,this.z=a+f*x+l*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(t,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=a*f-l*h,this.y=l*u-s*f,this.z=s*h-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return hd.copy(this).projectOnVector(e),this.sub(hd)}reflect(e){return this.sub(hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(En(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hd=new G,ag=new yo;class So{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,fi):fi.fromBufferAttribute(l,u),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Nl.copy(s.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(to),Pl.subVectors(this.max,to),Ws.subVectors(e.a,to),Xs.subVectors(e.b,to),qs.subVectors(e.c,to),Mr.subVectors(Xs,Ws),Er.subVectors(qs,Xs),is.subVectors(Ws,qs);let t=[0,-Mr.z,Mr.y,0,-Er.z,Er.y,0,-is.z,is.y,Mr.z,0,-Mr.x,Er.z,0,-Er.x,is.z,0,-is.x,-Mr.y,Mr.x,0,-Er.y,Er.x,0,-is.y,is.x,0];return!fd(t,Ws,Xs,qs,Pl)||(t=[1,0,0,0,1,0,0,0,1],!fd(t,Ws,Xs,qs,Pl))?!1:(Ll.crossVectors(Mr,Er),t=[Ll.x,Ll.y,Ll.z],fd(t,Ws,Xs,qs,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Vi=[new G,new G,new G,new G,new G,new G,new G,new G],fi=new G,Nl=new So,Ws=new G,Xs=new G,qs=new G,Mr=new G,Er=new G,is=new G,to=new G,Pl=new G,Ll=new G,rs=new G;function fd(r,e,t,s,a){for(let l=0,u=r.length-3;l<=u;l+=3){rs.fromArray(r,l);const h=a.x*Math.abs(rs.x)+a.y*Math.abs(rs.y)+a.z*Math.abs(rs.z),f=e.dot(rs),m=t.dot(rs),g=s.dot(rs);if(Math.max(-Math.max(f,m,g),Math.min(f,m,g))>h)return!1}return!0}const AS=new So,no=new G,pd=new G;class yc{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):AS.setFromPoints(e).getCenter(s);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(no,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(pd)),this.expandByPoint(no.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gi=new G,md=new G,Dl=new G,wr=new G,gd=new G,Il=new G,_d=new G;class V_{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){md.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(md);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Dl),h=wr.dot(this.direction),f=-wr.dot(Dl),m=wr.lengthSq(),g=Math.abs(1-u*u);let x,S,M,E;if(g>0)if(x=u*f-h,S=u*h-f,E=l*g,x>=0)if(S>=-E)if(S<=E){const T=1/g;x*=T,S*=T,M=x*(x+u*S+2*h)+S*(u*x+S+2*f)+m}else S=l,x=Math.max(0,-(u*S+h)),M=-x*x+S*(S+2*f)+m;else S=-l,x=Math.max(0,-(u*S+h)),M=-x*x+S*(S+2*f)+m;else S<=-E?(x=Math.max(0,-(-u*l+h)),S=x>0?-l:Math.min(Math.max(-l,-f),l),M=-x*x+S*(S+2*f)+m):S<=E?(x=0,S=Math.min(Math.max(-l,-f),l),M=S*(S+2*f)+m):(x=Math.max(0,-(u*l+h)),S=x>0?l:Math.min(Math.max(-l,-f),l),M=-x*x+S*(S+2*f)+m);else S=u>0?-l:l,x=Math.max(0,-(u*S+h)),M=-x*x+S*(S+2*f)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),a&&a.copy(md).addScaledVector(Dl,S),M}intersectSphere(e,t){Gi.subVectors(e.center,this.origin);const s=Gi.dot(this.direction),a=Gi.dot(Gi)-s*s,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),h=s-u,f=s+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,u,h,f;const m=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,S=this.origin;return m>=0?(s=(e.min.x-S.x)*m,a=(e.max.x-S.x)*m):(s=(e.max.x-S.x)*m,a=(e.min.x-S.x)*m),g>=0?(l=(e.min.y-S.y)*g,u=(e.max.y-S.y)*g):(l=(e.max.y-S.y)*g,u=(e.min.y-S.y)*g),s>u||l>a||((l>s||isNaN(s))&&(s=l),(u<a||isNaN(a))&&(a=u),x>=0?(h=(e.min.z-S.z)*x,f=(e.max.z-S.z)*x):(h=(e.max.z-S.z)*x,f=(e.min.z-S.z)*x),s>f||h>a)||((h>s||s!==s)&&(s=h),(f<a||a!==a)&&(a=f),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,s,a,l){gd.subVectors(t,e),Il.subVectors(s,e),_d.crossVectors(gd,Il);let u=this.direction.dot(_d),h;if(u>0){if(a)return null;h=1}else if(u<0)h=-1,u=-u;else return null;wr.subVectors(this.origin,e);const f=h*this.direction.dot(Il.crossVectors(wr,Il));if(f<0)return null;const m=h*this.direction.dot(gd.cross(wr));if(m<0||f+m>u)return null;const g=-h*wr.dot(_d);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class zt{constructor(e,t,s,a,l,u,h,f,m,g,x,S,M,E,T,y){zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,u,h,f,m,g,x,S,M,E,T,y)}set(e,t,s,a,l,u,h,f,m,g,x,S,M,E,T,y){const _=this.elements;return _[0]=e,_[4]=t,_[8]=s,_[12]=a,_[1]=l,_[5]=u,_[9]=h,_[13]=f,_[2]=m,_[6]=g,_[10]=x,_[14]=S,_[3]=M,_[7]=E,_[11]=T,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,s=e.elements,a=1/$s.setFromMatrixColumn(e,0).length(),l=1/$s.setFromMatrixColumn(e,1).length(),u=1/$s.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,u=Math.cos(s),h=Math.sin(s),f=Math.cos(a),m=Math.sin(a),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const S=u*g,M=u*x,E=h*g,T=h*x;t[0]=f*g,t[4]=-f*x,t[8]=m,t[1]=M+E*m,t[5]=S-T*m,t[9]=-h*f,t[2]=T-S*m,t[6]=E+M*m,t[10]=u*f}else if(e.order==="YXZ"){const S=f*g,M=f*x,E=m*g,T=m*x;t[0]=S+T*h,t[4]=E*h-M,t[8]=u*m,t[1]=u*x,t[5]=u*g,t[9]=-h,t[2]=M*h-E,t[6]=T+S*h,t[10]=u*f}else if(e.order==="ZXY"){const S=f*g,M=f*x,E=m*g,T=m*x;t[0]=S-T*h,t[4]=-u*x,t[8]=E+M*h,t[1]=M+E*h,t[5]=u*g,t[9]=T-S*h,t[2]=-u*m,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const S=u*g,M=u*x,E=h*g,T=h*x;t[0]=f*g,t[4]=E*m-M,t[8]=S*m+T,t[1]=f*x,t[5]=T*m+S,t[9]=M*m-E,t[2]=-m,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const S=u*f,M=u*m,E=h*f,T=h*m;t[0]=f*g,t[4]=T-S*x,t[8]=E*x+M,t[1]=x,t[5]=u*g,t[9]=-h*g,t[2]=-m*g,t[6]=M*x+E,t[10]=S-T*x}else if(e.order==="XZY"){const S=u*f,M=u*m,E=h*f,T=h*m;t[0]=f*g,t[4]=-x,t[8]=m*g,t[1]=S*x+T,t[5]=u*g,t[9]=M*x-E,t[2]=E*x-M,t[6]=h*g,t[10]=T*x+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(CS,e,RS)}lookAt(e,t,s){const a=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),Tr.crossVectors(s,Gn),Tr.lengthSq()===0&&(Math.abs(s.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),Tr.crossVectors(s,Gn)),Tr.normalize(),Ul.crossVectors(Gn,Tr),a[0]=Tr.x,a[4]=Ul.x,a[8]=Gn.x,a[1]=Tr.y,a[5]=Ul.y,a[9]=Gn.y,a[2]=Tr.z,a[6]=Ul.z,a[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,u=s[0],h=s[4],f=s[8],m=s[12],g=s[1],x=s[5],S=s[9],M=s[13],E=s[2],T=s[6],y=s[10],_=s[14],R=s[3],L=s[7],N=s[11],W=s[15],O=a[0],I=a[4],j=a[8],w=a[12],A=a[1],F=a[5],oe=a[9],K=a[13],pe=a[2],ce=a[6],ue=a[10],me=a[14],B=a[3],fe=a[7],le=a[11],k=a[15];return l[0]=u*O+h*A+f*pe+m*B,l[4]=u*I+h*F+f*ce+m*fe,l[8]=u*j+h*oe+f*ue+m*le,l[12]=u*w+h*K+f*me+m*k,l[1]=g*O+x*A+S*pe+M*B,l[5]=g*I+x*F+S*ce+M*fe,l[9]=g*j+x*oe+S*ue+M*le,l[13]=g*w+x*K+S*me+M*k,l[2]=E*O+T*A+y*pe+_*B,l[6]=E*I+T*F+y*ce+_*fe,l[10]=E*j+T*oe+y*ue+_*le,l[14]=E*w+T*K+y*me+_*k,l[3]=R*O+L*A+N*pe+W*B,l[7]=R*I+L*F+N*ce+W*fe,l[11]=R*j+L*oe+N*ue+W*le,l[15]=R*w+L*K+N*me+W*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],u=e[1],h=e[5],f=e[9],m=e[13],g=e[2],x=e[6],S=e[10],M=e[14],E=e[3],T=e[7],y=e[11],_=e[15];return E*(+l*f*x-a*m*x-l*h*S+s*m*S+a*h*M-s*f*M)+T*(+t*f*M-t*m*S+l*u*S-a*u*M+a*m*g-l*f*g)+y*(+t*m*x-t*h*M-l*u*x+s*u*M+l*h*g-s*m*g)+_*(-a*h*g-t*f*x+t*h*S+a*u*x-s*u*S+s*f*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],u=e[4],h=e[5],f=e[6],m=e[7],g=e[8],x=e[9],S=e[10],M=e[11],E=e[12],T=e[13],y=e[14],_=e[15],R=x*y*m-T*S*m+T*f*M-h*y*M-x*f*_+h*S*_,L=E*S*m-g*y*m-E*f*M+u*y*M+g*f*_-u*S*_,N=g*T*m-E*x*m+E*h*M-u*T*M-g*h*_+u*x*_,W=E*x*f-g*T*f-E*h*S+u*T*S+g*h*y-u*x*y,O=t*R+s*L+a*N+l*W;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/O;return e[0]=R*I,e[1]=(T*S*l-x*y*l-T*a*M+s*y*M+x*a*_-s*S*_)*I,e[2]=(h*y*l-T*f*l+T*a*m-s*y*m-h*a*_+s*f*_)*I,e[3]=(x*f*l-h*S*l-x*a*m+s*S*m+h*a*M-s*f*M)*I,e[4]=L*I,e[5]=(g*y*l-E*S*l+E*a*M-t*y*M-g*a*_+t*S*_)*I,e[6]=(E*f*l-u*y*l-E*a*m+t*y*m+u*a*_-t*f*_)*I,e[7]=(u*S*l-g*f*l+g*a*m-t*S*m-u*a*M+t*f*M)*I,e[8]=N*I,e[9]=(E*x*l-g*T*l-E*s*M+t*T*M+g*s*_-t*x*_)*I,e[10]=(u*T*l-E*h*l+E*s*m-t*T*m-u*s*_+t*h*_)*I,e[11]=(g*h*l-u*x*l-g*s*m+t*x*m+u*s*M-t*h*M)*I,e[12]=W*I,e[13]=(g*T*a-E*x*a+E*s*S-t*T*S-g*s*y+t*x*y)*I,e[14]=(E*h*a-u*T*a-E*s*f+t*T*f+u*s*y-t*h*y)*I,e[15]=(u*x*a-g*h*a+g*s*f-t*x*f-u*s*S+t*h*S)*I,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,u=e.x,h=e.y,f=e.z,m=l*u,g=l*h;return this.set(m*u+s,m*h-a*f,m*f+a*h,0,m*h+a*f,g*h+s,g*f-a*u,0,m*f-a*h,g*f+a*u,l*f*f+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,u){return this.set(1,s,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,m=l+l,g=u+u,x=h+h,S=l*m,M=l*g,E=l*x,T=u*g,y=u*x,_=h*x,R=f*m,L=f*g,N=f*x,W=s.x,O=s.y,I=s.z;return a[0]=(1-(T+_))*W,a[1]=(M+N)*W,a[2]=(E-L)*W,a[3]=0,a[4]=(M-N)*O,a[5]=(1-(S+_))*O,a[6]=(y+R)*O,a[7]=0,a[8]=(E+L)*I,a[9]=(y-R)*I,a[10]=(1-(S+T))*I,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;let l=$s.set(a[0],a[1],a[2]).length();const u=$s.set(a[4],a[5],a[6]).length(),h=$s.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],pi.copy(this);const m=1/l,g=1/u,x=1/h;return pi.elements[0]*=m,pi.elements[1]*=m,pi.elements[2]*=m,pi.elements[4]*=g,pi.elements[5]*=g,pi.elements[6]*=g,pi.elements[8]*=x,pi.elements[9]*=x,pi.elements[10]*=x,t.setFromRotationMatrix(pi),s.x=l,s.y=u,s.z=h,this}makePerspective(e,t,s,a,l,u,h=Zi){const f=this.elements,m=2*l/(t-e),g=2*l/(s-a),x=(t+e)/(t-e),S=(s+a)/(s-a);let M,E;if(h===Zi)M=-(u+l)/(u-l),E=-2*u*l/(u-l);else if(h===dc)M=-u/(u-l),E=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=g,f[9]=S,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,s,a,l,u,h=Zi){const f=this.elements,m=1/(t-e),g=1/(s-a),x=1/(u-l),S=(t+e)*m,M=(s+a)*g;let E,T;if(h===Zi)E=(u+l)*x,T=-2*x;else if(h===dc)E=l*x,T=-1*x;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*m,f[4]=0,f[8]=0,f[12]=-S,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-M,f[2]=0,f[6]=0,f[10]=T,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const $s=new G,pi=new zt,CS=new G(0,0,0),RS=new G(1,1,1),Tr=new G,Ul=new G,Gn=new G,og=new zt,lg=new yo;class Pi{constructor(e=0,t=0,s=0,a=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],u=a[4],h=a[8],f=a[1],m=a[5],g=a[9],x=a[2],S=a[6],M=a[10];switch(t){case"XYZ":this._y=Math.asin(En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(S,m),this._z=0);break;case"YXZ":this._x=Math.asin(-En(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(f,m)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(En(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-x,M),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-En(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(En(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(S,m),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return og.makeRotationFromQuaternion(e),this.setFromRotationMatrix(og,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lg.setFromEuler(this),this.setFromQuaternion(lg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class G_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let NS=0;const cg=new G,Ys=new yo,Wi=new zt,kl=new G,io=new G,PS=new G,LS=new yo,ug=new G(1,0,0),dg=new G(0,1,0),hg=new G(0,0,1),fg={type:"added"},DS={type:"removed"},Ks={type:"childadded",child:null},vd={type:"childremoved",child:null};class nn extends ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new G,t=new Pi,s=new yo,a=new G(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new zt},normalMatrix:{value:new ft}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new G_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(e,t){return Ys.setFromAxisAngle(e,t),this.quaternion.premultiply(Ys),this}rotateX(e){return this.rotateOnAxis(ug,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(hg,e)}translateOnAxis(e,t){return cg.copy(e).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ug,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(hg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?kl.copy(e):kl.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(io,kl,this.up):Wi.lookAt(kl,io,this.up),this.quaternion.setFromRotationMatrix(Wi),a&&(Wi.extractRotation(a.matrixWorld),Ys.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fg),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(DS),vd.child=e,this.dispatchEvent(vd),vd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fg),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,e,PS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,LS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let m=0,g=f.length;m<g;m++){const x=f[m];l(e.shapes,x)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,m=this.material.length;f<m;f++)h.push(l(e.materials,this.material[f]));a.material=h}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];a.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),m=u(e.textures),g=u(e.images),x=u(e.shapes),S=u(e.skeletons),M=u(e.animations),E=u(e.nodes);h.length>0&&(s.geometries=h),f.length>0&&(s.materials=f),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),x.length>0&&(s.shapes=x),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=a,s;function u(h){const f=[];for(const m in h){const g=h[m];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}nn.DEFAULT_UP=new G(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new G,Xi=new G,xd=new G,qi=new G,Zs=new G,Js=new G,pg=new G,yd=new G,Sd=new G,Md=new G,Ed=new qt,wd=new qt,Td=new qt;class ii{constructor(e=new G,t=new G,s=new G){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),mi.subVectors(e,t),a.cross(mi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){mi.subVectors(a,t),Xi.subVectors(s,t),xd.subVectors(e,t);const u=mi.dot(mi),h=mi.dot(Xi),f=mi.dot(xd),m=Xi.dot(Xi),g=Xi.dot(xd),x=u*m-h*h;if(x===0)return l.set(0,0,0),null;const S=1/x,M=(m*f-h*g)*S,E=(u*g-h*f)*S;return l.set(1-M-E,E,M)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,s,a,l,u,h,f){return this.getBarycoord(e,t,s,a,qi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,qi.x),f.addScaledVector(u,qi.y),f.addScaledVector(h,qi.z),f)}static getInterpolatedAttribute(e,t,s,a,l,u){return Ed.setScalar(0),wd.setScalar(0),Td.setScalar(0),Ed.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(Ed,l.x),u.addScaledVector(wd,l.y),u.addScaledVector(Td,l.z),u}static isFrontFacing(e,t,s,a){return mi.subVectors(s,t),Xi.subVectors(e,t),mi.cross(Xi).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return ii.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let u,h;Zs.subVectors(a,s),Js.subVectors(l,s),yd.subVectors(e,s);const f=Zs.dot(yd),m=Js.dot(yd);if(f<=0&&m<=0)return t.copy(s);Sd.subVectors(e,a);const g=Zs.dot(Sd),x=Js.dot(Sd);if(g>=0&&x<=g)return t.copy(a);const S=f*x-g*m;if(S<=0&&f>=0&&g<=0)return u=f/(f-g),t.copy(s).addScaledVector(Zs,u);Md.subVectors(e,l);const M=Zs.dot(Md),E=Js.dot(Md);if(E>=0&&M<=E)return t.copy(l);const T=M*m-f*E;if(T<=0&&m>=0&&E<=0)return h=m/(m-E),t.copy(s).addScaledVector(Js,h);const y=g*E-M*x;if(y<=0&&x-g>=0&&M-E>=0)return pg.subVectors(l,a),h=(x-g)/(x-g+(M-E)),t.copy(a).addScaledVector(pg,h);const _=1/(y+T+S);return u=T*_,h=S*_,t.copy(s).addScaledVector(Zs,u).addScaledVector(Js,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const W_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function bd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class vt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ni){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.toWorkingColorSpace(this,t),this}setRGB(e,t,s,a=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Tt.toWorkingColorSpace(this,a),this}setHSL(e,t,s,a=Tt.workingColorSpace){if(e=_S(e,1),t=En(t,0,1),s=En(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=bd(u,l,e+1/3),this.g=bd(u,l,e),this.b=bd(u,l,e-1/3)}return Tt.toWorkingColorSpace(this,a),this}setStyle(e,t=ni){function s(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],h=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ni){const s=W_[e.toLowerCase()];return s!==void 0?this.setHex(s,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ni){return Tt.fromWorkingColorSpace(yn.copy(this),e),Math.round(En(yn.r*255,0,255))*65536+Math.round(En(yn.g*255,0,255))*256+Math.round(En(yn.b*255,0,255))}getHexString(e=ni){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.fromWorkingColorSpace(yn.copy(this),t);const s=yn.r,a=yn.g,l=yn.b,u=Math.max(s,a,l),h=Math.min(s,a,l);let f,m;const g=(h+u)/2;if(h===u)f=0,m=0;else{const x=u-h;switch(m=g<=.5?x/(u+h):x/(2-u-h),u){case s:f=(a-l)/x+(a<l?6:0);break;case a:f=(l-s)/x+2;break;case l:f=(s-a)/x+4;break}f/=6}return e.h=f,e.s=m,e.l=g,e}getRGB(e,t=Tt.workingColorSpace){return Tt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ni){Tt.fromWorkingColorSpace(yn.copy(this),e);const t=yn.r,s=yn.g,a=yn.b;return e!==ni?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(br),this.setHSL(br.h+e,br.s+t,br.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(br),e.getHSL(Fl);const s=cd(br.h,Fl.h,t),a=cd(br.s,Fl.s,t),l=cd(br.l,Fl.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new vt;vt.NAMES=W_;let IS=0;class vs extends ya{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IS++}),this.uuid=kr(),this.name="",this.blending=la,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Zd,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==la&&(s.blending=this.blending),this.side!==Fr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kd&&(s.blendSrc=this.blendSrc),this.blendDst!==Zd&&(s.blendDst=this.blendDst),this.blendEquation!==hs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zh extends vs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=T_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zt=new G,Ol=new Qe;class vi{constructor(e,t,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Uh,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=Ai(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Lt(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array),a=Lt(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array),a=Lt(a,this.array),l=Lt(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Uh&&(e.usage=this.usage),e}}class X_ extends vi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class q_ extends vi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class hn extends vi{constructor(e,t,s){super(new Float32Array(e),t,s)}}let US=0;const ti=new zt,Ad=new nn,Qs=new G,Wn=new So,ro=new So,cn=new G;class ri extends ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:US++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(B_(e)?q_:X_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new ft().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,s){return ti.makeTranslation(e,t,s),this.applyMatrix4(ti),this}scale(e,t,s){return ti.makeScale(e,t,s),this.applyMatrix4(ti),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new hn(s,3))}else{for(let s=0,a=t.count;s<a;s++){const l=e[s];t.setXYZ(s,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new So);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Wn.setFromBufferAttribute(l),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const s=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];ro.setFromBufferAttribute(h),this.morphTargetsRelative?(cn.addVectors(Wn.min,ro.min),Wn.expandByPoint(cn),cn.addVectors(Wn.max,ro.max),Wn.expandByPoint(cn)):(Wn.expandByPoint(ro.min),Wn.expandByPoint(ro.max))}Wn.getCenter(s);let a=0;for(let l=0,u=e.count;l<u;l++)cn.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(cn));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let m=0,g=h.count;m<g;m++)cn.fromBufferAttribute(h,m),f&&(Qs.fromBufferAttribute(e,m),cn.add(Qs)),a=Math.max(a,s.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vi(new Float32Array(4*s.count),4));const u=this.getAttribute("tangent"),h=[],f=[];for(let j=0;j<s.count;j++)h[j]=new G,f[j]=new G;const m=new G,g=new G,x=new G,S=new Qe,M=new Qe,E=new Qe,T=new G,y=new G;function _(j,w,A){m.fromBufferAttribute(s,j),g.fromBufferAttribute(s,w),x.fromBufferAttribute(s,A),S.fromBufferAttribute(l,j),M.fromBufferAttribute(l,w),E.fromBufferAttribute(l,A),g.sub(m),x.sub(m),M.sub(S),E.sub(S);const F=1/(M.x*E.y-E.x*M.y);isFinite(F)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(x,-M.y).multiplyScalar(F),y.copy(x).multiplyScalar(M.x).addScaledVector(g,-E.x).multiplyScalar(F),h[j].add(T),h[w].add(T),h[A].add(T),f[j].add(y),f[w].add(y),f[A].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let j=0,w=R.length;j<w;++j){const A=R[j],F=A.start,oe=A.count;for(let K=F,pe=F+oe;K<pe;K+=3)_(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const L=new G,N=new G,W=new G,O=new G;function I(j){W.fromBufferAttribute(a,j),O.copy(W);const w=h[j];L.copy(w),L.sub(W.multiplyScalar(W.dot(w))).normalize(),N.crossVectors(O,w);const F=N.dot(f[j])<0?-1:1;u.setXYZW(j,L.x,L.y,L.z,F)}for(let j=0,w=R.length;j<w;++j){const A=R[j],F=A.start,oe=A.count;for(let K=F,pe=F+oe;K<pe;K+=3)I(e.getX(K+0)),I(e.getX(K+1)),I(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const a=new G,l=new G,u=new G,h=new G,f=new G,m=new G,g=new G,x=new G;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),T=e.getX(S+1),y=e.getX(S+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,y),g.subVectors(u,l),x.subVectors(a,l),g.cross(x),h.fromBufferAttribute(s,E),f.fromBufferAttribute(s,T),m.fromBufferAttribute(s,y),h.add(g),f.add(g),m.add(g),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(T,f.x,f.y,f.z),s.setXYZ(y,m.x,m.y,m.z)}else for(let S=0,M=t.count;S<M;S+=3)a.fromBufferAttribute(t,S+0),l.fromBufferAttribute(t,S+1),u.fromBufferAttribute(t,S+2),g.subVectors(u,l),x.subVectors(a,l),g.cross(x),s.setXYZ(S+0,g.x,g.y,g.z),s.setXYZ(S+1,g.x,g.y,g.z),s.setXYZ(S+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(h,f){const m=h.array,g=h.itemSize,x=h.normalized,S=new m.constructor(f.length*g);let M=0,E=0;for(let T=0,y=f.length;T<y;T++){h.isInterleavedBufferAttribute?M=f[T]*h.data.stride+h.offset:M=f[T]*g;for(let _=0;_<g;_++)S[E++]=m[M++]}return new vi(S,g,x)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ri,s=this.index.array,a=this.attributes;for(const h in a){const f=a[h],m=e(f,s);t.setAttribute(h,m)}const l=this.morphAttributes;for(const h in l){const f=[],m=l[h];for(let g=0,x=m.length;g<x;g++){const S=m[g],M=e(S,s);f.push(M)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const m=u[h];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const m in f)f[m]!==void 0&&(e[m]=f[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const f in s){const m=s[f];e.data.attributes[f]=m.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const m=this.morphAttributes[f],g=[];for(let x=0,S=m.length;x<S;x++){const M=m[x];g.push(M.toJSON(e.data))}g.length>0&&(a[f]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(t));const a=e.attributes;for(const m in a){const g=a[m];this.setAttribute(m,g.clone(t))}const l=e.morphAttributes;for(const m in l){const g=[],x=l[m];for(let S=0,M=x.length;S<M;S++)g.push(x[S].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const x=u[m];this.addGroup(x.start,x.count,x.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mg=new zt,ss=new V_,zl=new yc,gg=new G,Bl=new G,jl=new G,Hl=new G,Cd=new G,Vl=new G,_g=new G,Gl=new G;class Mt extends nn{constructor(e=new ri,t=new Zh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const h=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,u=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const h=this.morphTargetInfluences;if(l&&h){Vl.set(0,0,0);for(let f=0,m=l.length;f<m;f++){const g=h[f],x=l[f];g!==0&&(Cd.fromBufferAttribute(x,e),u?Vl.addScaledVector(Cd,g):Vl.addScaledVector(Cd.sub(t),g))}t.add(Vl)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),zl.copy(s.boundingSphere),zl.applyMatrix4(l),ss.copy(e.ray).recast(e.near),!(zl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(zl,gg)===null||ss.origin.distanceToSquared(gg)>(e.far-e.near)**2))&&(mg.copy(l).invert(),ss.copy(e.ray).applyMatrix4(mg),!(s.boundingBox!==null&&ss.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,s){let a;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,m=l.attributes.uv,g=l.attributes.uv1,x=l.attributes.normal,S=l.groups,M=l.drawRange;if(h!==null)if(Array.isArray(u))for(let E=0,T=S.length;E<T;E++){const y=S[E],_=u[y.materialIndex],R=Math.max(y.start,M.start),L=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let N=R,W=L;N<W;N+=3){const O=h.getX(N),I=h.getX(N+1),j=h.getX(N+2);a=Wl(this,_,e,s,m,g,x,O,I,j),a&&(a.faceIndex=Math.floor(N/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let y=E,_=T;y<_;y+=3){const R=h.getX(y),L=h.getX(y+1),N=h.getX(y+2);a=Wl(this,u,e,s,m,g,x,R,L,N),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let E=0,T=S.length;E<T;E++){const y=S[E],_=u[y.materialIndex],R=Math.max(y.start,M.start),L=Math.min(f.count,Math.min(y.start+y.count,M.start+M.count));for(let N=R,W=L;N<W;N+=3){const O=N,I=N+1,j=N+2;a=Wl(this,_,e,s,m,g,x,O,I,j),a&&(a.faceIndex=Math.floor(N/3),a.face.materialIndex=y.materialIndex,t.push(a))}}else{const E=Math.max(0,M.start),T=Math.min(f.count,M.start+M.count);for(let y=E,_=T;y<_;y+=3){const R=y,L=y+1,N=y+2;a=Wl(this,u,e,s,m,g,x,R,L,N),a&&(a.faceIndex=Math.floor(y/3),t.push(a))}}}}function kS(r,e,t,s,a,l,u,h){let f;if(e.side===zn?f=s.intersectTriangle(u,l,a,!0,h):f=s.intersectTriangle(a,l,u,e.side===Fr,h),f===null)return null;Gl.copy(h),Gl.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo(Gl);return m<t.near||m>t.far?null:{distance:m,point:Gl.clone(),object:r}}function Wl(r,e,t,s,a,l,u,h,f,m){r.getVertexPosition(h,Bl),r.getVertexPosition(f,jl),r.getVertexPosition(m,Hl);const g=kS(r,e,t,s,Bl,jl,Hl,_g);if(g){const x=new G;ii.getBarycoord(_g,Bl,jl,Hl,x),a&&(g.uv=ii.getInterpolatedAttribute(a,h,f,m,x,new Qe)),l&&(g.uv1=ii.getInterpolatedAttribute(l,h,f,m,x,new Qe)),u&&(g.normal=ii.getInterpolatedAttribute(u,h,f,m,x,new G),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const S={a:h,b:f,c:m,normal:new G,materialIndex:0};ii.getNormal(Bl,jl,Hl,S.normal),g.face=S,g.barycoord=x}return g}class Ut extends ri{constructor(e=1,t=1,s=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:u};const h=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],m=[],g=[],x=[];let S=0,M=0;E("z","y","x",-1,-1,s,t,e,u,l,0),E("z","y","x",1,-1,s,t,-e,u,l,1),E("x","z","y",1,1,e,s,t,a,u,2),E("x","z","y",1,-1,e,s,-t,a,u,3),E("x","y","z",1,-1,e,t,s,a,l,4),E("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(f),this.setAttribute("position",new hn(m,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(x,2));function E(T,y,_,R,L,N,W,O,I,j,w){const A=N/I,F=W/j,oe=N/2,K=W/2,pe=O/2,ce=I+1,ue=j+1;let me=0,B=0;const fe=new G;for(let le=0;le<ue;le++){const k=le*F-K;for(let Z=0;Z<ce;Z++){const ve=Z*A-oe;fe[T]=ve*R,fe[y]=k*L,fe[_]=pe,m.push(fe.x,fe.y,fe.z),fe[T]=0,fe[y]=0,fe[_]=O>0?1:-1,g.push(fe.x,fe.y,fe.z),x.push(Z/I),x.push(1-le/j),me+=1}}for(let le=0;le<j;le++)for(let k=0;k<I;k++){const Z=S+k+ce*le,ve=S+k+ce*(le+1),Y=S+(k+1)+ce*(le+1),de=S+(k+1)+ce*le;f.push(Z,ve,de),f.push(ve,Y,de),B+=6}h.addGroup(M,B,w),M+=B,S+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ga(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const a=r[t][s];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone():Array.isArray(a)?e[t][s]=a.slice():e[t][s]=a}}return e}function Rn(r){const e={};for(let t=0;t<r.length;t++){const s=ga(r[t]);for(const a in s)e[a]=s[a]}return e}function FS(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function $_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const OS={clone:ga,merge:Rn};var zS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends vs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zS,this.fragmentShader=BS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ga(e.uniforms),this.uniformsGroups=FS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}}class Y_ extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Zi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new G,vg=new Qe,xg=new Qe;class Xn extends Y_{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=kh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kh*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,t){return this.getViewBounds(e,vg,xg),t.subVectors(xg,vg)}setViewOffset(e,t,s,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ld*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,m=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*s/m,a*=u.width/f,s*=u.height/m}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ea=-90,ta=1;class jS extends nn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Xn(ea,ta,e,t);a.layers=this.layers,this.add(a);const l=new Xn(ea,ta,e,t);l.layers=this.layers,this.add(l);const u=new Xn(ea,ta,e,t);u.layers=this.layers,this.add(u);const h=new Xn(ea,ta,e,t);h.layers=this.layers,this.add(h);const f=new Xn(ea,ta,e,t);f.layers=this.layers,this.add(f);const m=new Xn(ea,ta,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,u,h,f]=t;for(const m of t)this.remove(m);if(e===Zi)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===dc)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,m,g]=this.children,x=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,a),e.render(t,l),e.setRenderTarget(s,1,a),e.render(t,u),e.setRenderTarget(s,2,a),e.render(t,h),e.setRenderTarget(s,3,a),e.render(t,f),e.setRenderTarget(s,4,a),e.render(t,m),s.texture.generateMipmaps=T,e.setRenderTarget(s,5,a),e.render(t,g),e.setRenderTarget(x,S,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class K_ extends Nn{constructor(e,t,s,a,l,u,h,f,m,g){e=e!==void 0?e:[],t=t!==void 0?t:ha,super(e,t,s,a,l,u,h,f,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class HS extends _s{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new K_(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ut(5,5,5),l=new Or({name:"CubemapFromEquirect",uniforms:ga(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:zn,blending:Ir});l.uniforms.tEquirect.value=t;const u=new Mt(a,l),h=t.minFilter;return t.minFilter===ms&&(t.minFilter=Ri),new jS(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,s,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,a);e.setRenderTarget(l)}}const Rd=new G,VS=new G,GS=new ft;class us{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=Rd.subVectors(s,t).cross(VS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const s=e.delta(Rd),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||GS.getNormalMatrix(e),a=this.coplanarPoint(Rd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const as=new yc,Xl=new G;class Jh{constructor(e=new us,t=new us,s=new us,a=new us,l=new us,u=new us){this.planes=[e,t,s,a,l,u]}set(e,t,s,a,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(s),h[3].copy(a),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Zi){const s=this.planes,a=e.elements,l=a[0],u=a[1],h=a[2],f=a[3],m=a[4],g=a[5],x=a[6],S=a[7],M=a[8],E=a[9],T=a[10],y=a[11],_=a[12],R=a[13],L=a[14],N=a[15];if(s[0].setComponents(f-l,S-m,y-M,N-_).normalize(),s[1].setComponents(f+l,S+m,y+M,N+_).normalize(),s[2].setComponents(f+u,S+g,y+E,N+R).normalize(),s[3].setComponents(f-u,S-g,y-E,N-R).normalize(),s[4].setComponents(f-h,S-x,y-T,N-L).normalize(),t===Zi)s[5].setComponents(f+h,S+x,y+T,N+L).normalize();else if(t===dc)s[5].setComponents(h,x,T,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(Xl.x=a.normal.x>0?e.max.x:e.min.x,Xl.y=a.normal.y>0?e.max.y:e.min.y,Xl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Z_(){let r=null,e=!1,t=null,s=null;function a(l,u){t(l,u),s=r.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(s=r.requestAnimationFrame(a),e=!0)},stop:function(){r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function WS(r){const e=new WeakMap;function t(h,f){const m=h.array,g=h.usage,x=m.byteLength,S=r.createBuffer();r.bindBuffer(f,S),r.bufferData(f,m,g),h.onUploadCallback();let M;if(m instanceof Float32Array)M=r.FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?M=r.HALF_FLOAT:M=r.UNSIGNED_SHORT;else if(m instanceof Int16Array)M=r.SHORT;else if(m instanceof Uint32Array)M=r.UNSIGNED_INT;else if(m instanceof Int32Array)M=r.INT;else if(m instanceof Int8Array)M=r.BYTE;else if(m instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:S,type:M,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,f,m){const g=f.array,x=f.updateRanges;if(r.bindBuffer(m,h),x.length===0)r.bufferSubData(m,0,g);else{x.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<x.length;M++){const E=x[S],T=x[M];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++S,x[S]=T)}x.length=S+1;for(let M=0,E=x.length;M<E;M++){const T=x[M];r.bufferSubData(m,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const f=e.get(h);f&&(r.deleteBuffer(f.buffer),e.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=e.get(h);(!g||g.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,t(h,f));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,f),m.version=h.version}}return{get:a,remove:l,update:u}}class Sa extends ri{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,u=t/2,h=Math.floor(s),f=Math.floor(a),m=h+1,g=f+1,x=e/h,S=t/f,M=[],E=[],T=[],y=[];for(let _=0;_<g;_++){const R=_*S-u;for(let L=0;L<m;L++){const N=L*x-l;E.push(N,-R,0),T.push(0,0,1),y.push(L/h),y.push(1-_/f)}}for(let _=0;_<f;_++)for(let R=0;R<h;R++){const L=R+m*_,N=R+m*(_+1),W=R+1+m*(_+1),O=R+1+m*_;M.push(L,N,O),M.push(N,W,O)}this.setIndex(M),this.setAttribute("position",new hn(E,3)),this.setAttribute("normal",new hn(T,3)),this.setAttribute("uv",new hn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.width,e.height,e.widthSegments,e.heightSegments)}}var XS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qS=`#ifdef USE_ALPHAHASH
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
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,YS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,KS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JS=`#ifdef USE_AOMAP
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
#endif`,QS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V1=`PhysicalMaterial material;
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
#endif`,G1=`struct PhysicalMaterial {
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
}`,W1=`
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tM=`#if defined( USE_POINTS_UV )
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
#endif`,nM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pM=`#ifdef USE_NORMALMAP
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
#endif`,mM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,NM=`float getShadowMask() {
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
}`,PM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LM=`#ifdef USE_SKINNING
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
#endif`,DM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IM=`#ifdef USE_SKINNING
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
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zM=`#ifdef USE_TRANSMISSION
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
#endif`,BM=`#ifdef USE_TRANSMISSION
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$M=`#ifdef ENVMAP_TYPE_CUBE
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
}`,YM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`#include <common>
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
}`,JM=`#if DEPTH_PACKING == 3200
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
}`,QM=`#define DISTANCE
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
}`,eE=`#define DISTANCE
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iE=`uniform float scale;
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
}`,rE=`uniform vec3 diffuse;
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
}`,sE=`#include <common>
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
}`,aE=`uniform vec3 diffuse;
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
}`,oE=`#define LAMBERT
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
}`,lE=`#define LAMBERT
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
}`,cE=`#define MATCAP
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
}`,uE=`#define MATCAP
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
}`,dE=`#define NORMAL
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
}`,hE=`#define NORMAL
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
}`,fE=`#define PHONG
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
}`,pE=`#define PHONG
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
}`,mE=`#define STANDARD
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
}`,gE=`#define STANDARD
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
}`,_E=`#define TOON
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
}`,vE=`#define TOON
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
}`,xE=`uniform float size;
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
}`,yE=`uniform vec3 diffuse;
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
}`,SE=`#include <common>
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
}`,ME=`uniform vec3 color;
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
}`,EE=`uniform float rotation;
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
}`,wE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:XS,alphahash_pars_fragment:qS,alphamap_fragment:$S,alphamap_pars_fragment:YS,alphatest_fragment:KS,alphatest_pars_fragment:ZS,aomap_fragment:JS,aomap_pars_fragment:QS,batching_pars_vertex:e1,batching_vertex:t1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:r1,iridescence_fragment:s1,bumpmap_pars_fragment:a1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:u1,color_fragment:d1,color_pars_fragment:h1,color_pars_vertex:f1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:_1,displacementmap_pars_vertex:v1,displacementmap_vertex:x1,emissivemap_fragment:y1,emissivemap_pars_fragment:S1,colorspace_fragment:M1,colorspace_pars_fragment:E1,envmap_fragment:w1,envmap_common_pars_fragment:T1,envmap_pars_fragment:b1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:O1,envmap_vertex:C1,fog_vertex:R1,fog_pars_vertex:N1,fog_fragment:P1,fog_pars_fragment:L1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:I1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:k1,lights_pars_begin:F1,lights_toon_fragment:z1,lights_toon_pars_fragment:B1,lights_phong_fragment:j1,lights_phong_pars_fragment:H1,lights_physical_fragment:V1,lights_physical_pars_fragment:G1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,logdepthbuf_fragment:$1,logdepthbuf_pars_fragment:Y1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:Z1,map_fragment:J1,map_pars_fragment:Q1,map_particle_fragment:eM,map_particle_pars_fragment:tM,metalnessmap_fragment:nM,metalnessmap_pars_fragment:iM,morphinstance_vertex:rM,morphcolor_vertex:sM,morphnormal_vertex:aM,morphtarget_pars_vertex:oM,morphtarget_vertex:lM,normal_fragment_begin:cM,normal_fragment_maps:uM,normal_pars_fragment:dM,normal_pars_vertex:hM,normal_vertex:fM,normalmap_pars_fragment:pM,clearcoat_normal_fragment_begin:mM,clearcoat_normal_fragment_maps:gM,clearcoat_pars_fragment:_M,iridescence_pars_fragment:vM,opaque_fragment:xM,packing:yM,premultiplied_alpha_fragment:SM,project_vertex:MM,dithering_fragment:EM,dithering_pars_fragment:wM,roughnessmap_fragment:TM,roughnessmap_pars_fragment:bM,shadowmap_pars_fragment:AM,shadowmap_pars_vertex:CM,shadowmap_vertex:RM,shadowmask_pars_fragment:NM,skinbase_vertex:PM,skinning_pars_vertex:LM,skinning_vertex:DM,skinnormal_vertex:IM,specularmap_fragment:UM,specularmap_pars_fragment:kM,tonemapping_fragment:FM,tonemapping_pars_fragment:OM,transmission_fragment:zM,transmission_pars_fragment:BM,uv_pars_fragment:jM,uv_pars_vertex:HM,uv_vertex:VM,worldpos_vertex:GM,background_vert:WM,background_frag:XM,backgroundCube_vert:qM,backgroundCube_frag:$M,cube_vert:YM,cube_frag:KM,depth_vert:ZM,depth_frag:JM,distanceRGBA_vert:QM,distanceRGBA_frag:eE,equirect_vert:tE,equirect_frag:nE,linedashed_vert:iE,linedashed_frag:rE,meshbasic_vert:sE,meshbasic_frag:aE,meshlambert_vert:oE,meshlambert_frag:lE,meshmatcap_vert:cE,meshmatcap_frag:uE,meshnormal_vert:dE,meshnormal_frag:hE,meshphong_vert:fE,meshphong_frag:pE,meshphysical_vert:mE,meshphysical_frag:gE,meshtoon_vert:_E,meshtoon_frag:vE,points_vert:xE,points_frag:yE,shadow_vert:SE,shadow_frag:ME,sprite_vert:EE,sprite_frag:wE},ke={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ti={basic:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Rn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Rn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Rn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Rn([ke.points,ke.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Rn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Rn([ke.common,ke.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Rn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Rn([ke.sprite,ke.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Rn([ke.common,ke.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Rn([ke.lights,ke.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ti.physical={uniforms:Rn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const ql={r:0,b:0,g:0},os=new Pi,TE=new zt;function bE(r,e,t,s,a,l,u){const h=new vt(0);let f=l===!0?0:1,m,g,x=null,S=0,M=null;function E(R){let L=R.isScene===!0?R.background:null;return L&&L.isTexture&&(L=(R.backgroundBlurriness>0?t:e).get(L)),L}function T(R){let L=!1;const N=E(R);N===null?_(h,f):N&&N.isColor&&(_(N,1),L=!0);const W=r.xr.getEnvironmentBlendMode();W==="additive"?s.buffers.color.setClear(0,0,0,1,u):W==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,u),(r.autoClear||L)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(R,L){const N=E(L);N&&(N.isCubeTexture||N.mapping===vc)?(g===void 0&&(g=new Mt(new Ut(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:ga(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(W,O,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),os.copy(L.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),g.material.uniforms.envMap.value=N,g.material.uniforms.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(TE.makeRotationFromEuler(os)),g.material.toneMapped=Tt.getTransfer(N.colorSpace)!==Pt,(x!==N||S!==N.version||M!==r.toneMapping)&&(g.material.needsUpdate=!0,x=N,S=N.version,M=r.toneMapping),g.layers.enableAll(),R.unshift(g,g.geometry,g.material,0,0,null)):N&&N.isTexture&&(m===void 0&&(m=new Mt(new Sa(2,2),new Or({name:"BackgroundMaterial",uniforms:ga(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=N,m.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,m.material.toneMapped=Tt.getTransfer(N.colorSpace)!==Pt,N.matrixAutoUpdate===!0&&N.updateMatrix(),m.material.uniforms.uvTransform.value.copy(N.matrix),(x!==N||S!==N.version||M!==r.toneMapping)&&(m.material.needsUpdate=!0,x=N,S=N.version,M=r.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function _(R,L){R.getRGB(ql,$_(r)),s.buffers.color.setClear(ql.r,ql.g,ql.b,L,u)}return{getClearColor:function(){return h},setClearColor:function(R,L=1){h.set(R),f=L,_(h,f)},getClearAlpha:function(){return f},setClearAlpha:function(R){f=R,_(h,f)},render:T,addToRenderList:y}}function AE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},a=S(null);let l=a,u=!1;function h(A,F,oe,K,pe){let ce=!1;const ue=x(K,oe,F);l!==ue&&(l=ue,m(l.object)),ce=M(A,K,oe,pe),ce&&E(A,K,oe,pe),pe!==null&&e.update(pe,r.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,N(A,F,oe,K),pe!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(pe).buffer))}function f(){return r.createVertexArray()}function m(A){return r.bindVertexArray(A)}function g(A){return r.deleteVertexArray(A)}function x(A,F,oe){const K=oe.wireframe===!0;let pe=s[A.id];pe===void 0&&(pe={},s[A.id]=pe);let ce=pe[F.id];ce===void 0&&(ce={},pe[F.id]=ce);let ue=ce[K];return ue===void 0&&(ue=S(f()),ce[K]=ue),ue}function S(A){const F=[],oe=[],K=[];for(let pe=0;pe<t;pe++)F[pe]=0,oe[pe]=0,K[pe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:oe,attributeDivisors:K,object:A,attributes:{},index:null}}function M(A,F,oe,K){const pe=l.attributes,ce=F.attributes;let ue=0;const me=oe.getAttributes();for(const B in me)if(me[B].location>=0){const le=pe[B];let k=ce[B];if(k===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(k=A.instanceColor)),le===void 0||le.attribute!==k||k&&le.data!==k.data)return!0;ue++}return l.attributesNum!==ue||l.index!==K}function E(A,F,oe,K){const pe={},ce=F.attributes;let ue=0;const me=oe.getAttributes();for(const B in me)if(me[B].location>=0){let le=ce[B];le===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(le=A.instanceColor));const k={};k.attribute=le,le&&le.data&&(k.data=le.data),pe[B]=k,ue++}l.attributes=pe,l.attributesNum=ue,l.index=K}function T(){const A=l.newAttributes;for(let F=0,oe=A.length;F<oe;F++)A[F]=0}function y(A){_(A,0)}function _(A,F){const oe=l.newAttributes,K=l.enabledAttributes,pe=l.attributeDivisors;oe[A]=1,K[A]===0&&(r.enableVertexAttribArray(A),K[A]=1),pe[A]!==F&&(r.vertexAttribDivisor(A,F),pe[A]=F)}function R(){const A=l.newAttributes,F=l.enabledAttributes;for(let oe=0,K=F.length;oe<K;oe++)F[oe]!==A[oe]&&(r.disableVertexAttribArray(oe),F[oe]=0)}function L(A,F,oe,K,pe,ce,ue){ue===!0?r.vertexAttribIPointer(A,F,oe,pe,ce):r.vertexAttribPointer(A,F,oe,K,pe,ce)}function N(A,F,oe,K){T();const pe=K.attributes,ce=oe.getAttributes(),ue=F.defaultAttributeValues;for(const me in ce){const B=ce[me];if(B.location>=0){let fe=pe[me];if(fe===void 0&&(me==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),me==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor)),fe!==void 0){const le=fe.normalized,k=fe.itemSize,Z=e.get(fe);if(Z===void 0)continue;const ve=Z.buffer,Y=Z.type,de=Z.bytesPerElement,Se=Y===r.INT||Y===r.UNSIGNED_INT||fe.gpuType===Wh;if(fe.isInterleavedBufferAttribute){const ye=fe.data,Re=ye.stride,Ce=fe.offset;if(ye.isInstancedInterleavedBuffer){for(let Oe=0;Oe<B.locationSize;Oe++)_(B.location+Oe,ye.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Oe=0;Oe<B.locationSize;Oe++)y(B.location+Oe);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let Oe=0;Oe<B.locationSize;Oe++)L(B.location+Oe,k/B.locationSize,Y,le,Re*de,(Ce+k/B.locationSize*Oe)*de,Se)}else{if(fe.isInstancedBufferAttribute){for(let ye=0;ye<B.locationSize;ye++)_(B.location+ye,fe.meshPerAttribute);A.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ye=0;ye<B.locationSize;ye++)y(B.location+ye);r.bindBuffer(r.ARRAY_BUFFER,ve);for(let ye=0;ye<B.locationSize;ye++)L(B.location+ye,k/B.locationSize,Y,le,k*de,k/B.locationSize*ye*de,Se)}}else if(ue!==void 0){const le=ue[me];if(le!==void 0)switch(le.length){case 2:r.vertexAttrib2fv(B.location,le);break;case 3:r.vertexAttrib3fv(B.location,le);break;case 4:r.vertexAttrib4fv(B.location,le);break;default:r.vertexAttrib1fv(B.location,le)}}}}R()}function W(){j();for(const A in s){const F=s[A];for(const oe in F){const K=F[oe];for(const pe in K)g(K[pe].object),delete K[pe];delete F[oe]}delete s[A]}}function O(A){if(s[A.id]===void 0)return;const F=s[A.id];for(const oe in F){const K=F[oe];for(const pe in K)g(K[pe].object),delete K[pe];delete F[oe]}delete s[A.id]}function I(A){for(const F in s){const oe=s[F];if(oe[A.id]===void 0)continue;const K=oe[A.id];for(const pe in K)g(K[pe].object),delete K[pe];delete oe[A.id]}}function j(){w(),u=!0,l!==a&&(l=a,m(l.object))}function w(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:j,resetDefaultState:w,dispose:W,releaseStatesOfGeometry:O,releaseStatesOfProgram:I,initAttributes:T,enableAttribute:y,disableUnusedAttributes:R}}function CE(r,e,t){let s;function a(m){s=m}function l(m,g){r.drawArrays(s,m,g),t.update(g,s,1)}function u(m,g,x){x!==0&&(r.drawArraysInstanced(s,m,g,x),t.update(g,s,x))}function h(m,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,g,0,x);let M=0;for(let E=0;E<x;E++)M+=g[E];t.update(M,s,1)}function f(m,g,x,S){if(x===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<m.length;E++)u(m[E],g[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(s,m,0,g,0,S,0,x);let E=0;for(let T=0;T<x;T++)E+=g[T]*S[T];t.update(E,s,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function RE(r,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");a=r.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(I){return!(I!==gi&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(I){const j=I===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Qi&&s.convert(I)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ki&&!j)}function f(I){if(I==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const g=f(m);g!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const x=t.logarithmicDepthBuffer===!0,S=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),R=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),L=r.getParameter(r.MAX_VARYING_VECTORS),N=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,O=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:x,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:N,vertexTextures:W,maxSamples:O}}function NE(r){const e=this;let t=null,s=0,a=!1,l=!1;const u=new us,h=new ft,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(x,S){const M=x.length!==0||S||s!==0||a;return a=S,s=x.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,S){t=g(x,S,0)},this.setState=function(x,S,M){const E=x.clippingPlanes,T=x.clipIntersection,y=x.clipShadows,_=r.get(x);if(!a||E===null||E.length===0||l&&!y)l?g(null):m();else{const R=l?0:s,L=R*4;let N=_.clippingState||null;f.value=N,N=g(E,S,L,M);for(let W=0;W!==L;++W)N[W]=t[W];_.clippingState=N,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function m(){f.value!==t&&(f.value=t,f.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(x,S,M,E){const T=x!==null?x.length:0;let y=null;if(T!==0){if(y=f.value,E!==!0||y===null){const _=M+T*4,R=S.matrixWorldInverse;h.getNormalMatrix(R),(y===null||y.length<_)&&(y=new Float32Array(_));for(let L=0,N=M;L!==T;++L,N+=4)u.copy(x[L]).applyMatrix4(R,h),u.normal.toArray(y,N),y[N+3]=u.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,y}}function PE(r){let e=new WeakMap;function t(u,h){return h===sh?u.mapping=ha:h===ah&&(u.mapping=fa),u}function s(u){if(u&&u.isTexture){const h=u.mapping;if(h===sh||h===ah)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const m=new HS(f.height);return m.fromEquirectangularTexture(r,u),e.set(u,m),u.addEventListener("dispose",a),t(m.texture,u.mapping)}else return null}}return u}function a(u){const h=u.target;h.removeEventListener("dispose",a);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function l(){e=new WeakMap}return{get:s,dispose:l}}class J_ extends Y_{constructor(e=-1,t=1,s=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,u=s+e,h=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,h-=g*this.view.offsetY,f=h-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const oa=4,yg=[.125,.215,.35,.446,.526,.582],fs=20,Nd=new J_,Sg=new vt;let Pd=null,Ld=0,Dd=0,Id=!1;const ds=(1+Math.sqrt(5))/2,na=1/ds,Mg=[new G(-ds,na,0),new G(ds,na,0),new G(-na,0,ds),new G(na,0,ds),new G(0,ds,-na),new G(0,ds,na),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Eg{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,s=.1,a=100){Pd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,s,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pd,Ld,Dd),this._renderer.xr.enabled=Id,e.scissorTest=!1,$l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ha||e.mapping===fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pd=this._renderer.getRenderTarget(),Ld=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:xo,format:gi,colorSpace:xa,depthBuffer:!1},a=wg(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wg(e,t,s);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LE(l)),this._blurMaterial=DE(l,e,t)}return a}_compileMaterial(e){const t=new Mt(this._lodPlanes[0],e);this._renderer.compile(t,Nd)}_sceneToCubeUV(e,t,s,a){const h=new Xn(90,1,t,s),f=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],g=this._renderer,x=g.autoClear,S=g.toneMapping;g.getClearColor(Sg),g.toneMapping=Ur,g.autoClear=!1;const M=new Zh({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),E=new Mt(new Ut,M);let T=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,T=!0):(M.color.copy(Sg),T=!0);for(let _=0;_<6;_++){const R=_%3;R===0?(h.up.set(0,f[_],0),h.lookAt(m[_],0,0)):R===1?(h.up.set(0,0,f[_]),h.lookAt(0,m[_],0)):(h.up.set(0,f[_],0),h.lookAt(0,0,m[_]));const L=this._cubeSize;$l(a,R*L,_>2?L:0,L,L),g.setRenderTarget(a),T&&g.render(E,h),g.render(e,h)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=S,g.autoClear=x,e.background=y}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===ha||e.mapping===fa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tg());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Mt(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const f=this._cubeSize;$l(t,0,0,3*f,2*f),s.setRenderTarget(t),s.render(u,Nd)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=Mg[(a-l-1)%Mg.length];this._blur(e,l-1,l,u,h)}t.autoClear=s}_blur(e,t,s,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,s,a,"latitudinal",l),this._halfBlur(u,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,u,h){const f=this._renderer,m=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,x=new Mt(this._lodPlanes[a],m),S=m.uniforms,M=this._sizeLods[s]-1,E=isFinite(l)?Math.PI/(2*M):2*Math.PI/(2*fs-1),T=l/E,y=isFinite(l)?1+Math.floor(g*T):fs;y>fs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${fs}`);const _=[];let R=0;for(let I=0;I<fs;++I){const j=I/T,w=Math.exp(-j*j/2);_.push(w),I===0?R+=w:I<y&&(R+=2*w)}for(let I=0;I<_.length;I++)_[I]=_[I]/R;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=_,S.latitudinal.value=u==="latitudinal",h&&(S.poleAxis.value=h);const{_lodMax:L}=this;S.dTheta.value=E,S.mipInt.value=L-s;const N=this._sizeLods[a],W=3*N*(a>L-oa?a-L+oa:0),O=4*(this._cubeSize-N);$l(t,W,O,3*N,2*N),f.setRenderTarget(t),f.render(x,Nd)}}function LE(r){const e=[],t=[],s=[];let a=r;const l=r-oa+1+yg.length;for(let u=0;u<l;u++){const h=Math.pow(2,a);t.push(h);let f=1/h;u>r-oa?f=yg[u-r+oa-1]:u===0&&(f=0),s.push(f);const m=1/(h-2),g=-m,x=1+m,S=[g,g,x,g,x,x,g,g,x,x,g,x],M=6,E=6,T=3,y=2,_=1,R=new Float32Array(T*E*M),L=new Float32Array(y*E*M),N=new Float32Array(_*E*M);for(let O=0;O<M;O++){const I=O%3*2/3-1,j=O>2?0:-1,w=[I,j,0,I+2/3,j,0,I+2/3,j+1,0,I,j,0,I+2/3,j+1,0,I,j+1,0];R.set(w,T*E*O),L.set(S,y*E*O);const A=[O,O,O,O,O,O];N.set(A,_*E*O)}const W=new ri;W.setAttribute("position",new vi(R,T)),W.setAttribute("uv",new vi(L,y)),W.setAttribute("faceIndex",new vi(N,_)),e.push(W),a>oa&&a--}return{lodPlanes:e,sizeLods:t,sigmas:s}}function wg(r,e,t){const s=new _s(r,e,t);return s.texture.mapping=vc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function $l(r,e,t,s,a){r.viewport.set(e,t,s,a),r.scissor.set(e,t,s,a)}function DE(r,e,t){const s=new Float32Array(fs),a=new G(0,1,0);return new Or({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Tg(){return new Or({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qh(),fragmentShader:`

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
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function bg(){return new Or({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Qh(){return`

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
	`}function IE(r){let e=new WeakMap,t=null;function s(h){if(h&&h.isTexture){const f=h.mapping,m=f===sh||f===ah,g=f===ha||f===fa;if(m||g){let x=e.get(h);const S=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==S)return t===null&&(t=new Eg(r)),x=m?t.fromEquirectangular(h,x):t.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{const M=h.image;return m&&M&&M.height>0||g&&M&&a(M)?(t===null&&(t=new Eg(r)),x=m?t.fromEquirectangular(h):t.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",l),x.texture):null}}}return h}function a(h){let f=0;const m=6;for(let g=0;g<m;g++)h[g]!==void 0&&f++;return f===m}function l(h){const f=h.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:s,dispose:u}}function UE(r){const e={};function t(s){if(e[s]!==void 0)return e[s];let a;switch(s){case"WEBGL_depth_texture":a=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=r.getExtension(s)}return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&ho("THREE.WebGLRenderer: "+s+" extension not supported."),a}}}function kE(r,e,t,s){const a={},l=new WeakMap;function u(x){const S=x.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);for(const E in S.morphAttributes){const T=S.morphAttributes[E];for(let y=0,_=T.length;y<_;y++)e.remove(T[y])}S.removeEventListener("dispose",u),delete a[S.id];const M=l.get(S);M&&(e.remove(M),l.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function h(x,S){return a[S.id]===!0||(S.addEventListener("dispose",u),a[S.id]=!0,t.memory.geometries++),S}function f(x){const S=x.attributes;for(const E in S)e.update(S[E],r.ARRAY_BUFFER);const M=x.morphAttributes;for(const E in M){const T=M[E];for(let y=0,_=T.length;y<_;y++)e.update(T[y],r.ARRAY_BUFFER)}}function m(x){const S=[],M=x.index,E=x.attributes.position;let T=0;if(M!==null){const R=M.array;T=M.version;for(let L=0,N=R.length;L<N;L+=3){const W=R[L+0],O=R[L+1],I=R[L+2];S.push(W,O,O,I,I,W)}}else if(E!==void 0){const R=E.array;T=E.version;for(let L=0,N=R.length/3-1;L<N;L+=3){const W=L+0,O=L+1,I=L+2;S.push(W,O,O,I,I,W)}}else return;const y=new(B_(S)?q_:X_)(S,1);y.version=T;const _=l.get(x);_&&e.remove(_),l.set(x,y)}function g(x){const S=l.get(x);if(S){const M=x.index;M!==null&&S.version<M.version&&m(x)}else m(x);return l.get(x)}return{get:h,update:f,getWireframeAttribute:g}}function FE(r,e,t){let s;function a(S){s=S}let l,u;function h(S){l=S.type,u=S.bytesPerElement}function f(S,M){r.drawElements(s,M,l,S*u),t.update(M,s,1)}function m(S,M,E){E!==0&&(r.drawElementsInstanced(s,M,l,S*u,E),t.update(M,s,E))}function g(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,l,S,0,E);let y=0;for(let _=0;_<E;_++)y+=M[_];t.update(y,s,1)}function x(S,M,E,T){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let _=0;_<S.length;_++)m(S[_]/u,M[_],T[_]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,l,S,0,T,0,E);let _=0;for(let R=0;R<E;R++)_+=M[R]*T[R];t.update(_,s,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=m,this.renderMultiDraw=g,this.renderMultiDrawInstances=x}function OE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,h){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=h*(l/3);break;case r.LINES:t.lines+=h*(l/2);break;case r.LINE_STRIP:t.lines+=h*(l-1);break;case r.LINE_LOOP:t.lines+=h*l;break;case r.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function zE(r,e,t){const s=new WeakMap,a=new qt;function l(u,h,f){const m=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=g!==void 0?g.length:0;let S=s.get(h);if(S===void 0||S.count!==x){let A=function(){j.dispose(),s.delete(h),h.removeEventListener("dispose",A)};var M=A;S!==void 0&&S.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let N=0;E===!0&&(N=1),T===!0&&(N=2),y===!0&&(N=3);let W=h.attributes.position.count*N,O=1;W>e.maxTextureSize&&(O=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const I=new Float32Array(W*O*4*x),j=new H_(I,W,O,x);j.type=Ki,j.needsUpdate=!0;const w=N*4;for(let F=0;F<x;F++){const oe=_[F],K=R[F],pe=L[F],ce=W*O*4*F;for(let ue=0;ue<oe.count;ue++){const me=ue*w;E===!0&&(a.fromBufferAttribute(oe,ue),I[ce+me+0]=a.x,I[ce+me+1]=a.y,I[ce+me+2]=a.z,I[ce+me+3]=0),T===!0&&(a.fromBufferAttribute(K,ue),I[ce+me+4]=a.x,I[ce+me+5]=a.y,I[ce+me+6]=a.z,I[ce+me+7]=0),y===!0&&(a.fromBufferAttribute(pe,ue),I[ce+me+8]=a.x,I[ce+me+9]=a.y,I[ce+me+10]=a.z,I[ce+me+11]=pe.itemSize===4?a.w:1)}}S={count:x,texture:j,size:new Qe(W,O)},s.set(h,S),h.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let E=0;for(let y=0;y<m.length;y++)E+=m[y];const T=h.morphTargetsRelative?1:1-E;f.getUniforms().setValue(r,"morphTargetBaseInfluence",T),f.getUniforms().setValue(r,"morphTargetInfluences",m)}f.getUniforms().setValue(r,"morphTargetsTexture",S.texture,t),f.getUniforms().setValue(r,"morphTargetsTextureSize",S.size)}return{update:l}}function BE(r,e,t,s){let a=new WeakMap;function l(f){const m=s.render.frame,g=f.geometry,x=e.get(f,g);if(a.get(x)!==m&&(e.update(x),a.set(x,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),a.get(f)!==m&&(t.update(f.instanceMatrix,r.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,r.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){const S=f.skeleton;a.get(S)!==m&&(S.update(),a.set(S,m))}return x}function u(){a=new WeakMap}function h(f){const m=f.target;m.removeEventListener("dispose",h),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:u}}class Q_ extends Nn{constructor(e,t,s,a,l,u,h,f,m,g=ca){if(g!==ca&&g!==ma)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===ca&&(s=gs),s===void 0&&g===ma&&(s=pa),super(null,a,l,u,h,f,g,s,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:_i,this.minFilter=f!==void 0?f:_i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ev=new Nn,Ag=new Q_(1,1),tv=new H_,nv=new bS,iv=new K_,Cg=[],Rg=[],Ng=new Float32Array(16),Pg=new Float32Array(9),Lg=new Float32Array(4);function Ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const a=e*t;let l=Cg[a];if(l===void 0&&(l=new Float32Array(a),Cg[a]=l),e!==0){s.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,r[u].toArray(l,h)}return l}function rn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function sn(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Sc(r,e){let t=Rg[e];t===void 0&&(t=new Int32Array(e),Rg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function jE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function HE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2fv(this.addr,e),sn(t,e)}}function VE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;r.uniform3fv(this.addr,e),sn(t,e)}}function GE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4fv(this.addr,e),sn(t,e)}}function WE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;Lg.set(s),r.uniformMatrix2fv(this.addr,!1,Lg),sn(t,s)}}function XE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;Pg.set(s),r.uniformMatrix3fv(this.addr,!1,Pg),sn(t,s)}}function qE(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(rn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(rn(t,s))return;Ng.set(s),r.uniformMatrix4fv(this.addr,!1,Ng),sn(t,s)}}function $E(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function YE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2iv(this.addr,e),sn(t,e)}}function KE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3iv(this.addr,e),sn(t,e)}}function ZE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4iv(this.addr,e),sn(t,e)}}function JE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function QE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;r.uniform2uiv(this.addr,e),sn(t,e)}}function ew(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;r.uniform3uiv(this.addr,e),sn(t,e)}}function tw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;r.uniform4uiv(this.addr,e),sn(t,e)}}function nw(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a);let l;this.type===r.SAMPLER_2D_SHADOW?(Ag.compareFunction=z_,l=Ag):l=ev,t.setTexture2D(e||l,a)}function iw(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||nv,a)}function rw(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||iv,a)}function sw(r,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(r.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||tv,a)}function aw(r){switch(r){case 5126:return jE;case 35664:return HE;case 35665:return VE;case 35666:return GE;case 35674:return WE;case 35675:return XE;case 35676:return qE;case 5124:case 35670:return $E;case 35667:case 35671:return YE;case 35668:case 35672:return KE;case 35669:case 35673:return ZE;case 5125:return JE;case 36294:return QE;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return rw;case 36289:case 36303:case 36311:case 36292:return sw}}function ow(r,e){r.uniform1fv(this.addr,e)}function lw(r,e){const t=Ma(e,this.size,2);r.uniform2fv(this.addr,t)}function cw(r,e){const t=Ma(e,this.size,3);r.uniform3fv(this.addr,t)}function uw(r,e){const t=Ma(e,this.size,4);r.uniform4fv(this.addr,t)}function dw(r,e){const t=Ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function hw(r,e){const t=Ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function fw(r,e){const t=Ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function pw(r,e){r.uniform1iv(this.addr,e)}function mw(r,e){r.uniform2iv(this.addr,e)}function gw(r,e){r.uniform3iv(this.addr,e)}function _w(r,e){r.uniform4iv(this.addr,e)}function vw(r,e){r.uniform1uiv(this.addr,e)}function xw(r,e){r.uniform2uiv(this.addr,e)}function yw(r,e){r.uniform3uiv(this.addr,e)}function Sw(r,e){r.uniform4uiv(this.addr,e)}function Mw(r,e,t){const s=this.cache,a=e.length,l=Sc(t,a);rn(s,l)||(r.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||ev,l[u])}function Ew(r,e,t){const s=this.cache,a=e.length,l=Sc(t,a);rn(s,l)||(r.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||nv,l[u])}function ww(r,e,t){const s=this.cache,a=e.length,l=Sc(t,a);rn(s,l)||(r.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||iv,l[u])}function Tw(r,e,t){const s=this.cache,a=e.length,l=Sc(t,a);rn(s,l)||(r.uniform1iv(this.addr,l),sn(s,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||tv,l[u])}function bw(r){switch(r){case 5126:return ow;case 35664:return lw;case 35665:return cw;case 35666:return uw;case 35674:return dw;case 35675:return hw;case 35676:return fw;case 5124:case 35670:return pw;case 35667:case 35671:return mw;case 35668:case 35672:return gw;case 35669:case 35673:return _w;case 5125:return vw;case 36294:return xw;case 36295:return yw;case 36296:return Sw;case 35678:case 36198:case 36298:case 36306:case 35682:return Mw;case 35679:case 36299:case 36307:return Ew;case 35680:case 36300:case 36308:case 36293:return ww;case 36289:case 36303:case 36311:case 36292:return Tw}}class Aw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=aw(t.type)}}class Cw{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bw(t.type)}}class Rw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const h=a[l];h.setValue(e,t[h.id],s)}}}const Ud=/(\w+)(\])?(\[|\.)?/g;function Dg(r,e){r.seq.push(e),r.map[e.id]=e}function Nw(r,e,t){const s=r.name,a=s.length;for(Ud.lastIndex=0;;){const l=Ud.exec(s),u=Ud.lastIndex;let h=l[1];const f=l[2]==="]",m=l[3];if(f&&(h=h|0),m===void 0||m==="["&&u+2===a){Dg(t,m===void 0?new Aw(h,r,e):new Cw(h,r,e));break}else{let x=t.map[h];x===void 0&&(x=new Rw(h),Dg(t,x)),t=x}}}class lc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<s;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);Nw(l,u,this)}}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=s[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&s.push(u)}return s}}function Ig(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const Pw=37297;let Lw=0;function Dw(r,e){const t=r.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const h=u+1;s.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return s.join(`
`)}const Ug=new ft;function Iw(r){Tt._getMatrix(Ug,Tt.workingColorSpace,r);const e=`mat3( ${Ug.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(r)){case xc:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function kg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),a=r.getShaderInfoLog(e).trim();if(s&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+Dw(r.getShaderSource(e),u)}else return a}function Uw(r,e){const t=Iw(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kw(r,e){let t;switch(e){case eS:t="Linear";break;case tS:t="Reinhard";break;case nS:t="Cineon";break;case b_:t="ACESFilmic";break;case rS:t="AgX";break;case sS:t="Neutral";break;case iS:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yl=new G;function Fw(){Tt.getLuminanceCoefficients(Yl);const r=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ow(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function zw(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Bw(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=r.getActiveAttrib(e,a),u=l.name;let h=1;l.type===r.FLOAT_MAT2&&(h=2),l.type===r.FLOAT_MAT3&&(h=3),l.type===r.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:h}}return t}function fo(r){return r!==""}function Fg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Og(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(r){return r.replace(jw,Vw)}const Hw=new Map;function Vw(r,e){let t=pt[e];if(t===void 0){const s=Hw.get(e);if(s!==void 0)t=pt[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Fh(t)}const Gw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(r){return r.replace(Gw,Ww)}function Ww(r,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Bg(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Xw(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===E_?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===w_?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Yi&&(e="SHADOWMAP_TYPE_VSM"),e}function qw(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ha:case fa:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $w(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case fa:e="ENVMAP_MODE_REFRACTION";break}return e}function Yw(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case T_:e="ENVMAP_BLENDING_MULTIPLY";break;case Jy:e="ENVMAP_BLENDING_MIX";break;case Qy:e="ENVMAP_BLENDING_ADD";break}return e}function Kw(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function Zw(r,e,t,s){const a=r.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=Xw(t),m=qw(t),g=$w(t),x=Yw(t),S=Kw(t),M=Ow(t),E=zw(l),T=a.createProgram();let y,_,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fo).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(fo).join(`
`),_.length>0&&(_+=`
`)):(y=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),_=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ur?"#define TONE_MAPPING":"",t.toneMapping!==Ur?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ur?kw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Uw("linearToOutputTexel",t.outputColorSpace),Fw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),u=Fh(u),u=Fg(u,t),u=Og(u,t),h=Fh(h),h=Fg(h,t),h=Og(h,t),u=zg(u),h=zg(h),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",t.glslVersion===Qm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const L=R+y+u,N=R+_+h,W=Ig(a,a.VERTEX_SHADER,L),O=Ig(a,a.FRAGMENT_SHADER,N);a.attachShader(T,W),a.attachShader(T,O),t.index0AttributeName!==void 0?a.bindAttribLocation(T,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(T,0,"position"),a.linkProgram(T);function I(F){if(r.debug.checkShaderErrors){const oe=a.getProgramInfoLog(T).trim(),K=a.getShaderInfoLog(W).trim(),pe=a.getShaderInfoLog(O).trim();let ce=!0,ue=!0;if(a.getProgramParameter(T,a.LINK_STATUS)===!1)if(ce=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(a,T,W,O);else{const me=kg(a,W,"vertex"),B=kg(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(T,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+oe+`
`+me+`
`+B)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(K===""||pe==="")&&(ue=!1);ue&&(F.diagnostics={runnable:ce,programLog:oe,vertexShader:{log:K,prefix:y},fragmentShader:{log:pe,prefix:_}})}a.deleteShader(W),a.deleteShader(O),j=new lc(a,T),w=Bw(a,T)}let j;this.getUniforms=function(){return j===void 0&&I(this),j};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(T,Pw)),A},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(T),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lw++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=W,this.fragmentShader=O,this}let Jw=0;class Qw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,s=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(s),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new eT(e),t.set(e,s)),s}}class eT{constructor(e){this.id=Jw++,this.code=e,this.usedTimes=0}}function tT(r,e,t,s,a,l,u){const h=new G_,f=new Qw,m=new Set,g=[],x=a.logarithmicDepthBuffer,S=a.vertexTextures;let M=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(w){return m.add(w),w===0?"uv":`uv${w}`}function y(w,A,F,oe,K){const pe=oe.fog,ce=K.geometry,ue=w.isMeshStandardMaterial?oe.environment:null,me=(w.isMeshStandardMaterial?t:e).get(w.envMap||ue),B=me&&me.mapping===vc?me.image.height:null,fe=E[w.type];w.precision!==null&&(M=a.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const le=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,k=le!==void 0?le.length:0;let Z=0;ce.morphAttributes.position!==void 0&&(Z=1),ce.morphAttributes.normal!==void 0&&(Z=2),ce.morphAttributes.color!==void 0&&(Z=3);let ve,Y,de,Se;if(fe){const Et=Ti[fe];ve=Et.vertexShader,Y=Et.fragmentShader}else ve=w.vertexShader,Y=w.fragmentShader,f.update(w),de=f.getVertexShaderID(w),Se=f.getFragmentShaderID(w);const ye=r.getRenderTarget(),Re=r.state.buffers.depth.getReversed(),Ce=K.isInstancedMesh===!0,Oe=K.isBatchedMesh===!0,rt=!!w.map,it=!!w.matcap,xt=!!me,V=!!w.aoMap,Wt=!!w.lightMap,lt=!!w.bumpMap,De=!!w.normalMap,te=!!w.displacementMap,Le=!!w.emissiveMap,ae=!!w.metalnessMap,D=!!w.roughnessMap,C=w.anisotropy>0,ee=w.clearcoat>0,xe=w.dispersion>0,Ee=w.iridescence>0,ge=w.sheen>0,$e=w.transmission>0,Ie=C&&!!w.anisotropyMap,je=ee&&!!w.clearcoatMap,mt=ee&&!!w.clearcoatNormalMap,be=ee&&!!w.clearcoatRoughnessMap,Ve=Ee&&!!w.iridescenceMap,nt=Ee&&!!w.iridescenceThicknessMap,st=ge&&!!w.sheenColorMap,Ge=ge&&!!w.sheenRoughnessMap,gt=!!w.specularMap,ut=!!w.specularColorMap,Rt=!!w.specularIntensityMap,X=$e&&!!w.transmissionMap,Ue=$e&&!!w.thicknessMap,he=!!w.gradientMap,_e=!!w.alphaMap,ze=w.alphaTest>0,Fe=!!w.alphaHash,dt=!!w.extensions;let kt=Ur;w.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(kt=r.toneMapping);const Jt={shaderID:fe,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:Y,defines:w.defines,customVertexShaderID:de,customFragmentShaderID:Se,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Oe,batchingColor:Oe&&K._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&K.instanceColor!==null,instancingMorph:Ce&&K.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ye===null?r.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:xa,alphaToCoverage:!!w.alphaToCoverage,map:rt,matcap:it,envMap:xt,envMapMode:xt&&me.mapping,envMapCubeUVHeight:B,aoMap:V,lightMap:Wt,bumpMap:lt,normalMap:De,displacementMap:S&&te,emissiveMap:Le,normalMapObjectSpace:De&&w.normalMapType===cS,normalMapTangentSpace:De&&w.normalMapType===O_,metalnessMap:ae,roughnessMap:D,anisotropy:C,anisotropyMap:Ie,clearcoat:ee,clearcoatMap:je,clearcoatNormalMap:mt,clearcoatRoughnessMap:be,dispersion:xe,iridescence:Ee,iridescenceMap:Ve,iridescenceThicknessMap:nt,sheen:ge,sheenColorMap:st,sheenRoughnessMap:Ge,specularMap:gt,specularColorMap:ut,specularIntensityMap:Rt,transmission:$e,transmissionMap:X,thicknessMap:Ue,gradientMap:he,opaque:w.transparent===!1&&w.blending===la&&w.alphaToCoverage===!1,alphaMap:_e,alphaTest:ze,alphaHash:Fe,combine:w.combine,mapUv:rt&&T(w.map.channel),aoMapUv:V&&T(w.aoMap.channel),lightMapUv:Wt&&T(w.lightMap.channel),bumpMapUv:lt&&T(w.bumpMap.channel),normalMapUv:De&&T(w.normalMap.channel),displacementMapUv:te&&T(w.displacementMap.channel),emissiveMapUv:Le&&T(w.emissiveMap.channel),metalnessMapUv:ae&&T(w.metalnessMap.channel),roughnessMapUv:D&&T(w.roughnessMap.channel),anisotropyMapUv:Ie&&T(w.anisotropyMap.channel),clearcoatMapUv:je&&T(w.clearcoatMap.channel),clearcoatNormalMapUv:mt&&T(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&T(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&T(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&T(w.iridescenceThicknessMap.channel),sheenColorMapUv:st&&T(w.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&T(w.sheenRoughnessMap.channel),specularMapUv:gt&&T(w.specularMap.channel),specularColorMapUv:ut&&T(w.specularColorMap.channel),specularIntensityMapUv:Rt&&T(w.specularIntensityMap.channel),transmissionMapUv:X&&T(w.transmissionMap.channel),thicknessMapUv:Ue&&T(w.thicknessMap.channel),alphaMapUv:_e&&T(w.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(De||C),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ce.attributes.uv&&(rt||_e),fog:!!pe,useFog:w.fog===!0,fogExp2:!!pe&&pe.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:x,reverseDepthBuffer:Re,skinning:K.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:Z,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:kt,decodeVideoTexture:rt&&w.map.isVideoTexture===!0&&Tt.getTransfer(w.map.colorSpace)===Pt,decodeVideoTextureEmissive:Le&&w.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(w.emissiveMap.colorSpace)===Pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===bi,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:dt&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&w.extensions.multiDraw===!0||Oe)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Jt.vertexUv1s=m.has(1),Jt.vertexUv2s=m.has(2),Jt.vertexUv3s=m.has(3),m.clear(),Jt}function _(w){const A=[];if(w.shaderID?A.push(w.shaderID):(A.push(w.customVertexShaderID),A.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)A.push(F),A.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(R(A,w),L(A,w),A.push(r.outputColorSpace)),A.push(w.customProgramCacheKey),A.join()}function R(w,A){w.push(A.precision),w.push(A.outputColorSpace),w.push(A.envMapMode),w.push(A.envMapCubeUVHeight),w.push(A.mapUv),w.push(A.alphaMapUv),w.push(A.lightMapUv),w.push(A.aoMapUv),w.push(A.bumpMapUv),w.push(A.normalMapUv),w.push(A.displacementMapUv),w.push(A.emissiveMapUv),w.push(A.metalnessMapUv),w.push(A.roughnessMapUv),w.push(A.anisotropyMapUv),w.push(A.clearcoatMapUv),w.push(A.clearcoatNormalMapUv),w.push(A.clearcoatRoughnessMapUv),w.push(A.iridescenceMapUv),w.push(A.iridescenceThicknessMapUv),w.push(A.sheenColorMapUv),w.push(A.sheenRoughnessMapUv),w.push(A.specularMapUv),w.push(A.specularColorMapUv),w.push(A.specularIntensityMapUv),w.push(A.transmissionMapUv),w.push(A.thicknessMapUv),w.push(A.combine),w.push(A.fogExp2),w.push(A.sizeAttenuation),w.push(A.morphTargetsCount),w.push(A.morphAttributeCount),w.push(A.numDirLights),w.push(A.numPointLights),w.push(A.numSpotLights),w.push(A.numSpotLightMaps),w.push(A.numHemiLights),w.push(A.numRectAreaLights),w.push(A.numDirLightShadows),w.push(A.numPointLightShadows),w.push(A.numSpotLightShadows),w.push(A.numSpotLightShadowsWithMaps),w.push(A.numLightProbes),w.push(A.shadowMapType),w.push(A.toneMapping),w.push(A.numClippingPlanes),w.push(A.numClipIntersection),w.push(A.depthPacking)}function L(w,A){h.disableAll(),A.supportsVertexTextures&&h.enable(0),A.instancing&&h.enable(1),A.instancingColor&&h.enable(2),A.instancingMorph&&h.enable(3),A.matcap&&h.enable(4),A.envMap&&h.enable(5),A.normalMapObjectSpace&&h.enable(6),A.normalMapTangentSpace&&h.enable(7),A.clearcoat&&h.enable(8),A.iridescence&&h.enable(9),A.alphaTest&&h.enable(10),A.vertexColors&&h.enable(11),A.vertexAlphas&&h.enable(12),A.vertexUv1s&&h.enable(13),A.vertexUv2s&&h.enable(14),A.vertexUv3s&&h.enable(15),A.vertexTangents&&h.enable(16),A.anisotropy&&h.enable(17),A.alphaHash&&h.enable(18),A.batching&&h.enable(19),A.dispersion&&h.enable(20),A.batchingColor&&h.enable(21),w.push(h.mask),h.disableAll(),A.fog&&h.enable(0),A.useFog&&h.enable(1),A.flatShading&&h.enable(2),A.logarithmicDepthBuffer&&h.enable(3),A.reverseDepthBuffer&&h.enable(4),A.skinning&&h.enable(5),A.morphTargets&&h.enable(6),A.morphNormals&&h.enable(7),A.morphColors&&h.enable(8),A.premultipliedAlpha&&h.enable(9),A.shadowMapEnabled&&h.enable(10),A.doubleSided&&h.enable(11),A.flipSided&&h.enable(12),A.useDepthPacking&&h.enable(13),A.dithering&&h.enable(14),A.transmission&&h.enable(15),A.sheen&&h.enable(16),A.opaque&&h.enable(17),A.pointsUvs&&h.enable(18),A.decodeVideoTexture&&h.enable(19),A.decodeVideoTextureEmissive&&h.enable(20),A.alphaToCoverage&&h.enable(21),w.push(h.mask)}function N(w){const A=E[w.type];let F;if(A){const oe=Ti[A];F=OS.clone(oe.uniforms)}else F=w.uniforms;return F}function W(w,A){let F;for(let oe=0,K=g.length;oe<K;oe++){const pe=g[oe];if(pe.cacheKey===A){F=pe,++F.usedTimes;break}}return F===void 0&&(F=new Zw(r,A,w,l),g.push(F)),F}function O(w){if(--w.usedTimes===0){const A=g.indexOf(w);g[A]=g[g.length-1],g.pop(),w.destroy()}}function I(w){f.remove(w)}function j(){f.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:N,acquireProgram:W,releaseProgram:O,releaseShaderCache:I,programs:g,dispose:j}}function nT(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let h=r.get(u);return h===void 0&&(h={},r.set(u,h)),h}function s(u){r.delete(u)}function a(u,h,f){r.get(u)[h]=f}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function iT(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function jg(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Hg(){const r=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function u(x,S,M,E,T,y){let _=r[e];return _===void 0?(_={id:x.id,object:x,geometry:S,material:M,groupOrder:E,renderOrder:x.renderOrder,z:T,group:y},r[e]=_):(_.id=x.id,_.object=x,_.geometry=S,_.material=M,_.groupOrder=E,_.renderOrder=x.renderOrder,_.z=T,_.group=y),e++,_}function h(x,S,M,E,T,y){const _=u(x,S,M,E,T,y);M.transmission>0?s.push(_):M.transparent===!0?a.push(_):t.push(_)}function f(x,S,M,E,T,y){const _=u(x,S,M,E,T,y);M.transmission>0?s.unshift(_):M.transparent===!0?a.unshift(_):t.unshift(_)}function m(x,S){t.length>1&&t.sort(x||iT),s.length>1&&s.sort(S||jg),a.length>1&&a.sort(S||jg)}function g(){for(let x=e,S=r.length;x<S;x++){const M=r[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:h,unshift:f,finish:g,sort:m}}function rT(){let r=new WeakMap;function e(s,a){const l=r.get(s);let u;return l===void 0?(u=new Hg,r.set(s,[u])):a>=l.length?(u=new Hg,l.push(u)):u=l[a],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function sT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new vt};break;case"SpotLight":t={position:new G,direction:new G,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new G,halfWidth:new G,halfHeight:new G};break}return r[e.id]=t,t}}}function aT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let oT=0;function lT(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function cT(r){const e=new sT,t=aT(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new G);const a=new G,l=new zt,u=new zt;function h(m){let g=0,x=0,S=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,E=0,T=0,y=0,_=0,R=0,L=0,N=0,W=0,O=0,I=0;m.sort(lT);for(let w=0,A=m.length;w<A;w++){const F=m[w],oe=F.color,K=F.intensity,pe=F.distance,ce=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=oe.r*K,x+=oe.g*K,S+=oe.b*K;else if(F.isLightProbe){for(let ue=0;ue<9;ue++)s.probe[ue].addScaledVector(F.sh.coefficients[ue],K);I++}else if(F.isDirectionalLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const me=F.shadow,B=t.get(F);B.shadowIntensity=me.intensity,B.shadowBias=me.bias,B.shadowNormalBias=me.normalBias,B.shadowRadius=me.radius,B.shadowMapSize=me.mapSize,s.directionalShadow[M]=B,s.directionalShadowMap[M]=ce,s.directionalShadowMatrix[M]=F.shadow.matrix,R++}s.directional[M]=ue,M++}else if(F.isSpotLight){const ue=e.get(F);ue.position.setFromMatrixPosition(F.matrixWorld),ue.color.copy(oe).multiplyScalar(K),ue.distance=pe,ue.coneCos=Math.cos(F.angle),ue.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ue.decay=F.decay,s.spot[T]=ue;const me=F.shadow;if(F.map&&(s.spotLightMap[W]=F.map,W++,me.updateMatrices(F),F.castShadow&&O++),s.spotLightMatrix[T]=me.matrix,F.castShadow){const B=t.get(F);B.shadowIntensity=me.intensity,B.shadowBias=me.bias,B.shadowNormalBias=me.normalBias,B.shadowRadius=me.radius,B.shadowMapSize=me.mapSize,s.spotShadow[T]=B,s.spotShadowMap[T]=ce,N++}T++}else if(F.isRectAreaLight){const ue=e.get(F);ue.color.copy(oe).multiplyScalar(K),ue.halfWidth.set(F.width*.5,0,0),ue.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=ue,y++}else if(F.isPointLight){const ue=e.get(F);if(ue.color.copy(F.color).multiplyScalar(F.intensity),ue.distance=F.distance,ue.decay=F.decay,F.castShadow){const me=F.shadow,B=t.get(F);B.shadowIntensity=me.intensity,B.shadowBias=me.bias,B.shadowNormalBias=me.normalBias,B.shadowRadius=me.radius,B.shadowMapSize=me.mapSize,B.shadowCameraNear=me.camera.near,B.shadowCameraFar=me.camera.far,s.pointShadow[E]=B,s.pointShadowMap[E]=ce,s.pointShadowMatrix[E]=F.shadow.matrix,L++}s.point[E]=ue,E++}else if(F.isHemisphereLight){const ue=e.get(F);ue.skyColor.copy(F.color).multiplyScalar(K),ue.groundColor.copy(F.groundColor).multiplyScalar(K),s.hemi[_]=ue,_++}}y>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=x,s.ambient[2]=S;const j=s.hash;(j.directionalLength!==M||j.pointLength!==E||j.spotLength!==T||j.rectAreaLength!==y||j.hemiLength!==_||j.numDirectionalShadows!==R||j.numPointShadows!==L||j.numSpotShadows!==N||j.numSpotMaps!==W||j.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=T,s.rectArea.length=y,s.point.length=E,s.hemi.length=_,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=N,s.spotShadowMap.length=N,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=N+W-O,s.spotLightMap.length=W,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=I,j.directionalLength=M,j.pointLength=E,j.spotLength=T,j.rectAreaLength=y,j.hemiLength=_,j.numDirectionalShadows=R,j.numPointShadows=L,j.numSpotShadows=N,j.numSpotMaps=W,j.numLightProbes=I,s.version=oT++)}function f(m,g){let x=0,S=0,M=0,E=0,T=0;const y=g.matrixWorldInverse;for(let _=0,R=m.length;_<R;_++){const L=m[_];if(L.isDirectionalLight){const N=s.directional[x];N.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(y),x++}else if(L.isSpotLight){const N=s.spot[M];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(L.matrixWorld),a.setFromMatrixPosition(L.target.matrixWorld),N.direction.sub(a),N.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const N=s.rectArea[E];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(y),u.identity(),l.copy(L.matrixWorld),l.premultiply(y),u.extractRotation(l),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),N.halfWidth.applyMatrix4(u),N.halfHeight.applyMatrix4(u),E++}else if(L.isPointLight){const N=s.point[S];N.position.setFromMatrixPosition(L.matrixWorld),N.position.applyMatrix4(y),S++}else if(L.isHemisphereLight){const N=s.hemi[T];N.direction.setFromMatrixPosition(L.matrixWorld),N.direction.transformDirection(y),T++}}}return{setup:h,setupView:f,state:s}}function Vg(r){const e=new cT(r),t=[],s=[];function a(g){m.camera=g,t.length=0,s.length=0}function l(g){t.push(g)}function u(g){s.push(g)}function h(){e.setup(t)}function f(g){e.setupView(t,g)}const m={lightsArray:t,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function uT(r){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let h;return u===void 0?(h=new Vg(r),e.set(a,[h])):l>=u.length?(h=new Vg(r),u.push(h)):h=u[l],h}function s(){e=new WeakMap}return{get:t,dispose:s}}class dT extends vs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=oS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hT extends vs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pT=`uniform sampler2D shadow_pass;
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
}`;function mT(r,e,t){let s=new Jh;const a=new Qe,l=new Qe,u=new qt,h=new dT({depthPacking:lS}),f=new hT,m={},g=t.maxTextureSize,x={[Fr]:zn,[zn]:Fr,[bi]:bi},S=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:fT,fragmentShader:pT}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new ri;E.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Mt(E,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=E_;let _=this.type;this.render=function(O,I,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||O.length===0)return;const w=r.getRenderTarget(),A=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),oe=r.state;oe.setBlending(Ir),oe.buffers.color.setClear(1,1,1,1),oe.buffers.depth.setTest(!0),oe.setScissorTest(!1);const K=_!==Yi&&this.type===Yi,pe=_===Yi&&this.type!==Yi;for(let ce=0,ue=O.length;ce<ue;ce++){const me=O[ce],B=me.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const fe=B.getFrameExtents();if(a.multiply(fe),l.copy(B.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/fe.x),a.x=l.x*fe.x,B.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/fe.y),a.y=l.y*fe.y,B.mapSize.y=l.y)),B.map===null||K===!0||pe===!0){const k=this.type!==Yi?{minFilter:_i,magFilter:_i}:{};B.map!==null&&B.map.dispose(),B.map=new _s(a.x,a.y,k),B.map.texture.name=me.name+".shadowMap",B.camera.updateProjectionMatrix()}r.setRenderTarget(B.map),r.clear();const le=B.getViewportCount();for(let k=0;k<le;k++){const Z=B.getViewport(k);u.set(l.x*Z.x,l.y*Z.y,l.x*Z.z,l.y*Z.w),oe.viewport(u),B.updateMatrices(me,k),s=B.getFrustum(),N(I,j,B.camera,me,this.type)}B.isPointLightShadow!==!0&&this.type===Yi&&R(B,j),B.needsUpdate=!1}_=this.type,y.needsUpdate=!1,r.setRenderTarget(w,A,F)};function R(O,I){const j=e.update(T);S.defines.VSM_SAMPLES!==O.blurSamples&&(S.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new _s(a.x,a.y)),S.uniforms.shadow_pass.value=O.map.texture,S.uniforms.resolution.value=O.mapSize,S.uniforms.radius.value=O.radius,r.setRenderTarget(O.mapPass),r.clear(),r.renderBufferDirect(I,null,j,S,T,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,r.setRenderTarget(O.map),r.clear(),r.renderBufferDirect(I,null,j,M,T,null)}function L(O,I,j,w){let A=null;const F=j.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)A=F;else if(A=j.isPointLight===!0?f:h,r.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const oe=A.uuid,K=I.uuid;let pe=m[oe];pe===void 0&&(pe={},m[oe]=pe);let ce=pe[K];ce===void 0&&(ce=A.clone(),pe[K]=ce,I.addEventListener("dispose",W)),A=ce}if(A.visible=I.visible,A.wireframe=I.wireframe,w===Yi?A.side=I.shadowSide!==null?I.shadowSide:I.side:A.side=I.shadowSide!==null?I.shadowSide:x[I.side],A.alphaMap=I.alphaMap,A.alphaTest=I.alphaTest,A.map=I.map,A.clipShadows=I.clipShadows,A.clippingPlanes=I.clippingPlanes,A.clipIntersection=I.clipIntersection,A.displacementMap=I.displacementMap,A.displacementScale=I.displacementScale,A.displacementBias=I.displacementBias,A.wireframeLinewidth=I.wireframeLinewidth,A.linewidth=I.linewidth,j.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const oe=r.properties.get(A);oe.light=j}return A}function N(O,I,j,w,A){if(O.visible===!1)return;if(O.layers.test(I.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&A===Yi)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,O.matrixWorld);const K=e.update(O),pe=O.material;if(Array.isArray(pe)){const ce=K.groups;for(let ue=0,me=ce.length;ue<me;ue++){const B=ce[ue],fe=pe[B.materialIndex];if(fe&&fe.visible){const le=L(O,fe,w,A);O.onBeforeShadow(r,O,I,j,K,le,B),r.renderBufferDirect(j,null,K,le,O,B),O.onAfterShadow(r,O,I,j,K,le,B)}}}else if(pe.visible){const ce=L(O,pe,w,A);O.onBeforeShadow(r,O,I,j,K,ce,null),r.renderBufferDirect(j,null,K,ce,O,null),O.onAfterShadow(r,O,I,j,K,ce,null)}}const oe=O.children;for(let K=0,pe=oe.length;K<pe;K++)N(oe[K],I,j,w,A)}function W(O){O.target.removeEventListener("dispose",W);for(const j in m){const w=m[j],A=O.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}const gT={[Jd]:Qd,[eh]:ih,[th]:rh,[da]:nh,[Qd]:Jd,[ih]:eh,[rh]:th,[nh]:da};function _T(r,e){function t(){let X=!1;const Ue=new qt;let he=null;const _e=new qt(0,0,0,0);return{setMask:function(ze){he!==ze&&!X&&(r.colorMask(ze,ze,ze,ze),he=ze)},setLocked:function(ze){X=ze},setClear:function(ze,Fe,dt,kt,Jt){Jt===!0&&(ze*=kt,Fe*=kt,dt*=kt),Ue.set(ze,Fe,dt,kt),_e.equals(Ue)===!1&&(r.clearColor(ze,Fe,dt,kt),_e.copy(Ue))},reset:function(){X=!1,he=null,_e.set(-1,0,0,0)}}}function s(){let X=!1,Ue=!1,he=null,_e=null,ze=null;return{setReversed:function(Fe){if(Ue!==Fe){const dt=e.get("EXT_clip_control");Ue?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT);const kt=ze;ze=null,this.setClear(kt)}Ue=Fe},getReversed:function(){return Ue},setTest:function(Fe){Fe?ye(r.DEPTH_TEST):Re(r.DEPTH_TEST)},setMask:function(Fe){he!==Fe&&!X&&(r.depthMask(Fe),he=Fe)},setFunc:function(Fe){if(Ue&&(Fe=gT[Fe]),_e!==Fe){switch(Fe){case Jd:r.depthFunc(r.NEVER);break;case Qd:r.depthFunc(r.ALWAYS);break;case eh:r.depthFunc(r.LESS);break;case da:r.depthFunc(r.LEQUAL);break;case th:r.depthFunc(r.EQUAL);break;case nh:r.depthFunc(r.GEQUAL);break;case ih:r.depthFunc(r.GREATER);break;case rh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_e=Fe}},setLocked:function(Fe){X=Fe},setClear:function(Fe){ze!==Fe&&(Ue&&(Fe=1-Fe),r.clearDepth(Fe),ze=Fe)},reset:function(){X=!1,he=null,_e=null,ze=null,Ue=!1}}}function a(){let X=!1,Ue=null,he=null,_e=null,ze=null,Fe=null,dt=null,kt=null,Jt=null;return{setTest:function(Et){X||(Et?ye(r.STENCIL_TEST):Re(r.STENCIL_TEST))},setMask:function(Et){Ue!==Et&&!X&&(r.stencilMask(Et),Ue=Et)},setFunc:function(Et,Pn,wn){(he!==Et||_e!==Pn||ze!==wn)&&(r.stencilFunc(Et,Pn,wn),he=Et,_e=Pn,ze=wn)},setOp:function(Et,Pn,wn){(Fe!==Et||dt!==Pn||kt!==wn)&&(r.stencilOp(Et,Pn,wn),Fe=Et,dt=Pn,kt=wn)},setLocked:function(Et){X=Et},setClear:function(Et){Jt!==Et&&(r.clearStencil(Et),Jt=Et)},reset:function(){X=!1,Ue=null,he=null,_e=null,ze=null,Fe=null,dt=null,kt=null,Jt=null}}}const l=new t,u=new s,h=new a,f=new WeakMap,m=new WeakMap;let g={},x={},S=new WeakMap,M=[],E=null,T=!1,y=null,_=null,R=null,L=null,N=null,W=null,O=null,I=new vt(0,0,0),j=0,w=!1,A=null,F=null,oe=null,K=null,pe=null;const ce=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ue=!1,me=0;const B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(B)[1]),ue=me>=1):B.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),ue=me>=2);let fe=null,le={};const k=r.getParameter(r.SCISSOR_BOX),Z=r.getParameter(r.VIEWPORT),ve=new qt().fromArray(k),Y=new qt().fromArray(Z);function de(X,Ue,he,_e){const ze=new Uint8Array(4),Fe=r.createTexture();r.bindTexture(X,Fe),r.texParameteri(X,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(X,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let dt=0;dt<he;dt++)X===r.TEXTURE_3D||X===r.TEXTURE_2D_ARRAY?r.texImage3D(Ue,0,r.RGBA,1,1,_e,0,r.RGBA,r.UNSIGNED_BYTE,ze):r.texImage2D(Ue+dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ze);return Fe}const Se={};Se[r.TEXTURE_2D]=de(r.TEXTURE_2D,r.TEXTURE_2D,1),Se[r.TEXTURE_CUBE_MAP]=de(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[r.TEXTURE_2D_ARRAY]=de(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Se[r.TEXTURE_3D]=de(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),ye(r.DEPTH_TEST),u.setFunc(da),lt(!1),De($m),ye(r.CULL_FACE),V(Ir);function ye(X){g[X]!==!0&&(r.enable(X),g[X]=!0)}function Re(X){g[X]!==!1&&(r.disable(X),g[X]=!1)}function Ce(X,Ue){return x[X]!==Ue?(r.bindFramebuffer(X,Ue),x[X]=Ue,X===r.DRAW_FRAMEBUFFER&&(x[r.FRAMEBUFFER]=Ue),X===r.FRAMEBUFFER&&(x[r.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Oe(X,Ue){let he=M,_e=!1;if(X){he=S.get(Ue),he===void 0&&(he=[],S.set(Ue,he));const ze=X.textures;if(he.length!==ze.length||he[0]!==r.COLOR_ATTACHMENT0){for(let Fe=0,dt=ze.length;Fe<dt;Fe++)he[Fe]=r.COLOR_ATTACHMENT0+Fe;he.length=ze.length,_e=!0}}else he[0]!==r.BACK&&(he[0]=r.BACK,_e=!0);_e&&r.drawBuffers(he)}function rt(X){return E!==X?(r.useProgram(X),E=X,!0):!1}const it={[hs]:r.FUNC_ADD,[Uy]:r.FUNC_SUBTRACT,[ky]:r.FUNC_REVERSE_SUBTRACT};it[Fy]=r.MIN,it[Oy]=r.MAX;const xt={[zy]:r.ZERO,[By]:r.ONE,[jy]:r.SRC_COLOR,[Kd]:r.SRC_ALPHA,[qy]:r.SRC_ALPHA_SATURATE,[Wy]:r.DST_COLOR,[Vy]:r.DST_ALPHA,[Hy]:r.ONE_MINUS_SRC_COLOR,[Zd]:r.ONE_MINUS_SRC_ALPHA,[Xy]:r.ONE_MINUS_DST_COLOR,[Gy]:r.ONE_MINUS_DST_ALPHA,[$y]:r.CONSTANT_COLOR,[Yy]:r.ONE_MINUS_CONSTANT_COLOR,[Ky]:r.CONSTANT_ALPHA,[Zy]:r.ONE_MINUS_CONSTANT_ALPHA};function V(X,Ue,he,_e,ze,Fe,dt,kt,Jt,Et){if(X===Ir){T===!0&&(Re(r.BLEND),T=!1);return}if(T===!1&&(ye(r.BLEND),T=!0),X!==Iy){if(X!==y||Et!==w){if((_!==hs||N!==hs)&&(r.blendEquation(r.FUNC_ADD),_=hs,N=hs),Et)switch(X){case la:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ym:r.blendFunc(r.ONE,r.ONE);break;case Km:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zm:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case la:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ym:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Km:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Zm:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}R=null,L=null,W=null,O=null,I.set(0,0,0),j=0,y=X,w=Et}return}ze=ze||Ue,Fe=Fe||he,dt=dt||_e,(Ue!==_||ze!==N)&&(r.blendEquationSeparate(it[Ue],it[ze]),_=Ue,N=ze),(he!==R||_e!==L||Fe!==W||dt!==O)&&(r.blendFuncSeparate(xt[he],xt[_e],xt[Fe],xt[dt]),R=he,L=_e,W=Fe,O=dt),(kt.equals(I)===!1||Jt!==j)&&(r.blendColor(kt.r,kt.g,kt.b,Jt),I.copy(kt),j=Jt),y=X,w=!1}function Wt(X,Ue){X.side===bi?Re(r.CULL_FACE):ye(r.CULL_FACE);let he=X.side===zn;Ue&&(he=!he),lt(he),X.blending===la&&X.transparent===!1?V(Ir):V(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),l.setMask(X.colorWrite);const _e=X.stencilWrite;h.setTest(_e),_e&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Le(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ye(r.SAMPLE_ALPHA_TO_COVERAGE):Re(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(X){A!==X&&(X?r.frontFace(r.CW):r.frontFace(r.CCW),A=X)}function De(X){X!==Ly?(ye(r.CULL_FACE),X!==F&&(X===$m?r.cullFace(r.BACK):X===Dy?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Re(r.CULL_FACE),F=X}function te(X){X!==oe&&(ue&&r.lineWidth(X),oe=X)}function Le(X,Ue,he){X?(ye(r.POLYGON_OFFSET_FILL),(K!==Ue||pe!==he)&&(r.polygonOffset(Ue,he),K=Ue,pe=he)):Re(r.POLYGON_OFFSET_FILL)}function ae(X){X?ye(r.SCISSOR_TEST):Re(r.SCISSOR_TEST)}function D(X){X===void 0&&(X=r.TEXTURE0+ce-1),fe!==X&&(r.activeTexture(X),fe=X)}function C(X,Ue,he){he===void 0&&(fe===null?he=r.TEXTURE0+ce-1:he=fe);let _e=le[he];_e===void 0&&(_e={type:void 0,texture:void 0},le[he]=_e),(_e.type!==X||_e.texture!==Ue)&&(fe!==he&&(r.activeTexture(he),fe=he),r.bindTexture(X,Ue||Se[X]),_e.type=X,_e.texture=Ue)}function ee(){const X=le[fe];X!==void 0&&X.type!==void 0&&(r.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function xe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(){try{r.compressedTexImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{r.texSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $e(){try{r.texSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function je(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function mt(){try{r.texStorage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function be(){try{r.texStorage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{r.texImage2D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{r.texImage3D.apply(r,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(X){ve.equals(X)===!1&&(r.scissor(X.x,X.y,X.z,X.w),ve.copy(X))}function Ge(X){Y.equals(X)===!1&&(r.viewport(X.x,X.y,X.z,X.w),Y.copy(X))}function gt(X,Ue){let he=m.get(Ue);he===void 0&&(he=new WeakMap,m.set(Ue,he));let _e=he.get(X);_e===void 0&&(_e=r.getUniformBlockIndex(Ue,X.name),he.set(X,_e))}function ut(X,Ue){const _e=m.get(Ue).get(X);f.get(Ue)!==_e&&(r.uniformBlockBinding(Ue,_e,X.__bindingPointIndex),f.set(Ue,_e))}function Rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},fe=null,le={},x={},S=new WeakMap,M=[],E=null,T=!1,y=null,_=null,R=null,L=null,N=null,W=null,O=null,I=new vt(0,0,0),j=0,w=!1,A=null,F=null,oe=null,K=null,pe=null,ve.set(0,0,r.canvas.width,r.canvas.height),Y.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:ye,disable:Re,bindFramebuffer:Ce,drawBuffers:Oe,useProgram:rt,setBlending:V,setMaterial:Wt,setFlipSided:lt,setCullFace:De,setLineWidth:te,setPolygonOffset:Le,setScissorTest:ae,activeTexture:D,bindTexture:C,unbindTexture:ee,compressedTexImage2D:xe,compressedTexImage3D:Ee,texImage2D:Ve,texImage3D:nt,updateUBOMapping:gt,uniformBlockBinding:ut,texStorage2D:mt,texStorage3D:be,texSubImage2D:ge,texSubImage3D:$e,compressedTexSubImage2D:Ie,compressedTexSubImage3D:je,scissor:st,viewport:Ge,reset:Rt}}function Gg(r,e,t,s){const a=vT(s);switch(t){case P_:return r*e;case D_:return r*e;case I_:return r*e*2;case U_:return r*e/a.components*a.byteLength;case $h:return r*e/a.components*a.byteLength;case k_:return r*e*2/a.components*a.byteLength;case Yh:return r*e*2/a.components*a.byteLength;case L_:return r*e*3/a.components*a.byteLength;case gi:return r*e*4/a.components*a.byteLength;case Kh:return r*e*4/a.components*a.byteLength;case ic:case rc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sc:case ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case uh:case hh:return Math.max(r,16)*Math.max(e,8)/4;case ch:case dh:return Math.max(r,8)*Math.max(e,8)/2;case fh:case ph:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case mh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gh:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _h:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case vh:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case xh:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case yh:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Sh:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case wh:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Th:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ah:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ch:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Rh:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case oc:case Nh:case Ph:return Math.ceil(r/4)*Math.ceil(e/4)*16;case F_:case Lh:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Dh:case Ih:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vT(r){switch(r){case Qi:case C_:return{byteLength:1,components:1};case vo:case R_:case xo:return{byteLength:2,components:1};case Xh:case qh:return{byteLength:2,components:4};case gs:case Wh:case Ki:return{byteLength:4,components:1};case N_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}function xT(r,e,t,s,a,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Qe,g=new WeakMap;let x;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(D,C){return M?new OffscreenCanvas(D,C):hc("canvas")}function T(D,C,ee){let xe=1;const Ee=ae(D);if((Ee.width>ee||Ee.height>ee)&&(xe=ee/Math.max(Ee.width,Ee.height)),xe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ge=Math.floor(xe*Ee.width),$e=Math.floor(xe*Ee.height);x===void 0&&(x=E(ge,$e));const Ie=C?E(ge,$e):x;return Ie.width=ge,Ie.height=$e,Ie.getContext("2d").drawImage(D,0,0,ge,$e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ee.width+"x"+Ee.height+") to ("+ge+"x"+$e+")."),Ie}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ee.width+"x"+Ee.height+")."),D;return D}function y(D){return D.generateMipmaps}function _(D){r.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function L(D,C,ee,xe,Ee=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=C;if(C===r.RED&&(ee===r.FLOAT&&(ge=r.R32F),ee===r.HALF_FLOAT&&(ge=r.R16F),ee===r.UNSIGNED_BYTE&&(ge=r.R8)),C===r.RED_INTEGER&&(ee===r.UNSIGNED_BYTE&&(ge=r.R8UI),ee===r.UNSIGNED_SHORT&&(ge=r.R16UI),ee===r.UNSIGNED_INT&&(ge=r.R32UI),ee===r.BYTE&&(ge=r.R8I),ee===r.SHORT&&(ge=r.R16I),ee===r.INT&&(ge=r.R32I)),C===r.RG&&(ee===r.FLOAT&&(ge=r.RG32F),ee===r.HALF_FLOAT&&(ge=r.RG16F),ee===r.UNSIGNED_BYTE&&(ge=r.RG8)),C===r.RG_INTEGER&&(ee===r.UNSIGNED_BYTE&&(ge=r.RG8UI),ee===r.UNSIGNED_SHORT&&(ge=r.RG16UI),ee===r.UNSIGNED_INT&&(ge=r.RG32UI),ee===r.BYTE&&(ge=r.RG8I),ee===r.SHORT&&(ge=r.RG16I),ee===r.INT&&(ge=r.RG32I)),C===r.RGB_INTEGER&&(ee===r.UNSIGNED_BYTE&&(ge=r.RGB8UI),ee===r.UNSIGNED_SHORT&&(ge=r.RGB16UI),ee===r.UNSIGNED_INT&&(ge=r.RGB32UI),ee===r.BYTE&&(ge=r.RGB8I),ee===r.SHORT&&(ge=r.RGB16I),ee===r.INT&&(ge=r.RGB32I)),C===r.RGBA_INTEGER&&(ee===r.UNSIGNED_BYTE&&(ge=r.RGBA8UI),ee===r.UNSIGNED_SHORT&&(ge=r.RGBA16UI),ee===r.UNSIGNED_INT&&(ge=r.RGBA32UI),ee===r.BYTE&&(ge=r.RGBA8I),ee===r.SHORT&&(ge=r.RGBA16I),ee===r.INT&&(ge=r.RGBA32I)),C===r.RGB&&ee===r.UNSIGNED_INT_5_9_9_9_REV&&(ge=r.RGB9_E5),C===r.RGBA){const $e=Ee?xc:Tt.getTransfer(xe);ee===r.FLOAT&&(ge=r.RGBA32F),ee===r.HALF_FLOAT&&(ge=r.RGBA16F),ee===r.UNSIGNED_BYTE&&(ge=$e===Pt?r.SRGB8_ALPHA8:r.RGBA8),ee===r.UNSIGNED_SHORT_4_4_4_4&&(ge=r.RGBA4),ee===r.UNSIGNED_SHORT_5_5_5_1&&(ge=r.RGB5_A1)}return(ge===r.R16F||ge===r.R32F||ge===r.RG16F||ge===r.RG32F||ge===r.RGBA16F||ge===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function N(D,C){let ee;return D?C===null||C===gs||C===pa?ee=r.DEPTH24_STENCIL8:C===Ki?ee=r.DEPTH32F_STENCIL8:C===vo&&(ee=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===gs||C===pa?ee=r.DEPTH_COMPONENT24:C===Ki?ee=r.DEPTH_COMPONENT32F:C===vo&&(ee=r.DEPTH_COMPONENT16),ee}function W(D,C){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==_i&&D.minFilter!==Ri?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function O(D){const C=D.target;C.removeEventListener("dispose",O),j(C),C.isVideoTexture&&g.delete(C)}function I(D){const C=D.target;C.removeEventListener("dispose",I),A(C)}function j(D){const C=s.get(D);if(C.__webglInit===void 0)return;const ee=D.source,xe=S.get(ee);if(xe){const Ee=xe[C.__cacheKey];Ee.usedTimes--,Ee.usedTimes===0&&w(D),Object.keys(xe).length===0&&S.delete(ee)}s.remove(D)}function w(D){const C=s.get(D);r.deleteTexture(C.__webglTexture);const ee=D.source,xe=S.get(ee);delete xe[C.__cacheKey],u.memory.textures--}function A(D){const C=s.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),s.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(C.__webglFramebuffer[xe]))for(let Ee=0;Ee<C.__webglFramebuffer[xe].length;Ee++)r.deleteFramebuffer(C.__webglFramebuffer[xe][Ee]);else r.deleteFramebuffer(C.__webglFramebuffer[xe]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[xe])}else{if(Array.isArray(C.__webglFramebuffer))for(let xe=0;xe<C.__webglFramebuffer.length;xe++)r.deleteFramebuffer(C.__webglFramebuffer[xe]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let xe=0;xe<C.__webglColorRenderbuffer.length;xe++)C.__webglColorRenderbuffer[xe]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[xe]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ee=D.textures;for(let xe=0,Ee=ee.length;xe<Ee;xe++){const ge=s.get(ee[xe]);ge.__webglTexture&&(r.deleteTexture(ge.__webglTexture),u.memory.textures--),s.remove(ee[xe])}s.remove(D)}let F=0;function oe(){F=0}function K(){const D=F;return D>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+a.maxTextures),F+=1,D}function pe(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function ce(D,C){const ee=s.get(D);if(D.isVideoTexture&&te(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const xe=D.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(ee,D,C);return}}t.bindTexture(r.TEXTURE_2D,ee.__webglTexture,r.TEXTURE0+C)}function ue(D,C){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){Y(ee,D,C);return}t.bindTexture(r.TEXTURE_2D_ARRAY,ee.__webglTexture,r.TEXTURE0+C)}function me(D,C){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){Y(ee,D,C);return}t.bindTexture(r.TEXTURE_3D,ee.__webglTexture,r.TEXTURE0+C)}function B(D,C){const ee=s.get(D);if(D.version>0&&ee.__version!==D.version){de(ee,D,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ee.__webglTexture,r.TEXTURE0+C)}const fe={[oh]:r.REPEAT,[ps]:r.CLAMP_TO_EDGE,[lh]:r.MIRRORED_REPEAT},le={[_i]:r.NEAREST,[aS]:r.NEAREST_MIPMAP_NEAREST,[Rl]:r.NEAREST_MIPMAP_LINEAR,[Ri]:r.LINEAR,[od]:r.LINEAR_MIPMAP_NEAREST,[ms]:r.LINEAR_MIPMAP_LINEAR},k={[uS]:r.NEVER,[gS]:r.ALWAYS,[dS]:r.LESS,[z_]:r.LEQUAL,[hS]:r.EQUAL,[mS]:r.GEQUAL,[fS]:r.GREATER,[pS]:r.NOTEQUAL};function Z(D,C){if(C.type===Ki&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Ri||C.magFilter===od||C.magFilter===Rl||C.magFilter===ms||C.minFilter===Ri||C.minFilter===od||C.minFilter===Rl||C.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,fe[C.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,fe[C.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,fe[C.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,le[C.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,le[C.minFilter]),C.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,k[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===_i||C.minFilter!==Rl&&C.minFilter!==ms||C.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||s.get(C).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,a.getMaxAnisotropy())),s.get(C).__currentAnisotropy=C.anisotropy}}}function ve(D,C){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",O));const xe=C.source;let Ee=S.get(xe);Ee===void 0&&(Ee={},S.set(xe,Ee));const ge=pe(C);if(ge!==D.__cacheKey){Ee[ge]===void 0&&(Ee[ge]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,ee=!0),Ee[ge].usedTimes++;const $e=Ee[D.__cacheKey];$e!==void 0&&(Ee[D.__cacheKey].usedTimes--,$e.usedTimes===0&&w(C)),D.__cacheKey=ge,D.__webglTexture=Ee[ge].texture}return ee}function Y(D,C,ee){let xe=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(xe=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(xe=r.TEXTURE_3D);const Ee=ve(D,C),ge=C.source;t.bindTexture(xe,D.__webglTexture,r.TEXTURE0+ee);const $e=s.get(ge);if(ge.version!==$e.__version||Ee===!0){t.activeTexture(r.TEXTURE0+ee);const Ie=Tt.getPrimaries(Tt.workingColorSpace),je=C.colorSpace===Cr?null:Tt.getPrimaries(C.colorSpace),mt=C.colorSpace===Cr||Ie===je?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let be=T(C.image,!1,a.maxTextureSize);be=Le(C,be);const Ve=l.convert(C.format,C.colorSpace),nt=l.convert(C.type);let st=L(C.internalFormat,Ve,nt,C.colorSpace,C.isVideoTexture);Z(xe,C);let Ge;const gt=C.mipmaps,ut=C.isVideoTexture!==!0,Rt=$e.__version===void 0||Ee===!0,X=ge.dataReady,Ue=W(C,be);if(C.isDepthTexture)st=N(C.format===ma,C.type),Rt&&(ut?t.texStorage2D(r.TEXTURE_2D,1,st,be.width,be.height):t.texImage2D(r.TEXTURE_2D,0,st,be.width,be.height,0,Ve,nt,null));else if(C.isDataTexture)if(gt.length>0){ut&&Rt&&t.texStorage2D(r.TEXTURE_2D,Ue,st,gt[0].width,gt[0].height);for(let he=0,_e=gt.length;he<_e;he++)Ge=gt[he],ut?X&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,Ge.width,Ge.height,Ve,nt,Ge.data):t.texImage2D(r.TEXTURE_2D,he,st,Ge.width,Ge.height,0,Ve,nt,Ge.data);C.generateMipmaps=!1}else ut?(Rt&&t.texStorage2D(r.TEXTURE_2D,Ue,st,be.width,be.height),X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,be.width,be.height,Ve,nt,be.data)):t.texImage2D(r.TEXTURE_2D,0,st,be.width,be.height,0,Ve,nt,be.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ut&&Rt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,st,gt[0].width,gt[0].height,be.depth);for(let he=0,_e=gt.length;he<_e;he++)if(Ge=gt[he],C.format!==gi)if(Ve!==null)if(ut){if(X)if(C.layerUpdates.size>0){const ze=Gg(Ge.width,Ge.height,C.format,C.type);for(const Fe of C.layerUpdates){const dt=Ge.data.subarray(Fe*ze/Ge.data.BYTES_PER_ELEMENT,(Fe+1)*ze/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,Fe,Ge.width,Ge.height,1,Ve,dt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,Ge.width,Ge.height,be.depth,Ve,Ge.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,st,Ge.width,Ge.height,be.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?X&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,Ge.width,Ge.height,be.depth,Ve,nt,Ge.data):t.texImage3D(r.TEXTURE_2D_ARRAY,he,st,Ge.width,Ge.height,be.depth,0,Ve,nt,Ge.data)}else{ut&&Rt&&t.texStorage2D(r.TEXTURE_2D,Ue,st,gt[0].width,gt[0].height);for(let he=0,_e=gt.length;he<_e;he++)Ge=gt[he],C.format!==gi?Ve!==null?ut?X&&t.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,Ge.width,Ge.height,Ve,Ge.data):t.compressedTexImage2D(r.TEXTURE_2D,he,st,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?X&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,Ge.width,Ge.height,Ve,nt,Ge.data):t.texImage2D(r.TEXTURE_2D,he,st,Ge.width,Ge.height,0,Ve,nt,Ge.data)}else if(C.isDataArrayTexture)if(ut){if(Rt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Ue,st,be.width,be.height,be.depth),X)if(C.layerUpdates.size>0){const he=Gg(be.width,be.height,C.format,C.type);for(const _e of C.layerUpdates){const ze=be.data.subarray(_e*he/be.data.BYTES_PER_ELEMENT,(_e+1)*he/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_e,be.width,be.height,1,Ve,nt,ze)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ve,nt,be.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,st,be.width,be.height,be.depth,0,Ve,nt,be.data);else if(C.isData3DTexture)ut?(Rt&&t.texStorage3D(r.TEXTURE_3D,Ue,st,be.width,be.height,be.depth),X&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ve,nt,be.data)):t.texImage3D(r.TEXTURE_3D,0,st,be.width,be.height,be.depth,0,Ve,nt,be.data);else if(C.isFramebufferTexture){if(Rt)if(ut)t.texStorage2D(r.TEXTURE_2D,Ue,st,be.width,be.height);else{let he=be.width,_e=be.height;for(let ze=0;ze<Ue;ze++)t.texImage2D(r.TEXTURE_2D,ze,st,he,_e,0,Ve,nt,null),he>>=1,_e>>=1}}else if(gt.length>0){if(ut&&Rt){const he=ae(gt[0]);t.texStorage2D(r.TEXTURE_2D,Ue,st,he.width,he.height)}for(let he=0,_e=gt.length;he<_e;he++)Ge=gt[he],ut?X&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,Ve,nt,Ge):t.texImage2D(r.TEXTURE_2D,he,st,Ve,nt,Ge);C.generateMipmaps=!1}else if(ut){if(Rt){const he=ae(be);t.texStorage2D(r.TEXTURE_2D,Ue,st,he.width,he.height)}X&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ve,nt,be)}else t.texImage2D(r.TEXTURE_2D,0,st,Ve,nt,be);y(C)&&_(xe),$e.__version=ge.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function de(D,C,ee){if(C.image.length!==6)return;const xe=ve(D,C),Ee=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+ee);const ge=s.get(Ee);if(Ee.version!==ge.__version||xe===!0){t.activeTexture(r.TEXTURE0+ee);const $e=Tt.getPrimaries(Tt.workingColorSpace),Ie=C.colorSpace===Cr?null:Tt.getPrimaries(C.colorSpace),je=C.colorSpace===Cr||$e===Ie?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);const mt=C.isCompressedTexture||C.image[0].isCompressedTexture,be=C.image[0]&&C.image[0].isDataTexture,Ve=[];for(let _e=0;_e<6;_e++)!mt&&!be?Ve[_e]=T(C.image[_e],!0,a.maxCubemapSize):Ve[_e]=be?C.image[_e].image:C.image[_e],Ve[_e]=Le(C,Ve[_e]);const nt=Ve[0],st=l.convert(C.format,C.colorSpace),Ge=l.convert(C.type),gt=L(C.internalFormat,st,Ge,C.colorSpace),ut=C.isVideoTexture!==!0,Rt=ge.__version===void 0||xe===!0,X=Ee.dataReady;let Ue=W(C,nt);Z(r.TEXTURE_CUBE_MAP,C);let he;if(mt){ut&&Rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,gt,nt.width,nt.height);for(let _e=0;_e<6;_e++){he=Ve[_e].mipmaps;for(let ze=0;ze<he.length;ze++){const Fe=he[ze];C.format!==gi?st!==null?ut?X&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,0,0,Fe.width,Fe.height,st,Fe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,gt,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ut?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,0,0,Fe.width,Fe.height,st,Ge,Fe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,gt,Fe.width,Fe.height,0,st,Ge,Fe.data)}}}else{if(he=C.mipmaps,ut&&Rt){he.length>0&&Ue++;const _e=ae(Ve[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,gt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(be){ut?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ve[_e].width,Ve[_e].height,st,Ge,Ve[_e].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,gt,Ve[_e].width,Ve[_e].height,0,st,Ge,Ve[_e].data);for(let ze=0;ze<he.length;ze++){const dt=he[ze].image[_e].image;ut?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,0,0,dt.width,dt.height,st,Ge,dt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,gt,dt.width,dt.height,0,st,Ge,dt.data)}}else{ut?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,st,Ge,Ve[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,gt,st,Ge,Ve[_e]);for(let ze=0;ze<he.length;ze++){const Fe=he[ze];ut?X&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,0,0,st,Ge,Fe.image[_e]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,gt,st,Ge,Fe.image[_e])}}}y(C)&&_(r.TEXTURE_CUBE_MAP),ge.__version=Ee.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function Se(D,C,ee,xe,Ee,ge){const $e=l.convert(ee.format,ee.colorSpace),Ie=l.convert(ee.type),je=L(ee.internalFormat,$e,Ie,ee.colorSpace),mt=s.get(C),be=s.get(ee);if(be.__renderTarget=C,!mt.__hasExternalTextures){const Ve=Math.max(1,C.width>>ge),nt=Math.max(1,C.height>>ge);Ee===r.TEXTURE_3D||Ee===r.TEXTURE_2D_ARRAY?t.texImage3D(Ee,ge,je,Ve,nt,C.depth,0,$e,Ie,null):t.texImage2D(Ee,ge,je,Ve,nt,0,$e,Ie,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),De(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xe,Ee,be.__webglTexture,0,lt(C)):(Ee===r.TEXTURE_2D||Ee>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&Ee<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,xe,Ee,be.__webglTexture,ge),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ye(D,C,ee){if(r.bindRenderbuffer(r.RENDERBUFFER,D),C.depthBuffer){const xe=C.depthTexture,Ee=xe&&xe.isDepthTexture?xe.type:null,ge=N(C.stencilBuffer,Ee),$e=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=lt(C);De(C)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ie,ge,C.width,C.height):ee?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ie,ge,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,ge,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,$e,r.RENDERBUFFER,D)}else{const xe=C.textures;for(let Ee=0;Ee<xe.length;Ee++){const ge=xe[Ee],$e=l.convert(ge.format,ge.colorSpace),Ie=l.convert(ge.type),je=L(ge.internalFormat,$e,Ie,ge.colorSpace),mt=lt(C);ee&&De(C)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,mt,je,C.width,C.height):De(C)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,mt,je,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,je,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Re(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=s.get(C.depthTexture);xe.__renderTarget=C,(!xe.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ce(C.depthTexture,0);const Ee=xe.__webglTexture,ge=lt(C);if(C.depthTexture.format===ca)De(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ee,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,Ee,0);else if(C.depthTexture.format===ma)De(C)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ee,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,Ee,0);else throw new Error("Unknown depthTexture format")}function Ce(D){const C=s.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const xe=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),xe){const Ee=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,xe.removeEventListener("dispose",Ee)};xe.addEventListener("dispose",Ee),C.__depthDisposeCallback=Ee}C.__boundDepthTexture=xe}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Re(C.__webglFramebuffer,D)}else if(ee){C.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[xe]),C.__webglDepthbuffer[xe]===void 0)C.__webglDepthbuffer[xe]=r.createRenderbuffer(),ye(C.__webglDepthbuffer[xe],D,!1);else{const Ee=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=C.__webglDepthbuffer[xe];r.bindRenderbuffer(r.RENDERBUFFER,ge),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ee,r.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),ye(C.__webglDepthbuffer,D,!1);else{const xe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ee=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ee),r.framebufferRenderbuffer(r.FRAMEBUFFER,xe,r.RENDERBUFFER,Ee)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Oe(D,C,ee){const xe=s.get(D);C!==void 0&&Se(xe.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ee!==void 0&&Ce(D)}function rt(D){const C=D.texture,ee=s.get(D),xe=s.get(C);D.addEventListener("dispose",I);const Ee=D.textures,ge=D.isWebGLCubeRenderTarget===!0,$e=Ee.length>1;if($e||(xe.__webglTexture===void 0&&(xe.__webglTexture=r.createTexture()),xe.__version=C.version,u.memory.textures++),ge){ee.__webglFramebuffer=[];for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer[Ie]=[];for(let je=0;je<C.mipmaps.length;je++)ee.__webglFramebuffer[Ie][je]=r.createFramebuffer()}else ee.__webglFramebuffer[Ie]=r.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)ee.__webglFramebuffer[Ie]=r.createFramebuffer()}else ee.__webglFramebuffer=r.createFramebuffer();if($e)for(let Ie=0,je=Ee.length;Ie<je;Ie++){const mt=s.get(Ee[Ie]);mt.__webglTexture===void 0&&(mt.__webglTexture=r.createTexture(),u.memory.textures++)}if(D.samples>0&&De(D)===!1){ee.__webglMultisampledFramebuffer=r.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Ie=0;Ie<Ee.length;Ie++){const je=Ee[Ie];ee.__webglColorRenderbuffer[Ie]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ee.__webglColorRenderbuffer[Ie]);const mt=l.convert(je.format,je.colorSpace),be=l.convert(je.type),Ve=L(je.internalFormat,mt,be,je.colorSpace,D.isXRRenderTarget===!0),nt=lt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,nt,Ve,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ie,r.RENDERBUFFER,ee.__webglColorRenderbuffer[Ie])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=r.createRenderbuffer(),ye(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ge){t.bindTexture(r.TEXTURE_CUBE_MAP,xe.__webglTexture),Z(r.TEXTURE_CUBE_MAP,C);for(let Ie=0;Ie<6;Ie++)if(C.mipmaps&&C.mipmaps.length>0)for(let je=0;je<C.mipmaps.length;je++)Se(ee.__webglFramebuffer[Ie][je],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,je);else Se(ee.__webglFramebuffer[Ie],D,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0);y(C)&&_(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if($e){for(let Ie=0,je=Ee.length;Ie<je;Ie++){const mt=Ee[Ie],be=s.get(mt);t.bindTexture(r.TEXTURE_2D,be.__webglTexture),Z(r.TEXTURE_2D,mt),Se(ee.__webglFramebuffer,D,mt,r.COLOR_ATTACHMENT0+Ie,r.TEXTURE_2D,0),y(mt)&&_(r.TEXTURE_2D)}t.unbindTexture()}else{let Ie=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ie=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Ie,xe.__webglTexture),Z(Ie,C),C.mipmaps&&C.mipmaps.length>0)for(let je=0;je<C.mipmaps.length;je++)Se(ee.__webglFramebuffer[je],D,C,r.COLOR_ATTACHMENT0,Ie,je);else Se(ee.__webglFramebuffer,D,C,r.COLOR_ATTACHMENT0,Ie,0);y(C)&&_(Ie),t.unbindTexture()}D.depthBuffer&&Ce(D)}function it(D){const C=D.textures;for(let ee=0,xe=C.length;ee<xe;ee++){const Ee=C[ee];if(y(Ee)){const ge=R(D),$e=s.get(Ee).__webglTexture;t.bindTexture(ge,$e),_(ge),t.unbindTexture()}}}const xt=[],V=[];function Wt(D){if(D.samples>0){if(De(D)===!1){const C=D.textures,ee=D.width,xe=D.height;let Ee=r.COLOR_BUFFER_BIT;const ge=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,$e=s.get(D),Ie=C.length>1;if(Ie)for(let je=0;je<C.length;je++)t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let je=0;je<C.length;je++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Ee|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Ee|=r.STENCIL_BUFFER_BIT)),Ie){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,$e.__webglColorRenderbuffer[je]);const mt=s.get(C[je]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,mt,0)}r.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,Ee,r.NEAREST),f===!0&&(xt.length=0,V.length=0,xt.push(r.COLOR_ATTACHMENT0+je),D.depthBuffer&&D.resolveDepthBuffer===!1&&(xt.push(ge),V.push(ge),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,V)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,xt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Ie)for(let je=0;je<C.length;je++){t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.RENDERBUFFER,$e.__webglColorRenderbuffer[je]);const mt=s.get(C[je]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,$e.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+je,r.TEXTURE_2D,mt,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const C=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function lt(D){return Math.min(a.maxSamples,D.samples)}function De(D){const C=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function te(D){const C=u.render.frame;g.get(D)!==C&&(g.set(D,C),D.update())}function Le(D,C){const ee=D.colorSpace,xe=D.format,Ee=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==xa&&ee!==Cr&&(Tt.getTransfer(ee)===Pt?(xe!==gi||Ee!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),C}function ae(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=K,this.resetTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=ue,this.setTexture3D=me,this.setTextureCube=B,this.rebindTextures=Oe,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=De}function yT(r,e){function t(s,a=Cr){let l;const u=Tt.getTransfer(a);if(s===Qi)return r.UNSIGNED_BYTE;if(s===Xh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===qh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===N_)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===C_)return r.BYTE;if(s===R_)return r.SHORT;if(s===vo)return r.UNSIGNED_SHORT;if(s===Wh)return r.INT;if(s===gs)return r.UNSIGNED_INT;if(s===Ki)return r.FLOAT;if(s===xo)return r.HALF_FLOAT;if(s===P_)return r.ALPHA;if(s===L_)return r.RGB;if(s===gi)return r.RGBA;if(s===D_)return r.LUMINANCE;if(s===I_)return r.LUMINANCE_ALPHA;if(s===ca)return r.DEPTH_COMPONENT;if(s===ma)return r.DEPTH_STENCIL;if(s===U_)return r.RED;if(s===$h)return r.RED_INTEGER;if(s===k_)return r.RG;if(s===Yh)return r.RG_INTEGER;if(s===Kh)return r.RGBA_INTEGER;if(s===ic||s===rc||s===sc||s===ac)if(u===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===ic)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===ic)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===rc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ch||s===uh||s===dh||s===hh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===ch)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===uh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===hh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===fh||s===ph||s===mh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===fh||s===ph)return u===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===mh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===gh||s===_h||s===vh||s===xh||s===yh||s===Sh||s===Mh||s===Eh||s===wh||s===Th||s===bh||s===Ah||s===Ch||s===Rh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===gh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_h)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===xh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===yh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Sh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Mh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Eh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===wh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Th)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ah)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ch)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Rh)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===oc||s===Nh||s===Ph)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===oc)return u===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Nh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ph)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===F_||s===Lh||s===Dh||s===Ih)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===oc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Lh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Dh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Ih)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===pa?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}class ST extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nr extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const MT={type:"move"};class kd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,u=null;const h=this._targetRay,f=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const T of e.hand.values()){const y=t.getJointPose(T,s),_=this._getHandJoint(m,T);y!==null&&(_.matrix.fromArray(y.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=y.radius),_.visible=y!==null}const g=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],S=g.position.distanceTo(x.position),M=.02,E=.005;m.inputState.pinching&&S>M+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&S<=M-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));h!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(MT)))}return h!==null&&(h.visible=a!==null),f!==null&&(f.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new Nr;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const ET=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wT=`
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

}`;class TT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,s){if(this.texture===null){const a=new Nn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=s.depthNear||t.depthFar!=s.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Or({vertexShader:ET,fragmentShader:wT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Mt(new Sa(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bT extends ya{constructor(e,t){super();const s=this;let a=null,l=1,u=null,h="local-floor",f=1,m=null,g=null,x=null,S=null,M=null,E=null;const T=new TT,y=t.getContextAttributes();let _=null,R=null;const L=[],N=[],W=new Qe;let O=null;const I=new Xn;I.viewport=new qt;const j=new Xn;j.viewport=new qt;const w=[I,j],A=new ST;let F=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=L[Y];return de===void 0&&(de=new kd,L[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=L[Y];return de===void 0&&(de=new kd,L[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=L[Y];return de===void 0&&(de=new kd,L[Y]=de),de.getHandSpace()};function K(Y){const de=N.indexOf(Y.inputSource);if(de===-1)return;const Se=L[de];Se!==void 0&&(Se.update(Y.inputSource,Y.frame,m||u),Se.dispatchEvent({type:Y.type,data:Y.inputSource}))}function pe(){a.removeEventListener("select",K),a.removeEventListener("selectstart",K),a.removeEventListener("selectend",K),a.removeEventListener("squeeze",K),a.removeEventListener("squeezestart",K),a.removeEventListener("squeezeend",K),a.removeEventListener("end",pe),a.removeEventListener("inputsourceschange",ce);for(let Y=0;Y<L.length;Y++){const de=N[Y];de!==null&&(N[Y]=null,L[Y].disconnect(de))}F=null,oe=null,T.reset(),e.setRenderTarget(_),M=null,S=null,x=null,a=null,R=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(O),e.setSize(W.width,W.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){l=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return x},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",K),a.addEventListener("selectstart",K),a.addEventListener("selectend",K),a.addEventListener("squeeze",K),a.addEventListener("squeezestart",K),a.addEventListener("squeezeend",K),a.addEventListener("end",pe),a.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(W),a.renderState.layers===void 0){const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(a,t,de),a.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),R=new _s(M.framebufferWidth,M.framebufferHeight,{format:gi,type:Qi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let de=null,Se=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?ma:ca,Se=y.stencil?pa:gs);const Re={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:l};x=new XRWebGLBinding(a,t),S=x.createProjectionLayer(Re),a.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),R=new _s(S.textureWidth,S.textureHeight,{format:gi,type:Qi,depthTexture:new Q_(S.textureWidth,S.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(f),m=null,u=await a.requestReferenceSpace(h),ve.setContext(a),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function ce(Y){for(let de=0;de<Y.removed.length;de++){const Se=Y.removed[de],ye=N.indexOf(Se);ye>=0&&(N[ye]=null,L[ye].disconnect(Se))}for(let de=0;de<Y.added.length;de++){const Se=Y.added[de];let ye=N.indexOf(Se);if(ye===-1){for(let Ce=0;Ce<L.length;Ce++)if(Ce>=N.length){N.push(Se),ye=Ce;break}else if(N[Ce]===null){N[Ce]=Se,ye=Ce;break}if(ye===-1)break}const Re=L[ye];Re&&Re.connect(Se)}}const ue=new G,me=new G;function B(Y,de,Se){ue.setFromMatrixPosition(de.matrixWorld),me.setFromMatrixPosition(Se.matrixWorld);const ye=ue.distanceTo(me),Re=de.projectionMatrix.elements,Ce=Se.projectionMatrix.elements,Oe=Re[14]/(Re[10]-1),rt=Re[14]/(Re[10]+1),it=(Re[9]+1)/Re[5],xt=(Re[9]-1)/Re[5],V=(Re[8]-1)/Re[0],Wt=(Ce[8]+1)/Ce[0],lt=Oe*V,De=Oe*Wt,te=ye/(-V+Wt),Le=te*-V;if(de.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Le),Y.translateZ(te),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Re[10]===-1)Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const ae=Oe+te,D=rt+te,C=lt-Le,ee=De+(ye-Le),xe=it*rt/D*ae,Ee=xt*rt/D*ae;Y.projectionMatrix.makePerspective(C,ee,xe,Ee,ae,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function fe(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let de=Y.near,Se=Y.far;T.texture!==null&&(T.depthNear>0&&(de=T.depthNear),T.depthFar>0&&(Se=T.depthFar)),A.near=j.near=I.near=de,A.far=j.far=I.far=Se,(F!==A.near||oe!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,oe=A.far),I.layers.mask=Y.layers.mask|2,j.layers.mask=Y.layers.mask|4,A.layers.mask=I.layers.mask|j.layers.mask;const ye=Y.parent,Re=A.cameras;fe(A,ye);for(let Ce=0;Ce<Re.length;Ce++)fe(Re[Ce],ye);Re.length===2?B(A,I,j):A.projectionMatrix.copy(I.projectionMatrix),le(Y,A,ye)};function le(Y,de,Se){Se===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(Se.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=kh*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(S===null&&M===null))return f},this.setFoveation=function(Y){f=Y,S!==null&&(S.fixedFoveation=Y),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Y)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(A)};let k=null;function Z(Y,de){if(g=de.getViewerPose(m||u),E=de,g!==null){const Se=g.views;M!==null&&(e.setRenderTargetFramebuffer(R,M.framebuffer),e.setRenderTarget(R));let ye=!1;Se.length!==A.cameras.length&&(A.cameras.length=0,ye=!0);for(let Ce=0;Ce<Se.length;Ce++){const Oe=Se[Ce];let rt=null;if(M!==null)rt=M.getViewport(Oe);else{const xt=x.getViewSubImage(S,Oe);rt=xt.viewport,Ce===0&&(e.setRenderTargetTextures(R,xt.colorTexture,S.ignoreDepthValues?void 0:xt.depthStencilTexture),e.setRenderTarget(R))}let it=w[Ce];it===void 0&&(it=new Xn,it.layers.enable(Ce),it.viewport=new qt,w[Ce]=it),it.matrix.fromArray(Oe.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Oe.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(rt.x,rt.y,rt.width,rt.height),Ce===0&&(A.matrix.copy(it.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ye===!0&&A.cameras.push(it)}const Re=a.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Ce=x.getDepthInformation(Se[0]);Ce&&Ce.isValid&&Ce.texture&&T.init(e,Ce,a.renderState)}}for(let Se=0;Se<L.length;Se++){const ye=N[Se],Re=L[Se];ye!==null&&Re!==void 0&&Re.update(ye,de,m||u)}k&&k(Y,de),de.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:de}),E=null}const ve=new Z_;ve.setAnimationLoop(Z),this.setAnimationLoop=function(Y){k=Y},this.dispose=function(){}}}const ls=new Pi,AT=new zt;function CT(r,e){function t(y,_){y.matrixAutoUpdate===!0&&y.updateMatrix(),_.value.copy(y.matrix)}function s(y,_){_.color.getRGB(y.fogColor.value,$_(r)),_.isFog?(y.fogNear.value=_.near,y.fogFar.value=_.far):_.isFogExp2&&(y.fogDensity.value=_.density)}function a(y,_,R,L,N){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(y,_):_.isMeshToonMaterial?(l(y,_),x(y,_)):_.isMeshPhongMaterial?(l(y,_),g(y,_)):_.isMeshStandardMaterial?(l(y,_),S(y,_),_.isMeshPhysicalMaterial&&M(y,_,N)):_.isMeshMatcapMaterial?(l(y,_),E(y,_)):_.isMeshDepthMaterial?l(y,_):_.isMeshDistanceMaterial?(l(y,_),T(y,_)):_.isMeshNormalMaterial?l(y,_):_.isLineBasicMaterial?(u(y,_),_.isLineDashedMaterial&&h(y,_)):_.isPointsMaterial?f(y,_,R,L):_.isSpriteMaterial?m(y,_):_.isShadowMaterial?(y.color.value.copy(_.color),y.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(y,_){y.opacity.value=_.opacity,_.color&&y.diffuse.value.copy(_.color),_.emissive&&y.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.bumpMap&&(y.bumpMap.value=_.bumpMap,t(_.bumpMap,y.bumpMapTransform),y.bumpScale.value=_.bumpScale,_.side===zn&&(y.bumpScale.value*=-1)),_.normalMap&&(y.normalMap.value=_.normalMap,t(_.normalMap,y.normalMapTransform),y.normalScale.value.copy(_.normalScale),_.side===zn&&y.normalScale.value.negate()),_.displacementMap&&(y.displacementMap.value=_.displacementMap,t(_.displacementMap,y.displacementMapTransform),y.displacementScale.value=_.displacementScale,y.displacementBias.value=_.displacementBias),_.emissiveMap&&(y.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,y.emissiveMapTransform)),_.specularMap&&(y.specularMap.value=_.specularMap,t(_.specularMap,y.specularMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest);const R=e.get(_),L=R.envMap,N=R.envMapRotation;L&&(y.envMap.value=L,ls.copy(N),ls.x*=-1,ls.y*=-1,ls.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),y.envMapRotation.value.setFromMatrix4(AT.makeRotationFromEuler(ls)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=_.reflectivity,y.ior.value=_.ior,y.refractionRatio.value=_.refractionRatio),_.lightMap&&(y.lightMap.value=_.lightMap,y.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,y.lightMapTransform)),_.aoMap&&(y.aoMap.value=_.aoMap,y.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,y.aoMapTransform))}function u(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform))}function h(y,_){y.dashSize.value=_.dashSize,y.totalSize.value=_.dashSize+_.gapSize,y.scale.value=_.scale}function f(y,_,R,L){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.size.value=_.size*R,y.scale.value=L*.5,_.map&&(y.map.value=_.map,t(_.map,y.uvTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function m(y,_){y.diffuse.value.copy(_.color),y.opacity.value=_.opacity,y.rotation.value=_.rotation,_.map&&(y.map.value=_.map,t(_.map,y.mapTransform)),_.alphaMap&&(y.alphaMap.value=_.alphaMap,t(_.alphaMap,y.alphaMapTransform)),_.alphaTest>0&&(y.alphaTest.value=_.alphaTest)}function g(y,_){y.specular.value.copy(_.specular),y.shininess.value=Math.max(_.shininess,1e-4)}function x(y,_){_.gradientMap&&(y.gradientMap.value=_.gradientMap)}function S(y,_){y.metalness.value=_.metalness,_.metalnessMap&&(y.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,y.metalnessMapTransform)),y.roughness.value=_.roughness,_.roughnessMap&&(y.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,y.roughnessMapTransform)),_.envMap&&(y.envMapIntensity.value=_.envMapIntensity)}function M(y,_,R){y.ior.value=_.ior,_.sheen>0&&(y.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),y.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(y.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,y.sheenColorMapTransform)),_.sheenRoughnessMap&&(y.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,y.sheenRoughnessMapTransform))),_.clearcoat>0&&(y.clearcoat.value=_.clearcoat,y.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(y.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,y.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(y.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&y.clearcoatNormalScale.value.negate())),_.dispersion>0&&(y.dispersion.value=_.dispersion),_.iridescence>0&&(y.iridescence.value=_.iridescence,y.iridescenceIOR.value=_.iridescenceIOR,y.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(y.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,y.iridescenceMapTransform)),_.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),_.transmission>0&&(y.transmission.value=_.transmission,y.transmissionSamplerMap.value=R.texture,y.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap&&(y.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,y.transmissionMapTransform)),y.thickness.value=_.thickness,_.thicknessMap&&(y.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=_.attenuationDistance,y.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(y.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(y.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=_.specularIntensity,y.specularColor.value.copy(_.specularColor),_.specularColorMap&&(y.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,y.specularColorMapTransform)),_.specularIntensityMap&&(y.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,_){_.matcap&&(y.matcap.value=_.matcap)}function T(y,_){const R=e.get(_).light;y.referencePosition.value.setFromMatrixPosition(R.matrixWorld),y.nearDistance.value=R.shadow.camera.near,y.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function RT(r,e,t,s){let a={},l={},u=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function f(R,L){const N=L.program;s.uniformBlockBinding(R,N)}function m(R,L){let N=a[R.id];N===void 0&&(E(R),N=g(R),a[R.id]=N,R.addEventListener("dispose",y));const W=L.program;s.updateUBOMapping(R,W);const O=e.render.frame;l[R.id]!==O&&(S(R),l[R.id]=O)}function g(R){const L=x();R.__bindingPointIndex=L;const N=r.createBuffer(),W=R.__size,O=R.usage;return r.bindBuffer(r.UNIFORM_BUFFER,N),r.bufferData(r.UNIFORM_BUFFER,W,O),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,L,N),N}function x(){for(let R=0;R<h;R++)if(u.indexOf(R)===-1)return u.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(R){const L=a[R.id],N=R.uniforms,W=R.__cache;r.bindBuffer(r.UNIFORM_BUFFER,L);for(let O=0,I=N.length;O<I;O++){const j=Array.isArray(N[O])?N[O]:[N[O]];for(let w=0,A=j.length;w<A;w++){const F=j[w];if(M(F,O,w,W)===!0){const oe=F.__offset,K=Array.isArray(F.value)?F.value:[F.value];let pe=0;for(let ce=0;ce<K.length;ce++){const ue=K[ce],me=T(ue);typeof ue=="number"||typeof ue=="boolean"?(F.__data[0]=ue,r.bufferSubData(r.UNIFORM_BUFFER,oe+pe,F.__data)):ue.isMatrix3?(F.__data[0]=ue.elements[0],F.__data[1]=ue.elements[1],F.__data[2]=ue.elements[2],F.__data[3]=0,F.__data[4]=ue.elements[3],F.__data[5]=ue.elements[4],F.__data[6]=ue.elements[5],F.__data[7]=0,F.__data[8]=ue.elements[6],F.__data[9]=ue.elements[7],F.__data[10]=ue.elements[8],F.__data[11]=0):(ue.toArray(F.__data,pe),pe+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,oe,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function M(R,L,N,W){const O=R.value,I=L+"_"+N;if(W[I]===void 0)return typeof O=="number"||typeof O=="boolean"?W[I]=O:W[I]=O.clone(),!0;{const j=W[I];if(typeof O=="number"||typeof O=="boolean"){if(j!==O)return W[I]=O,!0}else if(j.equals(O)===!1)return j.copy(O),!0}return!1}function E(R){const L=R.uniforms;let N=0;const W=16;for(let I=0,j=L.length;I<j;I++){const w=Array.isArray(L[I])?L[I]:[L[I]];for(let A=0,F=w.length;A<F;A++){const oe=w[A],K=Array.isArray(oe.value)?oe.value:[oe.value];for(let pe=0,ce=K.length;pe<ce;pe++){const ue=K[pe],me=T(ue),B=N%W,fe=B%me.boundary,le=B+fe;N+=fe,le!==0&&W-le<me.storage&&(N+=W-le),oe.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=N,N+=me.storage}}}const O=N%W;return O>0&&(N+=W-O),R.__size=N,R.__cache={},this}function T(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),L}function y(R){const L=R.target;L.removeEventListener("dispose",y);const N=u.indexOf(L.__bindingPointIndex);u.splice(N,1),r.deleteBuffer(a[L.id]),delete a[L.id],delete l[L.id]}function _(){for(const R in a)r.deleteBuffer(a[R]);u=[],a={},l={}}return{bind:f,update:m,dispose:_}}class rv{constructor(e={}){const{canvas:t=vS(),context:s=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=u;const E=new Uint32Array(4),T=new Int32Array(4);let y=null,_=null;const R=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ni,this.toneMapping=Ur,this.toneMappingExposure=1;const N=this;let W=!1,O=0,I=0,j=null,w=-1,A=null;const F=new qt,oe=new qt;let K=null;const pe=new vt(0);let ce=0,ue=t.width,me=t.height,B=1,fe=null,le=null;const k=new qt(0,0,ue,me),Z=new qt(0,0,ue,me);let ve=!1;const Y=new Jh;let de=!1,Se=!1;const ye=new zt,Re=new zt,Ce=new G,Oe=new qt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function xt(){return j===null?B:1}let V=s;function Wt(P,q){return t.getContext(P,q)}try{const P={alpha:!0,depth:a,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),V===null){const q="webgl2";if(V=Wt(q,P),V===null)throw Wt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let lt,De,te,Le,ae,D,C,ee,xe,Ee,ge,$e,Ie,je,mt,be,Ve,nt,st,Ge,gt,ut,Rt,X;function Ue(){lt=new UE(V),lt.init(),ut=new yT(V,lt),De=new RE(V,lt,e,ut),te=new _T(V,lt),De.reverseDepthBuffer&&S&&te.buffers.depth.setReversed(!0),Le=new OE(V),ae=new nT,D=new xT(V,lt,te,ae,De,ut,Le),C=new PE(N),ee=new IE(N),xe=new WS(V),Rt=new AE(V,xe),Ee=new kE(V,xe,Le,Rt),ge=new BE(V,Ee,xe,Le),st=new zE(V,De,D),be=new NE(ae),$e=new tT(N,C,ee,lt,De,Rt,be),Ie=new CT(N,ae),je=new rT,mt=new uT(lt),nt=new bE(N,C,ee,te,ge,M,f),Ve=new mT(N,ge,De),X=new RT(V,Le,De,te),Ge=new CE(V,lt,Le),gt=new FE(V,lt,Le),Le.programs=$e.programs,N.capabilities=De,N.extensions=lt,N.properties=ae,N.renderLists=je,N.shadowMap=Ve,N.state=te,N.info=Le}Ue();const he=new bT(N,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const P=lt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=lt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(ue,me,!1))},this.getSize=function(P){return P.set(ue,me)},this.setSize=function(P,q,re=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ue=P,me=q,t.width=Math.floor(P*B),t.height=Math.floor(q*B),re===!0&&(t.style.width=P+"px",t.style.height=q+"px"),this.setViewport(0,0,P,q)},this.getDrawingBufferSize=function(P){return P.set(ue*B,me*B).floor()},this.setDrawingBufferSize=function(P,q,re){ue=P,me=q,B=re,t.width=Math.floor(P*re),t.height=Math.floor(q*re),this.setViewport(0,0,P,q)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(k)},this.setViewport=function(P,q,re,se){P.isVector4?k.set(P.x,P.y,P.z,P.w):k.set(P,q,re,se),te.viewport(F.copy(k).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(Z)},this.setScissor=function(P,q,re,se){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,q,re,se),te.scissor(oe.copy(Z).multiplyScalar(B).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){te.setScissorTest(ve=P)},this.setOpaqueSort=function(P){fe=P},this.setTransparentSort=function(P){le=P},this.getClearColor=function(P){return P.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(P=!0,q=!0,re=!0){let se=0;if(P){let $=!1;if(j!==null){const Pe=j.texture.format;$=Pe===Kh||Pe===Yh||Pe===$h}if($){const Pe=j.texture.type,Ae=Pe===Qi||Pe===gs||Pe===vo||Pe===pa||Pe===Xh||Pe===qh,Ye=nt.getClearColor(),Xe=nt.getClearAlpha(),at=Ye.r,ct=Ye.g,Ke=Ye.b;Ae?(E[0]=at,E[1]=ct,E[2]=Ke,E[3]=Xe,V.clearBufferuiv(V.COLOR,0,E)):(T[0]=at,T[1]=ct,T[2]=Ke,T[3]=Xe,V.clearBufferiv(V.COLOR,0,T))}else se|=V.COLOR_BUFFER_BIT}q&&(se|=V.DEPTH_BUFFER_BIT),re&&(se|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),je.dispose(),mt.dispose(),ae.dispose(),C.dispose(),ee.dispose(),ge.dispose(),Rt.dispose(),X.dispose(),$e.dispose(),he.dispose(),he.removeEventListener("sessionstart",xs),he.removeEventListener("sessionend",tr),Li.stop()};function _e(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const P=Le.autoReset,q=Ve.enabled,re=Ve.autoUpdate,se=Ve.needsUpdate,$=Ve.type;Ue(),Le.autoReset=P,Ve.enabled=q,Ve.autoUpdate=re,Ve.needsUpdate=se,Ve.type=$}function Fe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function dt(P){const q=P.target;q.removeEventListener("dispose",dt),kt(q)}function kt(P){Jt(P),ae.remove(P)}function Jt(P){const q=ae.get(P).programs;q!==void 0&&(q.forEach(function(re){$e.releaseProgram(re)}),P.isShaderMaterial&&$e.releaseShaderCache(P))}this.renderBufferDirect=function(P,q,re,se,$,Pe){q===null&&(q=rt);const Ae=$.isMesh&&$.matrixWorld.determinant()<0,Ye=wo(P,q,re,se,$);te.setMaterial(se,Ae);let Xe=re.index,at=1;if(se.wireframe===!0){if(Xe=Ee.getWireframeAttribute(re),Xe===void 0)return;at=2}const ct=re.drawRange,Ke=re.attributes.position;let St=ct.start*at,Ct=(ct.start+ct.count)*at;Pe!==null&&(St=Math.max(St,Pe.start*at),Ct=Math.min(Ct,(Pe.start+Pe.count)*at)),Xe!==null?(St=Math.max(St,0),Ct=Math.min(Ct,Xe.count)):Ke!=null&&(St=Math.max(St,0),Ct=Math.min(Ct,Ke.count));const yt=Ct-St;if(yt<0||yt===1/0)return;Rt.setup($,se,Ye,re,Xe);let fn,ht=Ge;if(Xe!==null&&(fn=xe.get(Xe),ht=gt,ht.setIndex(fn)),$.isMesh)se.wireframe===!0?(te.setLineWidth(se.wireframeLinewidth*xt()),ht.setMode(V.LINES)):ht.setMode(V.TRIANGLES);else if($.isLine){let Je=se.linewidth;Je===void 0&&(Je=1),te.setLineWidth(Je*xt()),$.isLineSegments?ht.setMode(V.LINES):$.isLineLoop?ht.setMode(V.LINE_LOOP):ht.setMode(V.LINE_STRIP)}else $.isPoints?ht.setMode(V.POINTS):$.isSprite&&ht.setMode(V.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ht.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Je=$._multiDrawStarts,si=$._multiDrawCounts,bt=$._multiDrawCount,pn=Xe?xe.get(Xe).bytesPerElement:1,ai=ae.get(se).currentProgram.getUniforms();for(let Qt=0;Qt<bt;Qt++)ai.setValue(V,"_gl_DrawID",Qt),ht.render(Je[Qt]/pn,si[Qt])}else if($.isInstancedMesh)ht.renderInstances(St,yt,$.count);else if(re.isInstancedBufferGeometry){const Je=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,si=Math.min(re.instanceCount,Je);ht.renderInstances(St,yt,si)}else ht.render(St,yt)};function Et(P,q,re){P.transparent===!0&&P.side===bi&&P.forceSinglePass===!1?(P.side=zn,P.needsUpdate=!0,ys(P,q,re),P.side=Fr,P.needsUpdate=!0,ys(P,q,re),P.side=bi):ys(P,q,re)}this.compile=function(P,q,re=null){re===null&&(re=P),_=mt.get(re),_.init(q),L.push(_),re.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),P!==re&&P.traverseVisible(function($){$.isLight&&$.layers.test(q.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights();const se=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let Ae=0;Ae<Pe.length;Ae++){const Ye=Pe[Ae];Et(Ye,re,$),se.add(Ye)}else Et(Pe,re,$),se.add(Pe)}),L.pop(),_=null,se},this.compileAsync=function(P,q,re=null){const se=this.compile(P,q,re);return new Promise($=>{function Pe(){if(se.forEach(function(Ae){ae.get(Ae).currentProgram.isReady()&&se.delete(Ae)}),se.size===0){$(P);return}setTimeout(Pe,10)}lt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Pn=null;function wn(P){Pn&&Pn(P)}function xs(){Li.stop()}function tr(){Li.start()}const Li=new Z_;Li.setAnimationLoop(wn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(P){Pn=P,he.setAnimationLoop(P),P===null?Li.stop():Li.start()},he.addEventListener("sessionstart",xs),he.addEventListener("sessionend",tr),this.render=function(P,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(q),q=he.getCamera()),P.isScene===!0&&P.onBeforeRender(N,P,q,j),_=mt.get(P,L.length),_.init(q),L.push(_),Re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Y.setFromProjectionMatrix(Re),Se=this.localClippingEnabled,de=be.init(this.clippingPlanes,Se),y=je.get(P,R.length),y.init(),R.push(y),he.enabled===!0&&he.isPresenting===!0){const Pe=N.xr.getDepthSensingMesh();Pe!==null&&Di(Pe,q,-1/0,N.sortObjects)}Di(P,q,0,N.sortObjects),y.finish(),N.sortObjects===!0&&y.sort(fe,le),it=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,it&&nt.addToRenderList(y,P),this.info.render.frame++,de===!0&&be.beginShadows();const re=_.state.shadowsArray;Ve.render(re,P,q),de===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=y.opaque,$=y.transmissive;if(_.setupLights(),q.isArrayCamera){const Pe=q.cameras;if($.length>0)for(let Ae=0,Ye=Pe.length;Ae<Ye;Ae++){const Xe=Pe[Ae];Gr(se,$,P,Xe)}it&&nt.render(P);for(let Ae=0,Ye=Pe.length;Ae<Ye;Ae++){const Xe=Pe[Ae];Vr(y,P,Xe,Xe.viewport)}}else $.length>0&&Gr(se,$,P,q),it&&nt.render(P),Vr(y,P,q);j!==null&&(D.updateMultisampleRenderTarget(j),D.updateRenderTargetMipmap(j)),P.isScene===!0&&P.onAfterRender(N,P,q),Rt.resetDefaultState(),w=-1,A=null,L.pop(),L.length>0?(_=L[L.length-1],de===!0&&be.setGlobalState(N.clippingPlanes,_.state.camera)):_=null,R.pop(),R.length>0?y=R[R.length-1]:y=null};function Di(P,q,re,se){if(P.visible===!1)return;if(P.layers.test(q.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(q);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Y.intersectsSprite(P)){se&&Oe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Re);const Ae=ge.update(P),Ye=P.material;Ye.visible&&y.push(P,Ae,Ye,re,Oe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Y.intersectsObject(P))){const Ae=ge.update(P),Ye=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Oe.copy(P.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Oe.copy(Ae.boundingSphere.center)),Oe.applyMatrix4(P.matrixWorld).applyMatrix4(Re)),Array.isArray(Ye)){const Xe=Ae.groups;for(let at=0,ct=Xe.length;at<ct;at++){const Ke=Xe[at],St=Ye[Ke.materialIndex];St&&St.visible&&y.push(P,Ae,St,re,Oe.z,Ke)}}else Ye.visible&&y.push(P,Ae,Ye,re,Oe.z,null)}}const Pe=P.children;for(let Ae=0,Ye=Pe.length;Ae<Ye;Ae++)Di(Pe[Ae],q,re,se)}function Vr(P,q,re,se){const $=P.opaque,Pe=P.transmissive,Ae=P.transparent;_.setupLightsView(re),de===!0&&be.setGlobalState(N.clippingPlanes,re),se&&te.viewport(F.copy(se)),$.length>0&&nr($,q,re),Pe.length>0&&nr(Pe,q,re),Ae.length>0&&nr(Ae,q,re),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Gr(P,q,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[se.id]===void 0&&(_.state.transmissionRenderTarget[se.id]=new _s(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?xo:Qi,minFilter:ms,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Tt.workingColorSpace}));const Pe=_.state.transmissionRenderTarget[se.id],Ae=se.viewport||F;Pe.setSize(Ae.z,Ae.w);const Ye=N.getRenderTarget();N.setRenderTarget(Pe),N.getClearColor(pe),ce=N.getClearAlpha(),ce<1&&N.setClearColor(16777215,.5),N.clear(),it&&nt.render(re);const Xe=N.toneMapping;N.toneMapping=Ur;const at=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),_.setupLightsView(se),de===!0&&be.setGlobalState(N.clippingPlanes,se),nr(P,re,se),D.updateMultisampleRenderTarget(Pe),D.updateRenderTargetMipmap(Pe),lt.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ke=0,St=q.length;Ke<St;Ke++){const Ct=q[Ke],yt=Ct.object,fn=Ct.geometry,ht=Ct.material,Je=Ct.group;if(ht.side===bi&&yt.layers.test(se.layers)){const si=ht.side;ht.side=zn,ht.needsUpdate=!0,Mo(yt,re,se,fn,ht,Je),ht.side=si,ht.needsUpdate=!0,ct=!0}}ct===!0&&(D.updateMultisampleRenderTarget(Pe),D.updateRenderTargetMipmap(Pe))}N.setRenderTarget(Ye),N.setClearColor(pe,ce),at!==void 0&&(se.viewport=at),N.toneMapping=Xe}function nr(P,q,re){const se=q.isScene===!0?q.overrideMaterial:null;for(let $=0,Pe=P.length;$<Pe;$++){const Ae=P[$],Ye=Ae.object,Xe=Ae.geometry,at=se===null?Ae.material:se,ct=Ae.group;Ye.layers.test(re.layers)&&Mo(Ye,q,re,Xe,at,ct)}}function Mo(P,q,re,se,$,Pe){P.onBeforeRender(N,q,re,se,$,Pe),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(N,q,re,se,P,Pe),$.transparent===!0&&$.side===bi&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,N.renderBufferDirect(re,q,se,$,P,Pe),$.side=Fr,$.needsUpdate=!0,N.renderBufferDirect(re,q,se,$,P,Pe),$.side=bi):N.renderBufferDirect(re,q,se,$,P,Pe),P.onAfterRender(N,q,re,se,$,Pe)}function ys(P,q,re){q.isScene!==!0&&(q=rt);const se=ae.get(P),$=_.state.lights,Pe=_.state.shadowsArray,Ae=$.state.version,Ye=$e.getParameters(P,$.state,Pe,q,re),Xe=$e.getProgramCacheKey(Ye);let at=se.programs;se.environment=P.isMeshStandardMaterial?q.environment:null,se.fog=q.fog,se.envMap=(P.isMeshStandardMaterial?ee:C).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?q.environmentRotation:P.envMapRotation,at===void 0&&(P.addEventListener("dispose",dt),at=new Map,se.programs=at);let ct=at.get(Xe);if(ct!==void 0){if(se.currentProgram===ct&&se.lightsStateVersion===Ae)return xi(P,Ye),ct}else Ye.uniforms=$e.getUniforms(P),P.onBeforeCompile(Ye,N),ct=$e.acquireProgram(Ye,Xe),at.set(Xe,ct),se.uniforms=Ye.uniforms;const Ke=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=be.uniform),xi(P,Ye),se.needsLights=Mc(P),se.lightsStateVersion=Ae,se.needsLights&&(Ke.ambientLightColor.value=$.state.ambient,Ke.lightProbe.value=$.state.probe,Ke.directionalLights.value=$.state.directional,Ke.directionalLightShadows.value=$.state.directionalShadow,Ke.spotLights.value=$.state.spot,Ke.spotLightShadows.value=$.state.spotShadow,Ke.rectAreaLights.value=$.state.rectArea,Ke.ltc_1.value=$.state.rectAreaLTC1,Ke.ltc_2.value=$.state.rectAreaLTC2,Ke.pointLights.value=$.state.point,Ke.pointLightShadows.value=$.state.pointShadow,Ke.hemisphereLights.value=$.state.hemi,Ke.directionalShadowMap.value=$.state.directionalShadowMap,Ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ke.spotShadowMap.value=$.state.spotShadowMap,Ke.spotLightMatrix.value=$.state.spotLightMatrix,Ke.spotLightMap.value=$.state.spotLightMap,Ke.pointShadowMap.value=$.state.pointShadowMap,Ke.pointShadowMatrix.value=$.state.pointShadowMatrix),se.currentProgram=ct,se.uniformsList=null,ct}function Eo(P){if(P.uniformsList===null){const q=P.currentProgram.getUniforms();P.uniformsList=lc.seqWithValue(q.seq,P.uniforms)}return P.uniformsList}function xi(P,q){const re=ae.get(P);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function wo(P,q,re,se,$){q.isScene!==!0&&(q=rt),D.resetTextureUnits();const Pe=q.fog,Ae=se.isMeshStandardMaterial?q.environment:null,Ye=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xa,Xe=(se.isMeshStandardMaterial?ee:C).get(se.envMap||Ae),at=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ct=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ke=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Ct=!!re.morphAttributes.color;let yt=Ur;se.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(yt=N.toneMapping);const fn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,ht=fn!==void 0?fn.length:0,Je=ae.get(se),si=_.state.lights;if(de===!0&&(Se===!0||P!==A)){const Tn=P===A&&se.id===w;be.setState(se,P,Tn)}let bt=!1;se.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==si.state.version||Je.outputColorSpace!==Ye||$.isBatchedMesh&&Je.batching===!1||!$.isBatchedMesh&&Je.batching===!0||$.isBatchedMesh&&Je.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Je.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Je.instancing===!1||!$.isInstancedMesh&&Je.instancing===!0||$.isSkinnedMesh&&Je.skinning===!1||!$.isSkinnedMesh&&Je.skinning===!0||$.isInstancedMesh&&Je.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Je.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Je.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Je.instancingMorph===!1&&$.morphTexture!==null||Je.envMap!==Xe||se.fog===!0&&Je.fog!==Pe||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==at||Je.vertexTangents!==ct||Je.morphTargets!==Ke||Je.morphNormals!==St||Je.morphColors!==Ct||Je.toneMapping!==yt||Je.morphTargetsCount!==ht)&&(bt=!0):(bt=!0,Je.__version=se.version);let pn=Je.currentProgram;bt===!0&&(pn=ys(se,q,$));let ai=!1,Qt=!1,yi=!1;const Dt=pn.getUniforms(),qn=Je.uniforms;if(te.useProgram(pn.program)&&(ai=!0,Qt=!0,yi=!0),se.id!==w&&(w=se.id,Qt=!0),ai||A!==P){te.buffers.depth.getReversed()?(ye.copy(P.projectionMatrix),yS(ye),SS(ye),Dt.setValue(V,"projectionMatrix",ye)):Dt.setValue(V,"projectionMatrix",P.projectionMatrix),Dt.setValue(V,"viewMatrix",P.matrixWorldInverse);const $n=Dt.map.cameraPosition;$n!==void 0&&$n.setValue(V,Ce.setFromMatrixPosition(P.matrixWorld)),De.logarithmicDepthBuffer&&Dt.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Dt.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),A!==P&&(A=P,Qt=!0,yi=!0)}if($.isSkinnedMesh){Dt.setOptional(V,$,"bindMatrix"),Dt.setOptional(V,$,"bindMatrixInverse");const Tn=$.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Dt.setValue(V,"boneTexture",Tn.boneTexture,D))}$.isBatchedMesh&&(Dt.setOptional(V,$,"batchingTexture"),Dt.setValue(V,"batchingTexture",$._matricesTexture,D),Dt.setOptional(V,$,"batchingIdTexture"),Dt.setValue(V,"batchingIdTexture",$._indirectTexture,D),Dt.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Dt.setValue(V,"batchingColorTexture",$._colorsTexture,D));const Ii=re.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&st.update($,re,pn),(Qt||Je.receiveShadow!==$.receiveShadow)&&(Je.receiveShadow=$.receiveShadow,Dt.setValue(V,"receiveShadow",$.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(qn.envMap.value=Xe,qn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&q.environment!==null&&(qn.envMapIntensity.value=q.environmentIntensity),Qt&&(Dt.setValue(V,"toneMappingExposure",N.toneMappingExposure),Je.needsLights&&To(qn,yi),Pe&&se.fog===!0&&Ie.refreshFogUniforms(qn,Pe),Ie.refreshMaterialUniforms(qn,se,B,me,_.state.transmissionRenderTarget[P.id]),lc.upload(V,Eo(Je),qn,D)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(lc.upload(V,Eo(Je),qn,D),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Dt.setValue(V,"center",$.center),Dt.setValue(V,"modelViewMatrix",$.modelViewMatrix),Dt.setValue(V,"normalMatrix",$.normalMatrix),Dt.setValue(V,"modelMatrix",$.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Tn=se.uniformsGroups;for(let $n=0,Ln=Tn.length;$n<Ln;$n++){const bo=Tn[$n];X.update(bo,pn),X.bind(bo,pn)}}return pn}function To(P,q){P.ambientLightColor.needsUpdate=q,P.lightProbe.needsUpdate=q,P.directionalLights.needsUpdate=q,P.directionalLightShadows.needsUpdate=q,P.pointLights.needsUpdate=q,P.pointLightShadows.needsUpdate=q,P.spotLights.needsUpdate=q,P.spotLightShadows.needsUpdate=q,P.rectAreaLights.needsUpdate=q,P.hemisphereLights.needsUpdate=q}function Mc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(P,q,re){ae.get(P.texture).__webglTexture=q,ae.get(P.depthTexture).__webglTexture=re;const se=ae.get(P);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,q){const re=ae.get(P);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(P,q=0,re=0){j=P,O=q,I=re;let se=!0,$=null,Pe=!1,Ae=!1;if(P){const Xe=ae.get(P);if(Xe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(V.FRAMEBUFFER,null),se=!1;else if(Xe.__webglFramebuffer===void 0)D.setupRenderTarget(P);else if(Xe.__hasExternalTextures)D.rebindTextures(P,ae.get(P.texture).__webglTexture,ae.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ke=P.depthTexture;if(Xe.__boundDepthTexture!==Ke){if(Ke!==null&&ae.has(Ke)&&(P.width!==Ke.image.width||P.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(P)}}const at=P.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Ae=!0);const ct=ae.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ct[q])?$=ct[q][re]:$=ct[q],Pe=!0):P.samples>0&&D.useMultisampledRTT(P)===!1?$=ae.get(P).__webglMultisampledFramebuffer:Array.isArray(ct)?$=ct[re]:$=ct,F.copy(P.viewport),oe.copy(P.scissor),K=P.scissorTest}else F.copy(k).multiplyScalar(B).floor(),oe.copy(Z).multiplyScalar(B).floor(),K=ve;if(te.bindFramebuffer(V.FRAMEBUFFER,$)&&se&&te.drawBuffers(P,$),te.viewport(F),te.scissor(oe),te.setScissorTest(K),Pe){const Xe=ae.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Xe.__webglTexture,re)}else if(Ae){const Xe=ae.get(P.texture),at=q||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xe.__webglTexture,re||0,at)}w=-1},this.readRenderTargetPixels=function(P,q,re,se,$,Pe,Ae){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ye=Ye[Ae]),Ye){te.bindFramebuffer(V.FRAMEBUFFER,Ye);try{const Xe=P.texture,at=Xe.format,ct=Xe.type;if(!De.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=P.width-se&&re>=0&&re<=P.height-$&&V.readPixels(q,re,se,$,ut.convert(at),ut.convert(ct),Pe)}finally{const Xe=j!==null?ae.get(j).__webglFramebuffer:null;te.bindFramebuffer(V.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(P,q,re,se,$,Pe,Ae){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ye=Ye[Ae]),Ye){const Xe=P.texture,at=Xe.format,ct=Xe.type;if(!De.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=P.width-se&&re>=0&&re<=P.height-$){te.bindFramebuffer(V.FRAMEBUFFER,Ye);const Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(q,re,se,$,ut.convert(at),ut.convert(ct),0);const St=j!==null?ae.get(j).__webglFramebuffer:null;te.bindFramebuffer(V.FRAMEBUFFER,St);const Ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await xS(V,Ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.deleteBuffer(Ke),V.deleteSync(Ct),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,q=null,re=0){P.isTexture!==!0&&(ho("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,P=arguments[1]);const se=Math.pow(2,-re),$=Math.floor(P.image.width*se),Pe=Math.floor(P.image.height*se),Ae=q!==null?q.x:0,Ye=q!==null?q.y:0;D.setTexture2D(P,0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,Ae,Ye,$,Pe),te.unbindTexture()},this.copyTextureToTexture=function(P,q,re=null,se=null,$=0){P.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,P=arguments[1],q=arguments[2],$=arguments[3]||0,re=null);let Pe,Ae,Ye,Xe,at,ct,Ke,St,Ct;const yt=P.isCompressedTexture?P.mipmaps[$]:P.image;re!==null?(Pe=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Ye=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,at=re.min.y,ct=re.isBox3?re.min.z:0):(Pe=yt.width,Ae=yt.height,Ye=yt.depth||1,Xe=0,at=0,ct=0),se!==null?(Ke=se.x,St=se.y,Ct=se.z):(Ke=0,St=0,Ct=0);const fn=ut.convert(q.format),ht=ut.convert(q.type);let Je;q.isData3DTexture?(D.setTexture3D(q,0),Je=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(D.setTexture2DArray(q,0),Je=V.TEXTURE_2D_ARRAY):(D.setTexture2D(q,0),Je=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);const si=V.getParameter(V.UNPACK_ROW_LENGTH),bt=V.getParameter(V.UNPACK_IMAGE_HEIGHT),pn=V.getParameter(V.UNPACK_SKIP_PIXELS),ai=V.getParameter(V.UNPACK_SKIP_ROWS),Qt=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,yt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),V.pixelStorei(V.UNPACK_SKIP_ROWS,at),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);const yi=P.isDataArrayTexture||P.isData3DTexture,Dt=q.isDataArrayTexture||q.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const qn=ae.get(P),Ii=ae.get(q),Tn=ae.get(qn.__renderTarget),$n=ae.get(Ii.__renderTarget);te.bindFramebuffer(V.READ_FRAMEBUFFER,Tn.__webglFramebuffer),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Ln=0;Ln<Ye;Ln++)yi&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(P).__webglTexture,$,ct+Ln),P.isDepthTexture?(Dt&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ae.get(q).__webglTexture,$,Ct+Ln),V.blitFramebuffer(Xe,at,Pe,Ae,Ke,St,Pe,Ae,V.DEPTH_BUFFER_BIT,V.NEAREST)):Dt?V.copyTexSubImage3D(Je,$,Ke,St,Ct+Ln,Xe,at,Pe,Ae):V.copyTexSubImage2D(Je,$,Ke,St,Ct+Ln,Xe,at,Pe,Ae);te.bindFramebuffer(V.READ_FRAMEBUFFER,null),te.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Dt?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(Je,$,Ke,St,Ct,Pe,Ae,Ye,fn,ht,yt.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Je,$,Ke,St,Ct,Pe,Ae,Ye,fn,yt.data):V.texSubImage3D(Je,$,Ke,St,Ct,Pe,Ae,Ye,fn,ht,yt):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,$,Ke,St,Pe,Ae,fn,ht,yt.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,$,Ke,St,yt.width,yt.height,fn,yt.data):V.texSubImage2D(V.TEXTURE_2D,$,Ke,St,Pe,Ae,fn,ht,yt);V.pixelStorei(V.UNPACK_ROW_LENGTH,si),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,bt),V.pixelStorei(V.UNPACK_SKIP_PIXELS,pn),V.pixelStorei(V.UNPACK_SKIP_ROWS,ai),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Qt),$===0&&q.generateMipmaps&&V.generateMipmap(Je),te.unbindTexture()},this.copyTextureToTexture3D=function(P,q,re=null,se=null,$=0){return P.isTexture!==!0&&(ho("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,P=arguments[2],q=arguments[3],$=arguments[4]||0),ho('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,q,re,se,$)},this.initRenderTarget=function(P){ae.get(P).__webglFramebuffer===void 0&&D.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?D.setTextureCube(P,0):P.isData3DTexture?D.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?D.setTexture2DArray(P,0):D.setTexture2D(P,0),te.unbindTexture()},this.resetState=function(){O=0,I=0,j=null,te.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}class ef{constructor(e,t=1,s=1e3){this.isFog=!0,this.name="",this.color=new vt(e),this.near=t,this.far=s}clone(){return new ef(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class sv extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class NT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,s){e*=this.stride,s*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[s+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(t,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new G;class fc{constructor(e,t,s,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=s,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,s=this.data.count;t<s;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let s=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(s=Ai(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Lt(s,this.array)),this.data.array[e*this.data.stride+this.offset+t]=s,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ai(t,this.array)),t}setXY(e,t,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this}setXYZ(e,t,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array),a=Lt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),s=Lt(s,this.array),a=Lt(a,this.array),l=Lt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=s,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const a=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new vi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let s=0;s<this.count;s++){const a=s*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class av extends vs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ia;const so=new G,ra=new G,sa=new G,aa=new Qe,ao=new Qe,ov=new zt,Kl=new G,oo=new G,Zl=new G,Wg=new Qe,Fd=new Qe,Xg=new Qe;class PT extends nn{constructor(e=new av){if(super(),this.isSprite=!0,this.type="Sprite",ia===void 0){ia=new ri;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new NT(t,5);ia.setIndex([0,1,2,0,2,3]),ia.setAttribute("position",new fc(s,3,0,!1)),ia.setAttribute("uv",new fc(s,2,3,!1))}this.geometry=ia,this.material=e,this.center=new Qe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ra.setFromMatrixScale(this.matrixWorld),ov.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ra.multiplyScalar(-sa.z);const s=this.material.rotation;let a,l;s!==0&&(l=Math.cos(s),a=Math.sin(s));const u=this.center;Jl(Kl.set(-.5,-.5,0),sa,u,ra,a,l),Jl(oo.set(.5,-.5,0),sa,u,ra,a,l),Jl(Zl.set(.5,.5,0),sa,u,ra,a,l),Wg.set(0,0),Fd.set(1,0),Xg.set(1,1);let h=e.ray.intersectTriangle(Kl,oo,Zl,!1,so);if(h===null&&(Jl(oo.set(-.5,.5,0),sa,u,ra,a,l),Fd.set(0,1),h=e.ray.intersectTriangle(Kl,Zl,oo,!1,so),h===null))return;const f=e.ray.origin.distanceTo(so);f<e.near||f>e.far||t.push({distance:f,point:so.clone(),uv:ii.getInterpolation(so,Kl,oo,Zl,Wg,Fd,Xg,new Qe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Jl(r,e,t,s,a,l){aa.subVectors(r,t).addScalar(.5).multiply(s),a!==void 0?(ao.x=l*aa.x-a*aa.y,ao.y=a*aa.x+l*aa.y):ao.copy(aa),r.copy(e),r.x+=ao.x,r.y+=ao.y,r.applyMatrix4(ov)}class lv extends vs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pc=new G,mc=new G,qg=new zt,lo=new V_,Ql=new yc,Od=new G,$g=new G;class LT extends nn{constructor(e=new ri,t=new lv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let a=1,l=t.count;a<l;a++)pc.fromBufferAttribute(t,a-1),mc.fromBufferAttribute(t,a),s[a]=s[a-1],s[a]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ql.copy(s.boundingSphere),Ql.applyMatrix4(a),Ql.radius+=l,e.ray.intersectsSphere(Ql)===!1)return;qg.copy(a).invert(),lo.copy(e.ray).applyMatrix4(qg);const h=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,m=this.isLineSegments?2:1,g=s.index,S=s.attributes.position;if(g!==null){const M=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let T=M,y=E-1;T<y;T+=m){const _=g.getX(T),R=g.getX(T+1),L=ec(this,e,lo,f,_,R);L&&t.push(L)}if(this.isLineLoop){const T=g.getX(E-1),y=g.getX(M),_=ec(this,e,lo,f,T,y);_&&t.push(_)}}else{const M=Math.max(0,u.start),E=Math.min(S.count,u.start+u.count);for(let T=M,y=E-1;T<y;T+=m){const _=ec(this,e,lo,f,T,T+1);_&&t.push(_)}if(this.isLineLoop){const T=ec(this,e,lo,f,E-1,M);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const h=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function ec(r,e,t,s,a,l){const u=r.geometry.attributes.position;if(pc.fromBufferAttribute(u,a),mc.fromBufferAttribute(u,l),t.distanceSqToSegment(pc,mc,Od,$g)>s)return;Od.applyMatrix4(r.matrixWorld);const f=e.ray.origin.distanceTo(Od);if(!(f<e.near||f>e.far))return{distance:f,point:$g.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}const Yg=new G,Kg=new G;class DT extends LT{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let a=0,l=t.count;a<l;a+=2)Yg.fromBufferAttribute(t,a),Kg.fromBufferAttribute(t,a+1),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Yg.distanceTo(Kg);e.setAttribute("lineDistance",new hn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class IT extends Nn{constructor(e,t,s,a,l,u,h,f,m){super(e,t,s,a,l,u,h,f,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class er{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){const t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let s,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)s=this.getPoint(u/e),l+=s.distanceTo(a),t.push(l),a=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const s=this.getLengths();let a=0;const l=s.length;let u;t?u=t:u=e*s[l-1];let h=0,f=l-1,m;for(;h<=f;)if(a=Math.floor(h+(f-h)/2),m=s[a]-u,m<0)h=a+1;else if(m>0)f=a-1;else{f=a;break}if(a=f,s[a]===u)return a/(l-1);const g=s[a],S=s[a+1]-g,M=(u-g)/S;return(a+M)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),h=this.getPoint(l),f=t||(u.isVector2?new Qe:new G);return f.copy(h).sub(u).normalize(),f}getTangentAt(e,t){const s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t){const s=new G,a=[],l=[],u=[],h=new G,f=new zt;for(let M=0;M<=e;M++){const E=M/e;a[M]=this.getTangentAt(E,new G)}l[0]=new G,u[0]=new G;let m=Number.MAX_VALUE;const g=Math.abs(a[0].x),x=Math.abs(a[0].y),S=Math.abs(a[0].z);g<=m&&(m=g,s.set(1,0,0)),x<=m&&(m=x,s.set(0,1,0)),S<=m&&s.set(0,0,1),h.crossVectors(a[0],s).normalize(),l[0].crossVectors(a[0],h),u[0].crossVectors(a[0],l[0]);for(let M=1;M<=e;M++){if(l[M]=l[M-1].clone(),u[M]=u[M-1].clone(),h.crossVectors(a[M-1],a[M]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(En(a[M-1].dot(a[M]),-1,1));l[M].applyMatrix4(f.makeRotationAxis(h,E))}u[M].crossVectors(a[M],l[M])}if(t===!0){let M=Math.acos(En(l[0].dot(l[e]),-1,1));M/=e,a[0].dot(h.crossVectors(l[0],l[e]))>0&&(M=-M);for(let E=1;E<=e;E++)l[E].applyMatrix4(f.makeRotationAxis(a[E],M*E)),u[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class cv extends er{constructor(e=0,t=0,s=1,a=1,l=0,u=Math.PI*2,h=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=h,this.aRotation=f}getPoint(e,t=new Qe){const s=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const h=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(h),m=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),x=Math.sin(this.aRotation),S=f-this.aX,M=m-this.aY;f=S*g-M*x+this.aX,m=S*x+M*g+this.aY}return s.set(f,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class UT extends cv{constructor(e,t,s,a,l,u){super(e,t,s,s,a,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function tf(){let r=0,e=0,t=0,s=0;function a(l,u,h,f){r=l,e=h,t=-3*l+3*u-2*h-f,s=2*l-2*u+h+f}return{initCatmullRom:function(l,u,h,f,m){a(u,h,m*(h-l),m*(f-u))},initNonuniformCatmullRom:function(l,u,h,f,m,g,x){let S=(u-l)/m-(h-l)/(m+g)+(h-u)/g,M=(h-u)/g-(f-u)/(g+x)+(f-h)/x;S*=g,M*=g,a(u,h,S,M)},calc:function(l){const u=l*l,h=u*l;return r+e*l+t*u+s*h}}}const tc=new G,zd=new tf,Bd=new tf,jd=new tf;class kT extends er{constructor(e=[],t=!1,s="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=a}getPoint(e,t=new G){const s=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let h=Math.floor(u),f=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:f===0&&h===l-1&&(h=l-2,f=1);let m,g;this.closed||h>0?m=a[(h-1)%l]:(tc.subVectors(a[0],a[1]).add(a[0]),m=tc);const x=a[h%l],S=a[(h+1)%l];if(this.closed||h+2<l?g=a[(h+2)%l]:(tc.subVectors(a[l-1],a[l-2]).add(a[l-1]),g=tc),this.curveType==="centripetal"||this.curveType==="chordal"){const M=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(x),M),T=Math.pow(x.distanceToSquared(S),M),y=Math.pow(S.distanceToSquared(g),M);T<1e-4&&(T=1),E<1e-4&&(E=T),y<1e-4&&(y=T),zd.initNonuniformCatmullRom(m.x,x.x,S.x,g.x,E,T,y),Bd.initNonuniformCatmullRom(m.y,x.y,S.y,g.y,E,T,y),jd.initNonuniformCatmullRom(m.z,x.z,S.z,g.z,E,T,y)}else this.curveType==="catmullrom"&&(zd.initCatmullRom(m.x,x.x,S.x,g.x,this.tension),Bd.initCatmullRom(m.y,x.y,S.y,g.y,this.tension),jd.initCatmullRom(m.z,x.z,S.z,g.z,this.tension));return s.set(zd.calc(f),Bd.calc(f),jd.calc(f)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new G().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zg(r,e,t,s,a){const l=(s-e)*.5,u=(a-t)*.5,h=r*r,f=r*h;return(2*t-2*s+l+u)*f+(-3*t+3*s-2*l-u)*h+l*r+t}function FT(r,e){const t=1-r;return t*t*e}function OT(r,e){return 2*(1-r)*r*e}function zT(r,e){return r*r*e}function po(r,e,t,s){return FT(r,e)+OT(r,t)+zT(r,s)}function BT(r,e){const t=1-r;return t*t*t*e}function jT(r,e){const t=1-r;return 3*t*t*r*e}function HT(r,e){return 3*(1-r)*r*r*e}function VT(r,e){return r*r*r*e}function mo(r,e,t,s,a){return BT(r,e)+jT(r,t)+HT(r,s)+VT(r,a)}class GT extends er{constructor(e=new Qe,t=new Qe,s=new Qe,a=new Qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new Qe){const s=t,a=this.v0,l=this.v1,u=this.v2,h=this.v3;return s.set(mo(e,a.x,l.x,u.x,h.x),mo(e,a.y,l.y,u.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class WT extends er{constructor(e=new G,t=new G,s=new G,a=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=a}getPoint(e,t=new G){const s=t,a=this.v0,l=this.v1,u=this.v2,h=this.v3;return s.set(mo(e,a.x,l.x,u.x,h.x),mo(e,a.y,l.y,u.y,h.y),mo(e,a.z,l.z,u.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class XT extends er{constructor(e=new Qe,t=new Qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Qe){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qT extends er{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $T extends er{constructor(e=new Qe,t=new Qe,s=new Qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new Qe){const s=t,a=this.v0,l=this.v1,u=this.v2;return s.set(po(e,a.x,l.x,u.x),po(e,a.y,l.y,u.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nf extends er{constructor(e=new G,t=new G,s=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new G){const s=t,a=this.v0,l=this.v1,u=this.v2;return s.set(po(e,a.x,l.x,u.x),po(e,a.y,l.y,u.y),po(e,a.z,l.z,u.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class YT extends er{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Qe){const s=t,a=this.points,l=(a.length-1)*e,u=Math.floor(l),h=l-u,f=a[u===0?u:u-1],m=a[u],g=a[u>a.length-2?a.length-1:u+1],x=a[u>a.length-3?a.length-1:u+2];return s.set(Zg(h,f.x,m.x,g.x,x.x),Zg(h,f.y,m.y,g.y,x.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){const a=e.points[t];this.points.push(new Qe().fromArray(a))}return this}}var KT=Object.freeze({__proto__:null,ArcCurve:UT,CatmullRomCurve3:kT,CubicBezierCurve:GT,CubicBezierCurve3:WT,EllipseCurve:cv,LineCurve:XT,LineCurve3:qT,QuadraticBezierCurve:$T,QuadraticBezierCurve3:nf,SplineCurve:YT});class rf extends ri{constructor(e=.5,t=1,s=32,a=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:s,phiSegments:a,thetaStart:l,thetaLength:u},s=Math.max(3,s),a=Math.max(1,a);const h=[],f=[],m=[],g=[];let x=e;const S=(t-e)/a,M=new G,E=new Qe;for(let T=0;T<=a;T++){for(let y=0;y<=s;y++){const _=l+y/s*u;M.x=x*Math.cos(_),M.y=x*Math.sin(_),f.push(M.x,M.y,M.z),m.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,g.push(E.x,E.y)}x+=S}for(let T=0;T<a;T++){const y=T*(s+1);for(let _=0;_<s;_++){const R=_+y,L=R,N=R+s+1,W=R+s+2,O=R+1;h.push(L,N,O),h.push(N,W,O)}}this.setIndex(h),this.setAttribute("position",new hn(f,3)),this.setAttribute("normal",new hn(m,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sf extends ri{constructor(e=new nf(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,s=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:s,radialSegments:a,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const h=new G,f=new G,m=new Qe;let g=new G;const x=[],S=[],M=[],E=[];T(),this.setIndex(E),this.setAttribute("position",new hn(x,3)),this.setAttribute("normal",new hn(S,3)),this.setAttribute("uv",new hn(M,2));function T(){for(let L=0;L<t;L++)y(L);y(l===!1?t:0),R(),_()}function y(L){g=e.getPointAt(L/t,g);const N=u.normals[L],W=u.binormals[L];for(let O=0;O<=a;O++){const I=O/a*Math.PI*2,j=Math.sin(I),w=-Math.cos(I);f.x=w*N.x+j*W.x,f.y=w*N.y+j*W.y,f.z=w*N.z+j*W.z,f.normalize(),S.push(f.x,f.y,f.z),h.x=g.x+s*f.x,h.y=g.y+s*f.y,h.z=g.z+s*f.z,x.push(h.x,h.y,h.z)}}function _(){for(let L=1;L<=t;L++)for(let N=1;N<=a;N++){const W=(a+1)*(L-1)+(N-1),O=(a+1)*L+(N-1),I=(a+1)*L+N,j=(a+1)*(L-1)+N;E.push(W,O,j),E.push(O,I,j)}}function R(){for(let L=0;L<=t;L++)for(let N=0;N<=a;N++)m.x=L/t,m.y=N/a,M.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new sf(new KT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ht extends vs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=O_,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class uv extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class dv extends uv{constructor(e,t,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Hd=new zt,Jg=new G,Qg=new G;class ZT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jh,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,s=this.matrix;Jg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jg),Qg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qg),t.updateMatrixWorld(),Hd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class JT extends ZT{constructor(){super(new J_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Oh extends uv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new JT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hv extends DT{constructor(e=10,t=10,s=4473924,a=8947848){s=new vt(s),a=new vt(a);const l=t/2,u=e/t,h=e/2,f=[],m=[];for(let S=0,M=0,E=-h;S<=t;S++,E+=u){f.push(-h,0,E,h,0,E),f.push(E,0,-h,E,0,h);const T=S===l?s:a;T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3,T.toArray(m,M),M+=3}const g=new ri;g.setAttribute("position",new hn(f,3)),g.setAttribute("color",new hn(m,3));const x=new lv({vertexColors:!0,toneMapped:!1});super(g,x),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gh);const cs=[{name:"Ambient",x:-7.4,z:-2.1,accent:1472847,fill:.72,crateColor:13941142},{name:"Bulk",x:-3.7,z:-2.1,accent:1332043,fill:.88,crateColor:13283469},{name:"Cold",x:0,z:-2.1,accent:2056058,fill:.42,crateColor:12243161},{name:"High Value",x:3.7,z:-2.1,accent:13132850,fill:.28,crateColor:14264460},{name:"Frozen",x:7.4,z:-2.1,accent:5007480,fill:.64,crateColor:13161947}],co=[{pos:[13.2,8.8,15.2],target:[-2.2,1.5,-.8]},{pos:[4.2,5.2,8.8],target:[1.6,1.3,-2]},{pos:[-11.4,9.4,11.2],target:[0,1.5,-1.6]},{pos:[.8,10.6,13.6],target:[0,1.9,-1.5]},{pos:[-6.8,7.6,13.8],target:[0,1.5,-.2]}];function QT(r,e){const t=document.createElement("canvas");t.width=256,t.height=72;const s=t.getContext("2d");if(!s)return null;const a=`#${e.toString(16).padStart(6,"0")}`;s.fillStyle="rgba(255, 253, 249, 0.94)",s.strokeStyle="rgba(23, 27, 25, 0.14)",s.lineWidth=3;const l=24;s.beginPath(),s.moveTo(12+l,10),s.lineTo(244-l,10),s.quadraticCurveTo(244,10,244,10+l),s.lineTo(244,62-l),s.quadraticCurveTo(244,62,244-l,62),s.lineTo(12+l,62),s.quadraticCurveTo(12,62,12,62-l),s.lineTo(12,10+l),s.quadraticCurveTo(12,10,12+l,10),s.closePath(),s.fill(),s.stroke(),s.fillStyle=a,s.beginPath(),s.arc(42,36,9,0,Math.PI*2),s.fill(),s.fillStyle="#171b19",s.font='700 24px "Plus Jakarta Sans", "Segoe UI", sans-serif',s.textBaseline="middle",s.textAlign="left",s.fillText(r,64,37);const u=new IT(t);u.anisotropy=4;const h=new av({map:u,transparent:!0,depthWrite:!1}),f=new PT(h);return f.scale.set(2.55,.72,1),{sprite:f,tex:u}}function eb({activeChapter:r=0}){const e=ne.useRef(null),t=ne.useRef(r);return ne.useEffect(()=>{t.current=r},[r]),ne.useEffect(()=>{const s=e.current;if(!s)return;let a,l=0;const u=[];try{a=new rv({canvas:s,antialias:!0,powerPreference:"high-performance"})}catch{return}a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(window.innerWidth,window.innerHeight),a.shadowMap.enabled=!0,a.shadowMap.type=w_,a.toneMapping=b_,a.toneMappingExposure=1.04;const h=new sv;h.background=new vt(15723232),h.fog=new ef(15723232,22,54);const f=new Xn(42,window.innerWidth/window.innerHeight,.1,100);f.position.set(...co[0].pos);const m=new dv(16776696,13945784,1.38);h.add(m);const g=new Oh(16774108,1.32);g.position.set(13,21,12),g.castShadow=!0,g.shadow.mapSize.set(1024,1024),g.shadow.camera.near=2,g.shadow.camera.far=48,g.shadow.camera.left=-16,g.shadow.camera.right=16,g.shadow.camera.top=14,g.shadow.camera.bottom=-14,g.shadow.bias=-5e-4,h.add(g);const x=new Oh(14280931,.45);x.position.set(-14,10,-10),h.add(x);const S=new Mt(new Sa(54,42),new Ht({color:15130836,roughness:.94,metalness:0}));S.rotation.x=-Math.PI/2,S.receiveShadow=!0,h.add(S);const M=new hv(40,26,13287856,14340803);M.position.y=.01,h.add(M);const E=new Ht({color:1332043,roughness:.8});[-.1,5.1].forEach(Z=>{const ve=new Mt(new Ut(19.6,.015,.09),E);ve.position.set(0,.012,Z+1.5),ve.receiveShadow=!0,h.add(ve)});const T=new Ht({color:16184042,roughness:.96}),y=new Mt(new Ut(28,6.2,.35),T);y.position.set(0,3.1,-6.5),y.receiveShadow=!0,h.add(y);const _=new Mt(new Ut(28.2,.22,.46),new Ht({color:3882298,roughness:.7}));_.position.set(0,6.2,-6.5),h.add(_);const R=new Ht({color:3619897,metalness:.32,roughness:.52}),L=new Ht({color:13217934,roughness:.82}),N=new Ht({color:14012097,metalness:.16,roughness:.65}),W=[];cs.forEach((Z,ve)=>{const Y=new Nr;Y.position.set(Z.x,0,Z.z);const de=new Mt(new Ut(2.9,.09,6.3),new Ht({color:16513266,roughness:.9}));de.position.y=.045,de.receiveShadow=!0,Y.add(de);const Se=new Mt(new Ut(2.55,.1,.2),new Ht({color:Z.accent,roughness:.42}));Se.position.set(0,.055,2.98),Y.add(Se),[-1.08,1.08].forEach(Ce=>{[-2.35,0,2.35].forEach(Oe=>{const rt=new Mt(new Ut(.11,4,.11),R);rt.position.set(Ce,2,Oe),rt.castShadow=!0,Y.add(rt)})});const ye=[];for(let Ce=0;Ce<3;Ce+=1){const Oe=.38+Ce*1.2,rt=new Mt(new Ut(2.2,.08,4.95),N);rt.position.y=Oe,rt.castShadow=!0,rt.receiveShadow=!0,Y.add(rt),Ce/3<Z.fill&&[-1.45,0,1.45].forEach((xt,V)=>{if(Z.fill<.45&&Ce===0&&V===2)return;const lt=new Mt(new Ut(1.75,.09,1.2),L);lt.position.set(0,Oe+.085,xt),lt.castShadow=!0,Y.add(lt);const De=.62+(ve+Ce+V)%3*.1,te=(Ce+V)%2===0,Le=new Ht({color:te?Z.accent:Z.crateColor,roughness:.68}),ae=new Mt(new Ut(1.52,De,1.02),Le);ae.position.set((V%2===0?-1:1)*.04,Oe+.13+De/2,xt),ae.castShadow=!0,ae.receiveShadow=!0,Y.add(ae);const D=new Mt(new Ut(1.53,.02,.14),new Ht({color:16051424,roughness:.85}));D.position.set(ae.position.x,Oe+.13+De+.005,xt),Y.add(D),ye.push({mesh:ae,baseY:ae.position.y,tape:D,tapeBaseY:D.position.y})})}W.push(ye);const Re=QT(Z.name,Z.accent);Re&&(Re.sprite.position.set(0,4.75,.4),Y.add(Re.sprite),u.push(Re.tex)),h.add(Y)});const O=new Nr;O.position.set(0,0,2.5);const I=new Ht({color:2962224,roughness:.45,metalness:.25});[-1.48,1.48].forEach(Z=>{const ve=new Mt(new Ut(.18,2.75,.22),I);ve.position.set(Z,1.375,0),ve.castShadow=!0,O.add(ve)});const j=new Mt(new Ut(3.2,.24,.3),new Ht({color:1332043,roughness:.4}));j.position.set(0,2.75,0),j.castShadow=!0,O.add(j),h.add(O);const w=new Mt(new rf(1.5,1.82,48),new Zh({color:13132850,side:bi,transparent:!0,opacity:.45}));w.rotation.x=-Math.PI/2,w.position.set(cs[3].x,.11,cs[3].z),h.add(w);const A=new nf(new G(cs[1].x,3.15,cs[1].z),new G(0,6.1,-2.1),new G(cs[3].x,3.15,cs[3].z)),F=new sf(A,44,.065,12,!1),oe=new Ht({color:1332043,roughness:.4,transparent:!0,opacity:.28});h.add(new Mt(F,oe));const K=new Mt(new Ut(.46,.34,.46),new Ht({color:13132850,roughness:.45}));K.castShadow=!0,h.add(K);const pe=[];for(let Z=0;Z<3;Z+=1){const ve=new Nr,Y=new Mt(new Ut(.95,.22,1.1),new Ht({color:2764845,roughness:.42,metalness:.28}));Y.position.y=.14,Y.castShadow=!0,ve.add(Y);const de=new Mt(new Ut(.86,.12,.96),new Ht({color:16249835,roughness:.55}));de.position.y=.3,ve.add(de);const Se=new Mt(new Ut(.56,.38,.58),new Ht({color:Z%2===0?13283469:1472847,roughness:.72}));Se.position.y=.55,Se.castShadow=!0,ve.add(Se),ve.userData={laneOffset:Z*2.1,speed:.42+Z*.08,laneZ:Z===1?5.2:3.7},h.add(ve),pe.push(ve)}let ce=0,ue=0;const me=Z=>{ce=(Z.clientX/window.innerWidth-.5)*1.15,ue=(Z.clientY/window.innerHeight-.5)*.65};window.addEventListener("pointermove",me,{passive:!0});const B=()=>{a&&(f.aspect=window.innerWidth/window.innerHeight,f.updateProjectionMatrix(),a.setSize(window.innerWidth,window.innerHeight))};window.addEventListener("resize",B);const fe=new G(...co[0].pos),le=new G(...co[0].target),k=Z=>{l=requestAnimationFrame(k);const ve=Z*.001,Y=Math.max(0,Math.min(co.length-1,t.current)),de=co[Y],Se=new G(de.pos[0]+ce,de.pos[1]-ue*.5,de.pos[2]),ye=new G(...de.target);fe.lerp(Se,.05),le.lerp(ye,.06),f.position.copy(fe),f.lookAt(le),pe.forEach(Oe=>{const rt=ve*Oe.userData.speed+Oe.userData.laneOffset;Oe.position.x=Math.sin(rt)*7.6,Oe.position.z=Oe.userData.laneZ,Oe.rotation.y=Math.cos(rt)>=0?Math.PI/2:-Math.PI/2});const Re=ve*.3%1;K.position.copy(A.getPointAt(Re)),K.rotation.y=ve*.9,oe.opacity=Y===3||Y===4?.78:.22;const Ce=1+Math.sin(ve*2.4)*.18;w.scale.set(Ce,Ce,1),w.material.opacity=Y===1?.72:.24,W.forEach((Oe,rt)=>{Oe.forEach((it,xt)=>{const V=Math.sin(ve*1.1+rt*.8+xt*.5)*.008;it.mesh.position.y=it.baseY+V,it.tape.position.y=it.tapeBaseY+V})}),a.render(h,f)};return l=requestAnimationFrame(k),()=>{cancelAnimationFrame(l),window.removeEventListener("pointermove",me),window.removeEventListener("resize",B),u.forEach(Z=>Z.dispose()),a==null||a.dispose()}},[]),d.jsx("canvas",{ref:e,className:"warehouse-3d-canvas","aria-label":"Interactive warehouse floor preview"})}async function $i(r,e={}){const t=await fetch(r,e);if(!t.ok){let s=`Request failed (${t.status})`;try{const l=await t.json();typeof(l==null?void 0:l.detail)=="string"?s=l.detail:Array.isArray(l==null?void 0:l.detail)&&(s=l.detail.map(u=>{var h;return`${((h=u.loc)==null?void 0:h.slice(1).join("."))||"input"}: ${u.msg}`}).join("; "))}catch{const l=await t.text();l&&(s=l)}const a=new Error(s);throw a.status=t.status,a}return t.json()}const Ci={getOverview:()=>$i("/api/overview"),getSampleRecords:()=>$i("/api/sample-records"),predictWarehouse:r=>$i("/api/predict/warehouse",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),simulateRlEpisode:r=>$i("/api/simulate/rl-episode",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),predictDisruption:r=>$i("/api/predict/disruption",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),predictBackorder:r=>$i("/api/predict/backorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)}),getChatStatus:()=>$i("/api/chat/status"),verifyGeminiKey:r=>$i("/api/chat/verify",{method:"POST",headers:r?{"X-Gemini-Api-Key":r}:{}}),chatAssistant:({message:r,history:e,model:t,dashboardContext:s,apiKey:a})=>{const l={"Content-Type":"application/json"};return a&&(l["X-Gemini-Api-Key"]=a),$i("/api/chat",{method:"POST",headers:l,body:JSON.stringify({message:r,history:e,model:t||void 0,dashboard_context:s||void 0})})}},nc=[{id:"ch-hero",num:"01",label:"Warehouse Overview"},{id:"ch-challenge",num:"02",label:"Why Stock Drifts"},{id:"ch-zones",num:"03",label:"Every Zone Covered"},{id:"ch-impact",num:"04",label:"Real-World Savings"},{id:"ch-try",num:"05",label:"Instant Stock Check"}],tb=[{storage_zone:"Ambient",Optimal:230,Understock:130,Overstock:140},{storage_zone:"Bulk",Optimal:240,Understock:120,Overstock:140},{storage_zone:"Cold",Optimal:225,Understock:135,Overstock:140},{storage_zone:"High_Value",Optimal:215,Understock:145,Overstock:140},{storage_zone:"Frozen",Optimal:235,Understock:125,Overstock:140}];function nb({overview:r}){var Z,ve,Y,de,Se,ye,Re,Ce,Oe,rt,it,xt,V,Wt,lt;const[e,t]=ne.useState(0),[s,a]=ne.useState("WH_04"),[l,u]=ne.useState("Ambient"),[h,f]=ne.useState(450),[m,g]=ne.useState(310),[x,S]=ne.useState(!1),[M,E]=ne.useState(null),[T,y]=ne.useState("");ne.useEffect(()=>{const De=nc.map(Le=>document.getElementById(Le.id)).filter(Boolean);if(!De.length)return;const te=new IntersectionObserver(Le=>{Le.forEach(ae=>{if(ae.isIntersecting){const D=Number(ae.target.getAttribute("data-chapter"));Number.isNaN(D)||t(D)}})},{threshold:.42});return De.forEach(Le=>te.observe(Le)),()=>te.disconnect()},[]);const _=(Z=r==null?void 0:r.totals)!=null&&Z.clean_rows?S_(r.totals.clean_rows):"6.47M",R=((ve=r==null?void 0:r.ppt_insights)==null?void 0:ve.non_optimal_pct)??54.22,L=((Y=r==null?void 0:r.ppt_insights)==null?void 0:Y.stockout_events)??957,N=((de=r==null?void 0:r.ppt_insights)==null?void 0:de.stockout_positive_stock)??952,W=((Se=r==null?void 0:r.ppt_insights)==null?void 0:Se.overstock_avg_holding_cost)??1344.57,O=((ye=r==null?void 0:r.ppt_insights)==null?void 0:ye.optimal_avg_holding_cost)??823.54,I=(Re=r==null?void 0:r.rl_metrics)==null?void 0:Re.module_1_inventory_mdp,j=(I==null?void 0:I.dqn_cost_savings_vs_static_wms_pct)??84.8,w=(Ce=I==null?void 0:I.policies)==null?void 0:Ce[0],A=((Oe=I==null?void 0:I.policies)==null?void 0:Oe.find(De=>De.policy==="Traditional_WMS_ReorderRule"))||((rt=I==null?void 0:I.policies)==null?void 0:rt[2]),F=(w==null?void 0:w.fill_rate_pct)??96.1,oe=(w==null?void 0:w.mean_daily_total_cost)??6043,K=(A==null?void 0:A.mean_daily_total_cost)??39759,pe=(w==null?void 0:w.stockout_rate_pct)??6.08,ce=(A==null?void 0:A.stockout_rate_pct)??59.11,ue=((xt=(it=r==null?void 0:r.rl_metrics)==null?void 0:it.module_2_disruption_recovery_bandit)==null?void 0:xt.recovery_days_saved_per_event)??4.93,me=((Wt=(V=r==null?void 0:r.ppt_insights)==null?void 0:V.zone_breakdown)==null?void 0:Wt.length)>0?r.ppt_insights.zone_breakdown:tb,B=async()=>{S(!0),y("");try{const De=await Ci.predictWarehouse({warehouse_id:s,storage_zone:l,product_category:"Electronics",inventory_class:"A",demand_pattern:"Volatile",order_priority:"High",current_stock_level:Number(h),minimum_stock_level:450,maximum_stock_capacity:5e3,reorder_point:800,reorder_quantity:1200,daily_demand:Number(m),previous_day_demand:Number(m),demand_7day_avg:Number(m),demand_30day_avg:Number(m)*.94,forecasted_demand:Number(m)*1.05,incoming_quantity:100,outgoing_quantity:Number(m),supplier_lead_time_days:12,unit_product_cost:85,anomaly_score:.2,equipment_downtime_min:6,rfid_tracking_accuracy:98.2,auto_derive_kpis:!0});E(De)}catch(De){y(De.message||"We couldn't run that check right now. Please try again.")}finally{S(!1)}},fe=De=>{var te;(te=document.getElementById(De))==null||te.scrollIntoView({behavior:"smooth"})},le=nc[e]||nc[0],k=M?Lr((lt=M.inventory_status_full)==null?void 0:lt.prediction):null;return d.jsxs(d.Fragment,{children:[d.jsx(eb,{activeChapter:e}),d.jsx("div",{className:"landing-vignette","aria-hidden":"true"}),d.jsxs("div",{className:"scene-indicator","aria-live":"polite",children:[d.jsx("span",{className:"scene-indicator-num",children:le.num}),d.jsx("span",{children:"/ 05"}),d.jsx("span",{style:{color:"var(--line-strong)"},children:"•"}),d.jsx("span",{children:le.label})]}),d.jsx("aside",{className:"scroll-rail","aria-label":"Section navigation",children:nc.map((De,te)=>d.jsx("button",{type:"button",className:`rail-dot ${e===te?"active":""}`,onClick:()=>fe(De.id),title:De.label,"aria-label":`Jump to ${De.label}`},De.id))}),d.jsxs("main",{className:"scroll-content",children:[d.jsx("section",{className:"chapter align-left",id:"ch-hero","data-chapter":"0",children:d.jsxs("div",{className:"story-card fade-in",children:[d.jsxs("span",{className:"eyebrow",children:[d.jsx(My,{size:13})," Live Warehouse Operations"]}),d.jsxs("h1",{children:["Know what to stock ",d.jsx("em",{children:"before"})," shelves run empty."]}),d.jsx("p",{className:"story-lead",children:"Smart Warehouse gives operations teams a clear, calm view across 10 warehouses and 5 storage zones—flagging shortages early, cutting excess holding costs, and recommending practical next steps every day."}),d.jsxs("div",{className:"kpi-grid",children:[d.jsxs("div",{className:"kpi-box emerald",children:[d.jsxs("span",{className:"kpi-val tabular",children:[j.toFixed(1),"%"]}),d.jsx("span",{className:"kpi-lbl",children:"Lower daily operating cost"})]}),d.jsxs("div",{className:"kpi-box brand",children:[d.jsxs("span",{className:"kpi-val tabular",children:[F.toFixed(1),"%"]}),d.jsx("span",{className:"kpi-lbl",children:"Customer order fill rate"})]}),d.jsxs("div",{className:"kpi-box warm",children:[d.jsx("span",{className:"kpi-val tabular",children:_}),d.jsx("span",{className:"kpi-lbl",children:"Historical records reviewed"})]}),d.jsxs("div",{className:"kpi-box info",children:[d.jsxs("span",{className:"kpi-val tabular",children:[ue.toFixed(1)," days"]}),d.jsx("span",{className:"kpi-lbl",children:"Faster delay recovery"})]})]}),d.jsxs("div",{className:"cta-row",children:[d.jsxs(Sn,{to:"/dashboard",className:"btn btn-primary",children:["Open Operations Hub ",d.jsx($d,{size:16})]}),d.jsxs("button",{type:"button",className:"btn btn-secondary",onClick:()=>fe("ch-challenge"),children:["Take a quick tour ",d.jsx(ly,{size:15})]})]})]})}),d.jsx("section",{className:"chapter align-right",id:"ch-challenge","data-chapter":"1",children:d.jsxs("div",{className:"story-card",children:[d.jsxs("span",{className:"eyebrow warm",children:[d.jsx(v_,{size:13})," The Everyday Challenge"]}),d.jsxs("h2",{children:["Over ",d.jsx("em",{children:"half"})," of warehouse stock drifts out of balance."]}),d.jsx("p",{className:"story-lead",children:"Fixed reorder rules wait until shelves are already low before reacting. When demand jumps or a shipment slips, teams end up scrambling with costly rush orders on one aisle while cash sits idle on another."}),d.jsxs("div",{className:"mini-list",children:[d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Stock currently out of its ideal range"}),d.jsxs("span",{className:"pill understock tabular",children:[R,"%"]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Stockout alerts recorded"}),d.jsxs("span",{className:"pill understock tabular",children:[L.toLocaleString()," events"]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Alerts while stock still sat on shelves"}),d.jsxs("span",{className:"pill warn tabular",children:[N.toLocaleString()," of ",L]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Average holding cost when overstocked"}),d.jsxs("span",{className:"pill overstock tabular",children:[Mn(W)," vs ",Mn(O)]})]})]})]})}),d.jsx("section",{className:"chapter align-left",id:"ch-zones","data-chapter":"2",children:d.jsxs("div",{className:"story-card",children:[d.jsx("span",{className:"eyebrow",children:"Every Storage Zone in One View"}),d.jsxs("h2",{children:["Ten warehouses, five zones, ",d.jsx("em",{children:"one clear picture."})]}),d.jsx("p",{className:"story-lead",children:"Whether you track refrigerated goods, high-value electronics, or fast-moving bulk pallets, every bay is monitored in real time so your team knows which aisles need attention first."}),d.jsx("div",{className:"mini-list",children:me.map(De=>{const te=Number(De.Optimal||0),Le=Number(De.Understock||0),ae=Number(De.Overstock||0),D=Math.max(te+Le+ae,1),C=te/D*100,ee=Le/D*100,xe=ae/D*100;return d.jsxs("div",{className:"zone-card",children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7},children:[d.jsx("strong",{style:{fontSize:13.5},children:Ni(De.storage_zone)}),d.jsxs("span",{className:"tabular",style:{fontSize:12,color:"var(--ink-muted)",fontWeight:600},children:[Math.round(C),"% healthy"]})]}),d.jsxs("div",{className:"bar-track",children:[d.jsx("div",{className:"bar-seg good",style:{width:`${C}%`},title:`Healthy: ${te}`}),d.jsx("div",{className:"bar-seg warn",style:{width:`${xe}%`},title:`Overstock: ${ae}`}),d.jsx("div",{className:"bar-seg danger",style:{width:`${ee}%`},title:`Low stock: ${Le}`})]})]},De.storage_zone)})}),d.jsxs("div",{className:"legend-row",style:{marginTop:12},children:[d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"var(--good)"}})," Healthy"]}),d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"#d4942e"}})," Overstocked"]}),d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"#cf5648"}})," Running low"]})]})]})}),d.jsx("section",{className:"chapter align-right",id:"ch-impact","data-chapter":"3",children:d.jsxs("div",{className:"story-card",children:[d.jsxs("span",{className:"eyebrow",children:[d.jsx(y_,{size:13})," Measurable Impact"]}),d.jsxs("h2",{children:["Fewer emergencies, ",d.jsx("em",{children:"smoother"})," daily operations."]}),d.jsx("p",{className:"story-lead",children:"Compare standard fixed reorder schedules against proactive replenishment that adapts as demand shifts—balancing stockouts, transfer timing, and storage costs automatically."}),d.jsxs("div",{className:"comparison-duo",children:[d.jsxs("div",{className:"compare-card",children:[d.jsx("div",{className:"compare-tag",children:"Standard Reorder Rules"}),d.jsx("div",{className:"compare-big tabular",children:Mn(K)}),d.jsx("div",{className:"compare-sub",children:"Average daily cost"}),d.jsxs("div",{style:{marginTop:12,fontSize:13,color:"var(--danger)",fontWeight:700},className:"tabular",children:[ce.toFixed(1),"% stockout rate"]})]}),d.jsxs("div",{className:"compare-card highlight",children:[d.jsx("div",{className:"compare-tag",children:"Smart Warehouse Plan"}),d.jsx("div",{className:"compare-big tabular",children:Mn(oe)}),d.jsx("div",{className:"compare-sub",children:"Average daily cost"}),d.jsxs("div",{style:{marginTop:12,fontSize:13,color:"#c9f2e1",fontWeight:700},className:"tabular",children:[pe.toFixed(1),"% stockout rate · ",F.toFixed(1),"% fill"]})]})]}),d.jsxs("div",{className:"mini-list",children:[d.jsx("div",{className:"mini-row",children:d.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[d.jsx(ad,{size:16,color:"var(--good)"})," Suggests when to hold, restock, transfer, or rebalance"]})}),d.jsx("div",{className:"mini-row",children:d.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[d.jsx(ad,{size:16,color:"var(--good)"})," Plans backup responses during port or vendor delays"]})}),d.jsx("div",{className:"mini-row",children:d.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:8},children:[d.jsx(ad,{size:16,color:"var(--good)"})," Built-in assistant to answer planning questions anytime"]})})]})]})}),d.jsx("section",{className:"chapter align-center",id:"ch-try","data-chapter":"4",children:d.jsxs("div",{className:"story-card wide",children:[d.jsx("span",{className:"eyebrow",children:"Try It Right Now"}),d.jsxs("h2",{children:["Check any shelf in ",d.jsx("em",{children:"seconds."})]}),d.jsx("p",{className:"story-lead",children:"Pick a warehouse, zone, current stock count, and daily demand to see an instant health check and recommended action—or jump straight into the full Operations Hub."}),d.jsxs("div",{className:"form-grid cols-4",style:{marginBottom:6},children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"quick-wh",children:"Warehouse"}),d.jsxs("select",{id:"quick-wh",value:s,onChange:De=>a(De.target.value),children:[d.jsx("option",{value:"WH_01",children:"Warehouse 1"}),d.jsx("option",{value:"WH_04",children:"Warehouse 4"}),d.jsx("option",{value:"WH_06",children:"Warehouse 6"}),d.jsx("option",{value:"WH_10",children:"Warehouse 10"})]})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"quick-zone",children:"Storage Zone"}),d.jsxs("select",{id:"quick-zone",value:l,onChange:De=>u(De.target.value),children:[d.jsx("option",{value:"Ambient",children:"Ambient"}),d.jsx("option",{value:"Bulk",children:"Bulk"}),d.jsx("option",{value:"Cold",children:"Cold"}),d.jsx("option",{value:"High_Value",children:"High Value"}),d.jsx("option",{value:"Frozen",children:"Frozen"})]})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"quick-stock",children:"Units on Hand"}),d.jsx("input",{id:"quick-stock",type:"number",step:"any",min:"0",max:"50000",value:h,onChange:De=>f(De.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"quick-demand",children:"Daily Demand"}),d.jsx("input",{id:"quick-demand",type:"number",step:"any",min:"1",max:"10000",value:m,onChange:De=>g(De.target.value)})]})]}),d.jsxs("div",{className:"cta-row",children:[d.jsxs("button",{type:"button",id:"quick-predict-btn",className:"btn btn-secondary",onClick:B,disabled:x,children:[d.jsx(g_,{size:15}),x?"Checking…":"Check stock now"]}),d.jsxs(Sn,{to:"/dashboard",className:"btn btn-primary",children:["Open Operations Hub ",d.jsx($d,{size:15})]}),d.jsx(Sn,{to:"/dashboard?tab=chat",className:"btn btn-ghost",children:"Ask the Assistant →"})]}),M&&k&&d.jsxs("div",{className:"quick-result-strip fade-in",children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"},children:[d.jsx("span",{className:`pill ${k.pillClass}`,children:k.label}),d.jsxs("span",{style:{fontSize:13.5,color:"var(--ink-secondary)"},children:[Hr(s)," · ",Ni(l)]})]}),d.jsxs("div",{style:{display:"flex",gap:20,flexWrap:"wrap",fontSize:13.5},children:[d.jsxs("span",{children:["Shortage risk:"," ",d.jsxs("strong",{className:"tabular",children:[(M.stockout_early_warning.stockout_probability*100).toFixed(0),"%"]})]}),d.jsxs("span",{children:["Recommended:"," ",d.jsx("strong",{style:{color:"var(--brand)"},children:Dr(M.rl_recommendation.recommended_action)})," ",d.jsxs("span",{className:"tabular",style:{color:"var(--ink-muted)"},children:["(",M.rl_recommendation.recommended_unit_delta>=0?"+":"",M.rl_recommendation.recommended_unit_delta.toLocaleString()," units)"]})]})]})]}),T&&d.jsx("div",{className:"error-banner",style:{marginTop:14,marginBottom:0},children:T})]})}),d.jsxs("footer",{className:"landing-footer",children:[d.jsxs("div",{children:[d.jsx("strong",{style:{color:"var(--ink)"},children:"Smart Warehouse"})," — Inventory planning & supply operations"]}),d.jsxs("div",{className:"landing-footer-links",children:[d.jsx(Sn,{to:"/dashboard",children:"Stock Check"}),d.jsx(Sn,{to:"/dashboard?tab=sim",children:"30-Day Outlook"}),d.jsx(Sn,{to:"/dashboard?tab=disruption",children:"Supply Delays"}),d.jsx(Sn,{to:"/dashboard?tab=backorder",children:"Shortage Watch"}),d.jsx(Sn,{to:"/dashboard?tab=benchmarks",children:"Operations Report"}),d.jsx(Sn,{to:"/dashboard?tab=chat",children:"Assistant"})]})]})]})]})}function ib({stockPct:r=13,status:e="Optimal",warehouseId:t="WH_04",storageZone:s="Ambient"}){const a=ne.useRef(null),l=ne.useRef({stockPct:r,status:e}),u=Lr(e);return ne.useEffect(()=>{l.current={stockPct:r,status:e}},[r,e]),ne.useEffect(()=>{const h=a.current;if(!h)return;let f,m=0;try{f=new rv({canvas:h,antialias:!0,alpha:!0})}catch{return}f.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const g=new sv,x=new Xn(38,3.6,.1,80);x.position.set(5.4,3.5,6.1),x.lookAt(0,.9,0),g.add(new dv(16776696,13945784,1.4));const S=new Oh(16774108,1.1);S.position.set(6,10,5),g.add(S);const M=new Mt(new Sa(18,10),new Ht({color:15130836,roughness:.95}));M.rotation.x=-Math.PI/2,g.add(M),g.add(new hv(16,12,13287856,14472647));const E=new Ht({color:3619897,roughness:.55}),T=new Ht({color:1472847,roughness:.52}),y=new Mt(new Ut(1.42,1.9,.98),T);[-2.4,0,2.4].forEach((O,I)=>{const j=new Mt(new Ut(1.82,.11,1.32),E);if(j.position.set(O,.055,0),g.add(j),I===1)y.position.set(O,1.05,0),g.add(y);else{const w=new Mt(new Ut(1.38,1.28,.96),new Ht({color:I===0?13283469:13880253,roughness:.78}));w.position.set(O,.75,0),g.add(w)}});const _=new Nr,R=new Mt(new Ut(.76,.18,.88),new Ht({color:2764845,roughness:.45}));R.position.y=.11,_.add(R);const L=new Mt(new Ut(.56,.24,.56),new Ht({color:1332043,roughness:.48}));L.position.y=.32,_.add(L),_.position.set(-2,0,1.55),g.add(_);const N=()=>{const O=h.parentElement,I=(O==null?void 0:O.clientWidth)||500,j=(O==null?void 0:O.clientHeight)||184;f.setSize(I,j,!1),x.aspect=I/Math.max(j,1),x.updateProjectionMatrix()};N(),window.addEventListener("resize",N);const W=O=>{m=requestAnimationFrame(W);const I=O*.001,j=l.current,w=Lr(j.status),A=Math.max(.08,Math.min(1.12,(j.stockPct||20)/100));y.scale.y+=(A-y.scale.y)*.12,y.position.y=.11+.95*y.scale.y,T.color.setHex(w.hex);const F=j.status==="Understock"?1.45:.72;_.position.x=Math.sin(I*F)*2.4,x.position.x=5.4+Math.sin(I*.25)*.45,x.lookAt(0,.9,0),f.render(g,x)};return m=requestAnimationFrame(W),()=>{cancelAnimationFrame(m),window.removeEventListener("resize",N),f==null||f.dispose()}},[]),d.jsxs("div",{className:"mini-twin-wrap",children:[d.jsx("canvas",{ref:a,className:"mini-twin-canvas","aria-label":"Live shelf capacity preview"}),d.jsxs("div",{className:"mini-twin-caption",children:[d.jsx("span",{className:"mini-twin-dot",style:{background:u.cssColor}}),d.jsxs("span",{children:[Hr(t)," · ",Ni(s)," · ",u.shortLabel," (",Number(r).toFixed(0),"% full)"]})]})]})}function rb({options:r,samples:e,selectedSampleIdx:t,onSelectSample:s,form:a,onFieldChange:l,onToggleChange:u,onSubmit:h,loading:f,error:m,result:g}){var I,j;const[x,S]=ne.useState(!1),M=t!==""?e[Number(t)]:null,E=(I=g==null?void 0:g.inventory_status_full)==null?void 0:I.prediction,T=Lr(E),y=g==null?void 0:g.stockout_early_warning,_=g==null?void 0:g.rl_recommendation,R=g==null?void 0:g.engineered_snapshot,L=_!=null&&_.q_values?Object.entries(_.q_values).sort((w,A)=>A[1]-w[1]):[],N=L.length?Math.min(...L.map(([,w])=>w)):0,W=L.length?Math.max(...L.map(([,w])=>w)):1,O=Math.max(W-N,1);return d.jsxs("div",{className:"dash-grid",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:14},children:d.jsxs("div",{children:[d.jsx("h2",{children:"Shelf Details"}),d.jsx("p",{className:"panel-sub",children:"Update stock and demand figures to check health."})]})}),d.jsxs("div",{className:"field full",style:{marginBottom:10},children:[d.jsx("label",{htmlFor:"sample-select",children:"Load an example warehouse record"}),d.jsxs("select",{id:"sample-select",value:t,onChange:w=>s(w.target.value),children:[d.jsx("option",{value:"",children:"Custom entry"}),e.map((w,A)=>d.jsx("option",{value:String(A),children:Ty(w,A)},A))]})]}),M&&d.jsx("div",{className:"notice-banner",style:{fontSize:12.5,padding:"10px 12px"},children:d.jsxs("span",{children:[d.jsx("strong",{children:"Recorded outcome:"})," ",Lr(M.actual_inventory_status).label," ·"," ",M.actual_daily_demand," units/day · Typical step:"," ",Dr(M.actual_optimization_action)]})}),d.jsxs("form",{onSubmit:w=>{w.preventDefault(),h()},children:[d.jsx("div",{className:"form-section-title",children:"Location & Item"}),d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_id",children:"Warehouse"}),d.jsx("select",{id:"wh_id",value:a.warehouse_id,onChange:w=>l("warehouse_id",w.target.value),children:((r==null?void 0:r.warehouse_id)||["WH_01","WH_04"]).map(w=>d.jsx("option",{value:w,children:Hr(w)},w))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_zone",children:"Storage Zone"}),d.jsx("select",{id:"wh_zone",value:a.storage_zone,onChange:w=>l("storage_zone",w.target.value),children:((r==null?void 0:r.storage_zone)||["Ambient","Bulk","Cold","High_Value","Frozen"]).map(w=>d.jsx("option",{value:w,children:Ni(w)},w))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_cat",children:"Product Category"}),d.jsx("select",{id:"wh_cat",value:a.product_category,onChange:w=>l("product_category",w.target.value),children:((r==null?void 0:r.product_category)||["Electronics"]).map(w=>d.jsx("option",{value:w,children:Ni(w)},w))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_cls",children:"Priority Tier"}),d.jsxs("select",{id:"wh_cls",value:a.inventory_class,onChange:w=>l("inventory_class",w.target.value),children:[d.jsx("option",{value:"A",children:"Tier A (High value)"}),d.jsx("option",{value:"B",children:"Tier B (Standard)"}),d.jsx("option",{value:"C",children:"Tier C (Everyday)"})]})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_pat",children:"Demand Pattern"}),d.jsx("select",{id:"wh_pat",value:a.demand_pattern,onChange:w=>l("demand_pattern",w.target.value),children:((r==null?void 0:r.demand_pattern)||["Volatile","Stable"]).map(w=>d.jsx("option",{value:w,children:w},w))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_prio",children:"Order Urgency"}),d.jsx("select",{id:"wh_prio",value:a.order_priority,onChange:w=>l("order_priority",w.target.value),children:((r==null?void 0:r.order_priority)||["Low","Medium","High","Urgent"]).map(w=>d.jsx("option",{value:w,children:w},w))})]})]}),d.jsx("div",{className:"form-section-title",children:"Stock & Thresholds"}),d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"cur_stock",children:"Current Stock"}),d.jsx("input",{id:"cur_stock",type:"number",step:"any",min:"0",max:"50000",required:!0,value:a.current_stock_level,onChange:w=>l("current_stock_level",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"max_cap",children:"Shelf Capacity"}),d.jsx("input",{id:"max_cap",type:"number",step:"any",min:"100",max:"50000",required:!0,value:a.maximum_stock_capacity,onChange:w=>l("maximum_stock_capacity",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"min_stock",children:"Minimum Safety Level"}),d.jsx("input",{id:"min_stock",type:"number",step:"any",min:"0",max:"20000",required:!0,value:a.minimum_stock_level,onChange:w=>l("minimum_stock_level",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"reord_pt",children:"Reorder Point"}),d.jsx("input",{id:"reord_pt",type:"number",step:"any",min:"0",max:"20000",required:!0,value:a.reorder_point,onChange:w=>l("reorder_point",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"reord_qty",children:"Standard Order Size"}),d.jsx("input",{id:"reord_qty",type:"number",step:"any",min:"0",max:"25000",required:!0,value:a.reorder_quantity,onChange:w=>l("reorder_quantity",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"unit_cost",children:"Unit Cost ($)"}),d.jsx("input",{id:"unit_cost",type:"number",step:"any",min:"0.5",value:a.unit_product_cost,onChange:w=>l("unit_product_cost",w.target.value)})]})]}),d.jsx("div",{className:"form-section-title",children:"Demand & Deliveries"}),d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"daily_dem",children:"Daily Demand (units)"}),d.jsx("input",{id:"daily_dem",type:"number",step:"any",min:"1",max:"10000",required:!0,value:a.daily_demand,onChange:w=>l("daily_demand",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"lead_days",children:"Supplier Lead Time (days)"}),d.jsx("input",{id:"lead_days",type:"number",step:"any",min:"0.5",max:"60",value:a.supplier_lead_time_days,onChange:w=>l("supplier_lead_time_days",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"in_qty",children:"Incoming Shipments"}),d.jsx("input",{id:"in_qty",type:"number",step:"any",min:"0",value:a.incoming_quantity,onChange:w=>l("incoming_quantity",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"out_qty",children:"Outgoing Orders"}),d.jsx("input",{id:"out_qty",type:"number",step:"any",min:"0",value:a.outgoing_quantity,onChange:w=>l("outgoing_quantity",w.target.value)})]})]}),d.jsxs("button",{type:"button",className:"accordion-btn",onClick:()=>S(w=>!w),"aria-expanded":x,children:[d.jsx("span",{children:"More operational details (averages, floor metrics & seasonality)"}),x?d.jsx(py,{size:16}):d.jsx(fy,{size:16})]}),x&&d.jsxs("div",{className:"fade-in",style:{marginBottom:12},children:[d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"prev_dem",children:"Previous Day Demand"}),d.jsx("input",{id:"prev_dem",type:"number",step:"any",min:"0",value:a.previous_day_demand,onChange:w=>l("previous_day_demand",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dem_7",children:"7-Day Average Demand"}),d.jsx("input",{id:"dem_7",type:"number",step:"any",min:"0",value:a.demand_7day_avg,onChange:w=>l("demand_7day_avg",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dem_30",children:"30-Day Average Demand"}),d.jsx("input",{id:"dem_30",type:"number",step:"any",min:"0",value:a.demand_30day_avg,onChange:w=>l("demand_30day_avg",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"f_dem",children:"Planned Demand Estimate"}),d.jsx("input",{id:"f_dem",type:"number",step:"any",min:"0",value:a.forecasted_demand,onChange:w=>l("forecasted_demand",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"anom_score",children:"Disruption Alert (0–1)"}),d.jsx("input",{id:"anom_score",type:"number",step:"any",min:"0",max:"1",value:a.anomaly_score,onChange:w=>l("anomaly_score",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"downtime",children:"Equipment Downtime (min)"}),d.jsx("input",{id:"downtime",type:"number",step:"any",min:"0",max:"240",value:a.equipment_downtime_min,onChange:w=>l("equipment_downtime_min",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"rfid_acc",children:"Scan Accuracy (%)"}),d.jsx("input",{id:"rfid_acc",type:"number",step:"any",min:"0",max:"100",value:a.rfid_tracking_accuracy,onChange:w=>l("rfid_tracking_accuracy",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"wh_month",children:"Month (1–12)"}),d.jsx("input",{id:"wh_month",type:"number",step:"1",min:"1",max:"12",value:a.month,onChange:w=>l("month",w.target.value)})]})]}),d.jsxs("label",{className:"toggle-row",style:{marginTop:12},children:[d.jsxs("span",{children:["Auto-estimate shelf & cost figures",d.jsx("small",{children:"Recommended unless you have exact floor readings"})]}),d.jsx("input",{id:"auto_derive_kpis",className:"switch-input",type:"checkbox",checked:a.auto_derive_kpis,onChange:w=>u("auto_derive_kpis",w.target.checked)})]}),!a.auto_derive_kpis&&d.jsxs("div",{className:"form-grid",style:{marginTop:10},children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"shelf_occ",children:"Shelf Space Used (%)"}),d.jsx("input",{id:"shelf_occ",type:"number",step:"any",min:"0",max:"100",value:a.shelf_occupancy_pct,onChange:w=>l("shelf_occupancy_pct",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"stor_util",children:"Storage Used (%)"}),d.jsx("input",{id:"stor_util",type:"number",step:"any",min:"0",max:"100",value:a.storage_utilization_pct,onChange:w=>l("storage_utilization_pct",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"hold_cost",children:"Holding Cost ($)"}),d.jsx("input",{id:"hold_cost",type:"number",step:"any",min:"0",value:a.inventory_holding_cost,onChange:w=>l("inventory_holding_cost",w.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"turn_ratio",children:"Stock Turnover Rate"}),d.jsx("input",{id:"turn_ratio",type:"number",step:"any",min:"0",max:"12",value:a.inventory_turnover_ratio,onChange:w=>l("inventory_turnover_ratio",w.target.value)})]})]})]}),d.jsxs("label",{className:"toggle-row",style:{marginBottom:14},children:[d.jsxs("span",{children:["Include active supply delay",d.jsx("small",{children:"Test how recommendations shift under disruption"})]}),d.jsx("input",{id:"disruption_active",className:"switch-input",type:"checkbox",checked:a.disruption_active,onChange:w=>u("disruption_active",w.target.checked)})]}),m&&d.jsx("div",{className:"error-banner",children:m}),d.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",padding:"12px 18px"},disabled:f,children:f?"Checking stock health…":"Check Stock Health"})]})]}),d.jsxs("div",{className:"dash-stack",children:[d.jsxs("div",{className:"panel-card",children:[d.jsxs("div",{className:"panel-head",children:[d.jsxs("div",{children:[d.jsx("h2",{children:"Live Shelf Assessment"}),d.jsx("p",{className:"panel-sub",children:"Clear status summary and practical replenishment guidance."})]}),g&&d.jsx("span",{className:`pill ${T.pillClass}`,children:T.shortLabel})]}),d.jsx(ib,{stockPct:(R==null?void 0:R.stock_to_max_pct)??13,status:E||"Optimal",warehouseId:a.warehouse_id,storageZone:a.storage_zone}),d.jsxs("div",{className:`result-banner ${g?T.tone:""}`,children:[d.jsxs("div",{children:[d.jsx("div",{className:"result-kicker",children:"Current Stock Status"}),d.jsx("div",{className:`result-status ${g?T.tone:""}`,children:g?T.label:"Waiting for check…"}),g&&d.jsx("p",{className:"result-summary",children:Ay(g,a)})]}),_&&d.jsxs("div",{style:{textAlign:"right"},children:[d.jsx("div",{className:"result-kicker",children:"Next Step"}),d.jsx("div",{style:{fontSize:16,fontWeight:700,color:"var(--brand)"},children:Dr(_.recommended_action)}),d.jsxs("div",{className:"tabular",style:{fontSize:13,color:"var(--ink-muted)",fontWeight:600},children:[_.recommended_unit_delta>=0?"+":"",_.recommended_unit_delta.toLocaleString()," units"]})]})]}),d.jsxs("div",{className:"cards-row",style:{marginBottom:0},children:[d.jsxs("div",{className:`metric-tile ${y!=null&&y.risk_alert?"danger":"good"}`,children:[d.jsx("span",{className:"tile-label",children:"Shortage Risk"}),d.jsx("strong",{className:"tile-value tabular",children:y?`${(y.stockout_probability*100).toFixed(1)}%`:"—"}),d.jsx("span",{className:"tile-note",children:y?y.risk_alert?"Attention recommended":"Within safe limits":"Pending"})]}),d.jsxs("div",{className:"metric-tile",children:[d.jsx("span",{className:"tile-label",children:"Expected Daily Demand"}),d.jsx("strong",{className:"tile-value tabular",children:g?`${Math.round(g.predicted_daily_demand).toLocaleString()}`:"—"}),d.jsx("span",{className:"tile-note",children:"units / day"})]}),d.jsxs("div",{className:"metric-tile brand",children:[d.jsx("span",{className:"tile-label",children:"Days of Stock Left"}),d.jsx("strong",{className:"tile-value tabular",children:R?`${R.days_of_supply} days`:"—"}),d.jsx("span",{className:"tile-note",children:R?`${R.stock_to_max_pct}% of capacity used`:"Pending"})]})]})]}),g&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:14},children:d.jsxs("div",{children:[d.jsx("h3",{children:"Recommended Options, Ranked"}),d.jsx("p",{className:"panel-sub",children:"Based on balancing order fulfillment and daily holding costs."})]})}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:L.map(([w,A],F)=>{const oe=L.length>1?Math.round(18+(A-N)/O*82):100,K=F===0;return d.jsxs("div",{className:"zone-card",style:{borderColor:K?"var(--brand-border)":"var(--line)",background:K?"rgba(20, 83, 75, 0.04)":"var(--bg-white)"},children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,marginBottom:6},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[K&&d.jsx(yy,{size:14,fill:"#14534b",color:"#14534b"}),d.jsx("strong",{style:{fontSize:13.5},children:Dr(w)}),K&&d.jsx("span",{className:"pill brand",children:"Best Fit"})]}),d.jsxs("span",{className:"tabular",style:{fontSize:12,fontWeight:700,color:"var(--ink-muted)"},children:[oe,"% fit"]})]}),d.jsx("div",{className:"bar-track",style:{height:6,marginBottom:6},children:d.jsx("div",{className:`bar-fill ${K?"good":""}`,style:{width:`${oe}%`,background:K?void 0:"rgba(23, 27, 25, 0.2)"}})}),d.jsx("div",{style:{fontSize:12,color:"var(--ink-muted)"},children:wy(w)})]},w)})})]}),d.jsxs("div",{className:"two-col-sub",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("h3",{style:{marginBottom:12},children:"Status Confidence"}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:Object.entries(g.inventory_status_full.probabilities).map(([w,A])=>{const F=Lr(w);return d.jsxs("div",{style:{marginBottom:8},children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:5},children:[d.jsx("span",{style:{fontWeight:600},children:F.label}),d.jsxs("span",{className:"tabular",style:{color:"var(--ink-muted)",fontWeight:700},children:[(A*100).toFixed(1),"%"]})]}),d.jsx("div",{className:"bar-track",children:d.jsx("div",{className:`bar-fill ${F.tone}`,style:{width:`${Math.max(A*100,1.5)}%`}})})]},w)})})]}),d.jsxs("div",{className:"panel-card",children:[d.jsx("h3",{style:{marginBottom:12},children:"At a Glance"}),d.jsx("table",{className:"data-table",children:d.jsxs("tbody",{children:[d.jsxs("tr",{children:[d.jsx("td",{children:"Shelf Space Used"}),d.jsx("td",{className:"tabular",style:{textAlign:"right"},children:d.jsxs("strong",{children:[R.stock_to_max_pct,"%"]})})]}),d.jsxs("tr",{children:[d.jsx("td",{children:"Stock vs Reorder Level"}),d.jsx("td",{className:"tabular",style:{textAlign:"right"},children:d.jsxs("strong",{children:[R.stock_to_reorder_ratio,"×"]})})]}),d.jsxs("tr",{children:[d.jsx("td",{children:"Lead-Time Coverage"}),d.jsx("td",{className:"tabular",style:{textAlign:"right"},children:d.jsxs("strong",{children:[R.lead_time_coverage,"×"]})})]}),d.jsxs("tr",{children:[d.jsx("td",{children:"Daily Net Flow"}),d.jsx("td",{className:"tabular",style:{textAlign:"right"},children:d.jsxs("strong",{children:[R.net_stock_flow>=0?"+":"",R.net_stock_flow," units"]})})]}),d.jsxs("tr",{children:[d.jsx("td",{children:"Est. Holding Cost"}),d.jsx("td",{className:"tabular",style:{textAlign:"right"},children:d.jsx("strong",{children:Mn(R.estimated_holding_cost)})})]})]})})]})]}),((j=g.key_drivers)==null?void 0:j.length)>0&&d.jsxs("div",{className:"panel-card",children:[d.jsx("h3",{style:{marginBottom:12},children:"Why This Recommendation"}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:g.key_drivers.map(w=>d.jsxs("div",{className:"mini-row",style:{background:"var(--bg-page)"},children:[d.jsxs("div",{children:[d.jsx("strong",{style:{fontSize:13},children:by(w.feature)}),d.jsx("span",{style:{display:"block",fontSize:12,color:"var(--ink-muted)"},children:w.context})]}),d.jsx("span",{className:"pill brand tabular",children:w.value})]},w.feature))})]})]})]})]})}function sb({onRunSimulation:r,loading:e,error:t,simResult:s,warehouseId:a,storageZone:l}){const[u,h]=ne.useState(null),f=s==null?void 0:s.dqn_rl,m=s==null?void 0:s.static_wms,g=()=>{if(!f||!m)return null;const M=860,E=270,T=56,y=24,_=30,R=36,L=[...f.trajectory.map(A=>A.stock),...m.trajectory.map(A=>A.stock),100],N=Math.max(...L)*1.08,W=A=>T+A/29*(M-T-y),O=A=>E-R-A/N*(E-_-R),I=f.trajectory.map((A,F)=>`${W(F).toFixed(1)},${O(A.stock).toFixed(1)}`).join(" "),j=m.trajectory.map((A,F)=>`${W(F).toFixed(1)},${O(A.stock).toFixed(1)}`).join(" "),w=`M ${W(0).toFixed(1)},${E-R} L ${f.trajectory.map((A,F)=>`${W(F).toFixed(1)},${O(A.stock).toFixed(1)}`).join(" L ")} L ${W(29).toFixed(1)},${E-R} Z`;return d.jsxs("svg",{viewBox:`0 0 ${M} ${E}`,style:{width:"100%",height:"auto",display:"block"},onMouseLeave:()=>h(null),children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"smartFillGrad",x1:"0",y1:"0",x2:"0",y2:"1",children:[d.jsx("stop",{offset:"0%",stopColor:"#14534b",stopOpacity:"0.18"}),d.jsx("stop",{offset:"100%",stopColor:"#14534b",stopOpacity:"0.01"})]})}),[0,.25,.5,.75,1].map(A=>{const F=_+(1-A)*(E-_-R),oe=Math.round(A*N);return d.jsxs("g",{children:[d.jsx("line",{x1:T,y1:F,x2:M-y,y2:F,stroke:"#ebe6db",strokeDasharray:"3 4"}),d.jsx("text",{x:T-10,y:F+4,textAnchor:"end",fontSize:"11",fill:"#6c7570",children:oe.toLocaleString()})]},A)}),d.jsx("path",{d:w,fill:"url(#smartFillGrad)"}),d.jsx("polyline",{fill:"none",stroke:"#c86432",strokeWidth:"2.2",strokeDasharray:"6 5",strokeLinecap:"round",points:j}),d.jsx("polyline",{fill:"none",stroke:"#14534b",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",points:I}),u!==null&&d.jsx("line",{x1:W(u),y1:_,x2:W(u),y2:E-R,stroke:"rgba(20, 83, 75, 0.28)",strokeWidth:"1.5"}),f.trajectory.map((A,F)=>d.jsxs("g",{children:[d.jsx("circle",{cx:W(F),cy:O(A.stock),r:u===F?6:3.4,fill:A.stockout?"#b83b2e":"#14534b",stroke:"#ffffff",strokeWidth:"1.6",style:{transition:"r 0.14s ease"}}),d.jsx("rect",{x:W(F)-12,y:_,width:"24",height:E-_-R,fill:"transparent",onMouseEnter:()=>h(F),style:{cursor:"crosshair"}})]},A.day)),[1,5,10,15,20,25,30].map(A=>d.jsxs("text",{x:W(A-1),y:E-12,textAnchor:"middle",fontSize:"11",fill:"#6c7570",children:["Day ",A]},A)),d.jsx("text",{x:T,y:16,fontSize:"12.5",fontWeight:"700",fill:"#171b19",children:"Projected Stock Level (units)"}),d.jsxs("g",{transform:`translate(${M-310}, 6)`,children:[d.jsx("rect",{width:"14",height:"4",rx:"2",y:"5",fill:"#14534b"}),d.jsx("text",{x:"20",y:"11",fontSize:"11.5",fontWeight:"600",fill:"#171b19",children:"Smart Plan"}),d.jsx("rect",{x:"115",width:"14",height:"4",rx:"2",y:"5",fill:"#c86432"}),d.jsx("text",{x:"135",y:"11",fontSize:"11.5",fontWeight:"600",fill:"#171b19",children:"Standard Reorder Rules"})]})]})},x=u!==null&&f?f.trajectory[u]:null,S=u!==null&&m?m.trajectory[u]:null;return d.jsxs("div",{className:"dash-stack",children:[d.jsxs("div",{className:"panel-card",children:[d.jsxs("div",{className:"panel-head",children:[d.jsxs("div",{children:[d.jsx("h2",{children:"30-Day Inventory Outlook"}),d.jsxs("p",{className:"panel-sub",children:["See how our smart replenishment plan compares to fixed reorder rules for"," ",d.jsxs("strong",{children:[Hr(a)," · ",Ni(l)]})," ","using your Stock Check inputs."]})]}),d.jsxs("button",{type:"button",className:"btn btn-primary",onClick:r,disabled:e,children:[d.jsx(g_,{size:14}),e?"Projecting 30 days…":s?"Re-run Forecast":"Run 30-Day Forecast"]})]}),t&&d.jsx("div",{className:"error-banner",children:t}),d.jsxs("div",{className:"cards-row",children:[d.jsxs("div",{className:"metric-tile",children:[d.jsx("span",{className:"tile-label",children:"30-Day Operating Cost"}),d.jsx("strong",{className:"tile-value tabular",children:s?Mn(f.total_30d_cost):"—"}),d.jsx("span",{className:"tile-note tabular",children:s?`vs ${Mn(m.total_30d_cost)} with standard rules`:"Run forecast to compare"})]}),d.jsxs("div",{className:`metric-tile ${(s==null?void 0:s.cost_savings_pct)>=0?"good":"warn"}`,children:[d.jsx("span",{className:"tile-label",children:"Estimated Cost Savings"}),d.jsx("strong",{className:"tile-value tabular",children:s?`${s.cost_savings_pct>=0?"+":""}${s.cost_savings_pct}%`:"—"}),d.jsx("span",{className:"tile-note",children:s?`${Mn(Math.max(0,m.total_30d_cost-f.total_30d_cost))} saved over 30 days`:"Compared against fixed rules"})]}),d.jsxs("div",{className:"metric-tile brand",children:[d.jsx("span",{className:"tile-label",children:"Shortage Days"}),d.jsx("strong",{className:"tile-value tabular",children:s?`${f.stockout_days} days`:"—"}),d.jsx("span",{className:"tile-note tabular",children:s?`vs ${m.stockout_days} days with standard rules`:"Days below customer demand"})]})]}),d.jsx("div",{className:"chart-box",children:s?d.jsxs(d.Fragment,{children:[x&&S&&d.jsxs("div",{className:"chart-tooltip tabular",children:[d.jsxs("div",{style:{fontWeight:700,marginBottom:4},children:["Day ",x.day]}),d.jsxs("div",{children:["Smart Plan: ",x.stock.toLocaleString()," units (",Mn(x.daily_cost),")"]}),d.jsxs("div",{children:["Standard: ",S.stock.toLocaleString()," units (",Mn(S.daily_cost),")"]}),d.jsxs("div",{style:{opacity:.8,marginTop:3},children:["Action: ",Dr(x.action)]})]}),g()]}):d.jsxs("div",{style:{textAlign:"center",padding:"64px 20px"},children:[d.jsx("strong",{style:{display:"block",fontSize:15,marginBottom:6},children:"No forecast run yet"}),d.jsxs("p",{style:{margin:"0 auto 18px",maxWidth:420,fontSize:13.5,color:"var(--ink-muted)"},children:["Click ",d.jsx("strong",{children:"Run 30-Day Forecast"})," above to generate a day-by-day view of stock levels, shortage risk, and suggested replenishment moves."]}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:r,disabled:e,children:"Generate outlook now"})]})})]}),f&&d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:12},children:d.jsxs("div",{children:[d.jsx("h3",{children:"Day-by-Day Action Plan"}),d.jsx("p",{className:"panel-sub",children:"Hover over the chart above or scan each day’s suggested move below."})]})}),d.jsx("div",{style:{overflowX:"auto",maxHeight:340,overflowY:"auto"},children:d.jsxs("table",{className:"data-table",children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Day"}),d.jsx("th",{children:"Ending Stock"}),d.jsx("th",{children:"Daily Demand"}),d.jsx("th",{children:"Suggested Action"}),d.jsx("th",{children:"Smart Plan Cost"}),d.jsx("th",{children:"Standard Cost"})]})}),d.jsx("tbody",{children:f.trajectory.map((M,E)=>{var T;return d.jsxs("tr",{children:[d.jsx("td",{className:"tabular",children:d.jsxs("strong",{children:["Day ",M.day]})}),d.jsx("td",{className:"tabular",children:M.stock.toLocaleString()}),d.jsx("td",{className:"tabular",children:M.demand.toLocaleString()}),d.jsx("td",{children:d.jsx("span",{className:`pill ${M.stockout?"understock":"brand"}`,children:Dr(M.action)})}),d.jsx("td",{className:"tabular",children:Mn(M.daily_cost)}),d.jsx("td",{className:"tabular",style:{color:"var(--ink-muted)"},children:((T=m.trajectory[E])==null?void 0:T.daily_cost)!==void 0?Mn(m.trajectory[E].daily_cost):"—"})]},M.day)})})]})})]})]})}function ab({options:r,form:e,onFieldChange:t,onToggleBackup:s,onSubmit:a,loading:l,error:u,result:h}){return d.jsxs("div",{className:"dash-grid",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:12},children:d.jsxs("div",{children:[d.jsx("h2",{children:"Delay Scenario"}),d.jsx("p",{className:"panel-sub",children:"Describe the disruption to compare practical recovery options."})]})}),d.jsxs("form",{onSubmit:f=>{f.preventDefault(),a()},children:[d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field full",children:[d.jsx("label",{htmlFor:"dis_type",children:"Type of Disruption"}),d.jsx("select",{id:"dis_type",value:e.disruption_type,onChange:f=>t("disruption_type",f.target.value),children:((r==null?void 0:r.disruption_type)||["Port Congestion"]).map(f=>d.jsx("option",{value:f,children:f},f))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_ind",children:"Industry"}),d.jsx("select",{id:"dis_ind",value:e.industry,onChange:f=>t("industry",f.target.value),children:((r==null?void 0:r.industry)||["Electronics"]).map(f=>d.jsx("option",{value:f,children:f},f))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_reg",children:"Supplier Region"}),d.jsx("select",{id:"dis_reg",value:e.supplier_region,onChange:f=>t("supplier_region",f.target.value),children:((r==null?void 0:r.supplier_region)||["Asia-Pacific"]).map(f=>d.jsx("option",{value:f,children:f},f))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_size",children:"Supplier Size"}),d.jsx("select",{id:"dis_size",value:e.supplier_size,onChange:f=>t("supplier_size",f.target.value),children:((r==null?void 0:r.supplier_size)||["Medium"]).map(f=>d.jsx("option",{value:f,children:f},f))})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_tier",children:"Supplier Tier (1–4)"}),d.jsx("input",{id:"dis_tier",type:"number",step:"1",min:"1",max:"4",value:e.supplier_tier,onChange:f=>t("supplier_tier",f.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_sev",children:"Severity Level (1–5)"}),d.jsx("input",{id:"dis_sev",type:"number",step:"1",min:"1",max:"5",value:e.disruption_severity,onChange:f=>t("disruption_severity",f.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"dis_imp",children:"Production Impact (%)"}),d.jsx("input",{id:"dis_imp",type:"number",step:"any",min:"0",max:"100",value:e.production_impact_pct,onChange:f=>t("production_impact_pct",f.target.value)})]}),d.jsxs("div",{className:"field full",children:[d.jsx("label",{htmlFor:"dis_resp",children:"Time Before Action Begins (days)"}),d.jsx("input",{id:"dis_resp",type:"number",step:"1",min:"0",max:"60",value:e.response_time_days,onChange:f=>t("response_time_days",f.target.value)})]})]}),d.jsxs("label",{className:"toggle-row",style:{marginTop:14,marginBottom:14},children:[d.jsxs("span",{children:["Backup supplier available",d.jsx("small",{children:"Unlocks faster alternative sourcing plans"})]}),d.jsx("input",{id:"dis_backup",className:"switch-input",type:"checkbox",checked:e.has_backup_supplier,onChange:f=>s(f.target.checked)})]}),u&&d.jsx("div",{className:"error-banner",children:u}),d.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",padding:"12px 18px"},disabled:l,children:l?"Comparing plans…":"Compare Response Plans"})]})]}),d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",children:d.jsxs("div",{children:[d.jsx("h2",{children:"Recovery Plan Comparison"}),d.jsx("p",{className:"panel-sub",children:"Estimated time to return to normal operations under each response."})]})}),d.jsxs("div",{className:"result-banner good",children:[d.jsxs("div",{children:[d.jsx("div",{className:"result-kicker",children:"Recommended Response"}),d.jsx("div",{className:"result-status good",children:(h==null?void 0:h.rl_recommended_strategy)||"—"}),h&&d.jsxs("p",{className:"result-summary",children:["Based on your severity level and supplier setup, ",d.jsx("strong",{children:h.rl_recommended_strategy})," offers the strongest balance of speed and stability."]})]}),d.jsxs("div",{style:{textAlign:"right"},children:[d.jsx("div",{className:"result-kicker",children:"Fastest Recovery"}),d.jsx("div",{style:{fontWeight:700,fontSize:16,color:"var(--ink)"},children:(h==null?void 0:h.fastest_predicted_strategy)||"—"})]})]}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:((h==null?void 0:h.strategies)||[]).map((f,m)=>{const g=Math.max(4,Math.min(100,f.rl_policy_score*100)),x=m===0;return d.jsxs("div",{className:"zone-card",style:{borderColor:x?"rgba(22, 121, 79, 0.28)":"var(--line)",background:x?"rgba(22, 121, 79, 0.045)":"var(--bg-white)"},children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,marginBottom:8},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[d.jsx("strong",{style:{fontSize:14.5},children:f.strategy}),x&&d.jsx("span",{className:"pill optimal",children:"Top Pick"})]}),d.jsxs("div",{style:{textAlign:"right"},children:[d.jsxs("strong",{className:"tabular",style:{fontSize:14.5},children:[f.predicted_full_recovery_days," days"]}),d.jsx("span",{style:{display:"block",fontSize:11.5,color:"var(--ink-muted)"},children:"est. recovery"})]})]}),d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[d.jsx("div",{className:"bar-track",style:{height:7},children:d.jsx("div",{className:`bar-fill ${x?"good":""}`,style:{width:`${g}%`,background:x?void 0:"rgba(23, 27, 25, 0.22)"}})}),d.jsxs("span",{className:"tabular",style:{fontSize:12,fontWeight:700,color:"var(--ink-muted)",minWidth:46,textAlign:"right"},children:[g.toFixed(0),"% fit"]})]})]},f.strategy)})})]})]})}function ob({form:r,onFieldChange:e,onToggleChange:t,onSubmit:s,loading:a,error:l,result:u}){const h=u?u.backorder_1_93m_probability*100:0,f=u?u.unified_2_01m_risk_probability*100:0;return d.jsxs("div",{className:"dash-grid",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:12},children:d.jsxs("div",{children:[d.jsx("h2",{children:"Item & Vendor Inputs"}),d.jsx("p",{className:"panel-sub",children:"Review current coverage and supplier reliability for any item."})]})}),d.jsxs("form",{onSubmit:m=>{m.preventDefault(),s()},children:[d.jsx("div",{className:"form-section-title",children:"Stock & Lead Time"}),d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_inv",children:"Available Stock"}),d.jsx("input",{id:"bo_inv",type:"number",step:"any",value:r.national_inv,onChange:m=>e("national_inv",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_lead",children:"Supplier Lead Time (days)"}),d.jsx("input",{id:"bo_lead",type:"number",step:"any",min:"0",max:"120",value:r.lead_time,onChange:m=>e("lead_time",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_transit",children:"In Transit"}),d.jsx("input",{id:"bo_transit",type:"number",step:"any",min:"0",value:r.in_transit_qty,onChange:m=>e("in_transit_qty",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_min",children:"Minimum Reserve"}),d.jsx("input",{id:"bo_min",type:"number",step:"any",min:"0",value:r.min_bank,onChange:m=>e("min_bank",m.target.value)})]})]}),d.jsx("div",{className:"form-section-title",children:"Recent Sales & Outlook"}),d.jsxs("div",{className:"form-grid",children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_s1",children:"1-Month Sales"}),d.jsx("input",{id:"bo_s1",type:"number",step:"any",min:"0",value:r.sales_1_month,onChange:m=>e("sales_1_month",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_s3",children:"3-Month Sales"}),d.jsx("input",{id:"bo_s3",type:"number",step:"any",min:"0",value:r.sales_3_month,onChange:m=>e("sales_3_month",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_f3",children:"3-Month Expected Orders"}),d.jsx("input",{id:"bo_f3",type:"number",step:"any",min:"0",value:r.forecast_3_month,onChange:m=>e("forecast_3_month",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_f6",children:"6-Month Expected Orders"}),d.jsx("input",{id:"bo_f6",type:"number",step:"any",min:"0",value:r.forecast_6_month,onChange:m=>e("forecast_6_month",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_past",children:"Overdue Units"}),d.jsx("input",{id:"bo_past",type:"number",step:"any",min:"0",value:r.pieces_past_due,onChange:m=>e("pieces_past_due",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_local",children:"Local Backorders"}),d.jsx("input",{id:"bo_local",type:"number",step:"any",min:"0",value:r.local_bo_qty,onChange:m=>e("local_bo_qty",m.target.value)})]})]}),d.jsx("div",{className:"form-section-title",children:"Vendor Reliability"}),d.jsxs("div",{className:"form-grid",style:{marginBottom:8},children:[d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_p6",children:"6-Month Score (0–1)"}),d.jsx("input",{id:"bo_p6",type:"number",step:"any",min:"0",max:"1",value:r.perf_6_month_avg,onChange:m=>e("perf_6_month_avg",m.target.value)})]}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"bo_p12",children:"12-Month Score (0–1)"}),d.jsx("input",{id:"bo_p12",type:"number",step:"any",min:"0",max:"1",value:r.perf_12_month_avg,onChange:m=>e("perf_12_month_avg",m.target.value)})]})]}),d.jsxs("label",{className:"toggle-row",children:[d.jsxs("span",{children:["Staging / dock risk flagged",d.jsx("small",{children:"Mark if shipments face staging or handling delays"})]}),d.jsx("input",{id:"bo_deck",className:"switch-input",type:"checkbox",checked:r.deck_risk,onChange:m=>t("deck_risk",m.target.checked)})]}),d.jsxs("label",{className:"toggle-row",children:[d.jsxs("span",{children:["Quality approval pending",d.jsx("small",{children:"Production part approval not yet cleared"})]}),d.jsx("input",{id:"bo_ppap",className:"switch-input",type:"checkbox",checked:r.ppap_risk,onChange:m=>t("ppap_risk",m.target.checked)})]}),d.jsxs("label",{className:"toggle-row",style:{marginBottom:14},children:[d.jsxs("span",{children:["Supplier capacity constraint",d.jsx("small",{children:"Known upstream shortage or allocation limit"})]}),d.jsx("input",{id:"bo_oe",className:"switch-input",type:"checkbox",checked:r.oe_constraint,onChange:m=>t("oe_constraint",m.target.checked)})]}),l&&d.jsx("div",{className:"error-banner",children:l}),d.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%",padding:"12px 18px"},disabled:a,children:a?"Checking shortage risk…":"Assess Shortage Risk"})]})]}),d.jsx("div",{className:"dash-stack",children:d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",children:d.jsxs("div",{children:[d.jsx("h2",{children:"Shortage Risk Summary"}),d.jsx("p",{className:"panel-sub",children:"Early warning view combining stock coverage and vendor signals."})]})}),d.jsxs("div",{className:"cards-row cols-2",children:[d.jsxs("div",{className:`metric-tile ${u?u.backorder_1_93m_alert?"danger":"good":""}`,children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[d.jsx("span",{className:"tile-label",children:"Backorder Likelihood"}),u&&d.jsx("span",{className:`pill ${u.backorder_1_93m_alert?"understock":"optimal"}`,children:u.backorder_1_93m_alert?"High Risk":"Low Risk"})]}),d.jsx("strong",{className:"tile-value tabular",style:{fontSize:28,marginTop:8},children:u?`${h.toFixed(1)}%`:"—"}),d.jsx("div",{className:"bar-track",style:{marginTop:10},children:d.jsx("div",{className:`bar-fill ${u!=null&&u.backorder_1_93m_alert?"danger":"good"}`,style:{width:`${Math.max(h,u?2:0)}%`}})}),d.jsx("span",{className:"tile-note",style:{marginTop:8},children:u?`Alert triggers at ${(u.backorder_threshold*100).toFixed(0)}% or above`:"Enter item details to calculate"})]}),d.jsxs("div",{className:`metric-tile ${u?u.unified_2_01m_risk_alert?"warn":"good":""}`,children:[d.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[d.jsx("span",{className:"tile-label",children:"Overall Supply Risk"}),u&&d.jsx("span",{className:`pill ${u.unified_2_01m_risk_alert?"overstock":"optimal"}`,children:u.unified_2_01m_risk_alert?"Watch Closely":"Healthy"})]}),d.jsx("strong",{className:"tile-value tabular",style:{fontSize:28,marginTop:8},children:u?`${f.toFixed(1)}%`:"—"}),d.jsx("div",{className:"bar-track",style:{marginTop:10},children:d.jsx("div",{className:`bar-fill ${u!=null&&u.unified_2_01m_risk_alert?"warn":"good"}`,style:{width:`${Math.max(f,u?2:0)}%`}})}),d.jsx("span",{className:"tile-note",style:{marginTop:8},children:u?`Alert triggers at ${(u.unified_threshold*100).toFixed(0)}% or above`:"Enter item details to calculate"})]})]}),u&&d.jsxs("div",{className:"panel-card tinted",style:{padding:18},children:[d.jsx("h3",{style:{fontSize:14.5,marginBottom:10},children:"Coverage Breakdown"}),d.jsxs("div",{className:"mini-list",style:{marginTop:0},children:[d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Stock vs 1-month sales"}),d.jsxs("strong",{className:"tabular",children:[u.ratios.inv_to_sales_1m,"×"]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Stock vs 3-month expected orders"}),d.jsxs("strong",{className:"tabular",children:[u.ratios.inv_to_forecast_3m,"×"]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Days of stock cover"}),d.jsxs("strong",{className:"tabular",children:[u.ratios.days_of_stock_cover," days"]})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Suggested next step"}),d.jsx("span",{className:`pill ${u.backorder_1_93m_alert||u.unified_2_01m_risk_alert?"understock":"optimal"}`,children:u.backorder_1_93m_alert||u.unified_2_01m_risk_alert?"Expedite restock & check backup vendor":"Continue standard monitoring"})]})]})]})]})})]})}const e_={PyTorch_Dueling_DoubleDQN_RL:{name:"Smart Warehouse Plan",desc:"Adapts daily to demand changes, lead times, and active delays.",highlight:!0},PPT_Threshold_Heuristic:{name:"Basic Threshold Rules",desc:"Reacts once stock crosses preset minimum bands.",highlight:!1},Traditional_WMS_ReorderRule:{name:"Standard Reorder Rules",desc:"Fixed reorder point with static order quantities.",highlight:!1}};function lb({overview:r}){var M,E,T;const e=(M=r==null?void 0:r.rl_metrics)==null?void 0:M.module_1_inventory_mdp,t=(E=r==null?void 0:r.rl_metrics)==null?void 0:E.module_2_disruption_recovery_bandit,s=r==null?void 0:r.ppt_insights,a=(e==null?void 0:e.dqn_cost_savings_vs_static_wms_pct)??84.8,l=(e==null?void 0:e.dqn_stockout_reduction_vs_wms_pct)??89.71,u=(T=e==null?void 0:e.policies)==null?void 0:T[0],h=(u==null?void 0:u.fill_rate_pct)??96.1,f=(t==null?void 0:t.recovery_days_saved_per_event)??4.93,m=((e==null?void 0:e.policies)||[]).filter(y=>e_[y.policy]),g=(s==null?void 0:s.warehouse_breakdown)||[],x=(s==null?void 0:s.zone_breakdown)||[],S=y=>{const _=Number(y.Optimal||0),R=Number(y.Overstock||0),L=Number(y.Understock||0),N=Math.max(_+R+L,1);return d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"bar-track",style:{height:9},children:[d.jsx("div",{className:"bar-seg good",style:{width:`${_/N*100}%`},title:`Healthy: ${_}`}),d.jsx("div",{className:"bar-seg warn",style:{width:`${R/N*100}%`},title:`Overstocked: ${R}`}),d.jsx("div",{className:"bar-seg danger",style:{width:`${L/N*100}%`},title:`Running low: ${L}`})]}),d.jsxs("div",{style:{display:"flex",gap:12,marginTop:6,fontSize:11.5,color:"var(--ink-muted)"},className:"tabular",children:[d.jsxs("span",{children:["Healthy: ",d.jsx("strong",{style:{color:"var(--good)"},children:_})]}),d.jsxs("span",{children:["Over: ",d.jsx("strong",{style:{color:"var(--warn)"},children:R})]}),d.jsxs("span",{children:["Low: ",d.jsx("strong",{style:{color:"var(--danger)"},children:L})]})]})]})};return d.jsxs("div",{className:"dash-stack",children:[d.jsxs("div",{className:"cards-row cols-4",style:{marginBottom:0},children:[d.jsxs("div",{className:"metric-tile good",children:[d.jsx("span",{className:"tile-label",children:"Daily Cost Savings"}),d.jsxs("strong",{className:"tile-value tabular",children:[a.toFixed(1),"%"]}),d.jsx("span",{className:"tile-note",children:"vs standard reorder rules"})]}),d.jsxs("div",{className:"metric-tile brand",children:[d.jsx("span",{className:"tile-label",children:"Order Fill Rate"}),d.jsxs("strong",{className:"tile-value tabular",children:[h.toFixed(1),"%"]}),d.jsx("span",{className:"tile-note",children:"customer orders met on time"})]}),d.jsxs("div",{className:"metric-tile",children:[d.jsx("span",{className:"tile-label",children:"Fewer Stockouts"}),d.jsxs("strong",{className:"tile-value tabular",children:[l.toFixed(1),"%"]}),d.jsx("span",{className:"tile-note",children:"drop in out-of-stock events"})]}),d.jsxs("div",{className:"metric-tile warn",children:[d.jsx("span",{className:"tile-label",children:"Faster Recovery"}),d.jsxs("strong",{className:"tile-value tabular",children:[f.toFixed(1)," days"]}),d.jsx("span",{className:"tile-note",children:"saved per supply disruption"})]})]}),d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",children:d.jsxs("div",{children:[d.jsx("h2",{children:"Replenishment Approach Comparison"}),d.jsxs("p",{className:"panel-sub",children:["Average daily outcomes across ",(e==null?void 0:e.eval_episodes_test30)||300," evaluated operating cycles."]})]})}),d.jsx("div",{style:{overflowX:"auto"},children:d.jsxs("table",{className:"data-table",children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"Approach"}),d.jsx("th",{children:"Order Fill Rate"}),d.jsx("th",{children:"Daily Total Cost"}),d.jsx("th",{children:"Stockout Rate"}),d.jsx("th",{children:"Time in Healthy Band"}),d.jsx("th",{children:"Daily Holding Cost"})]})}),d.jsx("tbody",{children:m.map(y=>{const _=e_[y.policy];return d.jsxs("tr",{style:{background:_.highlight?"rgba(20, 83, 75, 0.04)":void 0},children:[d.jsxs("td",{children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"},children:[d.jsx("strong",{children:_.name}),_.highlight&&d.jsx("span",{className:"pill optimal",children:"Current Plan"})]}),d.jsx("span",{style:{display:"block",fontSize:12,color:"var(--ink-muted)",marginTop:2},children:_.desc})]}),d.jsx("td",{className:"tabular",children:d.jsxs("strong",{style:{color:_.highlight?"var(--good)":"var(--ink)"},children:[y.fill_rate_pct.toFixed(1),"%"]})}),d.jsx("td",{className:"tabular",children:d.jsx("strong",{children:Mn(y.mean_daily_total_cost)})}),d.jsxs("td",{className:"tabular",children:[y.stockout_rate_pct.toFixed(1),"%"]}),d.jsxs("td",{className:"tabular",children:[y.optimal_band_pct.toFixed(1),"%"]}),d.jsx("td",{className:"tabular",children:Mn(y.mean_daily_holding_cost)})]},y.policy)})})]})})]}),d.jsxs("div",{className:"two-col-sub",children:[d.jsxs("div",{className:"panel-card",children:[d.jsxs("div",{className:"panel-head",style:{marginBottom:14},children:[d.jsxs("div",{children:[d.jsx("h3",{children:"Stock Balance by Warehouse"}),d.jsx("p",{className:"panel-sub",children:"Distribution of healthy, overstocked, and low-stock items."})]}),d.jsxs("div",{className:"legend-row",children:[d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"var(--good)"}})," Healthy"]}),d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"#d4942e"}})," Over"]}),d.jsxs("span",{className:"legend-item",children:[d.jsx("span",{className:"legend-swatch",style:{background:"#cf5648"}})," Low"]})]})]}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:g.length>0?g.map(y=>d.jsxs("div",{className:"zone-card",children:[d.jsx("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:d.jsx("strong",{style:{fontSize:13.5},children:Hr(y.warehouse_id)})}),S(y)]},y.warehouse_id)):d.jsx("p",{style:{fontSize:13,color:"var(--ink-muted)",margin:0},children:"Warehouse breakdown loads once connected to the live service."})})]}),d.jsxs("div",{className:"dash-stack",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:14},children:d.jsxs("div",{children:[d.jsx("h3",{children:"Stock Balance by Zone"}),d.jsx("p",{className:"panel-sub",children:"Health across ambient, bulk, cold, high-value, and frozen bays."})]})}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:x.length>0?x.map(y=>d.jsxs("div",{className:"zone-card",children:[d.jsx("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:d.jsx("strong",{style:{fontSize:13.5},children:Ni(y.storage_zone)})}),S(y)]},y.storage_zone)):d.jsx("p",{style:{fontSize:13,color:"var(--ink-muted)",margin:0},children:"Zone summary loads once connected to the live service."})})]}),s&&d.jsxs("div",{className:"panel-card tinted",children:[d.jsx("h3",{style:{marginBottom:12},children:"Holding Cost Snapshot"}),d.jsxs("div",{className:"mini-list",style:{marginTop:0},children:[d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Average cost when balanced"}),d.jsx("strong",{className:"tabular",style:{color:"var(--good)"},children:Mn(s.optimal_avg_holding_cost)})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Average cost when overstocked"}),d.jsx("strong",{className:"tabular",style:{color:"var(--warn)"},children:Mn(s.overstock_avg_holding_cost)})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Recorded stockout events"}),d.jsx("strong",{className:"tabular",children:s.stockout_events.toLocaleString()})]}),d.jsxs("div",{className:"mini-row",children:[d.jsx("span",{children:"Non-optimal shelf snapshots"}),d.jsxs("strong",{className:"tabular",children:[s.non_optimal_pct,"%"]})]})]})]})]})]})]})}const cb=["Summarize my latest stock check and what I should do next.","How should I prepare for a port delay affecting an important item?","Explain safety stock with a simple real-world example.","How can we lower holding costs without risking empty shelves?"];function ub({chat:r,latestContext:e}){var y,_;const[t,s]=ne.useState(""),[a,l]=ne.useState(""),[u,h]=ne.useState(!1),[f,m]=ne.useState(null),g=ne.useRef(null),x=!!(r.sessionKey||(y=r.serverStatus)!=null&&y.configured);ne.useEffect(()=>{var R;(R=g.current)==null||R.scrollIntoView({behavior:"smooth"})},[r.messages,r.sending]);const S=async R=>{R.preventDefault();const L=t.trim();!L||r.sending||(s(""),await r.sendMessage(L,e))},M=R=>{R.key==="Enter"&&!R.shiftKey&&(R.preventDefault(),S(R))},E=async R=>{R.preventDefault();const L=a.trim();if(!L)return;await r.connectAndVerifyKey(L)&&(l(""),h(!1))},T=async(R,L)=>{try{await navigator.clipboard.writeText(R),m(L),setTimeout(()=>m(null),1500)}catch{}};return d.jsxs("div",{className:"dash-grid",children:[d.jsxs("div",{className:"panel-card",children:[d.jsx("div",{className:"panel-head",style:{marginBottom:14},children:d.jsxs("div",{children:[d.jsx("h2",{children:"Warehouse Assistant"}),d.jsx("p",{className:"panel-sub",children:"Ask questions about your shelves, orders, or planning."})]})}),d.jsxs("div",{className:`key-status-box ${x?"connected":"missing"}`,children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:[d.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:7,fontWeight:700,fontSize:13},children:[d.jsx("span",{className:`status-dot ${x?"":"offline"}`}),x?"Ready to chat":"Connection needed"]}),d.jsx("span",{className:`pill ${x?"optimal":"overstock"}`,children:x?"Connected":"Setup"})]}),d.jsx("p",{style:{margin:"6px 0 0",fontSize:12.5,color:"var(--ink-secondary)"},children:x?"Your assistant can answer both general questions and questions about your current shelf checks.":"Add your Gemini key below to start chatting."}),d.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",style:{marginTop:10},onClick:()=>h(R=>!R),children:[d.jsx(vy,{size:13}),u?"Hide settings":x?"Connection settings":"Add key"]}),(u||!x)&&d.jsxs("form",{onSubmit:E,style:{marginTop:12},children:[d.jsxs("div",{className:"field",children:[d.jsxs("label",{htmlFor:"tab-gemini-key",children:[d.jsx(m_,{size:12,style:{verticalAlign:"text-bottom",marginRight:4}}),"Gemini Key"]}),d.jsx("input",{id:"tab-gemini-key",type:"password",autoComplete:"off",value:a,onChange:R=>l(R.target.value),placeholder:"Paste your key to override"})]}),d.jsxs("div",{style:{display:"flex",gap:8,marginTop:8},children:[d.jsx("button",{type:"submit",className:"btn btn-primary btn-sm",style:{flex:1},disabled:r.verifyingKey||!a.trim(),children:r.verifyingKey?"Verifying…":"Verify & Save"}),r.sessionKey&&d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",style:{color:"var(--danger)"},onClick:r.clearSessionKey,children:"Reset"})]}),r.verifyFeedback&&d.jsx("div",{style:{marginTop:7,fontSize:12,fontWeight:600,color:r.verifyFeedback.ok?"var(--good)":"var(--danger)"},children:r.verifyFeedback.text})]})]}),d.jsxs("div",{className:"field",style:{marginTop:16},children:[d.jsx("label",{htmlFor:"chat-model-select",children:"Response Style"}),d.jsx("select",{id:"chat-model-select",value:r.selectedModel,onChange:R=>r.setSelectedModel(R.target.value),children:(((_=r.serverStatus)==null?void 0:_.supported_models)||["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.5-flash"]).map(R=>d.jsx("option",{value:R,children:Cy(R)},R))})]}),d.jsxs("label",{className:"toggle-row",style:{marginTop:12},children:[d.jsxs("span",{children:["Share my latest checks",d.jsx("small",{children:"Lets the assistant reference your current numbers"})]}),d.jsx("input",{type:"checkbox",className:"switch-input",checked:r.includeContext,onChange:R=>r.setIncludeContext(R.target.checked)})]}),d.jsxs("div",{style:{marginTop:18},children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,fontSize:12.5,fontWeight:700,color:"var(--ink-secondary)",marginBottom:8},children:[d.jsx(xy,{size:14,color:"var(--brand)"})," Suggested questions"]}),d.jsx("div",{className:"mini-list",style:{marginTop:0},children:cb.map(R=>d.jsx("button",{type:"button",className:"chat-quick-chip",disabled:r.sending,onClick:()=>r.sendMessage(R,e),children:R},R))})]})]}),d.jsxs("div",{className:"panel-card chat-workspace-card",children:[d.jsxs("div",{className:"chat-workspace-header",children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",gap:11},children:[d.jsx("div",{className:"brand-mark",style:{width:36,height:36},children:d.jsx(uc,{size:17})}),d.jsxs("div",{children:[d.jsx("h3",{style:{margin:0,fontSize:15.5},children:"Smart Warehouse Assistant"}),d.jsx("span",{style:{fontSize:12,color:"var(--ink-muted)"},children:"Ask anything about stock, lead times, replenishment, or daily planning"})]})]}),d.jsxs("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:r.clearMessages,children:[d.jsx(x_,{size:13})," New chat"]})]}),d.jsxs("div",{className:"chat-workspace-messages",children:[r.messages.map((R,L)=>d.jsxs("div",{className:`chat-bubble-row ${R.role}`,children:[d.jsx("div",{className:`chat-bubble ${R.role} ${R.isSystemError?"error":""}`,children:R.role==="model"?d.jsx(M_,{text:R.text}):R.text}),R.role==="model"&&!R.isSystemError&&d.jsx("button",{type:"button",className:"chat-copy-btn",onClick:()=>T(R.text,L),title:"Copy reply","aria-label":"Copy reply",children:f===L?d.jsx(hy,{size:13,color:"#16794f"}):d.jsx(my,{size:13})})]},L)),r.sending&&d.jsx("div",{className:"chat-bubble-row model",children:d.jsx("div",{className:"chat-bubble model",children:d.jsxs("div",{className:"typing-dots","aria-label":"Replying",children:[d.jsx("span",{}),d.jsx("span",{}),d.jsx("span",{})]})})}),d.jsx("div",{ref:g})]}),d.jsxs("form",{className:"chat-workspace-composer",onSubmit:S,children:[d.jsx("textarea",{className:"chat-textarea",rows:2,value:t,onChange:R=>s(R.target.value),onKeyDown:M,placeholder:"Write a question… (Press Enter to send, Shift + Enter for a new line)",disabled:r.sending}),d.jsxs("button",{type:"submit",className:"btn btn-primary",disabled:r.sending||!t.trim(),children:[d.jsx(__,{size:15}),d.jsx("span",{children:r.sending?"Sending…":"Send"})]})]})]})]})}const db={warehouse_id:"WH_04",storage_zone:"Ambient",product_category:"Electronics",inventory_class:"A",demand_pattern:"Volatile",order_priority:"High",current_stock_level:650,maximum_stock_capacity:5e3,minimum_stock_level:450,reorder_point:800,reorder_quantity:1200,daily_demand:280,previous_day_demand:265,demand_7day_avg:260,demand_30day_avg:250,forecasted_demand:275,incoming_quantity:120,outgoing_quantity:280,supplier_lead_time_days:12,unit_product_cost:85,anomaly_score:.22,equipment_downtime_min:6.5,rfid_tracking_accuracy:98.2,month:6,auto_derive_kpis:!0,shelf_occupancy_pct:13,storage_utilization_pct:15,inventory_holding_cost:190,inventory_turnover_ratio:7.5,disruption_active:!1},hb={disruption_type:"Port Congestion",industry:"Electronics",supplier_region:"Asia-Pacific",supplier_size:"Medium",supplier_tier:1,disruption_severity:3,production_impact_pct:38,response_time_days:5,has_backup_supplier:!0},fb={national_inv:18,lead_time:12,in_transit_qty:0,min_bank:20,sales_1_month:60,sales_3_month:165,forecast_3_month:150,forecast_6_month:300,pieces_past_due:0,local_bo_qty:0,perf_6_month_avg:.78,perf_12_month_avg:.82,deck_risk:!1,ppap_risk:!1,oe_constraint:!1},Vd=[{id:"warehouse",label:"Stock Check",icon:_y},{id:"sim",label:"30-Day Outlook",icon:y_},{id:"disruption",label:"Supply Delays",icon:Sy},{id:"backorder",label:"Shortage Watch",icon:v_},{id:"benchmarks",label:"Operations Report",icon:dy},{id:"chat",label:"Assistant",icon:uc}];function pb({overview:r,backendOnline:e,onContextUpdate:t,latestContext:s,chat:a}){const[l,u]=ry(),h=l.get("tab"),[f,m]=ne.useState(Vd.some(te=>te.id===h)?h:"warehouse");ne.useEffect(()=>{h&&Vd.some(te=>te.id===h)&&h!==f&&m(h)},[h,f]);const g=te=>{m(te),u(te==="warehouse"?{}:{tab:te})},[x,S]=ne.useState([]),[M,E]=ne.useState(""),[T,y]=ne.useState(null),[_,R]=ne.useState(db),[L,N]=ne.useState(!1),[W,O]=ne.useState(""),[I,j]=ne.useState(null),[w,A]=ne.useState(!1),[F,oe]=ne.useState(""),[K,pe]=ne.useState(null),[ce,ue]=ne.useState(hb),[me,B]=ne.useState(!1),[fe,le]=ne.useState(""),[k,Z]=ne.useState(null),[ve,Y]=ne.useState(fb),[de,Se]=ne.useState(!1),[ye,Re]=ne.useState(""),[Ce,Oe]=ne.useState(null),rt=(te,Le)=>{const ae={warehouse_id:te.warehouse_id,storage_zone:te.storage_zone,product_category:te.product_category,inventory_class:te.inventory_class,demand_pattern:te.demand_pattern,order_priority:te.order_priority,current_stock_level:Number(te.current_stock_level),maximum_stock_capacity:Number(te.maximum_stock_capacity),minimum_stock_level:Number(te.minimum_stock_level),reorder_point:Number(te.reorder_point),reorder_quantity:Number(te.reorder_quantity),daily_demand:Number(te.daily_demand),previous_day_demand:Number(te.previous_day_demand),demand_7day_avg:Number(te.demand_7day_avg),demand_30day_avg:Number(te.demand_30day_avg),forecasted_demand:Number(te.forecasted_demand),incoming_quantity:Number(te.incoming_quantity),outgoing_quantity:Number(te.outgoing_quantity),supplier_lead_time_days:Number(te.supplier_lead_time_days),unit_product_cost:Number(te.unit_product_cost),anomaly_score:Number(te.anomaly_score),equipment_downtime_min:Number(te.equipment_downtime_min),rfid_tracking_accuracy:Number(te.rfid_tracking_accuracy),month:Number(te.month),auto_derive_kpis:!!te.auto_derive_kpis,disruption_active:!!te.disruption_active};return Le&&(ae.product_id=Le.product_id,ae.order_count=Le.order_count,ae.rfid_mismatch_count=Le.rfid_mismatch_count,ae.year=Le.year,ae.day_of_week=Le.day_of_week,ae.hour=Le.hour),ae.auto_derive_kpis||(ae.shelf_occupancy_pct=Number(te.shelf_occupancy_pct),ae.storage_utilization_pct=Number(te.storage_utilization_pct),ae.inventory_holding_cost=Number(te.inventory_holding_cost),ae.inventory_turnover_ratio=Number(te.inventory_turnover_ratio),Le&&(ae.layout_utilization_score=Le.layout_utilization_score,ae.smart_shelf_weight=Le.smart_shelf_weight)),ae},it=async(te=_,Le=T)=>{N(!0),O("");try{const ae=await Ci.predictWarehouse(rt(te,Le));j(ae)}catch(ae){O(ae.message||"We couldn't complete this stock check.")}finally{N(!1)}},xt=async()=>{A(!0),oe("");try{const te=await Ci.simulateRlEpisode(rt(_,T));pe(te)}catch(te){oe(te.message||"We couldn't run the 30-day outlook right now.")}finally{A(!1)}},V=async()=>{B(!0),le("");try{const te=await Ci.predictDisruption({disruption_type:ce.disruption_type,industry:ce.industry,supplier_region:ce.supplier_region,supplier_size:ce.supplier_size,supplier_tier:Number(ce.supplier_tier),disruption_severity:Number(ce.disruption_severity),production_impact_pct:Number(ce.production_impact_pct),response_time_days:Number(ce.response_time_days),has_backup_supplier:!!ce.has_backup_supplier});Z(te)}catch(te){le(te.message||"We couldn't compare response plans right now.")}finally{B(!1)}},Wt=async()=>{Se(!0),Re("");try{const te=Number(ve.sales_3_month),Le=await Ci.predictBackorder({national_inv:Number(ve.national_inv),lead_time:Number(ve.lead_time),in_transit_qty:Number(ve.in_transit_qty),min_bank:Number(ve.min_bank),sales_1_month:Number(ve.sales_1_month),sales_3_month:te,sales_6_month:te*2,sales_9_month:te*3,forecast_3_month:Number(ve.forecast_3_month),forecast_6_month:Number(ve.forecast_6_month),forecast_9_month:Number(ve.forecast_6_month)*1.5,pieces_past_due:Number(ve.pieces_past_due),local_bo_qty:Number(ve.local_bo_qty),perf_6_month_avg:Number(ve.perf_6_month_avg),perf_12_month_avg:Number(ve.perf_12_month_avg),deck_risk:!!ve.deck_risk,ppap_risk:!!ve.ppap_risk,oe_constraint:!!ve.oe_constraint,potential_issue:!!ve.oe_constraint});Oe(Le)}catch(te){Re(te.message||"We couldn't complete the shortage check right now.")}finally{Se(!1)}};ne.useEffect(()=>{let te=!0;async function Le(){try{const ae=await Ci.getSampleRecords();te&&S(ae.samples||[])}catch{}await Promise.all([it(),V(),Wt()])}return Le(),()=>{te=!1}},[]);const lt=async te=>{if(E(te),te===""){y(null);return}const Le=x[Number(te)];if(!Le)return;const ae=Le.inputs,D={product_id:ae.product_id,order_count:ae.order_count,rfid_mismatch_count:ae.rfid_mismatch_count,layout_utilization_score:ae.layout_utilization_score,smart_shelf_weight:ae.smart_shelf_weight,year:ae.year,day_of_week:ae.day_of_week,hour:ae.hour},C={..._,warehouse_id:ae.warehouse_id,storage_zone:ae.storage_zone,product_category:ae.product_category,inventory_class:ae.inventory_class,demand_pattern:ae.demand_pattern,order_priority:ae.order_priority,current_stock_level:ae.current_stock_level,maximum_stock_capacity:ae.maximum_stock_capacity,minimum_stock_level:ae.minimum_stock_level,reorder_point:ae.reorder_point,reorder_quantity:ae.reorder_quantity,daily_demand:ae.daily_demand,previous_day_demand:ae.previous_day_demand,demand_7day_avg:ae.demand_7day_avg,demand_30day_avg:ae.demand_30day_avg,forecasted_demand:ae.forecasted_demand,incoming_quantity:ae.incoming_quantity,outgoing_quantity:ae.outgoing_quantity,supplier_lead_time_days:ae.supplier_lead_time_days,unit_product_cost:ae.unit_product_cost,anomaly_score:ae.anomaly_score,equipment_downtime_min:ae.equipment_downtime_min,rfid_tracking_accuracy:ae.rfid_tracking_accuracy,month:ae.month,auto_derive_kpis:!!ae.auto_derive_kpis,shelf_occupancy_pct:ae.shelf_occupancy_pct??_.shelf_occupancy_pct,storage_utilization_pct:ae.storage_utilization_pct??_.storage_utilization_pct,inventory_holding_cost:ae.inventory_holding_cost??_.inventory_holding_cost,inventory_turnover_ratio:ae.inventory_turnover_ratio??_.inventory_turnover_ratio};y(D),R(C),await it(C,D)},De=ne.useMemo(()=>{var Le,ae,D;const te=[];if(I){const C=Lr((Le=I.inventory_status_full)==null?void 0:Le.prediction).label;te.push(`Stock Check — ${Hr(_.warehouse_id)} (${Ni(_.storage_zone)}): ${Number(_.current_stock_level).toLocaleString()} of ${Number(_.maximum_stock_capacity).toLocaleString()} units on hand, ${_.daily_demand} daily demand. Status: ${C}. Shortage risk: ${(I.stockout_early_warning.stockout_probability*100).toFixed(1)}%. Expected daily demand: ${I.predicted_daily_demand}. Recommended action: ${Dr(I.rl_recommendation.recommended_action)} (${I.rl_recommendation.recommended_unit_delta} units).`)}return K&&te.push(`30-Day Outlook — Smart Plan cost $${K.dqn_rl.total_30d_cost.toLocaleString()} (${K.dqn_rl.stockout_days} shortage days) vs Standard Rules $${K.static_wms.total_30d_cost.toLocaleString()} (${K.static_wms.stockout_days} shortage days). Savings: ${K.cost_savings_pct}%.`),k&&te.push(`Supply Delays — Recommended plan: ${k.rl_recommended_strategy}. Fastest recovery: ${k.fastest_predicted_strategy} (${(D=(ae=k.strategies)==null?void 0:ae[0])==null?void 0:D.predicted_full_recovery_days} days).`),Ce&&te.push(`Shortage Watch — Backorder risk: ${(Ce.backorder_1_93m_probability*100).toFixed(1)}% (${Ce.backorder_1_93m_alert?"High risk":"Low risk"}). Overall supply risk: ${(Ce.unified_2_01m_risk_probability*100).toFixed(1)}% (${Ce.unified_2_01m_risk_alert?"Watch closely":"Healthy"}).`),te.join(`
`)},[I,K,k,Ce,_]);return ne.useEffect(()=>{t==null||t(De)},[De,t]),d.jsx("div",{className:"dash-page-bg",children:d.jsxs("main",{className:"dash-shell",children:[d.jsxs("div",{className:"dash-header",children:[d.jsx("div",{className:"dash-title-row",children:d.jsxs("div",{children:[d.jsx("h1",{children:"Operations Hub"}),d.jsx("p",{children:"Check shelf health, review 30-day stock trends, plan around supplier delays, and ask the assistant for practical guidance."})]})}),!e&&d.jsx("div",{className:"notice-banner",role:"status",children:d.jsx("span",{children:"Connecting to the live warehouse service. Once ready, your latest figures will appear automatically."})}),d.jsx("div",{className:"dash-tabs-scroll",children:d.jsx("div",{className:"dash-tabs",role:"tablist","aria-label":"Operations tools",children:Vd.map(te=>{const Le=te.icon;return d.jsxs("button",{type:"button",role:"tab","aria-selected":f===te.id,className:`dash-tab ${f===te.id?"active":""}`,onClick:()=>g(te.id),children:[d.jsx(Le,{size:15,strokeWidth:2.1}),d.jsx("span",{children:te.label})]},te.id)})})})]}),d.jsxs("div",{className:"fade-in",children:[f==="warehouse"&&d.jsx(rb,{options:r==null?void 0:r.options,samples:x,selectedSampleIdx:M,onSelectSample:lt,form:_,onFieldChange:(te,Le)=>R(ae=>({...ae,[te]:Le})),onToggleChange:(te,Le)=>R(ae=>({...ae,[te]:Le})),onSubmit:()=>it(_,T),loading:L,error:W,result:I}),f==="sim"&&d.jsx(sb,{onRunSimulation:xt,loading:w,error:F,simResult:K,warehouseId:_.warehouse_id,storageZone:_.storage_zone}),f==="disruption"&&d.jsx(ab,{options:r==null?void 0:r.options,form:ce,onFieldChange:(te,Le)=>ue(ae=>({...ae,[te]:Le})),onToggleBackup:te=>ue(Le=>({...Le,has_backup_supplier:te})),onSubmit:V,loading:me,error:fe,result:k}),f==="backorder"&&d.jsx(ob,{form:ve,onFieldChange:(te,Le)=>Y(ae=>({...ae,[te]:Le})),onToggleChange:(te,Le)=>Y(ae=>({...ae,[te]:Le})),onSubmit:Wt,loading:de,error:ye,result:Ce}),f==="benchmarks"&&d.jsx(lb,{overview:r}),f==="chat"&&d.jsx(ub,{chat:a,latestContext:s??De})]},f)]})})}const t_=[{role:"model",text:"Hi! I'm your Smart Warehouse assistant. Ask me anything about your current stock levels, replenishment recommendations, upcoming supply delays, safety stock planning, or day-to-day operations."}];function mb(){const[r,e]=ne.useState(null),[t,s]=ne.useState(!1),[a,l]=ne.useState(""),[u,h]=ne.useState({configured:!1,source:"none",default_model:"gemini-3.5-flash-lite",supported_models:["gemini-3.5-flash-lite","gemini-3.1-flash-lite","gemini-3.5-flash"]}),[f,m]=ne.useState(""),[g,x]=ne.useState("gemini-3.5-flash-lite"),[S,M]=ne.useState(!0),[E,T]=ne.useState(t_),[y,_]=ne.useState(!1),[R,L]=ne.useState(!1),[N,W]=ne.useState(null);ne.useEffect(()=>{let F=!0;return(async()=>{try{const[K,pe]=await Promise.all([Ci.getOverview(),Ci.getChatStatus().catch(()=>null)]);F&&(e(K),s(!0),pe&&(h(pe),pe.default_model&&x(pe.default_model)))}catch{F&&s(!1)}})(),()=>{F=!1}},[]);const O=ne.useCallback(async F=>{L(!0),W(null);try{return(await Ci.verifyGeminiKey(F)).valid?(m(F),W({ok:!0,text:"Key verified and connected."}),!0):(W({ok:!1,text:"We couldn't verify that key. Please double-check it."}),!1)}catch(oe){return W({ok:!1,text:oe.message||"We couldn't verify that key."}),!1}finally{L(!1)}},[]),I=ne.useCallback(()=>{m(""),W(null)},[]),j=ne.useCallback(()=>{T(t_)},[]),w=ne.useCallback(async(F,oe)=>{const K=(F||"").trim();if(!K||y)return;const pe=E.slice(1).filter(ce=>!ce.isSystemError).slice(-16).map(ce=>({role:ce.role,text:ce.text}));T(ce=>[...ce,{role:"user",text:K}]),_(!0);try{const ce=await Ci.chatAssistant({message:K,history:pe,model:g,dashboardContext:S?oe:void 0,apiKey:f||void 0});T(ue=>[...ue,{role:"model",text:ce.reply}])}catch(ce){T(ue=>[...ue,{role:"model",isSystemError:!0,text:ce.status===503?"The assistant isn't connected yet. Please add a valid Gemini key in Assistant settings to get started.":`Sorry, something went wrong: ${ce.message}`}])}finally{_(!1)}},[S,E,g,y,f]),A={messages:E,sending:y,sessionKey:f,selectedModel:g,setSelectedModel:x,includeContext:S,setIncludeContext:M,serverStatus:u,verifyingKey:R,verifyFeedback:N,connectAndVerifyKey:O,clearSessionKey:I,clearMessages:j,sendMessage:w};return d.jsxs(ey,{children:[d.jsx(Ry,{overview:r,backendOnline:t}),d.jsxs(Xx,{children:[d.jsx(uo,{path:"/",element:d.jsx(nb,{overview:r})}),d.jsx(uo,{path:"/dashboard",element:d.jsx(pb,{overview:r,backendOnline:t,onContextUpdate:l,latestContext:a,chat:A})}),d.jsx(uo,{path:"/dashboard.html",element:d.jsx(Vm,{to:"/dashboard",replace:!0})}),d.jsx(uo,{path:"*",element:d.jsx(Vm,{to:"/",replace:!0})})]}),d.jsx(Py,{chat:A,latestContext:a})]})}nx.createRoot(document.getElementById("root")).render(d.jsx(ne.StrictMode,{children:d.jsx(mb,{})}));
