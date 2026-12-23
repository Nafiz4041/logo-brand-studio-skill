import{createRequire as __cr}from'module';const require=__cr(import.meta.url);
var lr=Object.create;var Bi=Object.defineProperty;var fr=Object.getOwnPropertyDescriptor;var cr=Object.getOwnPropertyNames;var gr=Object.getPrototypeOf,dr=Object.prototype.hasOwnProperty;var yi=(O,A)=>()=>{try{return A||O((A={exports:{}}).exports,A),A.exports}catch(W){throw A=0,W}};var _r=(O,A,W,U)=>{if(A&&typeof A=="object"||typeof A=="function")for(let w of cr(A))!dr.call(O,w)&&w!==W&&Bi(O,w,{get:()=>A[w],enumerable:!(U=fr(A,w))||U.enumerable});
return O};var Ri=(O,A,W)=>(W=O!=null?lr(gr(O)):{},_r(A||!O||!O.__esModule?Bi(W,"default",{value:O,enumerable:!0}):W,O));var Fi=yi((es,Di)=>{Di.exports={navigator:{userAgent:"Node.js (node; U; rv:24)"}}});var qi=yi((ns,Vi)=>{Vi.exports=function(){}});var Si=yi((rs,Dn)=>{var is=(function(O,A){"use strict";O=O||Fi();var W=O.window,U=O.document;W&&!U.createElement("canvas").getContext("2d")&&(W=null);var w=new function(){
var t=/^(statics|enumerable|beans|preserve)$/,e=[],n=e.slice,i=Object.create,r=Object.getOwnPropertyDescriptor,s=Object.defineProperty,a=e.forEach||function(g,d){
for(var p=0,m=this.length;p<m;p++)g.call(d,this[p],p,this)},o=function(g,d){for(var p in this)this.hasOwnProperty(p)&&g.call(d,this[p],p,this)},u=Object.assign||
function(g){for(var d=1,p=arguments.length;d<p;d++){var m=arguments[d];for(var b in m)m.hasOwnProperty(b)&&(g[b]=m[b])}return g},l=function(g,d,p){if(g){var m=r(
g,"length");(m&&typeof m.value=="number"?a:o).call(g,d,p=p||g)}return p};function h(g,d,p,m,b){var C={};function L(I,_){_=_||(_=r(d,I))&&(_.get?_:_.value),typeof _==
"string"&&_[0]==="#"&&(_=g[_.substring(1)]||_);var v=typeof _=="function",S=_,N=b||v&&!_.base?_&&_.get?I in g:g[I]:null,c;(!b||!N)&&(v&&N&&(_.base=N),v&&m!==!1&&
(c=I.match(/^([gs]et|is)(([A-Z])(.*))$/))&&(C[c[3].toLowerCase()+c[4]]=c[2]),(!S||v||!S.get||typeof S.get!="function"||!f.isPlainObject(S))&&(S={value:S,writable:!0}),
(r(g,I)||{configurable:!0}).configurable&&(S.configurable=!0,S.enumerable=p??!c),s(g,I,S))}if(d){for(var B in d)d.hasOwnProperty(B)&&!t.test(B)&&L(B);for(var B in C){
var T=C[B],E=g["set"+T],M=g["get"+T]||E&&g["is"+T];M&&(m===!0||M.length===0)&&L(B,{get:M,set:E})}}return g}function f(){for(var g=0,d=arguments.length;g<d;g++){
var p=arguments[g];p&&u(this,p)}return this}return h(f,{inject:function(g){if(g){var d=g.statics===!0?g:g.statics,p=g.beans,m=g.preserve;d!==g&&h(this.prototype,
g,g.enumerable,p,m),h(this,d,null,p,m)}for(var b=1,C=arguments.length;b<C;b++)this.inject(arguments[b]);return this},extend:function(){for(var g=this,d,p,m=0,b,
C=arguments.length;m<C&&!(d&&p);m++)b=arguments[m],d=d||b.initialize,p=p||b.prototype;return d=d||function(){g.apply(this,arguments)},p=d.prototype=p||i(this.prototype),
s(p,"constructor",{value:d,writable:!0,configurable:!0}),h(d,this),arguments.length&&this.inject.apply(d,arguments),d.base=g,d}}).inject({enumerable:!1,initialize:f,
set:f,inject:function(){for(var g=0,d=arguments.length;g<d;g++){var p=arguments[g];p&&h(this,p,p.enumerable,p.beans,p.preserve)}return this},extend:function(){var g=i(
this);return g.inject.apply(g,arguments)},each:function(g,d){return l(this,g,d)},clone:function(){return new this.constructor(this)},statics:{set:u,each:l,create:i,
define:s,describe:r,clone:function(g){return u(new g.constructor,g)},isPlainObject:function(g){var d=g!=null&&g.constructor;return d&&(d===Object||d===f||d.name===
"Object")},pick:function(g,d){return g!==A?g:d},slice:function(g,d,p){return n.call(g,d,p)}}})};typeof Dn<"u"&&(Dn.exports=w),w.inject({enumerable:!1,toString:function(){
return this._id!=null?(this._class||"Object")+(this._name?" '"+this._name+"'":" @"+this._id):"{ "+w.each(this,function(t,e){if(!/^_/.test(e)){var n=typeof t;this.
push(e+": "+(n==="number"?ct.instance.number(t):n==="string"?"'"+t+"'":t))}},[]).join(", ")+" }"},getClassName:function(){return this._class||""},importJSON:function(t){
return w.importJSON(t,this)},exportJSON:function(t){return w.exportJSON(this,t)},toJSON:function(){return w.serialize(this)},set:function(t,e){return t&&w.filter(
this,t,e,this._prioritize),this}},{beans:!1,statics:{exports:{},extend:function t(){var e=t.base.apply(this,arguments),n=e.prototype._class;return n&&!w.exports[n]&&
(w.exports[n]=e),e},equals:function(t,e){if(t===e)return!0;if(t&&t.equals)return t.equals(e);if(e&&e.equals)return e.equals(t);if(t&&e&&typeof t=="object"&&typeof e==
"object"){if(Array.isArray(t)&&Array.isArray(e)){var n=t.length;if(n!==e.length)return!1;for(;n--;)if(!w.equals(t[n],e[n]))return!1}else{var i=Object.keys(t),n=i.
length;if(n!==Object.keys(e).length)return!1;for(;n--;){var r=i[n];if(!(e.hasOwnProperty(r)&&w.equals(t[r],e[r])))return!1}}return!0}return!1},read:function(t,e,n,i){
if(this===w){var r=this.peek(t,e);return t.__index++,r}var s=this.prototype,a=s._readIndex,o=e||a&&t.__index||0,u=t.length,l=t[o];if(i=i||u-o,l instanceof this||
n&&n.readNull&&l==null&&i<=1)return a&&(t.__index=o+1),l&&n&&n.clone?l.clone():l;if(l=w.create(s),a&&(l.__read=!0),l=l.initialize.apply(l,o>0||o+i<u?w.slice(t,o,
o+i):t)||l,a){t.__index=o+l.__read;var h=l.__filtered;h&&(t.__filtered=h,l.__filtered=A),l.__read=A}return l},peek:function(t,e){return t[t.__index=e||t.__index||
0]},remain:function(t){return t.length-(t.__index||0)},readList:function(t,e,n,i){for(var r=[],s,a=e||0,o=i?a+i:t.length,u=a;u<o;u++)r.push(Array.isArray(s=t[u])?
this.read(s,0,n):this.read(t,u,n,1));return r},readNamed:function(t,e,n,i,r){var s=this.getNamed(t,e),a=s!==A;if(a){var o=t.__filtered;if(!o){var u=this.getSource(
t);o=t.__filtered=w.create(u),o.__unfiltered=u}o[e]=A}return this.read(a?[s]:t,n,i,r)},readSupported:function(t,e){var n=this.getSource(t),i=this,r=!1;return n&&
Object.keys(n).forEach(function(s){if(s in e){var a=i.readNamed(t,s);a!==A&&(e[s]=a),r=!0}}),r},getSource:function(t){var e=t.__source;if(e===A){var n=t.length===
1&&t[0];e=t.__source=n&&w.isPlainObject(n)?n:null}return e},getNamed:function(t,e){var n=this.getSource(t);if(n)return e?n[e]:t.__filtered||n},hasNamed:function(t,e){
return!!this.getNamed(t,e)},filter:function(t,e,n,i){var r;function s(h){if(!(n&&h in n)&&!(r&&h in r)){var f=e[h];f!==A&&(t[h]=f)}}if(i){for(var a={},o=0,u,l=i.
length;o<l;o++)(u=i[o])in e&&(s(u),a[u]=!0);r=a}return Object.keys(e.__unfiltered||e).forEach(s),t},isPlainValue:function(t,e){return w.isPlainObject(t)||Array.
isArray(t)||e&&typeof t=="string"},serialize:function(t,e,n,i){e=e||{};var r=!i,s;if(r&&(e.formatter=new ct(e.precision),i={length:0,definitions:{},references:{},
add:function(f,g){var d="#"+f._id,p=this.references[d];if(!p){this.length++;var m=g.call(f),b=f._class;b&&m[0]!==b&&m.unshift(b),this.definitions[d]=m,p=this.references[d]=
[d]}return p}}),t&&t._serialize){s=t._serialize(e,i);var a=t._class;a&&!t._compactSerialize&&(r||!n)&&s[0]!==a&&s.unshift(a)}else if(Array.isArray(t)){s=[];for(var o=0,
u=t.length;o<u;o++)s[o]=w.serialize(t[o],e,n,i)}else if(w.isPlainObject(t)){s={};for(var l=Object.keys(t),o=0,u=l.length;o<u;o++){var h=l[o];s[h]=w.serialize(t[h],
e,n,i)}}else typeof t=="number"?s=e.formatter.number(t,e.precision):s=t;return r&&i.length>0?[["dictionary",i.definitions],s]:s},deserialize:function(t,e,n,i,r,s){
var a=t,o=!i,u=o&&t&&t.length&&t[0][0]==="dictionary";if(i=i||{},Array.isArray(t)){var l=t[0],h=l==="dictionary";if(t.length==1&&/^#/.test(l))return i.dictionary[l];
if(t.length==1&&n&&/^@/.test(l))return n(l.slice(1));l=w.exports[l],a=[];for(var f=l?1:0,g=t.length;f<g;f++)a.push(w.deserialize(t[f],e,n,i,h,u));if(l){var d=a;
e?a=e(l,d,o||s):a=new l(d)}}else if(w.isPlainObject(t)){a={},r&&(i.dictionary=a);for(var p in t)a[p]=w.deserialize(t[p],e,n,i)}return u?a[1]:a},exportJSON:function(t,e){
var n=w.serialize(t,e);return e&&e.asString==!1?n:JSON.stringify(n)},importJSON:function(t,e,n){return w.deserialize(typeof t=="string"?JSON.parse(t):t,function(i,r,s){
var a=s&&e&&e.constructor===i,o=a?e:w.create(i.prototype);if(r.length===1&&o instanceof Jt&&(a||!(o instanceof In))){var u=r[0];w.isPlainObject(u)&&(u.insert=!1,
a&&(r=r.concat([Jt.INSERT])))}return(a?o.set:i).apply(o,r),a&&(e=null),o},n)},push:function(t,e){var n=e.length;if(n<4096)t.push.apply(t,e);else{var i=t.length;
t.length+=n;for(var r=0;r<n;r++)t[i+r]=e[r]}return t},splice:function(t,e,n,i){var r=e&&e.length,s=n===A;n=s?t.length:n,n>t.length&&(n=t.length);for(var a=0;a<r;a++)
e[a]._index=n+a;if(s)return w.push(t,e),[];var o=[n,i];e&&w.push(o,e);for(var u=t.splice.apply(t,o),a=0,l=u.length;a<l;a++)u[a]._index=A;for(var a=n+r,l=t.length;a<
l;a++)t[a]._index=a;return u},addNamed:function(t,e,n,i){(e[n]=e[n]||[]).push(i),n in t||(t[n]=i)},removeNamed:function(t,e,n,i){var r=e[n],s=r?r.indexOf(i):-1;
s!==-1&&(t[n]==i&&delete t[n],r.splice(s,1),r.length?t[n]=r[0]:delete e[n])},capitalize:function(t){return t.replace(/\b[a-z]/g,function(e){return e.toUpperCase()})},
camelize:function(t){return t.replace(/-(.)/g,function(e,n){return n.toUpperCase()})},hyphenate:function(t){return t.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}}});
var $={on:function(t,e){if(typeof t!="string")w.each(t,function(s,a){this.on(a,s)},this);else{var n=this._eventTypes,i=n&&n[t];if(this===this.constructor.prototype&&
!(i&&i.classLevel))throw new Error("Unsupported class-level event: '"+t+"'.");var r=this._callbacks=this.hasOwnProperty("_callbacks")&&this._callbacks||{};r=r[t]=
r[t]||[],r.indexOf(e)===-1&&(r.push(e),i&&i.install&&r.length===1&&i.install.call(this,t))}return this},off:function(t,e){if(typeof t!="string"){w.each(t,function(a,o){
this.off(o,a)},this);return}var n=this._eventTypes,i=n&&n[t],r=this.hasOwnProperty("_callbacks")&&this._callbacks[t],s;return r&&(!e||(s=r.indexOf(e))!==-1&&r.length===
1?(i&&i.uninstall&&i.uninstall.call(this,t),delete this._callbacks[t]):s!==-1&&r.splice(s,1)),this},once:function(t,e){return this.on(t,function n(){e.apply(this,
arguments),this.off(t,n)})},emit:function(t,e){var n=this._getHandlers(t);if(!n.length)return!1;var i=w.slice(arguments,1),r=e&&e.target&&!e.currentTarget;r&&(e.
currentTarget=this);for(var s=0,a=n.length;s<a;s++)if(n[s].apply(this,i)==!1){e&&e.stop&&e.stop();break}return r&&delete e.currentTarget,!0},responds:function(t){
var e=this._callbacks;if(e){if(this.hasOwnProperty("_callbacks")&&e[t])return!0;for(var n=this.constructor.prototype;n&&n._callbacks;n=Object.getPrototypeOf(n))
if(n.hasOwnProperty("_callbacks")&&n._callbacks[t])return!0}return!1},_getHandlers:function(t){for(var e=[],n=this;n;n=Object.getPrototypeOf(n)){var i=n.hasOwnProperty(
"_callbacks")&&n._callbacks[t];i&&w.push(e,i)}return e},attach:"#on",detach:"#off",fire:"#emit",_installEvents:function(t){var e=this._eventTypes,n=this.hasOwnProperty(
"_callbacks")&&this._callbacks,i=t?"install":"uninstall";if(e){for(var r in n)if(n[r].length>0){var s=e[r],a=s&&s[i];a&&a.call(this,r)}}},statics:{on:function(t,e){
return this.prototype.on(t,e),this},off:function(t,e){return this.prototype.off(t,e),this},inject:function t(e){var n=e._events;if(n){var i={};w.each(n,function(r,s){
var a=typeof r=="string",o=a?r:s,u=w.capitalize(o),l=o.substring(2).toLowerCase();if(i[l]=a?{}:r,o="_"+o,e["get"+u]=function(){return this.hasOwnProperty(o)?this[o]:
null},e["set"+u]=function(f){var g=this["get"+u]();g&&this.off(l,g),f&&this.on(l,f),this[o]=f},!a&&r.classLevel){var h=e.statics=e.statics||{};h["get"+u]=function(){
return this.prototype["get"+u]()},h["set"+u]=function(f){this.prototype["set"+u](f)}}}),e._eventTypes=i}return t.base.apply(this,arguments)}}},tt=w.extend({_class:"\
PaperScope",initialize:function t(){ce=this,this.settings=new w({applyMatrix:!0,insertItems:!0,handleSize:4,segmentSize:null,hitTolerance:0,scaleStrokes:!1}),this.
_project=null,this.projects=[],this.tools=[],this._id=t._id++,t._scopes[this._id]=this;var e=t.prototype;if(this.support||(e.support={nativeBlendModes:mi.nativeModes}),
!this.agent){var n=O.navigator.userAgent.toLowerCase(),i=(/(darwin|win|mac|linux|freebsd|sunos)/.exec(n)||[])[0],r=i==="darwin"?"mac":i,s=e.agent=e.browser={platform:r};
r&&(s[r]=!0),n.replace(/(opera|chrome|safari|webkit|firefox|msie|trident|atom|node|jsdom)\/?\s*([.\d]+)(?:.*version\/([.\d]+))?(?:.*rv\:v?([.\d]+))?/g,function(a,o,u,l,h){
if(!s.chrome){var f=o==="opera"?l:/^(node|trident)$/.test(o)?h:u;s.version=f,s.versionNumber=parseFloat(f),o={trident:"msie",jsdom:"node"}[o]||o,s.name=o,s[o]=!0}}),
s.chrome&&delete s.webkit,s.atom&&delete s.chrome}},version:"0.17.0",getProject:function(){return this._project},setProject:function(t){this._project=t},getView:function(){
var t=this._project;return t&&t._view},getPaper:function(){return this},execute:function(t,e){},install:function(t){var e=this;w.each(["project","view","tool"],
function(i){w.define(t,i,{configurable:!0,get:function(){return e[i]}})});for(var n in this)!/^_/.test(n)&&this[n]&&!(n in t)&&(t[n]=this[n])},setup:function(t){
return ce=this,this.project=new tn(t),this},createCanvas:function(t,e){return Le.getCanvas(t,e)},activate:function(){ce=this},clear:function(){for(var t=this.projects,
e=this.tools,n=t.length-1;n>=0;n--)t[n].remove();for(var n=e.length-1;n>=0;n--)e[n].remove()},remove:function(){this.clear(),delete tt._scopes[this._id]},statics:new function(){
function t(e){return e+="Attribute",function(n,i){return n[e](i)||n[e]("data-paper-"+i)}}return{_scopes:{},_id:0,get:function(e){return this._scopes[e]||null},getAttribute:t(
"get"),hasAttribute:t("has")}}}),rt=w.extend($,{initialize:function(t){this._scope=ce,this._index=this._scope[this._list].push(this)-1,(t||!this._scope[this._reference])&&
this.activate()},activate:function(){if(!this._scope)return!1;var t=this._scope[this._reference];return t&&t!==this&&t.emit("deactivate"),this._scope[this._reference]=
this,this.emit("activate",t),!0},isActive:function(){return this._scope[this._reference]===this},getScope:function(){return this._scope},remove:function(){return this.
_index==null?!1:(w.splice(this._scope[this._list],null,this._index,1),this._scope[this._reference]==this&&(this._scope[this._reference]=null,this.emit("deactiva\
te")),this._scope=null,!0)},getView:function(){return this._scope.getView()}}),dt={findItemBoundsCollisions:function(t,e,n){function i(a){for(var o=new Array(a.
length),u=0;u<a.length;u++){var l=a[u].getBounds();o[u]=[l.left,l.top,l.right,l.bottom]}return o}var r=i(t),s=!e||e===t?r:i(e);return this.findBoundsCollisions(
r,s,n||0)},findCurveBoundsCollisions:function(t,e,n){function i(a){for(var o=Math.min,u=Math.max,l=new Array(a.length),h=0;h<a.length;h++){var f=a[h];l[h]=[o(f[0],
f[2],f[4],f[6]),o(f[1],f[3],f[5],f[7]),u(f[0],f[2],f[4],f[6]),u(f[1],f[3],f[5],f[7])]}return l}var r=i(t),s=!e||e===t?r:i(e);return this.findBoundsCollisions(r,
s,n||0)},findBoundsCollisions:function(t,e,n,i){var r=!e||t===e,s=r?t:t.concat(e),a=t.length,o=s.length;function u(H,x,z){for(var D=0,q=H.length;D<q;){var Z=q+D>>>
1;s[H[Z]][x]<z?D=Z+1:q=Z}return D-1}for(var l=i?1:0,h=l+2,f=i?0:1,g=f+2,d=new Array(o),p=0;p<o;p++)d[p]=p;d.sort(function(H,x){return s[H][l]-s[x][l]});for(var m=[],
b=new Array(a),p=0;p<o;p++){var C=d[p],L=s[C],B=r?C:C-a,T=C<a,E=r||!T,M=T?[]:null;if(m.length){var I=u(m,h,L[l]-n)+1;m.splice(0,I);for(var _=L[g],v=L[f],S=0;S<m.
length;S++){var N=m[S],c=s[N],y=N<a,P=r||N>=a;(T&&P||E&&y)&&_>=c[f]-n&&v<=c[g]+n&&(T&&P&&M.push(r?N:N-a),E&&y&&b[N].push(B))}}if(T&&(t===e&&M.push(C),b[C]=M),m.
length){var k=L[h],V=u(m,h,k);m.splice(V+1,0,C)}else m.push(C)}for(var p=0;p<b.length;p++){var R=b[p];R&&R.sort(function(x,z){return x-z})}return b}},ct=w.extend(
{initialize:function(t){this.precision=w.pick(t,5),this.multiplier=Math.pow(10,this.precision)},number:function(t){return this.precision<16?Math.round(t*this.multiplier)/
this.multiplier:t},pair:function(t,e,n){return this.number(t)+(n||",")+this.number(e)},point:function(t,e){return this.number(t.x)+(e||",")+this.number(t.y)},size:function(t,e){
return this.number(t.width)+(e||",")+this.number(t.height)},rectangle:function(t,e){return this.point(t,e)+(e||",")+this.size(t,e)}});ct.instance=new ct;var st=new function(){
var t=[0,.20778495500789848,.4058451513773972,.5860872354676911,.7415311855993945,.8648644233597691,.9491079123427585,.9914553711208126],e=[.20948214108472782,.20443294007529889,
.19035057806478542,.1690047266392679,.14065325971552592,.10479001032225019,.06309209262997856,.022935322010529224],n=[.4179591836734694,.3818300505051189,.27970539148927664,
.1294849661688697],i=Math.abs,r=Math.sqrt,s=Math.pow,a=Math.log2||function(p){return Math.log(p)*Math.LOG2E},o=1e-12,u=112e-18;function l(p,m,b){for(var C=(b-m)*
.5,L=C+m,B=p(L),T=e[0]*B,E=n[0]*B,M=1;M<8;M++){var I=C*t[M];B=p(L+I)+p(L-I),T+=e[M]*B,M&1||(E+=n[M>>1]*B)}return[C*T,i(C*(T-E))]}function h(p,m,b,C,L){var B=(m+
b)*.5;return C[1]<=L||B===m||B===b?C[0]:h(p,m,B,l(p,m,B),L)+h(p,B,b,l(p,B,b),L)}function f(p,m,b){return p<m?m:p>b?b:p}function g(p,m,b){function C(N){var c=N*134217729,
y=N-c,P=y+c,k=N-P;return[P,k]}var L=m*m-p*b,B=m*m+p*b;if(i(L)*3<B){var T=C(p),E=C(m),M=C(b),I=m*m,_=E[0]*E[0]-I+2*E[0]*E[1]+E[1]*E[1],v=p*b,S=T[0]*M[0]-v+T[0]*M[1]+
T[1]*M[0]+T[1]*M[1];L=I-v+(_-S)}return L}function d(){var p=Math.max.apply(Math,arguments);return p&&(p<1e-8||p>1e8)?s(2,-Math.round(a(p))):0}return{EPSILON:o,MACHINE_EPSILON:u,
CURVETIME_EPSILON:1e-8,GEOMETRIC_EPSILON:1e-7,TRIGONOMETRIC_EPSILON:1e-8,ANGULAR_EPSILON:1e-5,KAPPA:4*(r(2)-1)/3,getEpsilon:function(p,m){return Math.max(o,p*4*
u,m||0)},isZero:function(p){return p>=-o&&p<=o},isMachineZero:function(p){return p>=-u&&p<=u},clamp:f,integrate:function(p,m,b,C){var L=l(p,m,b);return h(p,m,b,
L,i(L[0])*C)},gauss:function(p,m,b){for(var C=(b-m)*.5,L=C+m,B=n[0]*p(L),T=2;T<8;T+=2){var E=C*t[T];B+=n[T>>1]*(p(L+E)+p(L-E))}return C*B},findRoot:function(p,m,b,C,L,B,T){
for(var E=0;E<B;E++){var M=p(b),I=M/m(b),_=b-I;if(i(I)<T){b=_;break}M>0?L=b:C=b,b=_>C&&_<L?_:(C+L)*.5}return f(b,C,L)},findSignChange:function(p,m,b,C,L,B){var T=C<
0?1:-1,E=Math.max(Math.ceil(a((b-m)/B))-1,0),M=B*Math.pow(2,E+1),I=.2/(b-m);for(C*=T,L*=T;b-m>2*B;){var _=(m+b)/2,v=M-(b-m)/2,S=(L*m-C*b)/(L-C),N=_-S,c=I*(b-m)*
(b-m),y=c<=i(N)?S+(N<0?-c:c):_,P=i(y-_)<=v?y:_-(N<0?-v:v),k=T*p(P);if(k>0)b=P,L=k;else if(k<0)m=P,C=k;else return P;M/=2}return(m+b)/2},solveQuadratic:function(p,m,b,C,L,B){
var T,E=1/0;if(i(p)<o){if(i(m)<o)return i(b)<o?-1:0;T=-b/m}else{m*=-.5;var M=g(p,m,b);if(M&&i(M)<u){var I=d(i(p),i(m),i(b));I&&(p*=I,m*=I,b*=I,M=g(p,m,b))}if(M>=
-u){var _=M<0?0:r(M),v=m+(m<0?-_:_);v===0?(T=b/p,E=-T):(T=v/p,E=b/v)}}var S=0,N=L==null,c=L-o,y=B+o;return isFinite(T)&&(N||T>c&&T<y)&&(C[S++]=N?T:f(T,L,B)),E!==
T&&isFinite(E)&&(N||E>c&&E<y)&&(C[S++]=N?E:f(E,L,B)),S},solveCubic:function(p,m,b,C,L,B,T){var E=d(i(p),i(m),i(b),i(C)),M,I,_,v,S;E&&(p*=E,m*=E,b*=E,C*=E);function N(z){
M=z;var D=p*M;I=D+m,_=I*M+b,v=(D+I)*M+_,S=_*M+C}if(i(p)<o)p=m,I=b,_=C,M=1/0;else if(i(C)<o)I=m,_=b,M=0;else{N(-(m/p)/3);var c=S/p,y=s(i(c),1/3),P=c<0?-1:1,k=-v/
p,V=k>0?1.324717957244746*Math.max(y,r(k)):y,R=M-P*V;if(R!==M){do N(R),R=v===0?M:M-S/v/(1+u);while(P*R>P*M);i(p)*M*M>i(C/M)&&(_=-C/M,I=(_-b)/M)}}var H=st.solveQuadratic(
p,I,_,L,B,T),x=B==null;return isFinite(M)&&(H===0||H>0&&M!==L[0]&&M!==L[1])&&(x||M>B-o&&M<T+o)&&(L[H++]=x?M:f(M,B,T)),H},solveBernstein:function(p,m,b,C){var L=0;
function B(M,I){for(var _=[],v=[],S=[],N=[],c=M.slice(),y=I.slice(),P=c.length;P>0;P--){_.push(c[0]),v.unshift(c[P-1]),S.push(y[0]),N.unshift(y[P-1]);for(var k=0;k<
P-1;k++)c[k]=(c[k]+c[k+1])/2,y[k]=(y[k]+y[k+1])/2+u*i(c[k])}return[_,v,S,N]}function T(M,I){for(var _=M.slice(),v=_.length-1;v>0;v--)for(var S=0;S<v;S++)_[S]=_[S]+
(_[S+1]-_[S])*I;return _[0]}function E(M,I,_,v){for(var S=0,N=0,c=0,y=0,P=M.length;y<P;y++){var k=M[y];if(i(k)<=I[y])N++;else{var V=k>0?1:-1;c&&V!==c&&S++,c=V}}
if(N===M.length||(S||N)&&v-_<=C)b[L++]=(_+v)/2;else if(S===1&&!N){for(var R=0,H=1,x=M[0]<0;_+(v-_)*R<_+(v-_)*H&&(R+H)/2>R&&(R+H)/2<H;){var z=(R+H)/2;T(M,z)<0===
x?R=z:H=z}b[L++]=_+(v-_)*(R+H)/2}else if(S||N){var D=B(M,I),q=(_+v)/2;E(D[0],D[2],_,q),E(D[1],D[3],q,v)}}return E(p,m,0,1),L}}},zt={_id:1,_pools:{},get:function(t){
if(t){var e=this._pools[t];return e||(e=this._pools[t]={_id:1}),e._id++}else return this._id++}},F=w.extend({_class:"Point",_readIndex:!0,initialize:function(e,n){
var i=typeof e,r=this.__read,s=0;if(i==="number"){var a=typeof n=="number";this._set(e,a?n:e),r&&(s=a?2:1)}else if(i==="undefined"||e===null)this._set(0,0),r&&(s=
e===null?1:0);else{var o=i==="string"?e.split(/[\s,]+/)||[]:e;s=1,Array.isArray(o)?this._set(+o[0],+(o.length>1?o[1]:o[0])):"x"in o?this._set(o.x||0,o.y||0):"wi\
dth"in o?this._set(o.width||0,o.height||0):"angle"in o?(this._set(o.length||0,0),this.setAngle(o.angle||0)):"angleInRadians"in o?(this._set(o.length||0,0),this.
setAngleInRadians(o.angleInRadians||0)):(this._set(0,0),s=0)}return r&&(this.__read=s),this},set:"#initialize",_set:function(t,e){return this.x=t,this.y=e,this},
equals:function(t){return this===t||t&&(this.x===t.x&&this.y===t.y||Array.isArray(t)&&this.x===t[0]&&this.y===t[1])||!1},clone:function(){return new F(this.x,this.
y)},toString:function(){var t=ct.instance;return"{ x: "+t.number(this.x)+", y: "+t.number(this.y)+" }"},_serialize:function(t){var e=t.formatter;return[e.number(
this.x),e.number(this.y)]},getValues:function(){return[this.x,this.y]},getLength:function(){return Math.sqrt(this.x*this.x+this.y*this.y)},setLength:function(t){
if(this.isZero()){var e=this._angle||0;this._set(Math.cos(e)*t,Math.sin(e)*t)}else{var n=t/this.getLength();st.isZero(n)&&this.getAngle(),this._set(this.x*n,this.
y*n)}},getAngle:function(){return this.getAngleInRadians.apply(this,arguments)*180/Math.PI},setAngle:function(t){this.setAngleInRadians.call(this,t*Math.PI/180)},
getAngleInDegrees:"#getAngle",setAngleInDegrees:"#setAngle",getAngleInRadians:function(){if(arguments.length){var t=F.read(arguments),e=this.getLength()*t.getLength();
if(st.isZero(e))return NaN;var n=this.dot(t)/e;return Math.acos(n<-1?-1:n>1?1:n)}else return this.isZero()?this._angle||0:this._angle=Math.atan2(this.y,this.x)},
setAngleInRadians:function(t){if(this._angle=t,!this.isZero()){var e=this.getLength();this._set(Math.cos(t)*e,Math.sin(t)*e)}},getQuadrant:function(){return this.
x>=0?this.y>=0?1:4:this.y>=0?2:3}},{beans:!1,getDirectedAngle:function(){var t=F.read(arguments);return Math.atan2(this.cross(t),this.dot(t))*180/Math.PI},getDistance:function(){
var t=arguments,e=F.read(t),n=e.x-this.x,i=e.y-this.y,r=n*n+i*i,s=w.read(t);return s?r:Math.sqrt(r)},normalize:function(t){t===A&&(t=1);var e=this.getLength(),n=e!==
0?t/e:0,i=new F(this.x*n,this.y*n);return n>=0&&(i._angle=this._angle),i},rotate:function(t,e){if(t===0)return this.clone();t=t*Math.PI/180;var n=e?this.subtract(
e):this,i=Math.sin(t),r=Math.cos(t);return n=new F(n.x*r-n.y*i,n.x*i+n.y*r),e?n.add(e):n},transform:function(t){return t?t._transformPoint(this):this},add:function(){
var t=F.read(arguments);return new F(this.x+t.x,this.y+t.y)},subtract:function(){var t=F.read(arguments);return new F(this.x-t.x,this.y-t.y)},multiply:function(){
var t=F.read(arguments);return new F(this.x*t.x,this.y*t.y)},divide:function(){var t=F.read(arguments);return new F(this.x/t.x,this.y/t.y)},modulo:function(){var t=F.
read(arguments);return new F(this.x%t.x,this.y%t.y)},negate:function(){return new F(-this.x,-this.y)},isInside:function(){return vt.read(arguments).contains(this)},
isClose:function(){var t=arguments,e=F.read(t),n=w.read(t);return this.getDistance(e)<=n},isCollinear:function(){var t=F.read(arguments);return F.isCollinear(this.
x,this.y,t.x,t.y)},isColinear:"#isCollinear",isOrthogonal:function(){var t=F.read(arguments);return F.isOrthogonal(this.x,this.y,t.x,t.y)},isZero:function(){var t=st.
isZero;return t(this.x)&&t(this.y)},isNaN:function(){return isNaN(this.x)||isNaN(this.y)},isInQuadrant:function(t){return this.x*(t>1&&t<4?-1:1)>=0&&this.y*(t>2?
-1:1)>=0},dot:function(){var t=F.read(arguments);return this.x*t.x+this.y*t.y},cross:function(){var t=F.read(arguments);return this.x*t.y-this.y*t.x},project:function(){
var t=F.read(arguments),e=t.isZero()?0:this.dot(t)/t.dot(t);return new F(t.x*e,t.y*e)},clamp:function(){var t=arguments,e=F.read(t),n=F.read(t);return new F(st.
clamp(this.x,e.x,n.x),st.clamp(this.y,e.y,n.y))},statics:{min:function(){var t=arguments,e=F.read(t),n=F.read(t);return new F(Math.min(e.x,n.x),Math.min(e.y,n.y))},
max:function(){var t=arguments,e=F.read(t),n=F.read(t);return new F(Math.max(e.x,n.x),Math.max(e.y,n.y))},random:function(){return new F(Math.random(),Math.random())},
isCollinear:function(t,e,n,i){return Math.abs(t*i-e*n)<=Math.sqrt((t*t+e*e)*(n*n+i*i))*1e-8},isOrthogonal:function(t,e,n,i){return Math.abs(t*n+e*i)<=Math.sqrt(
(t*t+e*e)*(n*n+i*i))*1e-8}}},w.each(["round","ceil","floor","abs"],function(t){var e=Math[t];this[t]=function(){return new F(e(this.x),e(this.y))}},{})),Ft=F.extend(
{initialize:function(e,n,i,r){this._x=e,this._y=n,this._owner=i,this._setter=r},_set:function(t,e,n){return this._x=t,this._y=e,n||this._owner[this._setter](this),
this},getX:function(){return this._x},setX:function(t){this._x=t,this._owner[this._setter](this)},getY:function(){return this._y},setY:function(t){this._y=t,this.
_owner[this._setter](this)},isSelected:function(){return!!(this._owner._selection&this._getSelection())},setSelected:function(t){this._owner._changeSelection(this.
_getSelection(),t)},_getSelection:function(){return this._setter==="setPosition"?4:0}}),ht=w.extend({_class:"Size",_readIndex:!0,initialize:function(e,n){var i=typeof e,
r=this.__read,s=0;if(i==="number"){var a=typeof n=="number";this._set(e,a?n:e),r&&(s=a?2:1)}else if(i==="undefined"||e===null)this._set(0,0),r&&(s=e===null?1:0);else{
var o=i==="string"?e.split(/[\s,]+/)||[]:e;s=1,Array.isArray(o)?this._set(+o[0],+(o.length>1?o[1]:o[0])):"width"in o?this._set(o.width||0,o.height||0):"x"in o?this.
_set(o.x||0,o.y||0):(this._set(0,0),s=0)}return r&&(this.__read=s),this},set:"#initialize",_set:function(t,e){return this.width=t,this.height=e,this},equals:function(t){
return t===this||t&&(this.width===t.width&&this.height===t.height||Array.isArray(t)&&this.width===t[0]&&this.height===t[1])||!1},clone:function(){return new ht(
this.width,this.height)},toString:function(){var t=ct.instance;return"{ width: "+t.number(this.width)+", height: "+t.number(this.height)+" }"},_serialize:function(t){
var e=t.formatter;return[e.number(this.width),e.number(this.height)]},getValues:function(){return[this.width,this.height]},add:function(){var t=ht.read(arguments);
return new ht(this.width+t.width,this.height+t.height)},subtract:function(){var t=ht.read(arguments);return new ht(this.width-t.width,this.height-t.height)},multiply:function(){
var t=ht.read(arguments);return new ht(this.width*t.width,this.height*t.height)},divide:function(){var t=ht.read(arguments);return new ht(this.width/t.width,this.
height/t.height)},modulo:function(){var t=ht.read(arguments);return new ht(this.width%t.width,this.height%t.height)},negate:function(){return new ht(-this.width,
-this.height)},isZero:function(){var t=st.isZero;return t(this.width)&&t(this.height)},isNaN:function(){return isNaN(this.width)||isNaN(this.height)},statics:{min:function(t,e){
return new ht(Math.min(t.width,e.width),Math.min(t.height,e.height))},max:function(t,e){return new ht(Math.max(t.width,e.width),Math.max(t.height,e.height))},random:function(){
return new ht(Math.random(),Math.random())}}},w.each(["round","ceil","floor","abs"],function(t){var e=Math[t];this[t]=function(){return new ht(e(this.width),e(this.
height))}},{})),me=ht.extend({initialize:function(e,n,i,r){this._width=e,this._height=n,this._owner=i,this._setter=r},_set:function(t,e,n){return this._width=t,
this._height=e,n||this._owner[this._setter](this),this},getWidth:function(){return this._width},setWidth:function(t){this._width=t,this._owner[this._setter](this)},
getHeight:function(){return this._height},setHeight:function(t){this._height=t,this._owner[this._setter](this)}}),vt=w.extend({_class:"Rectangle",_readIndex:!0,
beans:!0,initialize:function(e,n,i,r){var s=arguments,a=typeof e,o;if(a==="number")this._set(e,n,i,r),o=4;else if(a==="undefined"||e===null)this._set(0,0,0,0),o=
e===null?1:0;else if(s.length===1||Array.isArray(e)&&e.length===4||e.x!==A&&e.width!==A){if(Array.isArray(e))this._set.apply(this,e),o=1;else if(e.x!==A||e.width!==
A)this._set(e.x||0,e.y||0,e.width||0,e.height||0),o=1;else if(e.from===A&&e.to===A){var u=new En;w.readSupported(s,u)&&(o=1),this._set(u.x,u.y,u.width,u.height)}}
if(o===A){var l=F.readNamed(s,"from"),h=w.peek(s),f=l.x,g=l.y,d,p;if(h&&h.x!==A||w.hasNamed(s,"to")){var m=F.readNamed(s,"to");d=m.x-f,p=m.y-g,d<0&&(f=m.x,d=-d),
p<0&&(g=m.y,p=-p)}else{var b=ht.read(s);d=b.width,p=b.height}this._set(f,g,d,p),o=s.__index}var C=s.__filtered;return C&&(this.__filtered=C),this.__read&&(this.
__read=o),this},set:"#initialize",_set:function(t,e,n,i){return this.x=t,this.y=e,this.width=n,this.height=i,this},clone:function(){return new vt(this.x,this.y,
this.width,this.height)},equals:function(t){var e=w.isPlainValue(t)?vt.read(arguments):t;return e===this||e&&this.x===e.x&&this.y===e.y&&this.width===e.width&&this.
height===e.height||!1},toString:function(){var t=ct.instance;return"{ x: "+t.number(this.x)+", y: "+t.number(this.y)+", width: "+t.number(this.width)+", height:\
 "+t.number(this.height)+" }"},_serialize:function(t){var e=t.formatter;return[e.number(this.x),e.number(this.y),e.number(this.width),e.number(this.height)]},getValues:function(){
return[this.x,this.y,this.width,this.height]},getPoint:function(t){var e=t?F:Ft;return new e(this.x,this.y,this,"setPoint")},setPoint:function(){var t=F.read(arguments);
this.x=t.x,this.y=t.y},getSize:function(t){var e=t?ht:me;return new e(this.width,this.height,this,"setSize")},setSize:function(){var t=ht.read(arguments);this.width=
t.width,this.height=t.height},getLeft:function(){return this.x},setLeft:function(t){this.width-=t-this.x,this.x=t},getTop:function(){return this.y},setTop:function(t){
this.height-=t-this.y,this.y=t},getRight:function(){return this.x+this.width},setRight:function(t){this.width=t-this.x},getBottom:function(){return this.y+this.
height},setBottom:function(t){this.height=t-this.y},getCenterX:function(){return this.x+this.width/2},setCenterX:function(t){this.x=t-this.width/2},getCenterY:function(){
return this.y+this.height/2},setCenterY:function(t){this.y=t-this.height/2},getCenter:function(t){var e=t?F:Ft;return new e(this.getCenterX(),this.getCenterY(),
this,"setCenter")},setCenter:function(){var t=F.read(arguments);return this.setCenterX(t.x),this.setCenterY(t.y),this},getArea:function(){return this.width*this.
height},isEmpty:function(){return this.width===0||this.height===0},contains:function(t){return t&&t.width!==A||(Array.isArray(t)?t:arguments).length===4?this._containsRectangle(
vt.read(arguments)):this._containsPoint(F.read(arguments))},_containsPoint:function(t){var e=t.x,n=t.y;return e>=this.x&&n>=this.y&&e<=this.x+this.width&&n<=this.
y+this.height},_containsRectangle:function(t){var e=t.x,n=t.y;return e>=this.x&&n>=this.y&&e+t.width<=this.x+this.width&&n+t.height<=this.y+this.height},intersects:function(){
var t=vt.read(arguments),e=w.read(arguments)||0;return t.x+t.width>this.x-e&&t.y+t.height>this.y-e&&t.x<this.x+this.width+e&&t.y<this.y+this.height+e},intersect:function(){
var t=vt.read(arguments),e=Math.max(this.x,t.x),n=Math.max(this.y,t.y),i=Math.min(this.x+this.width,t.x+t.width),r=Math.min(this.y+this.height,t.y+t.height);return new vt(
e,n,i-e,r-n)},unite:function(){var t=vt.read(arguments),e=Math.min(this.x,t.x),n=Math.min(this.y,t.y),i=Math.max(this.x+this.width,t.x+t.width),r=Math.max(this.
y+this.height,t.y+t.height);return new vt(e,n,i-e,r-n)},include:function(){var t=F.read(arguments),e=Math.min(this.x,t.x),n=Math.min(this.y,t.y),i=Math.max(this.
x+this.width,t.x),r=Math.max(this.y+this.height,t.y);return new vt(e,n,i-e,r-n)},expand:function(){var t=ht.read(arguments),e=t.width,n=t.height;return new vt(this.
x-e/2,this.y-n/2,this.width+e,this.height+n)},scale:function(){var t=arguments,e=F.read(t),n=F.read(t,0,{readNull:!0})||this.getCenter(!0);return new vt(this.getTopLeft(
!0).subtract(n).multiply(e).add(n),this.getBottomRight(!0).subtract(n).multiply(e).add(n))}},w.each([["Top","Left"],["Top","Right"],["Bottom","Left"],["Bottom",
"Right"],["Left","Center"],["Top","Center"],["Right","Center"],["Bottom","Center"]],function(t,e){var n=t.join(""),i=/^[RL]/.test(n);e>=4&&(t[1]+=i?"Y":"X");var r=t[i?
0:1],s=t[i?1:0],a="get"+r,o="get"+s,u="set"+r,l="set"+s,h="get"+n,f="set"+n;this[h]=function(g){var d=g?F:Ft;return new d(this[a](),this[o](),this,f)},this[f]=function(){
var g=F.read(arguments);this[u](g.x),this[l](g.y)}},{beans:!0})),an=vt.extend({initialize:function(e,n,i,r,s,a){this._set(e,n,i,r,!0),this._owner=s,this._setter=
a},_set:function(t,e,n,i,r){return this._x=t,this._y=e,this._width=n,this._height=i,r||this._owner[this._setter](this),this}},new function(){var t=vt.prototype;
return w.each(["x","y","width","height"],function(e){var n=w.capitalize(e),i="_"+e;this["get"+n]=function(){return this[i]},this["set"+n]=function(r){this[i]=r,
this._dontNotify||this._owner[this._setter](this)}},w.each(["Point","Size","Center","Left","Top","Right","Bottom","CenterX","CenterY","TopLeft","TopRight","Bott\
omLeft","BottomRight","LeftCenter","TopCenter","RightCenter","BottomCenter"],function(e){var n="set"+e;this[n]=function(){this._dontNotify=!0,t[n].apply(this,arguments),
this._dontNotify=!1,this._owner[this._setter](this)}},{isSelected:function(){return!!(this._owner._selection&this._getSelection())},setSelected:function(e){var n=this.
_owner;n._changeSelection&&n._changeSelection(this._getSelection(),e)},_getSelection:function(){return this._setter==="setStrokeBounds"?8:2}}))}),En=vt.extend({
beans:!0,_fw:1,_fh:1,setSize:function(){var t=ht.read(arguments),e=this._sx,n=this._sy,i=t.width,r=t.height;e&&(this.x+=(this.width-i)*e),n&&(this.y+=(this.height-
r)*n),this.width=i,this.height=r,this._fw=this._fh=1},setLeft:function(t){if(!this._fw){var e=t-this.x;this.width-=this._sx===.5?e*2:e}this.x=t,this._sx=this._fw=
0},setTop:function(t){if(!this._fh){var e=t-this.y;this.height-=this._sy===.5?e*2:e}this.y=t,this._sy=this._fh=0},setRight:function(t){if(!this._fw){var e=t-this.
x;this.width=this._sx===.5?e*2:e}this.x=t-this.width,this._sx=1,this._fw=0},setBottom:function(t){if(!this._fh){var e=t-this.y;this.height=this._sy===.5?e*2:e}this.
y=t-this.height,this._sy=1,this._fh=0},setCenterX:function(t){this._fw||this._sx===.5?this.x=t-this.width/2:(this._sx&&(this.x+=(t-this.x)*2*this._sx),this.width=
(t-this.x)*2),this._sx=.5,this._fw=0},setCenterY:function(t){this._fh||this._sy===.5?this.y=t-this.height/2:(this._sy&&(this.y+=(t-this.y)*2*this._sy),this.height=
(t-this.y)*2),this._sy=.5,this._fh=0}}),Ot=w.extend({_class:"Matrix",initialize:function t(e,n){var i=arguments,r=i.length,s=!0;if(r>=6?this._set.apply(this,i):
r===1||r===2?e instanceof t?this._set(e._a,e._b,e._c,e._d,e._tx,e._ty,n):Array.isArray(e)?this._set.apply(this,n?e.concat([n]):e):s=!1:r?s=!1:this.reset(),!s)throw new Error(
"Unsupported matrix parameters");return this},set:"#initialize",_set:function(t,e,n,i,r,s,a){return this._a=t,this._b=e,this._c=n,this._d=i,this._tx=r,this._ty=
s,a||this._changed(),this},_serialize:function(t,e){return w.serialize(this.getValues(),t,!0,e)},_changed:function(){var t=this._owner;t&&(t._applyMatrix?t.transform(
null,!0):t._changed(25))},clone:function(){return new Ot(this._a,this._b,this._c,this._d,this._tx,this._ty)},equals:function(t){return t===this||t&&this._a===t.
_a&&this._b===t._b&&this._c===t._c&&this._d===t._d&&this._tx===t._tx&&this._ty===t._ty},toString:function(){var t=ct.instance;return"[["+[t.number(this._a),t.number(
this._c),t.number(this._tx)].join(", ")+"], ["+[t.number(this._b),t.number(this._d),t.number(this._ty)].join(", ")+"]]"},reset:function(t){return this._a=this._d=
1,this._b=this._c=this._tx=this._ty=0,t||this._changed(),this},apply:function(t,e){var n=this._owner;return n?(n.transform(null,w.pick(t,!0),e),this.isIdentity()):
!1},translate:function(){var t=F.read(arguments),e=t.x,n=t.y;return this._tx+=e*this._a+n*this._c,this._ty+=e*this._b+n*this._d,this._changed(),this},scale:function(){
var t=arguments,e=F.read(t),n=F.read(t,0,{readNull:!0});return n&&this.translate(n),this._a*=e.x,this._b*=e.x,this._c*=e.y,this._d*=e.y,n&&this.translate(n.negate()),
this._changed(),this},rotate:function(t){t*=Math.PI/180;var e=F.read(arguments,1),n=e.x,i=e.y,r=Math.cos(t),s=Math.sin(t),a=n-n*r+i*s,o=i-n*s-i*r,u=this._a,l=this.
_b,h=this._c,f=this._d;return this._a=r*u+s*h,this._b=r*l+s*f,this._c=-s*u+r*h,this._d=-s*l+r*f,this._tx+=a*u+o*h,this._ty+=a*l+o*f,this._changed(),this},shear:function(){
var t=arguments,e=F.read(t),n=F.read(t,0,{readNull:!0});n&&this.translate(n);var i=this._a,r=this._b;return this._a+=e.y*this._c,this._b+=e.y*this._d,this._c+=e.
x*i,this._d+=e.x*r,n&&this.translate(n.negate()),this._changed(),this},skew:function(){var t=arguments,e=F.read(t),n=F.read(t,0,{readNull:!0}),i=Math.PI/180,r=new F(
Math.tan(e.x*i),Math.tan(e.y*i));return this.shear(r,n)},append:function(t,e){if(t){var n=this._a,i=this._b,r=this._c,s=this._d,a=t._a,o=t._c,u=t._b,l=t._d,h=t.
_tx,f=t._ty;this._a=a*n+u*r,this._c=o*n+l*r,this._b=a*i+u*s,this._d=o*i+l*s,this._tx+=h*n+f*r,this._ty+=h*i+f*s,e||this._changed()}return this},prepend:function(t,e){
if(t){var n=this._a,i=this._b,r=this._c,s=this._d,a=this._tx,o=this._ty,u=t._a,l=t._c,h=t._b,f=t._d,g=t._tx,d=t._ty;this._a=u*n+l*i,this._c=u*r+l*s,this._b=h*n+
f*i,this._d=h*r+f*s,this._tx=u*a+l*o+g,this._ty=h*a+f*o+d,e||this._changed()}return this},appended:function(t){return this.clone().append(t)},prepended:function(t){
return this.clone().prepend(t)},invert:function(){var t=null;if(this.isInvertible()){var e=this._a,n=this._b,i=this._c,r=this._d,s=this._tx,a=this._ty,o=e*r-n*i;
this._a=r/o,this._b=-n/o,this._c=-i/o,this._d=e/o,this._tx=(i*a-r*s)/o,this._ty=(n*s-e*a)/o,t=this}return t},inverted:function(){return this.clone().invert()},concatenate:"\
#append",preConcatenate:"#prepend",chain:"#appended",_shiftless:function(){return new Ot(this._a,this._b,this._c,this._d,0,0)},_orNullIfIdentity:function(){return this.
isIdentity()?null:this},isIdentity:function(){return this._a===1&&this._b===0&&this._c===0&&this._d===1&&this._tx===0&&this._ty===0},isInvertible:function(){var t=this.
_a*this._d-this._c*this._b;return t&&!isNaN(t)&&isFinite(this._tx)&&isFinite(this._ty)},_getMeanScale:function(){return Math.sqrt(Math.abs(this._a*this._d-this.
_b*this._c))},isSingular:function(){return!this.isInvertible()},transform:function(t,e,n){return arguments.length<3?this._transformPoint(F.read(arguments)):this.
_transformCoordinates(t,e,n)},_transformPoint:function(t,e,n){var i=t.x,r=t.y;return e||(e=new F),e._set(i*this._a+r*this._c+this._tx,i*this._b+r*this._d+this._ty,
n)},_transformCoordinates:function(t,e,n){for(var i=0,r=2*n;i<r;i+=2){var s=t[i],a=t[i+1];e[i]=s*this._a+a*this._c+this._tx,e[i+1]=s*this._b+a*this._d+this._ty}
return e},_transformCorners:function(t){var e=t.x,n=t.y,i=e+t.width,r=n+t.height,s=[e,n,i,n,i,r,e,r];return this._transformCoordinates(s,s,4)},_transformBounds:function(t,e){
for(var n=this._transformCorners(t),i=n.slice(0,2),r=i.slice(),s=2;s<8;s++){var a=n[s],o=s&1;a<i[o]?i[o]=a:a>r[o]&&(r[o]=a)}return e||(e=new vt),e._set(i[0],i[1],
r[0]-i[0],r[1]-i[1])},inverseTransform:function(){return this._inverseTransform(F.read(arguments))},_inverseTransform:function(t){var e=null;if(this.isInvertible()){
var n=this._a,i=this._b,r=this._c,s=this._d,a=n*s-i*r,o=t.x-this._tx,u=t.y-this._ty;e=new F((o*s-u*r)/a,(u*n-o*i)/a)}return e},decompose:function(){var t=this._a,
e=this._b,n=this._c,i=this._d,r=t*i-e*n,s=Math.sqrt,a=Math.atan2,o=180/Math.PI,u,l,h;if(t!==0||e!==0){var f=s(t*t+e*e);u=Math.acos(t/f)*(e>0?1:-1),l=[f,r/f],h=[
a(t*n+e*i,f*f),0]}else if(n!==0||i!==0){var g=s(n*n+i*i);u=Math.asin(n/g)*(i>0?1:-1),l=[r/g,g],h=[0,a(t*n+e*i,g*g)]}else u=0,h=l=[0,0];return{translation:this.getTranslation(),
rotation:u*o,scaling:new F(l),skewing:new F(h[0]*o,h[1]*o)}},getValues:function(){return[this._a,this._b,this._c,this._d,this._tx,this._ty]},getTranslation:function(){
return new F(this._tx,this._ty)},getScaling:function(){return this.decompose().scaling},getRotation:function(){return this.decompose().rotation},applyToContext:function(t){
this.isIdentity()||t.transform(this._a,this._b,this._c,this._d,this._tx,this._ty)},statics:{_getCircleExtents:function(t,e){if(!e)return[t,t];var n=e._a,i=e._b,
r=e._c,s=e._d;return[t*Math.sqrt(n*n+r*r),t*Math.sqrt(i*i+s*s)]}}},w.each(["a","b","c","d","tx","ty"],function(t){var e=w.capitalize(t),n="_"+t;this["get"+e]=function(){
return this[n]},this["set"+e]=function(i){this[n]=i,this._changed()}},{})),ke=w.extend({_class:"Line",initialize:function(e,n,i,r,s){var a=!1;arguments.length>=
4?(this._px=e,this._py=n,this._vx=i,this._vy=r,a=s):(this._px=e.x,this._py=e.y,this._vx=n.x,this._vy=n.y,a=i),a||(this._vx-=this._px,this._vy-=this._py)},getPoint:function(){
return new F(this._px,this._py)},getVector:function(){return new F(this._vx,this._vy)},getLength:function(){return this.getVector().getLength()},intersect:function(t,e){
return ke.intersect(this._px,this._py,this._vx,this._vy,t._px,t._py,t._vx,t._vy,!0,e)},getSide:function(t,e){return ke.getSide(this._px,this._py,this._vx,this._vy,
t.x,t.y,!0,e)},getDistance:function(t){return Math.abs(this.getSignedDistance(t))},getSignedDistance:function(t){return ke.getSignedDistance(this._px,this._py,this.
_vx,this._vy,t.x,t.y,!0)},isCollinear:function(t){return F.isCollinear(this._vx,this._vy,t._vx,t._vy)},isOrthogonal:function(t){return F.isOrthogonal(this._vx,this.
_vy,t._vx,t._vy)},statics:{intersect:function(t,e,n,i,r,s,a,o,u,l){u||(n-=t,i-=e,a-=r,o-=s);var h=n*o-i*a;if(!st.isMachineZero(h)){var f=t-r,g=e-s,d=(a*g-o*f)/h,
p=(n*g-i*f)/h,m=1e-12,b=-m,C=1+m;if(l||b<d&&d<C&&b<p&&p<C)return l||(d=d<=0?0:d>=1?1:d),new F(t+d*n,e+d*i)}},getSide:function(t,e,n,i,r,s,a,o){a||(n-=t,i-=e);var u=r-
t,l=s-e,h=u*i-l*n;return!o&&st.isMachineZero(h)&&(h=(u*n+u*n)/(n*n+i*i),h>=0&&h<=1&&(h=0)),h<0?-1:h>0?1:0},getSignedDistance:function(t,e,n,i,r,s,a){return a||(n-=
t,i-=e),n===0?i>0?r-t:t-r:i===0?n<0?s-e:e-s:((r-t)*i-(s-e)*n)/(i>n?Math.abs(i)*Math.sqrt(1+n*n/(i*i)):Math.abs(n)*Math.sqrt(1+i*i/(n*n)))},getDistance:function(t,e,n,i,r,s,a){
return Math.abs(ke.getSignedDistance(t,e,n,i,r,s,a))}}}),fe={APPEARANCE:1,CHILDREN:2,INSERTION:4,GEOMETRY:8,MATRIX:16,SEGMENTS:32,STROKE:64,STYLE:128,ATTRIBUTE:256,
CONTENT:512,PIXELS:1024,CLIPPING:2048,VIEW:4096},bn={CHILDREN:fe.CHILDREN|fe.GEOMETRY|fe.APPEARANCE,INSERTION:fe.INSERTION|fe.APPEARANCE,GEOMETRY:fe.GEOMETRY|fe.
APPEARANCE,MATRIX:fe.MATRIX|fe.GEOMETRY|fe.APPEARANCE,SEGMENTS:fe.SEGMENTS|fe.GEOMETRY|fe.APPEARANCE,STROKE:fe.STROKE|fe.STYLE|fe.APPEARANCE,STYLE:fe.STYLE|fe.APPEARANCE,
ATTRIBUTE:fe.ATTRIBUTE|fe.APPEARANCE,CONTENT:fe.CONTENT|fe.GEOMETRY|fe.APPEARANCE,PIXELS:fe.PIXELS|fe.APPEARANCE,VIEW:fe.VIEW|fe.APPEARANCE},tn=rt.extend({_class:"\
Project",_list:"projects",_reference:"project",_compactSerialize:!0,_events:{onActivate:{classLevel:!0},onDeactivate:{classLevel:!0}},initialize:function(e){rt.
call(this,!0),this._children=[],this._namedChildren={},this._activeLayer=null,this._currentStyle=new Ve(null,null,this),this._view=ze.create(this,e||Le.getCanvas(
1,1)),this._selectionItems={},this._selectionCount=0,this._drawCount=0,this._updateVersion=0,this._bufferVersion=0},_serialize:function(t,e){return w.serialize(
this._children,t,!0,e)},_changed:function(t,e){if(t&1){var n=this._view;n&&(n._needsUpdate=!0,!n._requested&&n._autoUpdate&&n.requestUpdate())}e&&e.isInserted()&&
this._logChange("item",e,t)},_logChange:function(t,e,n){var i=this._changes;if(i){var r=this._changesById,s=e._id,a=r[s];a?a.flags|=n:(a=r[s]={flags:n},a[t]=e,i.
push(a))}},getTrackChanges:function(){return!!this._changes},setTrackChanges:function(t){!this._changes^!t&&(this._changes=t?[]:null,this._changesById=t?{}:null)},
takeChanges:function(){var t=this._changes,e=this;return t&&(this._changes=[],this._changesById={},t=t.filter(function(n){var i=n.item;return!i||i._project===e})),
t||null},hasChanges:function(){return!!(this._changes&&this._changes.length)},clear:function(){for(var t=this._children,e=t.length-1;e>=0;e--)t[e].remove()},isEmpty:function(){
return!this._children.length},remove:function t(){return t.base.call(this)?(this._view&&this._view.remove(),!0):!1},getView:function(){return this._view},getCurrentStyle:function(){
return this._currentStyle},setCurrentStyle:function(t){this._currentStyle.set(t)},getIndex:function(){return this._index},getOptions:function(){return this._scope.
settings},getLayers:function(){return this._children},getActiveLayer:function(){return this._activeLayer||new In({project:this,insert:!0})},getSymbolDefinitions:function(){
var t=[],e={};return this.getItems({class:gi,match:function(n){var i=n._definition,r=i._id;return e[r]||(e[r]=!0,t.push(i)),!1}}),t},getSymbols:"getSymbolDefini\
tions",getPatternDefinitions:function(){var t=[],e={};return this.getItems({match:function(n){var i=n._style;return[i.getFillColor(!0),i.getStrokeColor(!0)].forEach(
function(r){var s=r&&r._type==="pattern"&&r._components[0];s&&!e[s._id]&&(e[s._id]=!0,t.push(s))}),!1}}),t},getSelectedItems:function(){var t=this._selectionItems,
e=[];for(var n in t){var i=t[n],r=i._selection;r&1&&i.isInserted()?e.push(i):r||this._updateSelection(i)}return e},_updateSelection:function(t,e){var n=t._id,i=this.
_selectionItems;t._selection&&!e&&t.isInserted()?i[n]!==t&&(this._selectionCount++,i[n]=t):i[n]===t&&(this._selectionCount--,delete i[n])},selectAll:function(){
for(var t=this._children,e=0,n=t.length;e<n;e++)t[e].setFullySelected(!0)},deselectAll:function(){var t=this._selectionItems;for(var e in t)t[e].setFullySelected(
!1)},addLayer:function(t){return this.insertLayer(A,t)},insertLayer:function(t,e){if(e instanceof In){e._remove(!1,!0),w.splice(this._children,[e],t,0),e._setProject(
this,!0);var n=e._name;n&&e.setName(n),this._changes&&e._changed(5),this._activeLayer||(this._activeLayer=e)}else e=null;return e},_insertItem:function(t,e,n){return e=
this.insertLayer(t,e)||(this._activeLayer||this._insertItem(A,new In(Jt.NO_INSERT),!0)).insertChild(t,e),n&&e.activate&&e.activate(),e},getItems:function(t){return Jt.
_getItems(this,t)},getItem:function(t){return Jt._getItems(this,t,null,null,!0)[0]||null},importJSON:function(t){this.activate();var e=this._activeLayer;return w.
importJSON(t,e&&e.isEmpty()&&e)},removeOn:function(t){var e=this._removeSets;if(e){t==="mouseup"&&(e.mousedrag=null);var n=e[t];if(n){for(var i in n){var r=n[i];
for(var s in e){var a=e[s];a&&a!=n&&delete a[r._id]}r.remove()}e[t]=null}}},draw:function(t,e,n,i){this._updateVersion++,t.save(),e.applyToContext(t);for(var r=this.
_children,s=new w({offset:new F(0,0),pixelRatio:n,view:i,viewMatrix:e.isIdentity()?null:e,matrices:[new Ot],updateMatrix:!0}),a=0,o=r.length;a<o;a++)r[a].draw(t,
s);if(t.restore(),this._selectionCount>0){t.save(),t.lineWidth=1;var u=this._selectionItems,l=this._scope.settings.handleSize,h=this._updateVersion;for(var f in u)
u[f]._drawSelection(t,e,l,u,h);t.restore()}}}),Jt=w.extend($,{statics:{extend:function t(e){return e._serializeFields&&(e._serializeFields=w.set({},this.prototype.
_serializeFields,e._serializeFields)),t.base.apply(this,arguments)},INSERT:{insert:!0},NO_INSERT:{insert:!1}},_class:"Item",_name:null,_applyMatrix:!0,_canApplyMatrix:!0,
_canScaleStroke:!1,_pivot:null,_visible:!0,_blendMode:"normal",_opacity:1,_locked:!1,_guide:!1,_textWrap:null,_clipMask:!1,_selection:0,_selectBounds:!0,_selectChildren:!1,
_serializeFields:{name:null,applyMatrix:null,matrix:new Ot,pivot:null,visible:!0,blendMode:"normal",opacity:1,locked:!1,guide:!1,clipMask:!1,textWrap:null,effects:[],
selected:!1,data:{}},_attributes:["_locked","_visible","_blendMode","_opacity","_clipMask","_guide","_textWrap"],_prioritize:["applyMatrix"]},new function(){var t=[
"onMouseDown","onMouseUp","onMouseDrag","onClick","onDoubleClick","onMouseMove","onMouseEnter","onMouseLeave"];function e(n,i){n===n.constructor.prototype?Jt._drawCount+=
i:n.isInserted()&&(n._project._drawCount+=i)}return w.each(t,function(n){this._events[n]={install:function(i){this.isInserted()&&this.getView()._countItemEvent(
i,1)},uninstall:function(i){this.isInserted()&&this.getView()._countItemEvent(i,-1)}}},{_events:{onFrame:{install:function(){this.getView()._animateItem(this,!0)},
uninstall:function(){this.getView()._animateItem(this,!1)}},onDraw:{classLevel:!0,install:function(){e(this,1)},uninstall:function(){e(this,-1)}},onDrawSelection:{
classLevel:!0},onLoad:{},onError:{}},statics:{_itemHandlers:t,_drawCount:0}})},{initialize:function(){},_getCurrentStyle:function(t){return t._currentStyle},_initialize:function(t,e){
var n=t&&w.isPlainObject(t),i=n&&t.internal===!0,r=this._matrix=new Ot,s=n&&t.project||ce.project,a=ce.settings;if(!s)throw new Error("Unable to create an item \
without a project. Call paper.setup() or create a Project first.");return this._id=i?null:zt.get(),this._parent=this._index=null,this._applyMatrix=this._canApplyMatrix&&
a.applyMatrix,e&&r.translate(e),r._owner=this,this._style=new Ve(this._getCurrentStyle(s),this,s),i||n&&t.insert==!1||!a.insertItems&&!(n&&t.insert==!0)?this._setProject(
s):(n&&t.parent||s)._insertItem(A,this,!0),n&&t!==Jt.NO_INSERT&&t!==Jt.INSERT&&this.set(t,{internal:!0,insert:!0,project:!0,parent:!0}),n},_serialize:function(t,e){
var n={},i=this;function r(s){for(var a in s){var o=i[a];w.equals(o,s[a])||(n[a]=w.serialize(o,t,a!=="data",e))}}return r(this._serializeFields),this instanceof
Fe||r(this._style._defaults),[this._class,n]},_changed:function(t){var e=this._symbol,n=this._parent||e,i=this._project;if(t&8?this._bounds=this._position=this.
_decomposed=A:t&64&&(this._bounds=A),t&16&&(this._globalMatrix=A),n&&t&72&&Jt._clearBoundsCache(n),t&2&&Jt._clearBoundsCache(this),t&1)for(var r=this;r;r=r._parent)
r._buffer&&(r._buffer.matrix=null),r._effectOutput=A,r._symbol&&r!==this&&r._symbol._changed(t);for(var r=this;r&&!(r instanceof In);r=r._parent)if(r._textWrap){
var s=r.getLayer();s&&s._textWrapVersion++;break}var a=this._getChangeOwner()===this;i&&i._changed(t,a?this:null),a||this._parent._changed(t),e&&e._changed(t)},
_getChangeOwner:function(){var t=this._parent;return t&&!t.getChildren()?t._getChangeOwner():this},getId:function(){return this._id},getName:function(){return this.
_name},setName:function(t){if(this._name&&this._removeNamed(),t===+t+"")throw new Error("Names consisting only of numbers are not supported.");var e=this._getOwner();
t&&e&&w.addNamed(e._children,e._namedChildren,t,this),this._name=t||A,this._changed(256)},getStyle:function(){return this._style},setStyle:function(t){this.getStyle().
set(t)},_getStyles:function(){}},w.each(["locked","visible","blendMode","opacity","guide"],function(t){var e=w.capitalize(t),n="_"+t,i={locked:256,visible:265};
this["get"+e]=function(){return this[n]},this["set"+e]=function(r){r!=this[n]&&(this[n]=r,this._changed(i[t]||257))}},{}),{beans:!0,getTextWrap:function(){var t=this.
_textWrap;return t&&w.set({},t)},setTextWrap:function(t){(t||this._textWrap)&&(this._textWrap=t?w.set({offset:6,invert:!1},w.isPlainObject(t)?t:null):null,this.
_updateTextWrap(),this._changed(257))},_updateTextWrap:function(t){var e=this.getLayer();if(e){var n=e._textWrapItems||(e._textWrapItems={});this._textWrap&&!t?
n[this._id]=this:delete n[this._id],e._textWrapVersion++}},getSelection:function(){return this._selection},setSelection:function(t){if(t!==this._selection){this.
_selection=t;var e=this._project;e&&(e._updateSelection(this),e._changed(257,this._getChangeOwner()))}},_changeSelection:function(t,e){var n=this._selection;this.
setSelection(e?n|t:n&~t)},isSelected:function(){if(this._selectChildren){for(var t=this._children,e=0,n=t.length;e<n;e++)if(t[e].isSelected())return!0}return!!(this.
_selection&1)},setSelected:function(t){if(this._selectChildren)for(var e=this._children,n=0,i=e.length;n<i;n++)e[n].setSelected(t);this._changeSelection(1,t)},isFullySelected:function(){
var t=this._children,e=!!(this._selection&1);if(t&&e){for(var n=0,i=t.length;n<i;n++)if(!t[n].isFullySelected())return!1;return!0}return e},setFullySelected:function(t){
var e=this._children;if(e)for(var n=0,i=e.length;n<i;n++)e[n].setFullySelected(t);this._changeSelection(1,t)},isClipMask:function(){return this._clipMask},setClipMask:function(t){
this._clipMask!=(t=!!t)&&(this._clipMask=t,t&&(this.setFillColor(null),this.setStrokeColor(null)),this._changed(257),this._parent&&this._parent._changed(2048))},
getData:function(){return this._data||(this._data={}),this._data},setData:function(t){this._data=t},getPosition:function(t){var e=t?F:Ft,n=this._position||(this.
_position=this._getPositionFromBounds());return new e(n.x,n.y,this,"setPosition")},setPosition:function(){this.translate(F.read(arguments).subtract(this.getPosition(
!0)))},_getPositionFromBounds:function(t){return this._pivot?this._matrix._transformPoint(this._pivot):(t||this.getBounds()).getCenter(!0)},getPivot:function(){
var t=this._pivot;return t?new Ft(t.x,t.y,this,"setPivot"):null},setPivot:function(){this._pivot=F.read(arguments,0,{clone:!0,readNull:!0}),this._position=A}},w.
each({getHandleBounds:{handle:!0},getInternalBounds:{internal:!0}},function(t,e){this[e]=function(n){return this.getBounds(n,t)}},{beans:!0,getBounds:function(t,e){
var n=e||t instanceof Ot,i=w.set({},n?e:t,this._boundsOptions);(!i.stroke||this.getStrokeScaling())&&(i.cacheItem=this);var r=this._getCachedBounds(n&&t,i).rect;
return arguments.length?r:new an(r.x,r.y,r.width,r.height,this,"setBounds")},getStrokeBounds:function(t){var e=this.getBounds(t,{stroke:!0});return arguments.length?
e:new an(e.x,e.y,e.width,e.height,this,"setStrokeBounds")},setBounds:function(){var t=vt.read(arguments),e=this.getBounds(),n=this._matrix,i=new Ot,r=t.getCenter();
i.translate(r),(t.width!=e.width||t.height!=e.height)&&(n.isInvertible()||(n.set(n._backup||new Ot().translate(n.getTranslation())),e=this.getBounds()),i.scale(
e.width!==0?t.width/e.width:1,e.height!==0?t.height/e.height:1)),r=e.getCenter(),i.translate(-r.x,-r.y),this.transform(i)},setStrokeBounds:function(){var t=vt.read(
arguments),e=this,n=this.getBounds(),i=n.getCenter(),r=t.width<0?-1:1,s=t.height<0?-1:1,a=Math.abs(t.width),o=Math.abs(t.height),u=!!n.width,l=!!n.height,h=1e-12,
f=1e-7,g=1,d=1;function p(k,V){return new Ot().scale(r*k,s*V,i)}function m(k,V){var R=p(k,V);return e.getBounds(R.appended(e._matrix),{stroke:!0,transform:{matrix:R,
item:e}})}for(var b=0;b<16;b++){var C=m(g,d).getSize(),L=u?C.width-a:0,B=l?C.height-o:0;if(Math.abs(L)<f&&Math.abs(B)<f)break;var T=Math.max(g,1)*1e-6,E=Math.max(
d,1)*1e-6,M=m(g+T,d).getSize(),I=m(g,d+E).getSize(),_=u?(M.width-C.width)/T:1,v=u&&l?(I.width-C.width)/E:0,S=u&&l?(M.height-C.height)/T:0,N=l?(I.height-C.height)/
E:1,c=_*N-v*S;if(!c)break;var y=Math.max(g-(L*N-B*v)/c,h),P=Math.max(d-(B*_-L*S)/c,h);if(y===g&&P===d)break;g=y,d=P}this.transform(new Ot().translate(t.getCenter().
subtract(m(g,d).getCenter())).append(p(g,d)))},_getBounds:function(t,e){var n=this._children;return!n||!n.length?new vt:(Jt._updateBoundsCache(this,e.cacheItem),
Jt._getBounds(n,t,e))},_getBoundsCacheKey:function(t,e){return[t.stroke?1:0,t.handle?1:0,e?1:0].join("")},_getCachedBounds:function(t,e,n){var i=e.internal&&!n,
r=e.cacheItem,s=i?null:this._matrix._orNullIfIdentity();t=t?t._orNullIfIdentity():s;var a=r&&(t?t.equals(s):!s)&&this._getBoundsCacheKey(e,i),o=a&&r!==this&&(this.
_children||this._definition),u=this._bounds;if(Jt._updateBoundsCache(this._parent||this._symbol,r),o&&Jt._updateBoundsCache(this,r),a&&u&&a in u){var l=u[a];return{
rect:l.rect.clone(),nonscaling:l.nonscaling}}var h=this._getBounds(t,o?w.set({},e,{cacheItem:this}):e),f=h.rect||h,g=this._style,d=h.nonscaling||g.hasStroke()&&
!g.getStrokeScaling();if(a){u||(this._bounds=u={});var l=u[a]={rect:f.clone(),nonscaling:d,stroke:e.stroke,internal:i}}return{rect:f,nonscaling:d}},_getStrokeMatrix:function(t,e){
var n=this.getStrokeScaling()?null:e&&e.internal?this:this._parent||this._symbol&&this._symbol._item,i=n?n.getViewMatrix().invert():t,r=!n&&e&&e.transform;if(r){
for(var s=this;s&&s._applyMatrix;s=s._parent)if(s===r.item){i=r.matrix.inverted().appended(i);break}}return i&&i._shiftless()},statics:{_updateBoundsCache:function(t,e){
if(t&&e){var n=e._id,i=t._boundsCache=t._boundsCache||{ids:{},list:[]};i.ids[n]||(i.list.push(e),i.ids[n]=e)}},_clearBoundsCache:function(t){var e=t._boundsCache;
if(e){t._bounds=t._position=t._boundsCache=A;for(var n=0,i=e.list,r=i.length;n<r;n++){var s=i[n];s!==t&&(s._bounds=s._position=A,s._boundsCache&&Jt._clearBoundsCache(
s))}}},getBounds:function(t,e){return Jt._getBounds(t,null,e,!0).rect},_getBounds:function(t,e,n,i){var r=1/0,s=-r,a=r,o=s,u=!1;n=n||{};for(var l=0,h=t.length;l<
h;l++){var f=t[l];if(f._visible&&!f.isEmpty(!0)){var g=f._getCachedBounds(i?f.getGlobalMatrix(!0):e&&e.appended(f._matrix),n,!0),d=g.rect;r=Math.min(d.x,r),a=Math.
min(d.y,a),s=Math.max(d.x+d.width,s),o=Math.max(d.y+d.height,o),g.nonscaling&&(u=!0)}}return{rect:isFinite(r)?new vt(r,a,s-r,o-a):new vt,nonscaling:u}}}}),{beans:!0,
_decompose:function(){return this._applyMatrix?null:this._decomposed||(this._decomposed=this._matrix.decompose())},getRotation:function(){var t=this._decompose();
return t?t.rotation:0},setRotation:function(t){var e=this.getRotation();if(e!=null&&t!=null){var n=this._decomposed;this.rotate(t-e),n&&(n.rotation=t,this._decomposed=
n)}},getScaling:function(){var t=this._decompose(),e=t&&t.scaling;return new Ft(e?e.x:1,e?e.y:1,this,"setScaling")},setScaling:function(){var t=this.getScaling(),
e=F.read(arguments,0,{clone:!0,readNull:!0});if(t&&e&&!t.equals(e)){var n=this.getRotation(),i=this._decomposed,r=new Ot,s=st.isZero;if(s(t.x)||s(t.y))r.translate(
i.translation),n&&r.rotate(n),r.scale(e.x,e.y),this._matrix.set(r);else{var a=this.getPosition(!0);r.translate(a),n&&r.rotate(n),r.scale(e.x/t.x,e.y/t.y),n&&r.rotate(
-n),r.translate(a.negate()),this.transform(r)}i&&(i.scaling=e,this._decomposed=i)}},getMatrix:function(){return this._matrix},setMatrix:function(){var t=this._matrix;
t.set.apply(t,arguments)},getGlobalMatrix:function(t){var e=this._parent,n=e&&e.getGlobalMatrix(!0),i=this._globalMatrix;return(!i||this._parentGlobalMatrix!==n)&&
(i=this._globalMatrix=this._matrix.clone(),n&&i.prepend(n),this._parentGlobalMatrix=n),t?i:i.clone()},getViewMatrix:function(){return this.getGlobalMatrix().prepend(
this.getView()._matrix)},getApplyMatrix:function(){return this._applyMatrix},setApplyMatrix:function(t){(this._applyMatrix=this._canApplyMatrix&&!!t)&&this.transform(
null,!0)},getTransformContent:"#getApplyMatrix",setTransformContent:"#setApplyMatrix"},{getProject:function(){return this._project},_setProject:function(t,e){if(this.
_project!==t){this._project=t;for(var n=this._children,i=0,r=n&&n.length;i<r;i++)n[i]._setProject(t)}e&&this._installEvents(!0)},getView:function(){return this.
_project._view},getScope:function(){return this._project._scope},_installEvents:function t(e){t.base.call(this,e),this._selection&&this._project._updateSelection(
this,!e),this._textWrap&&this._updateTextWrap(!e);for(var n=this._children,i=0,r=n&&n.length;i<r;i++)n[i]._installEvents(e)},getLayer:function(){for(var t=this;t=
t._parent;)if(t instanceof In)return t;return null},getParent:function(){return this._parent},setParent:function(t){return t.addChild(this)},_getOwner:"#getPare\
nt",getChildren:function(){return this._children},setChildren:function(t){this.removeChildren(),this.addChildren(t)},getFirstChild:function(){return this._children&&
this._children[0]||null},getLastChild:function(){return this._children&&this._children[this._children.length-1]||null},getNextSibling:function(){var t=this._getOwner();
return t&&t._children[this._index+1]||null},getPreviousSibling:function(){var t=this._getOwner();return t&&t._children[this._index-1]||null},getIndex:function(){
return this._index},setIndex:function(t){var e=this._parent,n=e&&e._children;n&&e.insertChildren(t in n?t:A,[this])},equals:function(t){return t===this||t&&this.
_class===t._class&&this._style.equals(t._style)&&this._matrix.equals(t._matrix)&&this._locked===t._locked&&this._visible===t._visible&&this._blendMode===t._blendMode&&
this._opacity===t._opacity&&this._clipMask===t._clipMask&&this._guide===t._guide&&w.equals(this._textWrap,t._textWrap)&&this._equals(t)||!1},_equals:function(t){
return w.equals(this._children,t._children)},clone:function(t){var e=new this.constructor(Jt.NO_INSERT),n=this._children,i=w.pick(t?t.insert:A,typeof t=="boolea\
n"?t:ce.settings.insertItems),r=w.pick(t?t.deep:A,!0);n&&e.copyAttributes(this),(!n||r)&&e.copyContent(this),n||e.copyAttributes(this),i&&e.insertAbove(this);var s=this.
_name,a=this._parent;if(s&&a){for(var n=a._children,o=s,u=1;n[s];)s=o+" "+u++;s!==o&&e.setName(s)}return e},copyContent:function(t){for(var e=t._children,n=0,i=e&&
e.length;n<i;n++)this.addChild(e[n].clone(!1),!0)},copyAttributes:function(t,e){this.setStyle(t._style);for(var n=this._attributes,i=0,r=n.length;i<r;i++){var s=n[i];
t.hasOwnProperty(s)&&(this[s]=t[s])}e||this._matrix.set(t._matrix,!0),this.setApplyMatrix(t._applyMatrix),this.setPivot(t._pivot),this.setSelection(t._selection);
var a=t._data,o=t._name,u=t._effects;this._data=a?w.clone(a):null,o&&this.setName(o),this.setEffects(u&&u.map(function(l){return l._getProps()}))},rasterize:function(t,e){
var n,i,r;w.isPlainObject(t)?(n=t.resolution,i=t.insert,r=t.raster):(n=t,i=e),r||(r=new Gn(Jt.NO_INSERT));var s=this.getPreviewBounds(),a=(n||this.getView().getResolution())/
72,o=s.getTopLeft().floor(),u=s.getBottomRight().ceil(),l=new ht(u.subtract(o)),h=l.multiply(a);if(r.setSize(h,!0),!h.isZero()){var f=r.getContext(!0),g=new Ot().
translate(o.negate());f.save(),f.scale(a,a),g.applyToContext(f),this.draw(f,new w({matrices:[g],pixelRatio:a})),f.restore()}return r._matrix.set(new Ot().translate(
o.add(l.divide(2))).scale(1/a)),w.pick(i,ce.settings.insertItems)&&r.insertAbove(this),r},contains:function(){var t=this._matrix;return t.isInvertible()&&!!this.
_contains(t._inverseTransform(F.read(arguments)))},_contains:function(t){var e=this._children;if(e){for(var n=e.length-1;n>=0;n--)if(e[n].contains(t))return!0;return!1}
return t.isInside(this.getInternalBounds())},isInside:function(){return vt.read(arguments).contains(this.getBounds())},_asPathItem:function(){return new ie.Rectangle(
{rectangle:this.getInternalBounds(),applyMatrix:!1,matrix:this._matrix,insert:!1})},intersects:function(t,e){if(!(t instanceof Jt))return!1;var n=this._asPathItem(),
i=t._asPathItem(),r=n._matrix,s=e||i._matrix;function a(o,u,l,h){for(var f=o._children||[o],g=0,d=f.length;g<d;g++){var p=f[g]._segments[0],m=p&&h._inverseTransform(
u._transformPoint(p._point));if(m&&l._contains(m))return!0}return!1}return n.getIntersections(i,null,e,!0).length>0||a(i,s,n,r)||a(n,r,i,s)}},new function(){function t(){
var i=arguments;return this._hitTest(F.read(i),_n.getOptions(i))}function e(){var i=arguments,r=F.read(i),s=_n.getOptions(i),a=[];return this._hitTest(r,new w({
all:a},s)),a}function n(i,r,s,a){var o=this._children;if(o)for(var u=o.length-1;u>=0;u--){var l=o[u],h=l!==a&&l._hitTest(i,r,s);if(h&&!r.all)return h}return null}
return tn.inject({hitTest:t,hitTestAll:e,_hitTest:n}),{hitTest:t,hitTestAll:e,_hitTestChildren:n}},{_hitTest:function(t,e,n){if(this._locked||!this._visible||this.
_guide&&!e.guides||!this._shell&&this.isEmpty())return null;var i=this._matrix,r=n?i:this.getGlobalMatrix(),s=n?n.appended(i):r.prepended(this.getView()._matrix),
a=Math.max(e.tolerance,1e-12),o=e._tolerancePadding=new ht(Ot._getCircleExtents(a,s.prepended(this.getView()._matrix.inverted())._shiftless().invert()));if(t=r.
_inverseTransform(t),!t||(this._shell||!this._children)&&!this.getBounds({internal:!0,stroke:!0,handle:!0}).expand(o.multiply(2))._containsPoint(t))return null;
var u=!(e.guides&&!this._guide||e.selected&&!this.isSelected()||e.type&&e.type!==w.hyphenate(this._class)||e.class&&!(this instanceof e.class)),l=e.match,h=this,
f,g;function d(T){if(Array.isArray(T)){for(var E=null,M=0,I=T.length;M<I;M++){var _=d(T[M]);E=E||_}return E}return T&&l&&!l(T)&&(T=null),T&&e.all&&(T.point&&(T.
point=h.getGlobalMatrix().transform(T.point)),e.all.push(T)),T}function p(T,E){var M=E?f["get"+E]():h.getPosition();if(t.subtract(M).divide(o).length<=1)return new _n(
T,h,{name:E?w.hyphenate(E):T,point:M})}var m=e.position,b=e.center,C=e.bounds;if(u&&this._parent&&(m||b||C)){if((b||C)&&(f=this.getInternalBounds()),g=m&&p("pos\
ition")||b&&p("center","Center"),!g&&C)for(var L=["TopLeft","TopRight","BottomLeft","BottomRight","LeftCenter","TopCenter","RightCenter","BottomCenter"],B=0;B<8&&
!g;B++)g=p("bounds",L[B]);g=d(g)}return g||(g=this._hitTestChildren(t,e,s)||u&&d(this._hitTestSelf(t,e,s,this.getStrokeScaling()?null:s._shiftless().invert()))||
null),g&&g.point&&!e.all&&(g.point=r.transform(g.point)),g},_hitTestSelf:function(t,e){if(e.fill&&this.getFillColor()&&this._contains(t))return new _n("fill",this)},
matches:function(t,e){function n(a,o){for(var u in a)if(a.hasOwnProperty(u)){var l=a[u],h=o[u];if(w.isPlainObject(l)&&w.isPlainObject(h)){if(!n(l,h))return!1}else if(!w.
equals(l,h))return!1}return!0}var i=typeof t;if(i==="object"){for(var r in t)if(t.hasOwnProperty(r)&&!this.matches(r,t[r]))return!1;return!0}else{if(i==="functi\
on")return t(this);if(t==="match")return e(this);var s=/^(empty|editable)$/.test(t)?this["is"+w.capitalize(t)]():t==="type"?w.hyphenate(this._class):this[t];if(t===
"class"){if(typeof e=="function")return this instanceof e;s=this._class}if(typeof e=="function")return!!e(s);if(e){if(e.test)return e.test(s);if(w.isPlainObject(
e))return n(e,s)}return w.equals(s,e)}},getItems:function(t){return Jt._getItems(this,t,this._matrix)},getItem:function(t){return Jt._getItems(this,t,this._matrix,
null,!0)[0]||null},statics:{_getItems:function t(e,n,i,r,s){if(!r){var a=typeof n=="object"&&n,o=a&&a.overlapping,u=a&&a.inside,l=o||u,g=l&&vt.read([l]);r={items:[],
recursive:!a||a.recursive!==!1,inside:!!u,overlapping:!!o,rect:g,path:o&&new ie.Rectangle({rectangle:g,insert:!1})},a&&(n=w.filter({},n,{recursive:!0,inside:!0,
overlapping:!0}))}var h=e._children,f=r.items,g=r.rect;i=g&&(i||new Ot);for(var d=0,p=h&&h.length;d<p;d++){var m=h[d],b=i&&i.appended(m._matrix),C=!0;if(g){var l=m.
getBounds(b);if(!g.intersects(l))continue;g.contains(l)||r.overlapping&&r.path.intersects(m,b)||(C=!1)}if(C&&m.matches(n)&&(f.push(m),s)||(r.recursive!==!1&&m.getChildren()&&
t(m,n,b,r,s),s&&f.length>0))break}return f}}},{importJSON:function(t){t=typeof t=="string"?JSON.parse(t):t;var e=t&&t[0]===this._class&&t[1];if(w.isPlainObject(
e)){var n=new this.constructor(Jt.NO_INSERT),i=w.set({},this._serializeFields,this instanceof Fe?null:this._style._defaults),r={};for(var s in i)!(s in e)&&!w.equals(
this[s],n[s])&&(r[s]=n[s]);this.set(r)}var a=w.importJSON(t,this);return a!==this?this.addChild(a):a},addChild:function(t){return this.insertChild(A,t)},insertChild:function(t,e){
var n=e?this.insertChildren(t,[e]):null;return n&&n[0]},addChildren:function(t){return this.insertChildren(this._children.length,t)},insertChildren:function(t,e){
var n=this._children;if(n&&e&&e.length>0){e=w.slice(e);for(var i={},r=e.length-1;r>=0;r--){var s=e[r],a=s&&s._id;!s||i[a]||s===this||this.isDescendant(s)?e.splice(
r,1):(s._remove(!1,!0),i[a]=!0)}if(!e.length)return null;w.splice(n,e,t,0);for(var o=this._project,u=o._changes,r=0,l=e.length;r<l;r++){var s=e[r],h=s._name;s._parent=
this,s._setProject(o,!0),h&&s.setName(h),u&&s._changed(5)}this._changed(11)}else e=null;return e},_insertItem:"#insertChild",_insertAt:function(t,e){var n=t&&t.
_getOwner(),i=t!==this&&n?this:null;return i&&(i._remove(!1,!0),n._insertItem(t._index+e,i)),i},insertAbove:function(t){return this._insertAt(t,1)},insertBelow:function(t){
return this._insertAt(t,0)},sendToBack:function(){var t=this._getOwner();return t?t._insertItem(0,this):null},bringToFront:function(){var t=this._getOwner();return t?
t._insertItem(A,this):null},appendTop:"#addChild",appendBottom:function(t){return this.insertChild(0,t)},moveAbove:"#insertAbove",moveBelow:"#insertBelow",addTo:function(t){
return t._insertItem(A,this)},copyTo:function(t){return this.clone(!1).addTo(t)},reduce:function(t){var e=this._children;if(e&&e.length===1){var n=e[0].reduce(t);
return this._parent?(n.insertAbove(this),this.remove()):n.remove(),n}return this},_removeNamed:function(){var t=this._getOwner();t&&w.removeNamed(t._children,t.
_namedChildren,this._name,this)},_remove:function(t,e){var n=this._getOwner(),i=this._project,r=this._index;return this._style&&this._style._dispose(),n?(this._name&&
this._removeNamed(),this._installEvents(!1),t&&i._changes&&this._changed(5),r!=null&&(i._activeLayer===this&&(i._activeLayer=this.getNextSibling()||this.getPreviousSibling()),
w.splice(n._children,null,r,1)),e&&n._changed(11,this),this._parent=null,!0):!1},remove:function(){return this._remove(!0,!0)},replaceWith:function(t){for(var e=t,
n=0,i=arguments.length;n<i&&e;n++)e=arguments[n]&&arguments[n].insertBelow(this);return e&&this.remove(),e&&t},removeChildren:function(t,e){if(!this._children)return null;
t=t||0,e=w.pick(e,this._children.length);for(var n=w.splice(this._children,null,t,e-t),i=n.length-1;i>=0;i--)n[i]._remove(!0,!1);return n.length>0&&this._changed(
11),n},clear:"#removeChildren",reverseChildren:function(){if(this._children){this._children.reverse();for(var t=0,e=this._children.length;t<e;t++)this._children[t].
_index=t;this._changed(11)}},isEmpty:function(t){var e=this._children,n=e?e.length:0;if(t){for(var i=0;i<n;i++)if(!e[i].isEmpty(t))return!1;return!0}return!n},isEditable:function(){
for(var t=this;t;){if(!t._visible||t._locked)return!1;t=t._parent}return!0},hasFill:function(){return this.getStyle().hasFill()},hasStroke:function(){return this.
getStyle().hasStroke()},hasShadow:function(){return this.getStyle().hasShadow()},_getOrder:function(t){function e(a){var o=[];do o.unshift(a);while(a=a._parent);
return o}for(var n=e(this),i=e(t),r=0,s=Math.min(n.length,i.length);r<s;r++)if(n[r]!=i[r])return n[r]._index<i[r]._index?1:-1;return 0},hasChildren:function(){return this.
_children&&this._children.length>0},isInserted:function(){return this._parent?this._parent.isInserted():!1},isAbove:function(t){return this._getOrder(t)===-1},isBelow:function(t){
return this._getOrder(t)===1},isParent:function(t){return this._parent===t},isChild:function(t){return t&&t._parent===this},isDescendant:function(t){for(var e=this;e=
e._parent;)if(e===t)return!0;return!1},isAncestor:function(t){return t?t.isDescendant(this):!1},isSibling:function(t){return this._parent===t._parent},isGroupedWith:function(t){
for(var e=this._parent;e;){if(e._parent&&/^(Group|Layer|CompoundPath)$/.test(e._class)&&t.isDescendant(e))return!0;e=e._parent}return!1}},w.each(["rotate","scal\
e","shear","skew"],function(t){var e=t==="rotate";this[t]=function(){var n=arguments,i=(e?w:F).read(n),r=F.read(n,0,{readNull:!0});return this.transform(new Ot()[t](
i,r||this.getPosition(!0)))}},{translate:function(){var t=new Ot;return this.transform(t.translate.apply(t,arguments))},transform:function(t,e,n){var i=this._matrix,
r=t&&!t.isIdentity(),s=n&&this._canApplyMatrix||this._applyMatrix&&(r||!i.isIdentity()||e&&this._children);if(!r&&!s)return this;if(r){!t.isInvertible()&&i.isInvertible()&&
(i._backup=i.getValues()),i.prepend(t,!0);var a=this._style,o=a.getFillColor(!0),u=a.getStrokeColor(!0);o&&o.transform(t),u&&u.transform(t)}if(s&&(s=this._transformContent(
i,e,n))){var l=this._pivot;l&&i._transformPoint(l,l,!0),i.reset(!0),n&&this._canApplyMatrix&&(this._applyMatrix=!0)}var h=this._bounds,f=this._position;(r||s)&&
this._changed(25);var g=r&&h&&t.decompose();if(g&&g.skewing.isZero()&&g.rotation%90===0){for(var d in h){var p=h[d];if(p.nonscaling||s&&p.stroke&&!g.scaling.abs().
equals([1,1]))delete h[d];else if(s||!p.internal){var m=p.rect;t._transformBounds(m,m)}}this._bounds=h;var b=h[this._getBoundsCacheKey(this._boundsOptions||{})];
b&&(this._position=this._getPositionFromBounds(b.rect))}else r&&f&&this._pivot&&(this._position=t._transformPoint(f,f));return this},_transformContent:function(t,e,n){
var i=this._children;if(i){for(var r=0,s=i.length;r<s;r++)i[r].transform(t,e,n);return!0}},globalToLocal:function(){return this.getGlobalMatrix(!0)._inverseTransform(
F.read(arguments))},localToGlobal:function(){return this.getGlobalMatrix(!0)._transformPoint(F.read(arguments))},parentToLocal:function(){return this._matrix._inverseTransform(
F.read(arguments))},localToParent:function(){return this._matrix._transformPoint(F.read(arguments))},fitBounds:function(t,e){t=vt.read(arguments),e=w.read(arguments),
e===!0&&(e="cover");var n=this.getBounds(),i=t.width/n.width,r=t.height/n.height,s;function a(l){return l>0&&isFinite(l)}if(e==="fill")s=new ht(a(i)?t.width:n.width,
a(r)?t.height:n.height);else{var o=[i,r].filter(a),u=o.length?e==="cover"?Math.max.apply(Math,o):Math.min.apply(Math,o):1;s=n.getSize().multiply(u)}this.setBounds(
new vt(new F,s).setCenter(t.getCenter()))}}),{_setStyles:function(t,e,n,i,r){var s=this._matrix;if(r=r||this._style,r.hasFill()&&(t.fillStyle=r.getFillColor().toCanvasStyle(
t,s,i)),r.hasStroke()){t.strokeStyle=r.getStrokeColor().toCanvasStyle(t,s,i),t.lineWidth=r.getStrokeWidth();var a=r.getStrokeJoin(),o=r.getStrokeCap(),u=r.getMiterLimit();
a&&(t.lineJoin=a),o&&(t.lineCap=o),u&&(t.miterLimit=u);var l=r.getDashArray();l&&l.length&&(t.setLineDash(l),t.lineDashOffset=r.getDashOffset())}this._style.hasShadow()&&
!e.dontShadow&&this._setShadow(t,e,n)},_paint:function(t,e,n,i){var r=this._style,s=r.hasFill(),a=r.hasStroke();if(s||a){var o=a&&r.getPaintOrder()==="stroke";if(this.
_setStyles(t,e,n,i),o&&(t.stroke(),t.shadowColor="rgba(0,0,0,0)"),s){var u=r.getFillColor(),l=u._getEllipseMatrix(this._matrix,i);l&&(t.save(),l.applyToContext(
t),t.fillStyle=u.toCanvasStyle(t,null,null,!0)),t.fill(r.getFillRule()),l&&t.restore(),t.shadowColor="rgba(0,0,0,0)"}a&&!o&&t.stroke()}},_setShadow:function(t,e,n){
var i=this._style,r=e.pixelRatio||1,s=n._shiftless().prepend(new Ot().scale(r,r)),a=s.transform(new F(i.getShadowBlur(),0)),o=s.transform(this.getShadowOffset());
t.shadowColor=i.getShadowColor().toCanvasStyle(t),t.shadowBlur=a.getLength(),t.shadowOffsetX=o.x,t.shadowOffsetY=o.y},draw:function(t,e,n){var i=this._updateVersion=
this._project._updateVersion;if(!(!this._visible||this._opacity===0)){var r=e.matrices,s=e.viewMatrix,a=this._matrix,o=r[r.length-1],u=o.appended(a);if(u.isInvertible()){
s=s?s.appended(u):u,r.push(u),e.updateMatrix&&(this._globalMatrix=u,this._parentGlobalMatrix=this._parent&&o);var l=this._blendMode,h=st.clamp(this._opacity,0,1),
f=l==="normal",g=mi.nativeModes[l],d=this._style,p=(f||g)&&d.getShadowColor(!0)&&d.hasShadow()&&d.hasFill()&&d.hasStroke(),m=!p&&(f&&h===1&&!(this instanceof Fe&&
this.isIsolated())||(g||f&&h<1)&&this._canComposite())||e.dontStart||e.clip,b=e.pixelRatio||1,C,L,B,T,E,M;if(!m){E=this._buffered&&e.view&&!e.clipItem&&(this._buffer||
(this._buffer={}));var I=this._project._bufferVersion;M=E&&s.equals(E.matrix)&&E.version===I;var _=M?E.bounds:this.getPreviewBounds(s);if(!M&&d.getShadowColor(!0)){
var v=s._shiftless(),S=v.transform(new F(d.getShadowBlur(!0),0)),N=v.transform(d.getShadowOffset(!0));_=_.unite(new vt(_.getPoint().add(N),_.getSize()).expand(S.
getLength()*3))}E&&(E.matrix=s,E.version=I,E.bounds=_);var c=t.canvas;if(_=_.intersect(new vt(new F(e.offset),new ht(c.width,c.height).divide(b))),_.width<=0||_.
height<=0){r.pop();return}if(B=e.offset,L=e.offset=_.getTopLeft().floor(),T=_.getSize().ceil().add(1).multiply(b).floor(),C=t,E){var y=E.canvas;M=M&&L.equals(E.
offset)&&T.equals(E.size),(!y||y.width<T.width||y.height<T.height)&&(y=E.canvas=O.OffscreenCanvas?new O.OffscreenCanvas(T.width,T.height):Le.getCanvas(T),M=!1),
E.offset=L,E.size=T,t=y.getContext("2d"),t.setTransform(1,0,0,1,0,0),M||t.clearRect(0,0,y.width,y.height)}else t=Le.getContext(T,{minimum:!0});b!==1&&t.scale(b,
b)}t.save();var P=n?n.appended(a):this._canScaleStroke&&!this.getStrokeScaling(!0)&&s,k=!m&&e.clipItem,V=this.responds("draw")&&!M&&!e.clip&&!e.dontStart&&new Ei(
{item:this,context:t,matrix:s.clone(),pixelRatio:b,view:e.view||null}),R=!P||k||V;if(m?(t.globalAlpha=h,g&&(t.globalCompositeOperation=l)):R&&t.translate(-L.x,-L.
y),k?((e.viewMatrix?e.viewMatrix.appended(o):o).applyToContext(t),e.clipItem.draw(t,e.extend({clip:!0,matrices:r.slice(0,-1)})),a.applyToContext(t)):R&&(m?a:s).
applyToContext(t),V&&(t.save(),this.emit("draw",V),t.restore()),P){t.setTransform(b,0,0,b,0,0);var N=e.offset;N&&t.translate(-N.x,-N.y)}if(!M&&!(V&&V.prevented)){
var H=p&&!m?e.extend({dontShadow:!0}):e,x=this.getEffectOutput();x?x.draw(t,H.extend({updateMatrix:!1}),P):this._draw(t,H,s,P)}t.restore(),r.pop(),e.clip&&!e.dontFinish&&
t.clip(this.getFillRule()),m||(p&&(C.save(),this._setShadow(C,e,s)),mi.process(l,t,C,h,L.subtract(B).multiply(b),T),p&&C.restore(),E||Le.release(t),e.offset=B)}}},
_isUpdated:function(t){var e=this._parent;if(e instanceof pn)return e._isUpdated(t);var n=this._updateVersion===t;return!n&&e&&e._visible&&e._isUpdated(t)&&(this.
_updateVersion=t,n=!0),n},_drawSelection:function(t,e,n,i,r,s){var a=this._selection,o=a&1,u=a&2||o&&this._selectBounds,l=a&8,h=a&4;if(this._drawSelected||(o=!1),
a&&this._isUpdated(r)&&this.isInserted()){var f,g=this.getSelectedColor(!0)||(f=this.getLayer())&&f.getSelectedColor(!0),d=e.appended(this.getGlobalMatrix(!0)),
p=n/2;if(t.strokeStyle=t.fillStyle=g?g.toCanvasStyle(t):"#009dec",this.responds("drawselection")){var m=new Ei({item:this,context:t,matrix:d.clone(),size:n,color:g||
new Ee(t.strokeStyle),view:this.getView()});if(t.save(),this.emit("drawselection",m),t.restore(),m.prevented)return}if(s)return;if(o&&this._drawSelected(t,d,i),
h){var b=this.getPosition(!0),C=this._parent,L=C?C.localToGlobal(b):b,B=L.x,T=L.y;t.beginPath(),t.arc(B,T,p,0,Math.PI*2,!0),t.stroke();for(var E=[[0,-1],[1,0],[
0,1],[-1,0]],M=p,I=n+1,_=0;_<4;_++){var v=E[_],S=v[0],N=v[1];t.moveTo(B+S*M,T+N*M),t.lineTo(B+S*I,T+N*I),t.stroke()}}var c=function(y){var P=d._transformCorners(
y);t.beginPath();for(var k=0;k<8;k++)t[k?"lineTo":"moveTo"](P[k],P[++k]);t.closePath(),t.stroke();for(var k=0;k<8;k++)t.fillRect(P[k]-p,P[++k]-p,n,n)};u&&c(this.
getInternalBounds()),l&&c(this.getBounds({internal:!0,stroke:!0}))}},_canComposite:function(){return!1}},w.each(["down","drag","up","move"],function(t){this["re\
moveOn"+w.capitalize(t)]=function(){var e={};return e[t]=!0,this.removeOn(e)}},{removeOn:function(t){for(var e in t)if(t[e]){var n="mouse"+e,i=this._project,r=i.
_removeSets=i._removeSets||{};r[n]=r[n]||{},r[n][this._id]=this}return this}}),{tween:function(t,e,n){n||(n=e,e=t,t=null,n||(n=e,e=null));var i=n&&n.easing,r=n&&
n.start,s=n!=null&&(typeof n=="number"?n:n.duration),a=new ur(this,t,e,s,i,r);function o(u){a._handleFrame(u.time*1e3),a.running||this.off("frame",o)}return s&&
this.on("frame",o),a},tweenTo:function(t,e){return this.tween(null,t,e)},tweenFrom:function(t,e){return this.tween(t,null,e)}}),Fe=Jt.extend({_class:"Group",_selectBounds:!1,
_selectChildren:!0,_serializeFields:{isolated:!1,buffered:!1,children:[]},_isolated:!1,_buffered:!1,_attributes:Jt.prototype._attributes.concat(["_isolated","_b\
uffered"]),initialize:function(e){this._children=[],this._namedChildren={},this._initialize(e)||this.addChildren(Array.isArray(e)?e:arguments)},_getStyles:function(){
var t=this._children;return t.length>0?t.map(function(e){return e._style}):null},_changed:function t(e){t.base.call(this,e),e&2050&&(this._clipItem=A)},_getClipItem:function(){
var t=this._clipItem;if(t===A){t=null;for(var e=this._children,n=0,i=e.length;n<i;n++)if(e[n]._clipMask){t=e[n];break}this._clipItem=t}return t},isClipped:function(){
return!!this._getClipItem()},setClipped:function(t){var e=this.getFirstChild();e&&e.setClipMask(t)},ungroup:function(){if(!this._parent)return null;var t=this._children.
slice(),e=this._getClipItem(),n=this._matrix;if(e&&e.setClipMask(!1),!n.isIdentity())for(var i=0,r=t.length;i<r;i++)t[i].transform(n);return this.replaceWith.apply(
this,t)?t:null},isIsolated:function(){return this._isolated||this._buffered},setIsolated:function(t){this._isolated=!!t,this._changed(257)},isBuffered:function(){
return this._buffered},setBuffered:function(t){this._buffered=!!t,this._buffer=null,this._changed(257)},_remove:function t(e,n){return this._buffer=null,t.base.
call(this,e,n)},_serialize:function t(e,n){var i=t.base.call(this,e,n);return this._isolated||delete i[1].isolated,i},_getBounds:function t(e,n){var i=this._getClipItem();
return i?i._getCachedBounds(i._matrix.prepended(e),w.set({},n,{stroke:!1})):t.base.call(this,e,n)},_hitTestChildren:function t(e,n,i){var r=this._getClipItem();
return(!r||r.contains(e))&&t.base.call(this,e,n,i,r)},_hitTestSelf:function(t,e,n){if(e.match||e.class||e.type||e.all){var i=this._hitTestChildren(t,e.extend({all:null,
match:null,class:null,type:null}),n);return i&&(i.item=this),i}},_draw:function(t,e){var n=e.clip,i=this._getClipItem();e=e.extend({clipItem:!n&&i,clip:!1}),n?(t.
beginPath(),e.dontStart=e.dontFinish=!0):i&&i.draw(t,e.extend({clip:!0}));for(var r=this._children,s=0,a=r.length;s<a;s++){var o=r[s];o!==i&&o.draw(t,e)}}}),In=Fe.
extend({_class:"Layer",_textWrapVersion:0,initialize:function(){Fe.apply(this,arguments)},_getOwner:function(){return this._parent||this._index!=null&&this._project},
isInserted:function t(){return this._parent?t.base.call(this):this._index!=null},activate:function(){this._project._activeLayer=this},_hitTestSelf:function(){}}),
Ye=Jt.extend({_class:"Shape",_applyMatrix:!1,_canApplyMatrix:!1,_canScaleStroke:!0,_serializeFields:{type:null,size:null,radius:null},_prioritize:["type"],initialize:function(e,n){
this._initialize(e,n)},_equals:function(t){return this._type===t._type&&this._size.equals(t._size)&&w.equals(this._radius,t._radius)},copyContent:function(t){this.
setType(t._type),this.setSize(t._size),this.setRadius(t._radius)},getType:function(){return this._type},setType:function(t){this._type=t},getShape:"#getType",setShape:"\
#setType",getSize:function(){var t=this._size;return new me(t.width,t.height,this,"setSize")},setSize:function(){var t=ht.read(arguments);if(!this._size)this._size=
t.clone();else if(!this._size.equals(t)){var e=this._type,n=t.width,i=t.height;e==="rectangle"?this._radius.set(ht.min(this._radius,t.divide(2).abs())):e==="cir\
cle"?(n=i=(n+i)/2,this._radius=n/2):e==="ellipse"&&this._radius._set(n/2,i/2),this._size._set(n,i),this._changed(9)}},getRadius:function(){var t=this._radius;return this.
_type==="circle"?t:new me(t.width,t.height,this,"setRadius")},setRadius:function(t){var e=this._type;if(e==="circle"){if(t===this._radius)return;var n=t*2;this.
_radius=t,this._size?this._size._set(n,n):this._size=new ht(n,n)}else if(t=ht.read(arguments),!this._radius)this._radius=t.clone();else{if(this._radius.equals(t))
return;if(this._radius.set(t),e==="rectangle"){var n=ht.max(this._size,t.multiply(2));this._size.set(n)}else e==="ellipse"&&this._size._set(t.width*2,t.height*2)}
this._changed(9)},isEmpty:function(){return!1},toPath:function(t){var e=this._asPathItem();return ce.settings.applyMatrix&&e.setApplyMatrix(!0),w.pick(t,ce.settings.
insertItems)&&e.insertAbove(this),e},toShape:"#clone",_asPathItem:function(){var t=new ie[w.capitalize(this._type)]({center:new F,size:this._size,radius:this._radius,
insert:!1});return t.copyAttributes(this),t},_draw:function(t,e,n,i){var r=this._style,s=r.hasFill(),a=r.hasStroke(),o=e.dontFinish||e.clip,u=!i;if(s||a||o){var l=this.
_type,h=this._radius,f=l==="circle";if(e.dontStart||t.beginPath(),u&&f)t.arc(0,0,h,0,Math.PI*2,!0);else{var g=f?h:h.width,d=f?h:h.height,p=this._size,m=p.width,
b=p.height;if(u&&l==="rectangle"&&g===0&&d===0)t.rect(-m/2,-b/2,m,b);else{var C=m/2,L=b/2,B=1-.5522847498307936,T=g*B,E=d*B,M=[-C,-L+d,-C,-L+E,-C+T,-L,-C+g,-L,C-
g,-L,C-T,-L,C,-L+E,C,-L+d,C,L-d,C,L-E,C-T,L,C-g,L,-C+g,L,-C+T,L,-C,L-E,-C,L-d];i&&i.transform(M,M,32),t.moveTo(M[0],M[1]),t.bezierCurveTo(M[2],M[3],M[4],M[5],M[6],
M[7]),C!==g&&t.lineTo(M[8],M[9]),t.bezierCurveTo(M[10],M[11],M[12],M[13],M[14],M[15]),L!==d&&t.lineTo(M[16],M[17]),t.bezierCurveTo(M[18],M[19],M[20],M[21],M[22],
M[23]),C!==g&&t.lineTo(M[24],M[25]),t.bezierCurveTo(M[26],M[27],M[28],M[29],M[30],M[31])}}t.closePath()}o||this._paint(t,e,n,i)},_canComposite:function(){return!(this.
hasFill()&&this.hasStroke())},_getBounds:function(t,e){var n=this._size,i=new vt(n).setCenter(0,0),r=this._style,s=e.stroke&&r.hasStroke()&&r.getStrokeWidth()/2;
if(t)if(this._type==="rectangle")i=t._transformBounds(i);else{var a=Ot._getCircleExtents(1,t.clone().scale(n.width/2,n.height/2));i=new vt(new ht(a).multiply(2)).
setCenter(t._tx,t._ty)}return s?i.expand(new ht(Ot._getCircleExtents(s,this._getStrokeMatrix(t,e))).multiply(2)):i}},new function(){function t(e,n){var i=e._radius;
if(!i.isZero())for(var r=e._size.divide(2),s=1;s<=4;s++){var a=new F(s>1&&s<4?-1:1,s>2?-1:1),o=a.multiply(r),u=o.subtract(a.multiply(i)),l=new vt(o,u);if(l.contains(
n))return{point:u,quadrant:s}}}return{_contains:function e(n){if(this._type==="rectangle"){var i=t(this,n);return i?n.subtract(i.point).divide(this._radius).getLength()<=
1:e.base.call(this,n)}else return n.divide(this.size).getLength()<=.5},_hitTestSelf:function(e,n,i,r){var s=this._asPathItem()._hitTestSelf(e,w.set({},n,{segments:!1,
handles:!1,ends:!1,curves:!1,all:!1}),i,r);return s&&new _n(s.type,this)}}},{statics:new function(){function t(e,n,i,r,s){var a=w.create(Ye.prototype);return a.
_type=e,a._size=i,a._radius=r,a._initialize(w.getNamed(s),n),a}return{Circle:function(){var e=arguments,n=F.readNamed(e,"center"),i=w.readNamed(e,"radius");return t(
"circle",n,new ht(i*2),i,e)},Rectangle:function(){var e=arguments,n=vt.readNamed(e,"rectangle"),i=ht.min(ht.readNamed(e,"radius"),n.getSize(!0).divide(2));return t(
"rectangle",n.getCenter(!0),n.getSize(!0),i,e)},Ellipse:function(){var e=arguments,n=Ye._readEllipse(e),i=n.radius;return t("ellipse",n.center,i.multiply(2),i,e)},
_readEllipse:function(e){var n,i;if(w.hasNamed(e,"radius"))n=F.readNamed(e,"center"),i=ht.readNamed(e,"radius");else{var r=vt.readNamed(e,"rectangle");n=r.getCenter(
!0),i=r.getSize(!0).divide(2)}return{center:n,radius:i}}}}}),Gn=Jt.extend({_class:"Raster",_applyMatrix:!1,_canApplyMatrix:!1,_boundsOptions:{stroke:!1,handle:!1},
_serializeFields:{crossOrigin:null,size:new ht,source:null},_prioritize:["crossOrigin"],_smoothing:"low",beans:!0,initialize:function(e,n){if(!this._initialize(
e,n!==A&&F.read([n]))){var i,r=typeof e,s=r==="string"?U&&U.getElementById(e):r==="object"?e:null;if(s&&s!==Jt.NO_INSERT){if(s.getContext||s.naturalHeight!=null)
i=s;else if(s){var a=ht.read(arguments);a.isZero()||(i=Le.getCanvas(a))}}i?this.setImage(i):this.setSource(e)}this._size||(this._size=new ht,this._loaded=!1)},_equals:function(t){
return this.getSource()===t.getSource()},copyContent:function(t){var e=t._image,n=t._canvas;if(e)this._setImage(e);else if(n){var i=Le.getCanvas(t._size);i.getContext(
"2d").drawImage(n,0,0),this._setImage(i)}this._crossOrigin=t._crossOrigin},getSize:function(){var t=this._size;return new me(t?t.width:0,t?t.height:0,this,"setS\
ize")},setSize:function(t,e){var n=ht.read(arguments);if(n.equals(this._size))e&&this.clear();else if(n.width>0&&n.height>0){var i=!e&&this.getElement(),r=Le.getCanvas(
n);i&&r.getContext("2d").drawImage(i,0,0,n.width,n.height),this._setImage(r)}else this._canvas&&Le.release(this._canvas),this._size=n.clone()},getWidth:function(){
return this._size?this._size.width:0},setWidth:function(t){this.setSize(t,this.getHeight())},getHeight:function(){return this._size?this._size.height:0},setHeight:function(t){
this.setSize(this.getWidth(),t)},getLoaded:function(){return this._loaded},isEmpty:function(){var t=this._size;return!t||t.width===0&&t.height===0},getResolution:function(){
var t=this._matrix,e=new F(0,0).transform(t),n=new F(1,0).transform(t).subtract(e),i=new F(0,1).transform(t).subtract(e);return new ht(72/n.getLength(),72/i.getLength())},
getPpi:"#getResolution",getImage:function(){return this._image},setImage:function(t){var e=this;function n(i){var r=e.getView(),s=i&&i.type||"load";r&&e.responds(
s)&&(ce=r._scope,e.emit(s,new ni(i)))}this._setImage(t),this._loaded?setTimeout(n,0):t&&We.add(t,{load:function(i){e._setImage(t),n(i)},error:n})},set:function t(e,n){
return e&&e.source&&e.size&&(this._size=new ht(e.size),n=w.set({size:!0},n)),t.base.call(this,e,n)},_setImage:function(t){this._canvas&&Le.release(this._canvas),
t&&t.getContext?(this._image=null,this._canvas=t,this._loaded=!0):(this._image=t,this._canvas=null,this._loaded=!!(t&&t.src&&t.complete)),this._size=t&&!this._loaded?
this._size||new ht:new ht(t?t.naturalWidth||t.width:0,t?t.naturalHeight||t.height:0),this._context=null,this._changed(1033)},getCanvas:function(){if(!this._canvas){
var t=Le.getContext(this._size);try{this._image&&t.drawImage(this._image,0,0),this._canvas=t.canvas}catch{Le.release(t)}}return this._canvas},setCanvas:"#setIma\
ge",getContext:function(t){return this._context||(this._context=this.getCanvas().getContext("2d")),t&&(this._image=null,this._changed(1025)),this._context},setContext:function(t){
this._context=t},getSource:function(){var t=this._image;return t&&t.src||this.toDataURL()},setSource:function(t){var e=new O.Image,n=this._crossOrigin;n&&(e.crossOrigin=
n),t&&(e.src=t),this.setImage(e)},getCrossOrigin:function(){var t=this._image;return t&&t.crossOrigin||this._crossOrigin||""},setCrossOrigin:function(t){this._crossOrigin=
t;var e=this._image;e&&(e.crossOrigin=t)},getSmoothing:function(){return this._smoothing},setSmoothing:function(t){this._smoothing=typeof t=="string"?t:t?"low":
"off",this._changed(257)},getElement:function(){return this._canvas||this._loaded&&this._image}},{beans:!1,getSubCanvas:function(){var t=vt.read(arguments),e=Le.
getContext(t.getSize());return e.drawImage(this.getCanvas(),t.x,t.y,t.width,t.height,0,0,t.width,t.height),e.canvas},getSubRaster:function(){var t=vt.read(arguments),
e=new Gn(Jt.NO_INSERT);return e._setImage(this.getSubCanvas(t)),e.translate(t.getCenter().subtract(this.getSize().divide(2))),e._matrix.prepend(this._matrix),e.
insertAbove(this),e},toDataURL:function(){var t=this._image,e=t&&t.src;if(/^data:/.test(e))return e;var n=this.getCanvas();return n?n.toDataURL.apply(n,arguments):
null},drawImage:function(t){var e=F.read(arguments,1);this.getContext(!0).drawImage(t,e.x,e.y)},getAverageColor:function(t){var e,n;if(t?t instanceof on?(n=t,e=
t.getBounds()):typeof t=="object"&&("width"in t?e=new vt(t):"x"in t&&(e=new vt(t.x-.5,t.y-.5,1,1))):e=this.getBounds(),!e)return null;var i=32,r=Math.min(e.width,
i),s=Math.min(e.height,i),a=Gn._sampleContext;a?a.clearRect(0,0,i+1,i+1):a=Gn._sampleContext=Le.getContext(new ht(i)),a.save();var o=new Ot().scale(r/e.width,s/
e.height).translate(-e.x,-e.y);o.applyToContext(a),n&&n.draw(a,new w({clip:!0,matrices:[o]})),this._matrix.applyToContext(a);var u=this.getElement(),l=this._size;
u&&a.drawImage(u,-l.width/2,-l.height/2),a.restore();for(var h=a.getImageData(.5,.5,Math.ceil(r),Math.ceil(s)).data,f=[0,0,0],g=0,d=0,p=h.length;d<p;d+=4){var m=h[d+
3];g+=m,m/=255,f[0]+=h[d]*m,f[1]+=h[d+1]*m,f[2]+=h[d+2]*m}for(var d=0;d<3;d++)f[d]/=g;return g?Ee.read(f):null},getPixel:function(){var t=F.read(arguments),e=this.
getContext().getImageData(t.x,t.y,1,1).data;return new Ee("rgb",[e[0]/255,e[1]/255,e[2]/255],e[3]/255)},setPixel:function(){var t=arguments,e=F.read(t),n=Ee.read(
t),i=n._convert("rgb"),r=n._alpha,s=this.getContext(!0),a=s.createImageData(1,1),o=a.data;o[0]=i[0]*255,o[1]=i[1]*255,o[2]=i[2]*255,o[3]=r!=null?r*255:255,s.putImageData(
a,e.x,e.y)},clear:function(){var t=this._size;this.getContext(!0).clearRect(0,0,t.width+1,t.height+1)},createImageData:function(){var t=ht.read(arguments);return this.
getContext().createImageData(t.width,t.height)},getImageData:function(){var t=vt.read(arguments);return t.isEmpty()&&(t=new vt(this._size)),this.getContext().getImageData(
t.x,t.y,t.width,t.height)},putImageData:function(t){var e=F.read(arguments,1);this.getContext(!0).putImageData(t,e.x,e.y)},setImageData:function(t){this.setSize(
t),this.getContext(!0).putImageData(t,0,0)},_getBounds:function(t,e){var n=new vt(this._size).setCenter(0,0);return t?t._transformBounds(n):n},_hitTestSelf:function(t){
if(this._contains(t)){var e=this;return new _n("pixel",e,{offset:t.add(e._size.divide(2)).round(),color:{get:function(){return e.getPixel(this.offset)}}})}},_draw:function(t,e,n){
var i=this.getElement();if(e.dontFinish||e.clip){var r=this.getInternalBounds();e.dontStart||t.beginPath(),t.rect(r.x,r.y,r.width,r.height)}else if(i&&i.width>0&&
i.height>0){t.globalAlpha=st.clamp(this._opacity,0,1),this._setStyles(t,e,n);var s=this._smoothing,a=s==="off";Pe.setPrefixed(t,a?"imageSmoothingEnabled":"image\
SmoothingQuality",a?!1:s),t.drawImage(i,-this._size.width/2,-this._size.height/2)}},_canComposite:function(){return!0}}),Qn=w.extend({_centerItem:!1,_name:null,
initialize:function(e,n){this._id=zt.get(),this.project=ce.project,e&&this.setItem(e,n)},_changed:function(t){var e=this.project;t&8&&Jt._clearBoundsCache(this),
t&1&&(e._bufferVersion++,e._changed(t)),e._logChange("definition",this,t)},getName:function(){return this._name},setName:function(t){this._name=t||null,this._changed(
256)},getItem:function(){return this._item},setItem:function(t,e){t._symbol&&(t=t.clone()),this._item&&(this._item._symbol=null),this._item=t,t.remove(),t.setSelected(
!1),this._centerItem&&!e&&t.setPosition(new F),t._symbol=this,this._changed(9)}}),gi=Jt.extend({_class:"SymbolItem",_applyMatrix:!1,_canApplyMatrix:!1,_boundsOptions:{
stroke:!0},_serializeFields:{definition:null},initialize:function(e,n){this._initialize(e,n!==A&&F.read(arguments,1))||this.setDefinition(e instanceof Tn?e:new Tn(
e))},_equals:function(t){return this._definition===t._definition},copyContent:function(t){this.setDefinition(t._definition)},getDefinition:function(){return this.
_definition},setDefinition:function(t){this._definition=t,this._changed(9)},getSymbol:"#getDefinition",setSymbol:"#setDefinition",isEmpty:function(){return this.
_definition._item.isEmpty()},_getBounds:function(t,e){var n=this._definition._item;return n._getCachedBounds(n._matrix.prepended(t),e)},_hitTestSelf:function(t,e,n){
var i=e.extend({all:!1,match:null,class:null,type:null}),r=this._definition._item._hitTest(t,i,n);return r&&(r.item=this),r},_draw:function(t,e){this._definition.
_item.draw(t,e.extend({updateMatrix:!1}))},embed:function(){if(!this._parent)return null;var t=this._definition._item.clone(!1);return t.transform(this._matrix),
t.setOpacity(t._opacity*this._opacity),t.setVisible(t._visible&&this._visible),t.setLocked(t._locked||this._locked),t.setGuide(t._guide||this._guide),this._blendMode!==
"normal"&&t.setBlendMode(this._blendMode),t.setClipMask(this._clipMask),t.setSelected(this.isSelected()),this._data&&(t._data=w.clone(this._data)),this._name&&t.
setName(this._name),this.replaceWith(t)?t:null}}),Tn=Qn.extend({_class:"SymbolDefinition",_centerItem:!0,initialize:function(e,n){var i=w.isPlainObject(n)&&n;Qn.
call(this,e,i?i.dontCenter:n),i&&this.set(i,{dontCenter:!0})},_serialize:function(t,e){return e.add(this,function(){var n=[this._class,this._item],i={};return this.
_item.getPosition().isZero()||(i.dontCenter=!0),this._name&&(i.name=this._name),Object.keys(i).length&&n.push(i),w.serialize(n,t,!1,e)})},getDefinition:"#getIte\
m",setDefinition:"#setItem",place:function(t){return new gi(this,t)},clone:function(){return new Tn(this._item.clone(!1),{dontCenter:!0,name:this._name})},equals:function(t){
return t===this||t&&this._item.equals(t._item)||!1}}),_n=w.extend({_class:"HitResult",initialize:function(e,n,i){this.type=e,this.item=n,i&&this.inject(i)},statics:{
getOptions:function(t){var e=t&&w.read(t);return new w({type:null,tolerance:ce.settings.hitTolerance,fill:!e,stroke:!e,segments:!e,handles:!1,ends:!1,position:!1,
center:!1,bounds:!1,guides:!1,selected:!1},e)}}}),di=w.extend({_class:"EffectInstance",_compactSerialize:!0,initialize:function(e){this._type=e.type,this._visible=
e.visible!==!1,this._item=this._index=null,this._setParameters(e.parameters)},_setParameters:function(t){this._parameters=w.set({},t),this._setEffect(vn.get(this.
_type))},_setEffect:function(t){if(t){var e=this._parameters,n=t._defaults;for(var i in n)e[i]===A&&(e[i]=n[i]);Object.defineProperties(this,t._accessors)}this.
_effect=t,this._linkedParameters=null},_getProps:function(){var t={type:this._type,parameters:w.set({},this._parameters)};return this._visible||(t.visible=!1),t},
_serialize:function(t,e){return w.serialize(this._getProps(),t,!0,e)},_changed:function(){var t=this._item;t&&t._changed(257)},getType:function(){return this._type},
getEffect:function(){var t=vn.get(this._type);return t!==this._effect&&this._setEffect(t),t},isVisible:function(){return this._visible},setVisible:function(t){this.
_visible=!!t,this._changed()},getParameters:function(){var t=this._linkedParameters;if(!t){var e=this;t=this._linkedParameters={},w.each(this._parameters,function(n,i){
Object.defineProperty(t,i,{enumerable:!0,get:function(){return e._parameters[i]},set:function(r){e._parameters[i]=r,e._changed()}})}),Object.preventExtensions(t)}
return t},setParameters:function(t){this._setParameters(t),this._changed()},getItem:function(){return this._item},getIndex:function(){return this._index},remove:function(){
return!!(this._item&&this._item.removeEffect(this._index))},equals:function(t){return t===this||t instanceof di&&this._type===t._type&&this._visible===t._visible&&
w.equals(this._parameters,t._parameters)||!1}}),vn=w.extend(new function(){var t={};return{_class:"Effect",initialize:function e(n){var i={},r={};this._type=n.type,
this._label=n.label||n.type,this._parameters=n.parameters||{},this.onApply=n.onApply||null,this.onEditParameters=n.onEditParameters||null,w.each(this._parameters,
function(s,a){if(a in di.prototype)throw new Error("Invalid parameter name: '"+a+"'.");i[a]=s.value,r[a]={configurable:!0,get:function(){return this._parameters[a]},
set:function(o){this._parameters[a]=o,this._changed()}}}),this._defaults=i,this._accessors=r,e.add(this)},getType:function(){return this._type},getLabel:function(){
return this._label},getParameters:function(){return this._parameters},remove:function(){return vn.remove(this)},statics:{_version:0,add:function(e){return t[e._type]=
e,vn._version++,e},get:function(e){return t.hasOwnProperty(e)?t[e]:null},getAll:function(){return Object.keys(t).map(function(e){return t[e]})},remove:function(e){
var n=e._type;return t[n]===e?(delete t[n],vn._version++,!0):!1}}}});new function(){function t(e,n){if(e instanceof on)return n(e);var i=e._children;if(i)for(var r=i.
length-1;r>=0;r--){var s=i[r],a=t(s,n);a!==s&&s.replaceWith(a)}return e}new vn({type:"offset",label:"Offset Path",parameters:{distance:{label:"Distance",type:"n\
umber",units:"point",value:0},join:{label:"Join",type:"list",options:["miter","round","bevel"],value:"miter"},miterLimit:{label:"Miter Limit",type:"number",value:10}},
onApply:function(e){var n=this;return t(e.art,function(i){return i.offset(n.distance,{join:n.join,miterLimit:n.miterLimit,insert:!1})})}}),new vn({type:"outline",
label:"Outline Stroke",onApply:function(e){return t(e.art,function(n){if(!n.hasStroke())return n;var i=n.outline({insert:!1});return n.hasFill()?(n.setStrokeColor(
null),new Fe({children:[n,i],insert:!1})):i})}})},Jt.inject(new function(){function t(e){var n=e._children;if(e._hasEffects())return!0;for(var i=0,r=n?n.length:
0;i<r;i++)if(t(n[i]))return!0;return!1}return{beans:!0,_effects:null,getEffects:function(){return this._effects||[]},setEffects:function(e){this.removeEffects(),
e&&e.length&&this.insertEffects(0,e)},addEffect:function(e){return this.insertEffect(this.getEffects().length,e)},insertEffect:function(e,n){return this.insertEffects(
e,[n])[0]},insertEffects:function(e,n){for(var i=this._effects||(this._effects=[]),r=[],s=0,a=n.length;s<a;s++){var o=new di(n[s]);o._item=this,r.push(o)}return w.
splice(i,r,e,0),this._changed(257),r},removeEffect:function(e){return this.removeEffects(e,e+1)[0]||null},removeEffects:function(e,n){var i=this._effects,r=[];if(i){
e=e||0,n=w.pick(n,i.length),r=w.splice(i,null,e,n-e);for(var s=0,a=r.length;s<a;s++){var o=r[s];o._item=o._index=null}r.length&&this._changed(257),i.length||(this.
_effects=null)}return r},_hasEffects:function(){for(var e=this._effects,n=0,i=e?e.length:0;n<i;n++)if(e[n]._visible)return!0;return!1},getEffectOutput:function(){
var e=this._effectOutput;if(e===A||this._effectVersion!==vn._version){var n=this._hasEffects()&&this._getEffectArt();e=n?this._applyEffects(n)||n:null,this._effectOutput=
e,this._effectVersion=vn._version}return e},_applyEffects:function(e){for(var n=null,i=0,r=this._effects?this._effects.length:0;i<r;i++){var s=this._effects[i],
a=s.getEffect(),o=a&&a.onApply;s._visible&&o&&(n=n||e,n=o.call(s,{art:n,item:this})||n)}return n},_getEffectArt:function(){var e=this.clone({insert:!1});e.setEffects(
null),e.setMatrix(new Ot);function n(i,r){for(var s=i._children,a=0,o=s?s.length:0;a<o;a++){var u=s[a],l=u.getEffectOutput();l?(l=l.clone({insert:!1}),l.transform(
u._matrix),r._children[a].replaceWith(l)):n(u,r._children[a])}}return n(this,e),e},getPreviewBounds:function(e){var n=this.getEffectOutput(),i=this._children;if(n||
i&&t(this)){var r=null;if(n)r=n.getStrokeBounds();else for(var s=0,a=i.length;s<a;s++){var o=i[s];if(o._visible){var u=o.getPreviewBounds();r=r?r.unite(u):u}}if(r)
return(e?e.appended(this._matrix):this._matrix)._transformBounds(r)}return this.getStrokeBounds(e)}}});var bt=w.extend({_class:"Segment",_name:null,beans:!0,_selection:0,
initialize:function t(e,n,i,r,s,a){var o=arguments.length,u,l,h,f,g,d;o>0&&(e==null||typeof e=="object"?o===1&&e&&"point"in e?(u=e.point,l=e.handleIn,h=e.handleOut,
f=e.selection,g=e.name,d=e instanceof t?e._data&&w.clone(e._data):e.data):(u=e,l=n,h=i,f=r):(u=[e,n],l=i!==A?[i,r]:null,h=s!==A?[s,a]:null)),new _i(u,this,"_poi\
nt"),new _i(l,this,"_handleIn"),new _i(h,this,"_handleOut"),f&&this.setSelection(f),g&&this.setName(g),d&&(this._data=d)},_serialize:function(t,e){var n=this._point,
i=this._selection,r=this._name,s=this._data,a=s&&!w.equals(s,{});if(r||a){var o=w.serialize({point:n,handleIn:this._handleIn,handleOut:this._handleOut,selection:i},
t,!0,e);return r&&(o.name=r),a&&(o.data=w.serialize(s,t,!1,e)),[o]}else{var u=i||this.hasHandles()?[n,this._handleIn,this._handleOut]:n;return i&&u.push(i),w.serialize(
u,t,!0,e)}},_changed:function(t){var e=this._path;if(e){var n=e._curves,i=this._index,r;n&&((!t||t===this._point||t===this._handleIn)&&(r=i>0?n[i-1]:e._closed?n[n.
length-1]:null)&&r._changed(),(!t||t===this._point||t===this._handleOut)&&(r=n[i])&&r._changed()),e._changed(41)}},getName:function(){return this._name},setName:function(t){
var e=this._path,n=e&&e._namedSegments;if(this._name&&n&&w.removeNamed(e._segments,n,this._name,this),t===+t+"")throw new Error("Names consisting only of number\
s are not supported.");t&&e&&w.addNamed(e._segments,n||(e._namedSegments={}),t,this),this._name=t||A},getData:function(){return this._data||(this._data={}),this.
_data},setData:function(t){this._data=t},getPoint:function(){return this._point},setPoint:function(){this._point.set(F.read(arguments))},getHandleIn:function(){
return this._handleIn},setHandleIn:function(){this._handleIn.set(F.read(arguments))},getHandleOut:function(){return this._handleOut},setHandleOut:function(){this.
_handleOut.set(F.read(arguments))},hasHandles:function(){return!this._handleIn.isZero()||!this._handleOut.isZero()},isSmooth:function(){var t=this._handleIn,e=this.
_handleOut;return!t.isZero()&&!e.isZero()&&t.isCollinear(e)},clearHandles:function(){this._handleIn._set(0,0),this._handleOut._set(0,0)},getSelection:function(){
return this._selection},setSelection:function(t){var e=this._selection,n=this._path;if(this._selection=t=t||0,n&&t!==e){n._updateSelection(this,e,t);var i=n._project;
i&&i._changed(257,n._getChangeOwner())}},_changeSelection:function(t,e){var n=this._selection;this.setSelection(e?n|t:n&~t)},isSelected:function(){return!!(this.
_selection&7)},setSelected:function(t){this._changeSelection(7,t)},getIndex:function(){return this._index!==A?this._index:null},getPath:function(){return this._path||
null},getCurve:function(){var t=this._path,e=this._index;return t?(e>0&&!t._closed&&e===t._segments.length-1&&e--,t.getCurves()[e]||null):null},getLocation:function(){
var t=this.getCurve();return t?new mn(t,this===t._segment1?0:1):null},getNext:function(){var t=this._path&&this._path._segments;return t&&(t[this._index+1]||this.
_path._closed&&t[0])||null},smooth:function(t,e,n){var i=t||{},r=i.type,s=i.factor,a=this.getPrevious(),o=this.getNext(),u=(a||this)._point,l=this._point,h=(o||
this)._point,f=u.getDistance(l),g=l.getDistance(h);if(!r||r==="catmull-rom"){var d=s===A?.5:s,p=Math.pow(f,d),m=p*p,b=Math.pow(g,d),C=b*b;if(!e&&a){var L=2*C+3*
b*p+m,B=3*b*(b+p);this.setHandleIn(B!==0?new F((C*u._x+L*l._x-m*h._x)/B-l._x,(C*u._y+L*l._y-m*h._y)/B-l._y):new F)}if(!n&&o){var L=2*m+3*p*b+C,B=3*p*(p+b);this.
setHandleOut(B!==0?new F((m*h._x+L*l._x-C*u._x)/B-l._x,(m*h._y+L*l._y-C*u._y)/B-l._y):new F)}}else if(r==="geometric"){if(a&&o){var T=u.subtract(h),E=s===A?.4:s,
M=E*f/(f+g);e||this.setHandleIn(T.multiply(M)),n||this.setHandleOut(T.multiply(M-E))}}else throw new Error("Smoothing method '"+r+"' not supported.")},getPrevious:function(){
var t=this._path&&this._path._segments;return t&&(t[this._index-1]||this._path._closed&&t[t.length-1])||null},isFirst:function(){return!this._index},isLast:function(){
var t=this._path;return t&&this._index===t._segments.length-1||!1},reverse:function(){var t=this._handleIn,e=this._handleOut,n=t.clone();t.set(e),e.set(n)},reversed:function(){
return new bt(this._point,this._handleOut,this._handleIn)},remove:function(){return this._path?!!this._path.removeSegment(this._index):!1},clone:function(){var t=new bt(
this._point,this._handleIn,this._handleOut),e=this._name,n=this._data;return e&&(t._name=e),n&&(t._data=w.clone(n)),t},equals:function(t){return t===this||t&&this.
_class===t._class&&this._point.equals(t._point)&&this._handleIn.equals(t._handleIn)&&this._handleOut.equals(t._handleOut)||!1},toString:function(){var t=["point\
: "+this._point];return this._handleIn.isZero()||t.push("handleIn: "+this._handleIn),this._handleOut.isZero()||t.push("handleOut: "+this._handleOut),"{ "+t.join(
", ")+" }"},transform:function(t){this._transformCoordinates(t,new Array(6),!0),this._changed()},interpolate:function(t,e,n){var i=1-n,r=n,s=t._point,a=e._point,
o=t._handleIn,u=e._handleIn,l=e._handleOut,h=t._handleOut;this._point._set(i*s._x+r*a._x,i*s._y+r*a._y,!0),this._handleIn._set(i*o._x+r*u._x,i*o._y+r*u._y,!0),this.
_handleOut._set(i*h._x+r*l._x,i*h._y+r*l._y,!0),this._changed()},_transformCoordinates:function(t,e,n){var i=this._point,r=!n||!this._handleIn.isZero()?this._handleIn:
null,s=!n||!this._handleOut.isZero()?this._handleOut:null,a=i._x,o=i._y,u=2;return e[0]=a,e[1]=o,r&&(e[u++]=r._x+a,e[u++]=r._y+o),s&&(e[u++]=s._x+a,e[u++]=s._y+
o),t&&(t._transformCoordinates(e,e,u/2),a=e[0],o=e[1],n?(i._x=a,i._y=o,u=2,r&&(r._x=e[u++]-a,r._y=e[u++]-o),s&&(s._x=e[u++]-a,s._y=e[u++]-o)):(r||(e[u++]=a,e[u++]=
o),s||(e[u++]=a,e[u++]=o))),e}}),_i=F.extend({initialize:function(e,n,i){var r,s,a;if(!e)r=s=0;else if((r=e[0])!==A)s=e[1];else{var o=e;(r=o.x)===A&&(o=F.read(arguments),
r=o.x),s=o.y,a=o.selected}this._x=r,this._y=s,this._owner=n,n[i]=this,a&&this.setSelected(!0)},_set:function(t,e){return this._x=t,this._y=e,this._owner._changed(
this),this},getX:function(){return this._x},setX:function(t){this._x=t,this._owner._changed(this)},getY:function(){return this._y},setY:function(t){this._y=t,this.
_owner._changed(this)},isZero:function(){var t=st.isZero;return t(this._x)&&t(this._y)},isSelected:function(){return!!(this._owner._selection&this._getSelection())},
setSelected:function(t){this._owner._changeSelection(this._getSelection(),t)},_getSelection:function(){var t=this._owner;return this===t._point?1:this===t._handleIn?
2:this===t._handleOut?4:0}}),X=w.extend({_class:"Curve",beans:!0,initialize:function(e,n,i,r,s,a,o,u){var l=arguments.length,h,f,g,d,p,m;l===3?(this._path=e,h=n,
f=i):l?l===1?"segment1"in e?(h=new bt(e.segment1),f=new bt(e.segment2)):"point1"in e?(g=e.point1,p=e.handle1,m=e.handle2,d=e.point2):Array.isArray(e)&&(g=[e[0],
e[1]],d=[e[6],e[7]],p=[e[2]-e[0],e[3]-e[1]],m=[e[4]-e[6],e[5]-e[7]]):l===2?(h=new bt(e),f=new bt(n)):l===4?(g=e,p=n,m=i,d=r):l===8&&(g=[e,n],d=[o,u],p=[i-e,r-n],
m=[s-o,a-u]):(h=new bt,f=new bt),this._segment1=h||new bt(g,null,p),this._segment2=f||new bt(d,m,null)},_serialize:function(t,e){return w.serialize(this.hasHandles()?
[this.getPoint1(),this.getHandle1(),this.getHandle2(),this.getPoint2()]:[this.getPoint1(),this.getPoint2()],t,!0,e)},_changed:function(){this._length=this._bounds=
A},clone:function(){return new X(this._segment1,this._segment2)},toString:function(){var t=["point1: "+this._segment1._point];return this._segment1._handleOut.isZero()||
t.push("handle1: "+this._segment1._handleOut),this._segment2._handleIn.isZero()||t.push("handle2: "+this._segment2._handleIn),t.push("point2: "+this._segment2._point),
"{ "+t.join(", ")+" }"},classify:function(){return X.classify(this.getValues())},remove:function(){var t=!1;if(this._path){var e=this._segment2,n=e._handleOut;t=
e.remove(),t&&this._segment1._handleOut.set(n)}return t},getPoint1:function(){return this._segment1._point},setPoint1:function(){this._segment1._point.set(F.read(
arguments))},getPoint2:function(){return this._segment2._point},setPoint2:function(){this._segment2._point.set(F.read(arguments))},getHandle1:function(){return this.
_segment1._handleOut},setHandle1:function(){this._segment1._handleOut.set(F.read(arguments))},getHandle2:function(){return this._segment2._handleIn},setHandle2:function(){
this._segment2._handleIn.set(F.read(arguments))},getSegment1:function(){return this._segment1},getSegment2:function(){return this._segment2},getPath:function(){
return this._path},getIndex:function(){return this._segment1._index},getNext:function(){var t=this._path&&this._path._curves;return t&&(t[this._segment1._index+
1]||this._path._closed&&t[0])||null},getPrevious:function(){var t=this._path&&this._path._curves;return t&&(t[this._segment1._index-1]||this._path._closed&&t[t.
length-1])||null},isFirst:function(){return!this._segment1._index},isLast:function(){var t=this._path;return t&&this._segment1._index===t._curves.length-1||!1},
isSelected:function(){return this.getPoint1().isSelected()&&this.getHandle1().isSelected()&&this.getHandle2().isSelected()&&this.getPoint2().isSelected()},setSelected:function(t){
this.getPoint1().setSelected(t),this.getHandle1().setSelected(t),this.getHandle2().setSelected(t),this.getPoint2().setSelected(t)},getValues:function(t){return X.
getValues(this._segment1,this._segment2,t)},getPoints:function(){for(var t=this.getValues(),e=[],n=0;n<8;n+=2)e.push(new F(t[n],t[n+1]));return e}},{getLength:function(){
return this._length==null&&(this._length=X.getLength(this.getValues(),0,1)),this._length},getArea:function(){return X.getArea(this.getValues())},getLine:function(){
return new ke(this._segment1._point,this._segment2._point)},getPart:function(t,e){return new X(X.getPart(this.getValues(),t,e))},getPartLength:function(t,e){return X.
getLength(this.getValues(),t,e)},divideAt:function(t){return this.divideAtTime(t&&t.curve===this?t.time:this.getTimeAt(t))},divideAtTime:function(t){var e=1e-8,
n=1-e,i=null;if(t>=e&&t<=n){var r=X.subdivide(this.getValues(),t),s=r[0],a=r[1],o=this.hasHandles(),u=this._segment1,l=this._segment2,h=this._path;o&&(u._handleOut.
_set(s[2]-s[0],s[3]-s[1]),l._handleIn._set(a[4]-a[6],a[5]-a[7]));var f=s[6],g=s[7],d=new bt(new F(f,g),o&&new F(s[4]-f,s[5]-g),o&&new F(a[2]-f,a[3]-g));h?(h.insert(
u._index+1,d),i=this.getNext()):(this._segment2=d,this._changed(),i=new X(d,l))}return i},splitAt:function(t){var e=this._path;return e?e.splitAt(t):null},splitAtTime:function(t){
return this.splitAt(this.getLocationAtTime(t))},divide:function(t,e){return this.divideAtTime(t===A?.5:e?t:this.getTimeAt(t))},split:function(t,e){return this.splitAtTime(
t===A?.5:e?t:this.getTimeAt(t))},reversed:function(){return new X(this._segment2.reversed(),this._segment1.reversed())},clearHandles:function(){this._segment1._handleOut.
_set(0,0),this._segment2._handleIn._set(0,0)},statics:{getValues:function(t,e,n,i){var r=t._point,s=t._handleOut,a=e._handleIn,o=e._point,u=r.x,l=r.y,h=o.x,f=o.
y,g=i?[u,l,u,l,h,f,h,f]:[u,l,u+s._x,l+s._y,h+a._x,f+a._y,h,f];return n&&n._transformCoordinates(g,g,4),g},subdivide:function(t,e){var n=t[0],i=t[1],r=t[2],s=t[3],
a=t[4],o=t[5],u=t[6],l=t[7];e===A&&(e=.5);var h=1-e,f=h*n+e*r,g=h*i+e*s,d=h*r+e*a,p=h*s+e*o,m=h*a+e*u,b=h*o+e*l,C=h*f+e*d,L=h*g+e*p,B=h*d+e*m,T=h*p+e*b,E=h*C+e*
B,M=h*L+e*T;return[[n,i,f,g,C,L,E,M],[E,M,B,T,m,b,u,l]]},getMonoCurves:function(t,e){var n=[],i=e?0:1,r=t[i+0],s=t[i+2],a=t[i+4],o=t[i+6];if(r>=s==s>=a&&s>=a==a>=
o||X.isStraight(t))n.push(t);else{var u=3*(s-a)-r+o,l=2*(r+a)-4*s,h=s-r,f=1e-8,g=1-f,d=[],p=st.solveQuadratic(u,l,h,d,f,g);if(!p)n.push(t);else{d.sort();var m=d[0],
b=X.subdivide(t,m);n.push(b[0]),p>1&&(m=(d[1]-m)/(1-m),b=X.subdivide(b[1],m),n.push(b[0])),n.push(b[1])}}return n},solveCubic:function(t,e,n,i,r,s){var a=t[e],o=t[e+
2],u=t[e+4],l=t[e+6],h=0;if(!(a<n&&l<n&&o<n&&u<n||a>n&&l>n&&o>n&&u>n)){var f=3*(o-a),g=3*(u-o)-f,d=l-a-f-g;h=st.solveCubic(d,g,f,a-n,i,r,s)}return h},getPart:function(t,e,n){
var i=e>n;if(i){var r=e;e=n,n=r}return e>0&&(t=X.subdivide(t,e)[1]),n<1&&(t=X.subdivide(t,(n-e)/(1-e))[0]),i?[t[6],t[7],t[4],t[5],t[2],t[3],t[0],t[1]]:t},isFlatEnough:function(t,e){
var n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],u=t[6],l=t[7],h=3*r-2*n-u,f=3*s-2*i-l,g=3*a-2*u-n,d=3*o-2*l-i;return Math.max(h*h,g*g)+Math.max(f*f,d*d)<=16*e*e},
getArea:function(t){var e=t[0],n=t[1],i=t[2],r=t[3],s=t[4],a=t[5],o=t[6],u=t[7];return 3*((u-n)*(i+s)-(o-e)*(r+a)+r*(e-s)-i*(n-a)+u*(s+e/3)-o*(a+n/3))/20},_addBounds:function(t,e,n,i,r,s,a,o,u){
function l(E,M){var I=E-M,_=E+M;I<a[r]&&(a[r]=I),_>o[r]&&(o[r]=_)}var h=a[r]+s,f=o[r]-s;if(t<h||e<h||n<h||i<h||t>f||e>f||n>f||i>f)if(e<t!=e<i&&n<t!=n<i)l(t,0),l(
i,0);else{var g=3*(e-n)-t+i,d=2*(t+n)-4*e,p=e-t,m=st.solveQuadratic(g,d,p,u),b=1e-8,C=1-b;l(i,0);for(var L=0;L<m;L++){var B=u[L],T=1-B;b<=B&&B<=C&&l(T*T*T*t+3*T*
T*B*e+3*T*B*B*n+B*B*B*i,s)}}}}},w.each(["getBounds","getStrokeBounds"],function(t){this[t]=function(){this._bounds||(this._bounds={});var e=this._bounds[t];if(!e){
var n=this._path;e=this._bounds[t]=ie[n?t:"getBounds"]([this._segment1,this._segment2],!1,n)}return e.clone()}},{getHandleBounds:function(){var t=this.getValues(),
e=Math.min(t[0],t[2],t[4],t[6]),n=Math.min(t[1],t[3],t[5],t[7]),i=Math.max(t[0],t[2],t[4],t[6]),r=Math.max(t[1],t[3],t[5],t[7]);return new vt(e,n,i-e,r-n)}}),w.
each({isStraight:function(t,e,n,i,r,s,a,o){var u=st.isZero;if(u(n)&&u(i)&&u(r)&&u(s))return!0;var l=F.isCollinear,h=a-t,f=o-e;if(u(h)&&u(f))return!1;if(l(h,f,n,
i)&&l(h,f,r,s)){var g=ke.getDistance,d=1e-7;if(g(t,e,h,f,t+n,e+i,!0)<d&&g(t,e,h,f,a+r,o+s,!0)<d){var p=h*h+f*f,m=(h*n+f*i)/p,b=(h*r+f*s)/p;return m>=0&&m<=1&&b<=
0&&b>=-1}}return!1},isLinear:function(t,e,n,i,r,s,a,o){var u=(a-t)/3,l=(o-e)/3;return n===u&&i===l&&-r===u&&-s===l}},function(t,e){this[e]=function(n){var i=this.
_segment1._point,r=this._segment1._handleOut,s=this._segment2._handleIn,a=this._segment2._point;return t(i._x,i._y,r._x,r._y,s._x,s._y,a._x,a._y,n)},this.statics[e]=
function(n,i){var r=n[0],s=n[1],a=n[6],o=n[7];return t(r,s,n[2]-r,n[3]-s,n[4]-a,n[5]-o,a,o,i)}},{statics:{},hasHandles:function(){return!this._segment1._handleOut.
isZero()||!this._segment2._handleIn.isZero()},hasLength:function(t){return(!this.getPoint1().equals(this.getPoint2())||this.hasHandles())&&this.getLength()>(t||
0)},isCollinear:function(t){return t&&this.isStraight()&&t.isStraight()&&this.getLine().isCollinear(t.getLine())},isHorizontal:function(){return this.isStraight()&&
Math.abs(this.getTangentAtTime(.5).y)<1e-8},isVertical:function(){return this.isStraight()&&Math.abs(this.getTangentAtTime(.5).x)<1e-8}}),{beans:!1,getLocationAt:function(t,e){
return this.getLocationAtTime(e?t:this.getTimeAt(t))},getLocationAtTime:function(t){return t!=null&&t>=0&&t<=1?new mn(this,t):null},getTimeAt:function(t,e){return X.
getTimeAt(this.getValues(),t,e)},getParameterAt:"#getTimeAt",getTimesWithTangent:function(){var t=F.read(arguments);return t.isZero()?[]:X.getTimesWithTangent(this.
getValues(),t)},getOffsetAtTime:function(t){return this.getPartLength(0,t)},getLocationOf:function(){return this.getLocationAtTime(this.getTimeOf(F.read(arguments)))},
getOffsetOf:function(){var t=this.getLocationOf.apply(this,arguments);return t?t.getOffset():null},getTimeOf:function(){return X.getTimeOf(this.getValues(),F.read(
arguments))},getParameterOf:"#getTimeOf",getNearestLocation:function(){var t=F.read(arguments),e=this.getValues(),n=X.getNearestTime(e,t),i=X.getPoint(e,n);return new mn(
this,n,i,null,t.getDistance(i))},getNearestPoint:function(){var t=this.getNearestLocation.apply(this,arguments);return t&&t.getPoint()}},new function(){var t=["\
getPoint","getTangent","getNormal","getWeightedTangent","getWeightedNormal","getCurvature"];return w.each(t,function(e){this[e+"At"]=function(n,i){var r=this.getValues();
return X[e](r,i?n:X.getTimeAt(r,n))},this[e+"AtTime"]=function(n){return X[e](this.getValues(),n)}},{statics:{_evaluateMethods:t}})},new function(){function t(s){
var a=3*s[0],o=2*s[1],u=s[2],l=3*s[3],h=2*s[4],f=s[5];return function(g){var d=(a*g+o)*g+u,p=(l*g+h)*g+f;return Math.sqrt(d*d+p*p)}}function e(s,a,o,u){if(o>u)return-e(
s,a,u,o);var l=3*s[0],h=2*s[1],f=s[2],g=3*s[3],d=2*s[4],p=s[5],m=1e-7,b=(l*o+h)*o+f,C=(g*o+d)*o+p,L=l*o*u+h*(o+u)*.5+f,B=g*o*u+d*(o+u)*.5+p,T=(l*u+h)*u+f,E=(g*u+
d)*u+p,M=b+L+T,I=C+B+E,_=b*M+C*I,v=L*M+B*I,S=T*M+E*I,N=b*b+C*C,c=L*L+B*B,y=T*T+E*E,P=N>c?N>y?N:y:c>y?c:y;if(_>=0&&S>=0&&v>0&&v*v>.01*(M*M+I*I)*P){var k=_<v?_<S?
_:S:v<S?v:S,V=(L-b)*(L-b)+(B-C)*(B-C),R=(T-L)*(T-L)+(E-B)*(E-B);return(V>R?V:R)*(M*M+I*I)<.01*k*k?st.gauss(a,o,u):st.integrate(a,o,u,m)}var H=[],x=Math.max(0,st.
solveCubic(2*(l*l+g*g),3*(l*h+g*d),h*h+d*d+2*(l*f+g*p),h*f+d*p,H,o,u)),z=0;H.length=x,H.sort(function(Z,G){return Z-G}),H.push(u);for(var D=0;D<=x;D++){var q=H[D];
q>o&&(z+=st.integrate(a,o,q,m),o=q)}return z}function n(s){var a=s[0],o=s[1],u=s[2],l=s[3],h=s[4],f=s[5],g=s[6],d=s[7],p=st.isZero;p(u-a)&&p(l-o)&&(u=a,l=o),p(h-
g)&&p(f-d)&&(h=g,f=d);var m=3*(u-a),b=3*(h-u)-m,C=g-a-m-b,L=3*(l-o),B=3*(f-l)-L,T=d-o-L-B;return[C,b,m,T,B,L,u,l,h,f]}function i(s,a,o,u,l,h){return h===0?s:h===
1?a:((o*h+u)*h+l)*h+s}function r(s,a,o,u){if(a==null||a<0||a>1)return null;var l=s[0],h=s[1],f=s[6],g=s[7],d=n(s),p=d[0],m=d[1],b=d[2],C=d[3],L=d[4],B=d[5],T=d[6],
E=d[7],M=d[8],I=d[9],_,v;if(o===0)_=i(l,f,p,m,b,a),v=i(h,g,C,L,B,a);else{var S=1e-8,N=1-S;if(a<S?(_=b,v=B):a>N?(_=3*(f-M),v=3*(g-I)):(_=(3*p*a+2*m)*a+b,v=(3*C*a+
2*L)*a+B),u){_===0&&v===0&&(a<S||a>N)&&(_=M-T,v=I-E);var c=Math.sqrt(_*_+v*v);c&&(_/=c,v/=c)}if(o===3){var M=6*p*a+2*m,I=6*C*a+2*L,y=Math.pow(_*_+v*v,3/2);_=y!==
0?(_*I-v*M)/y:0,v=0}}return o===2?new F(v,-_):new F(_,v)}return{statics:{classify:function(s){var a=s[0],o=s[1],u=s[2],l=s[3],h=s[4],f=s[5],g=s[6],d=s[7],p=a*(d-
f)+o*(h-g)+g*f-d*h,m=u*(o-d)+l*(g-a)+a*d-o*g,b=h*(l-o)+f*(a-u)+u*o-l*a,C=3*b,L=C-m,B=L-m+p,T=Math.sqrt(B*B+L*L+C*C),E=Math.max(Math.abs(a),Math.abs(o),Math.abs(
u),Math.abs(l),Math.abs(h),Math.abs(f),Math.abs(g),Math.abs(d)),M=T>E*st.getEpsilon(E)?1/T:0,I=st.isZero,_="serpentine";B*=M,L*=M,C*=M;function v(y,P,k){var V=1e-8,
R=1-V,H=P!==A,x=H&&P>V&&P<R,z=H&&k>V&&k<R;return H&&(!(x||z)||y==="loop"&&!(x&&z))&&(y="arch",x=z=!1),{type:y,roots:x||z?x&&z?P<k?[P,k]:[k,P]:[x?P:k]:null}}if(I(
B))return I(L)?v(I(C)?"line":"quadratic"):v(_,C/(3*L));var S=3*L*L-4*B*C;if(I(S))return v("cusp",L/(2*B));var N=S>0?Math.sqrt(S/3):Math.sqrt(-S),c=2*B;return v(
S>0?_:"loop",(L+N)/c,(L-N)/c)},getLength:function(s,a,o){if(a===A&&(a=0),o===A&&(o=1),X.isStraight(s)){var h=s;o<1&&(h=X.subdivide(h,o)[0],a/=o),a>0&&(h=X.subdivide(
h,a)[1]);var u=h[6]-h[0],l=h[7]-h[1];return Math.sqrt(u*u+l*l)}var h=n(s);return e(h,t(h),a,o)},getTimeAt:function(s,a,o){if(o===A&&(o=a<0?1:0),a===0)return o;var u=Math.
abs,l=1e-12,h=a>0,f=h?o:0,g=h?1:o,d=n(s),p=t(d),m=e(d,p,f,g),b=u(a)-m;if(u(b)<l)return h?g:f;if(b>l)return null;var C=a/m,L=0;function B(T){return L+=e(d,p,o,T),
o=T,L-a}return st.findRoot(B,p,o+C,f,g,32,1e-8)},getTimeOf:function(s,a,o){var u=Math.abs,l=s[0],h=s[1],f=s[6],g=s[7],d=a.x,p=a.y,m=o||st.getEpsilon(Math.max(u(
l),u(h),u(s[2]),u(s[3]),u(s[4]),u(s[5]),u(f),u(g)),1e-7);function b(H,x){var z=H-d,D=x-p;return Math.sqrt(z*z+D*D)<=m}if(b(l,h))return 0;if(b(f,g))return 1;for(var C=n(
s),L=C[0],B=C[1],T=C[2],E=C[3],M=C[4],I=C[5],_=[],v=0;v<2;v++)for(var S=X.solveCubic(s,v,v?p:d,_,0,1),N=0;N<S;N++){var c=_[N],y=i(l,f,L,B,T,c),P=i(h,g,E,M,I,c);
if(b(y,P))return c;var k=(3*L*c+2*B)*c+T,V=(3*E*c+2*M)*c+I,R=k*k+V*V;if(R&&(c=Math.max(0,Math.min(1,c+((d-y)*k+(p-P)*V)/R)),b(i(l,f,L,B,T,c),i(h,g,E,M,I,c))))return c}
return null},getNearestTime:function(s,a){var o=s[0],u=s[1],l=s[6],h=s[7],f=a.x,g=a.y;if(X.isStraight(s)){var d=l-o,p=h-u,m=d*d+p*p;if(m===0)return 0;var b=((f-
o)*d+(g-u)*p)/m;return b<1e-12?0:b>.999999999999?1:X.getTimeOf(s,new F(o+b*d,u+b*p))}var C=n(s),L=C[0],B=C[1],T=C[2],E=C[3],M=C[4],I=C[5],_=100,v=[],S=1/0,N=0;function c(D){
var q=i(o,l,L,B,T,D)-f,Z=i(u,h,E,M,I,D)-g;return q*q+Z*Z}for(var y=0;y<=_;y++)v.push(c(y/_));for(var y=0;y<=_;y++){var P=v[y];if((y===0||P<v[y-1])&&(y===_||P<=v[y+
1])){for(var k=y/_,V=1/(_*2);V>1e-8;){var R=k-V,H=k+V,x=R>=0?c(R):1/0,z=H<=1?c(H):1/0;x<P&&x<=z?(k=R,P=x):z<P?(k=H,P=z):V/=2}P<S&&(S=P,N=k)}}return N},getPoint:function(s,a){
return r(s,a,0,!1)},getTangent:function(s,a){return r(s,a,1,!0)},getWeightedTangent:function(s,a){return r(s,a,1,!1)},getNormal:function(s,a){return r(s,a,2,!0)},
getWeightedNormal:function(s,a){return r(s,a,2,!1)},getCurvature:function(s,a){return r(s,a,3,!1).x},getPeaks:function(s){var a=n(s),o=a[0],u=a[1],l=a[2],h=a[3],
f=a[4],g=a[5],d=1e-8,p=1-d,m=[];return st.solveCubic(9*(o*o+h*h),9*(o*u+f*h),2*(u*u+f*f)+3*(l*o+g*h),l*u+f*g,m,d,p),m.sort()},getReversals:function(s,a){for(var o=s[6]-
s[0],u=s[7]-s[1],l=0;l<4;l+=2){var h=s[l+2]-s[l],f=s[l+3]-s[l+1];h*h+f*f>o*o+u*u&&(o=h,u=f)}var g=Math.sqrt(o*o+u*u),d=[];if(!g)return[];for(var l=0;l<8;l+=2){var p=s[l]-
s[0],m=s[l+1]-s[1];if(Math.abs(p*u-m*o)>a*g)return[];d.push((p*o+m*u)/g)}var b=[],C=st.solveQuadratic(3*(d[1]-d[2])-d[0]+d[3],2*(d[0]+d[2])-4*d[1],d[1]-d[0],b,1e-8,
.99999999);return C>0?b.slice(0,C).sort(function(L,B){return L-B}):[]},getTimesWithTangent:function(s,a){var o=n(s),u=3*o[0],l=2*o[1],h=o[2],f=3*o[3],g=2*o[4],d=o[5],
p=a.normalize(),m=p.x,b=p.y,C=2*u*b-2*f*m,L=[];if(Math.abs(C)<st.CURVETIME_EPSILON){var B=h*b-d*m,C=l*b-g*m;if(C!=0){var T=-B/C;T>=0&&T<=1&&L.push(T)}}else{var E=(l*
l-4*u*h)*b*b+(-2*l*g+4*f*h+4*u*d)*m*b+(g*g-4*f*d)*m*m,M=l*b-g*m;if(E>=0&&C!=0){var I=Math.sqrt(E),_=-(M+I)/C,v=(-M+I)/C;_>=0&&_<=1&&L.push(_),v>=0&&v<=1&&L.push(
v)}}return L}}}},new function(){function t(v,S,N,c,y,P,k){var V=!k&&N.getPrevious()===y,R=!k&&N!==y&&N.getNext()===y,H=1e-8,x=1-H;if(c!==null&&c>=(V?H:0)&&c<=(R?
x:1)&&P!==null&&P>=(R?H:0)&&P<=(V?x:1)){var z=new mn(N,c,null,k),D=new mn(y,P,null,k);z._intersection=D,D._intersection=z,(!S||S(z))&&mn.insert(v,z,!0)}}function e(v,S,N,c,y,P,k,V,R,H,x,z,D,q){
if(++R>=4096||++V>=40)return R;var Z=1e-9,G=S[0],Y=S[1],et=S[6],J=S[7],K=ke.getSignedDistance,j=K(G,Y,et,J,S[2],S[3]),nt=K(G,Y,et,J,S[4],S[5]),it=j*nt>0?3/4:4/9,
at=it*Math.min(0,j,nt),ft=it*Math.max(0,j,nt),ot=K(G,Y,et,J,v[0],v[1]),pt=K(G,Y,et,J,v[2],v[3]),Pt=K(G,Y,et,J,v[4],v[5]),mt=K(G,Y,et,J,v[6],v[7]),re=m(ot,pt,Pt,
mt),Kt=re[0],ne=re[1],Ht,jt;if(j===0&&nt===0&&ot===0&&pt===0&&Pt===0&&mt===0||(Ht=b(Kt,ne,at,ft))==null||(jt=b(Kt.reverse(),ne.reverse(),at,ft))==null)return R;
var Q=H+(x-H)*Ht,yt=H+(x-H)*jt;if(Math.max(D-z,yt-Q)<Z){var Et=(Q+yt)/2,Yt=(z+D)/2;t(y,P,k?c:N,k?Yt:Et,k?N:c,k?Et:Yt)}else{v=X.getPart(v,Ht,jt);var Wt=D-z;if(jt-
Ht>.8){var Zt=q&&yt===1&&z===0&&N.getNext()===c,de=q&&!Zt&&Q===0&&D===1&&N.getPrevious()===c;if(Zt||de){var se=Zt?q:-q,Vt=X.getTimeAt(v,-se),Dt=X.getTimeAt(S,se);
if(Vt!==null&&Dt!==null){var Et=Q+(yt-Q)*Vt,Yt=z+(D-z)*Dt;Zt?(v=X.getPart(v,0,Vt),S=X.getPart(S,Dt,1),yt=Et,z=Yt):(v=X.getPart(v,Vt,1),S=X.getPart(S,0,Dt),Q=Et,
D=Yt),R=e(v,S,N,c,y,P,k,V,R,Q,yt,z,D,q)}}else if(!(q&&n(v,S,N,c,y,P,k,Q,yt,z,D,q)))if(yt-Q>Wt){var $t=X.subdivide(v,.5),Et=(Q+yt)/2;R=e(S,$t[0],c,N,y,P,!k,V,R,z,
D,Q,Et,q),R=e(S,$t[1],c,N,y,P,!k,V,R,z,D,Et,yt,q)}else{var $t=X.subdivide(S,.5),Yt=(z+D)/2;R=e($t[0],v,c,N,y,P,!k,V,R,z,Yt,Q,yt,q),R=e($t[1],v,c,N,y,P,!k,V,R,Yt,
D,Q,yt,q)}}else Wt===0||Wt>=Z?R=e(S,v,c,N,y,P,!k,V,R,z,D,Q,yt,q):R=e(v,S,N,c,y,P,k,V,R,Q,yt,z,D,q)}return R}function n(v,S,N,c,y,P,k,V,R,H,x,z){for(var D=S[0],q=S[1],
Z=0,G=0;G<8;G+=2)Z=Math.max(Z,Math.abs(v[G]-D),Math.abs(v[G+1]-q),Math.abs(S[G]-D),Math.abs(S[G+1]-q));if(Z){for(var Y=i(v,D,q,Z),et=i(S,D,q,Z),J=S[6]-3*(S[4]-S[2])-
D,K=S[7]-3*(S[5]-S[3])-q,j=4/27*Math.sqrt(J*J+K*K)<=z,nt=j?p(Y,[et[0],d(et),et[3]]):g(Y,et),it=[],at=0,G=0;G<6;G+=2)at=Math.max(at,3*Math.sqrt(Math.pow(v[G+2]-v[G],
2)+Math.pow(v[G+3]-v[G+1],2)));if(nt.coefficients.every(function(Pt,mt){return Math.abs(Pt)<=nt.errors[mt]}))return!1;var ft=st.solveBernstein(nt.coefficients,nt.
errors,it,at?z/at:1);if(ft>=nt.coefficients.length)return!1;for(var G=0;G<ft;G++){var ot=it[G],pt=X.getTimeOf(S,X.getPoint(v,ot),z);pt!==null&&(ot=V+(R-V)*ot,pt=
H+(x-H)*pt,t(y,P,k?c:N,k?pt:ot,k?N:c,k?ot:pt))}return!0}return!1}function i(v,S,N,c){for(var y=112e-18,P=[],k=0;k<8;k+=2){var V=(v[k]-S)/c,R=(v[k+1]-N)/c;P.push(
{x:V,y:R,ex:2*y*Math.abs(V),ey:2*y*Math.abs(R)})}return P}function r(v,S,N,c){return Math.abs(v)*c+Math.abs(N)*S+S*c+112e-18*Math.abs(v*N)}function s(v,S,N,c,y){
for(var P=112e-18,k=[],V=[],R=0;R<4;R++){var H=v[R],x=S[N].x-H.x,z=S[c].y-H.y,D=S[c].x-H.x,q=S[N].y-H.y,Z=r(x,S[N].ex+H.ex+P*Math.abs(x),z,S[c].ey+H.ey+P*Math.abs(
z)),G=r(D,S[c].ex+H.ex+P*Math.abs(D),q,S[N].ey+H.ey+P*Math.abs(q)),Y=x*z-D*q,et=y*Y;k.push(et),V.push(y*(Z+G+P*Math.abs(Y))+P*Math.abs(et))}return{coefficients:k,
errors:V}}for(var a=[[1]],o=1;o<=9;o++){for(var u=[1],l=1;l<o;l++)u.push(a[o-1][l-1]+a[o-1][l]);u.push(1),a.push(u)}function h(v,S){for(var N=112e-18,c=v.coefficients.
length-1,y=S.coefficients.length-1,P=[],k=[],V=0;V<=c+y;V++){for(var R=0,H=0,x=Math.max(0,V-y),z=Math.min(c,V);x<=z;x++){var D=a[c][x]*a[y][V-x]/a[c+y][V],q=v.coefficients[x],
Z=S.coefficients[V-x],G=D*(q*Z);R+=G,H+=D*r(q,v.errors[x],Z,S.errors[V-x])+N*(2*Math.abs(G)+Math.abs(R))}P.push(R),k.push(H)}return{coefficients:P,errors:k}}function f(v,S,N){
for(var c=[],y=[],P=0,k=v.coefficients.length;P<k;P++){var V=v.coefficients[P]+N*S.coefficients[P];c.push(V),y.push(v.errors[P]+S.errors[P]+112e-18*Math.abs(V))}
return{coefficients:c,errors:y}}function g(v,S){var N=s(v,S,3,2,3),c=s(v,S,3,1,3),y=s(v,S,3,0,1),P=s(v,S,2,1,9),k=s(v,S,2,0,3),V=s(v,S,1,0,3),R=f(y,P,1);return f(
f(h(N,f(h(R,V),h(k,k),-1)),h(c,f(h(c,V),h(k,y),-1)),-1),h(y,f(h(c,k),h(R,y),-1)),1)}function d(v){var S=112e-18,N=(3*v[1].x-v[0].x)/2,c=(3*v[1].y-v[0].y)/2;return{
x:N,y:c,ex:(3*v[1].ex+v[0].ex)/2+2*S*Math.abs(N),ey:(3*v[1].ey+v[0].ey)/2+2*S*Math.abs(c)}}function p(v,S){var N=s(v,S,2,1,2),c=s(v,S,2,0,1),y=s(v,S,1,0,2);return f(
h(N,y),h(c,c),-1)}function m(v,S,N,c){var y=[0,v],P=[1/3,S],k=[2/3,N],V=[1,c],R=S-(2*v+c)/3,H=N-(v+2*c)/3,x;if(R*H<0)x=[[y,P,V],[y,k,V]];else{var z=R/H;x=[z>=2?
[y,P,V]:z<=.5?[y,k,V]:[y,P,k,V],[y,V]]}return(R||H)<0?x.reverse():x}function b(v,S,N,c){return v[0][1]<N?C(v,!0,N):S[0][1]>c?C(S,!1,c):v[0][0]}function C(v,S,N){
for(var c=v[0][0],y=v[0][1],P=1,k=v.length;P<k;P++){var V=v[P][0],R=v[P][1];if(S?R>=N:R<=N)return R===N?V:c+(N-y)*(V-c)/(R-y);c=V,y=R}return null}function L(v,S,N,c,y){
var P=st.isZero;if(P(c)&&P(y)){var k=X.getTimeOf(v,new F(S,N));return k===null?[]:[k]}for(var V=Math.atan2(-y,c),R=Math.sin(V),H=Math.cos(V),x=[],z=[],D=0;D<8;D+=
2){var q=v[D]-S,Z=v[D+1]-N;x.push(q*H-Z*R,q*R+Z*H)}X.solveCubic(x,1,0,z,0,1);var G=1e-7;return Math.abs(x[1])<G&&z.push(0),Math.abs(x[7])<G&&z.push(1),z}function B(v,S,N,c,y,P,k,V){
for(var R=S[0],H=S[1],x=S[6],z=S[7],D=L(v,R,H,x-R,z-H),q=0,Z=D.length;q<Z;q++){var G=D[q],Y=X.getPoint(v,G),et=X.getTimeOf(S,Y,V);et!==null&&t(y,P,k?c:N,k?et:G,
k?N:c,k?G:et)}}function T(v,S,N,c,y,P,k){var V=ke.intersect(v[0],v[1],v[6],v[7],S[0],S[1],S[6],S[7]);V&&t(y,P,N,X.getTimeOf(v,V,k),c,X.getTimeOf(S,V,k))}function E(v,S,N,c,y,P,k){
var V=Math.min,R=Math.max,H=Math.abs,x=V(v[0],v[2],v[4],v[6]),z=R(v[0],v[2],v[4],v[6]),D=V(v[1],v[3],v[5],v[7]),q=R(v[1],v[3],v[5],v[7]),Z=V(S[0],S[2],S[4],S[6]),
G=R(S[0],S[2],S[4],S[6]),Y=V(S[1],S[3],S[5],S[7]),et=R(S[1],S[3],S[5],S[7]),J=st.getEpsilon(R(H(x),H(z),H(D),H(q),H(Z),H(G),H(Y),H(et))),K=R(J,k||1e-7);if(z+K>Z&&
x-K<G&&q+K>Y&&D-K<et){var j=_(v,S,k);if(j)for(var nt=0;nt<2;nt++){var it=j[nt];t(y,P,N,it[0],c,it[1],!0)}else{var at=X.isStraight(v),ft=X.isStraight(S),ot=at&&ft,
pt=y.length,Pt=k<1e-7?k:null;if(ot?T(v,S,N,c,y,P,Pt):at||ft?B(at?S:v,at?v:S,at?c:N,at?N:c,y,P,at,Pt):e(v,S,N,c,y,P,!1,0,0,0,1,0,1,k),!ot||y.length===pt)for(var mt=k||
J,nt=0;nt<4;nt++){var re=nt>>1,Kt=nt&1,ne=re?S:v,Ht=ne[Kt*6],jt=ne[Kt*6+1];if(re?Ht>=x-mt&&Ht<=z+mt&&jt>=D-mt&&jt<=q+mt:Ht>=Z-mt&&Ht<=G+mt&&jt>=Y-mt&&jt<=et+mt){
var Q=X.getTimeOf(re?v:S,new F(Ht,jt),mt);Q!==null&&t(y,P,N,re?Q:Kt,c,re?Kt:Q)}}}}return y}function M(v,S,N,c){var y=X.classify(v);if(y.type==="loop"){var P=y.roots;
t(N,c,S,P[0],S,P[1])}return N}function I(v,S,N,c,y,P,k,V){var R=!S;R&&(S=v);for(var H=v.length,x=S.length,z=new Array(H),D=R?z:new Array(x),q=[],Z=0;Z<H;Z++)z[Z]=
v[Z].getValues(c);if(!R)for(var Z=0;Z<x;Z++)D[Z]=S[Z].getValues(y);for(var G=V||dt.findCurveBoundsCollisions(z,D,k||1e-7),Y=0;Y<H;Y++){var et=v[Y],J=z[Y];R&&M(J,
et,q,N);var K=G[Y];if(K)for(var j=0;j<K.length;j++){if(P&&q.length)return q;var nt=K[j];if(!R||nt>Y){var it=S[nt],at=D[nt];E(J,at,et,it,q,N,k)}}}return q}function _(v,S,N){
function c(mt){var re=mt[6]-mt[0],Kt=mt[7]-mt[1];return re*re+Kt*Kt}var y=Math.abs,P=ke.getDistance,k=1e-8,V=N||1e-7,R=X.isStraight(v),H=X.isStraight(S),x=R&&H,
z=c(v)<c(S),D=z?S:v,q=z?v:S,Z=D[0],G=D[1],Y=D[6]-Z,et=D[7]-G;if(P(Z,G,Y,et,q[0],q[1],!0)<V&&P(Z,G,Y,et,q[6],q[7],!0)<V)!x&&P(Z,G,Y,et,D[2],D[3],!0)<V&&P(Z,G,Y,et,
D[4],D[5],!0)<V&&P(Z,G,Y,et,q[2],q[3],!0)<V&&P(Z,G,Y,et,q[4],q[5],!0)<V&&(R=H=x=!0);else if(x)return null;if(R^H)return null;for(var J=[v,S],K=[],j=0;j<4&&K.length<
2;j++){var nt=j&1,it=nt^1,at=j>>1,ft=X.getTimeOf(J[nt],new F(J[it][at?6:0],J[it][at?7:1]),V);if(ft!=null){var ot=nt?[at,ft]:[ft,at];(!K.length||y(ot[0]-K[0][0])>
k&&y(ot[1]-K[0][1])>k)&&K.push(ot)}if(j>2&&!K.length)break}if(K.length!==2)K=null;else if(!x){var pt=X.getPart(v,K[0][0],K[1][0]),Pt=X.getPart(S,K[0][1],K[1][1]);
(y(Pt[2]-pt[2])>V||y(Pt[3]-pt[3])>V||y(Pt[4]-pt[4])>V||y(Pt[5]-pt[5])>V)&&(K=null)}return K}return{getIntersections:function(v){var S=this.getValues(),N=v&&v!==
this&&v.getValues();return N?E(S,N,this,v,[]):M(S,this,[])},statics:{getOverlaps:_,getIntersections:I}}}),mn=w.extend({_class:"CurveLocation",initialize:function(e,n,i,r,s){
if(n>=.99999999){var a=e.getNext();a&&(n=0,e=a)}this._setCurve(e),this._time=n,this._point=i||e.getPointAtTime(n),this._overlap=r,this._distance=s,this._intersection=
null},_setPath:function(t){this._path=t,this._version=t?t._version:0},_setCurve:function(t){this._setPath(t._path),this._curve=t,this._segment=null,this._segment1=
t._segment1,this._segment2=t._segment2},_setSegment:function(t){var e=t.getCurve();e?this._setCurve(e):(this._setPath(t._path),this._segment1=t,this._segment2=null),
this._segment=t,this._time=t===this._segment1?0:1,this._point=t._point.clone()},getSegment:function(){var t=this._segment;if(!t){var e=this.getCurve(),n=this.getTime();
n===0?t=e._segment1:n===1?t=e._segment2:n!=null&&(t=e.getPartLength(0,n)<e.getPartLength(n,1)?e._segment1:e._segment2),this._segment=t}return t},getCurve:function(){
var t=this._path,e=this;t&&t._version!==this._version&&(this._time=this._offset=this._curveOffset=this._curve=null);function n(i){var r=i&&i.getCurve();if(r&&(e.
_time=r.getTimeOf(e._point))!=null)return e._setCurve(r),r}return this._curve||n(this._segment)||n(this._segment1)||n(this._segment2.getPrevious())},getPath:function(){
var t=this.getCurve();return t&&t._path},getIndex:function(){var t=this.getCurve();return t&&t.getIndex()},getTime:function(){var t=this.getCurve(),e=this._time;
return t&&e==null?this._time=t.getTimeOf(this._point):e},getParameter:"#getTime",getPoint:function(){return this._point},getOffset:function(){var t=this._offset;
if(t==null){t=0;var e=this.getPath(),n=this.getIndex();if(e&&n!=null)for(var i=e.getCurves(),r=0;r<n;r++)t+=i[r].getLength();this._offset=t+=this.getCurveOffset()}
return t},getCurveOffset:function(){var t=this._curveOffset;if(t==null){var e=this.getCurve(),n=this.getTime();this._curveOffset=t=n!=null&&e&&e.getPartLength(0,
n)}return t},getIntersection:function(){return this._intersection},getDistance:function(){return this._distance},divide:function(){var t=this.getCurve(),e=t&&t.
divideAtTime(this.getTime());return e&&this._setSegment(e._segment1),e},split:function(){var t=this.getCurve(),e=t._path,n=t&&t.splitAtTime(this.getTime());return n&&
this._setSegment(e.getLastSegment()),n},equals:function(t,e){var n=this===t;if(!n&&t instanceof mn){var i=this.getCurve(),r=t.getCurve(),s=i._path,a=r._path;if(s===
a){var o=Math.abs,u=1e-7,l=!e&&this._intersection,h=!e&&t._intersection,f=this.getPoint().isClose(t.getPoint(),u)?o(this.getOffset()-t.getOffset()):1/0;n=(f<u||
s&&o(s.getLength()-f)<u)&&(!l&&!h||l&&h&&l.equals(h,!0))}}return n},toString:function(){var t=[],e=this.getPoint(),n=ct.instance;e&&t.push("point: "+e);var i=this.
getIndex();i!=null&&t.push("index: "+i);var r=this.getTime();return r!=null&&t.push("time: "+n.number(r)),this._distance!=null&&t.push("distance: "+n.number(this.
_distance)),"{ "+t.join(", ")+" }"},isTouching:function(){var t=this._intersection;if(t&&this.getTangent().isCollinear(t.getTangent())){var e=this.getCurve(),n=t.
getCurve();return!(e.isStraight()&&n.isStraight()&&e.getLine().intersect(n.getLine()))}return!1},isCrossing:function(){var t=this._intersection;if(!t)return!1;var e=this.
getTime(),n=t.getTime(),i=1e-8,r=1-i,s=e>=i&&e<=r,a=n>=i&&n<=r;if(s&&a)return!this.isTouching();var o=this.getCurve(),u=o&&e<i?o.getPrevious():o,l=t.getCurve(),
h=l&&n<i?l.getPrevious():l;if(e>r&&(o=o.getNext()),n>r&&(l=l.getNext()),!u||!o||!h||!l)return!1;var f=[];function g(_,v){var S=_.getValues(),N=X.classify(S).roots||
X.getPeaks(S),c=N.length,y=X.getLength(S,v&&c?N[c-1]:0,!v&&c?N[0]:1);f.push(c?y:y/32)}function d(_,v,S){return v<S?_>v&&_<S:_>v||_<S}s||(g(u,!0),g(o,!1)),a||(g(
h,!0),g(l,!1));var p=this.getPoint(),m=Math.min.apply(Math,f),b=s?o.getTangentAtTime(e):o.getPointAt(m).subtract(p),C=s?b.negate():u.getPointAt(-m).subtract(p),
L=a?l.getTangentAtTime(n):l.getPointAt(m).subtract(p),B=a?L.negate():h.getPointAt(-m).subtract(p),T=C.getAngle(),E=b.getAngle(),M=B.getAngle(),I=L.getAngle();return!!(s?
d(T,M,I)^d(E,M,I)&&d(T,I,M)^d(E,I,M):d(M,T,E)^d(I,T,E)&&d(M,E,T)^d(I,E,T))},hasOverlap:function(){return!!this._overlap}},w.each(X._evaluateMethods,function(t){
var e=t+"At";this[t]=function(){var n=this.getCurve(),i=this.getTime();return i!=null&&n&&n[e](i,!0)}},{preserve:!0}),new function(){function t(e,n,i){var r=e.length,
s=0,a=r-1;function o(p,m){for(var b=p+m;b>=-1&&b<=r;b+=m){var C=e[(b%r+r)%r];if(!n.getPoint().isClose(C.getPoint(),1e-7))break;if(n.equals(C))return C}return null}
for(;s<=a;){var u=s+a>>>1,l=e[u],h;if(i&&(h=n.equals(l)?l:o(u,-1)||o(u,1)))return n._overlap&&(h._overlap=h._intersection._overlap=!0),h;var f=n.getPath(),g=l.getPath(),
d=f!==g?f._id-g._id:n.getIndex()+n.getTime()-(l.getIndex()+l.getTime());d<0?a=u-1:s=u+1}return e.splice(s,0,n),n}return{statics:{insert:t,expand:function(e){for(var n=e.
slice(),i=e.length-1;i>=0;i--)t(n,e[i]._intersection,!1);return n}}}}),on=Jt.extend({_class:"PathItem",_selectBounds:!1,_canScaleStroke:!0,beans:!0,initialize:function(){},
_scaleStroke:function(t){var e=this._style;this._project._scope.settings.scaleStrokes&&e.getStrokeScaling()&&e.setStrokeWidth(e.getStrokeWidth()*t._getMeanScale())},
statics:{create:function(t){var e,n,i;if(w.isPlainObject(t)?(n=t.segments,e=t.pathData):Array.isArray(t)?n=t:typeof t=="string"&&(e=t),n){var r=n[0];i=r&&Array.
isArray(r[0])}else e&&(i=(e.match(/m/gi)||[]).length>1||/z\s*\S+/i.test(e));var s=i?pn:ie;return new s(t)}},_asPathItem:function(){return this},isClockwise:function(){
return this.getArea()>=0},setClockwise:function(t){this.isClockwise()!=(t=!!t)&&this.reverse()},setPathData:function(t){var e=t&&t.match(/[mlhvcsqtaz][^mlhvcsqtaz]*/ig),
n,i=!1,r,s,a=new F,o=new F,u="([+-]?(?:\\d*\\.\\d+|\\d+\\.?)(?:[eE][+-]?\\d+)?)",l=new RegExp(u,"g"),h="([01])",f=new RegExp([u,u,u,h,h,u,u].join("[\\s,]*"),"g");
function g(I,_){var v=+n[I];return i&&(v+=a[_]),v}function d(I){return new F(g(I,"x"),g(I+1,"y"))}this.clear();for(var p=0,m=e&&e.length;p<m;p++){var b=e[p],C=b[0],
L=C.toLowerCase();n=b.match(l);var B=n&&n.length;switch(i=C===L,r==="z"&&!/[mz]/.test(L)&&this.moveTo(a),L){case"m":case"l":for(var T=L==="m",E=0;E<B;E+=2)this[T?
"moveTo":"lineTo"](a=d(E)),T&&(o=a,T=!1);s=a;break;case"h":case"v":var M=L==="h"?"x":"y";a=a.clone();for(var E=0;E<B;E++)a[M]=g(E,M),this.lineTo(a);s=a;break;case"\
c":for(var E=0;E<B;E+=6)this.cubicCurveTo(d(E),s=d(E+2),a=d(E+4));break;case"s":for(var E=0;E<B;E+=4)this.cubicCurveTo(/[cs]/.test(r)?a.multiply(2).subtract(s):
a,s=d(E),a=d(E+2)),r=L;break;case"q":for(var E=0;E<B;E+=4)this.quadraticCurveTo(s=d(E),a=d(E+2));break;case"t":for(var E=0;E<B;E+=2)this.quadraticCurveTo(s=/[qt]/.
test(r)?a.multiply(2).subtract(s):a,a=d(E)),r=L;break;case"a":for(;n=f.exec(b);)this.arcTo(a=d(6),new ht(+n[1],+n[2]),+n[3],+n[5],+n[4]);break;case"z":this.closePath(
1e-12),a=o;break}r=L}},_canComposite:function(){return!(this.hasFill()&&this.hasStroke())},_contains:function(t){var e=t.isInside(this.getBounds({internal:!0,handle:!0}))?
this._getWinding(t):{};return e.onPath||!!(this.getFillRule()==="evenodd"?e.windingL&1||e.windingR&1:e.winding)},getIntersections:function(t,e,n,i){var r=this===
t||!t,s=this._matrix._orNullIfIdentity(),a=r?s:(n||t._matrix)._orNullIfIdentity(),o=!r&&this.getBounds(s),u=!r&&t.getBounds(a),l=Math.abs;return r||o.intersects(
u,st.getEpsilon(Math.max(l(o.left),l(o.right),l(o.top),l(o.bottom),l(u.left),l(u.right),l(u.top),l(u.bottom))))?X.getIntersections(this.getCurves(),!r&&t.getCurves(),
e,s,a,i):[]},getCrossings:function(t){return this.getIntersections(t,function(e){return e.isCrossing()})},getNearestLocation:function(){for(var t=F.read(arguments),
e=this.getCurves(),n=1/0,i=null,r=0,s=e.length;r<s;r++){var a=e[r].getNearestLocation(t);a._distance<n&&(n=a._distance,i=a)}return i},getNearestPoint:function(){
var t=this.getNearestLocation.apply(this,arguments);return t&&t.getPoint()},interpolate:function(t,e,n){var i=!this._children,r=i?"_segments":"_children",s=t[r],
a=e[r],o=this[r];if(!s||!a||s.length!==a.length)throw new Error("Invalid operands in interpolate() call: "+t+", "+e);var u=o.length,l=a.length;if(u<l)for(var h=i?
bt:ie,f=u;f<l;f++)this.add(new h);else u>l&&this[i?"removeSegments":"removeChildren"](l,u);for(var f=0;f<l;f++)o[f].interpolate(s[f],a[f],n);i&&(this.setClosed(
t._closed),this._changed(9))},compare:function(t){var e=!1;if(t){var n=this._children||[this],i=t._children?t._children.slice():[t],r=n.length,s=i.length,a=[],o=0;
e=!0;for(var u=dt.findItemBoundsCollisions(n,i,st.GEOMETRIC_EPSILON),l=r-1;l>=0&&e;l--){var h=n[l];e=!1;var f=u[l];if(f)for(var g=f.length-1;g>=0&&!e;g--)h.compare(
i[f[g]])&&(a[f[g]]||(a[f[g]]=!0,o++),e=!0)}e=e&&o===s}return e}}),ie=on.extend({_class:"Path",_serializeFields:{segments:[],closed:!1,strokeProfile:null},_prioritize:[
"applyMatrix","segments","closed"],initialize:function(e){this._closed=!1,this._segments=[],this._version=0;var n=arguments,i=Array.isArray(e)?typeof e[0]=="obj\
ect"?e:n:e&&e.size===A&&(e.x!==A||e.point!==A)?n:null;i&&i.length>0?this.setSegments(i):(this._curves=A,this._segmentSelection=0,!i&&typeof e=="string"&&(this.setPathData(
e),e=null)),this._initialize(!i&&e)},_equals:function(t){return this._closed===t._closed&&w.equals(this._segments,t._segments)&&w.equals(this._strokeProfile,t._strokeProfile)},
copyContent:function(t){var e=t._strokeProfile;this.setSegments(t._segments),this._closed=t._closed,(e||this._strokeProfile)&&this.setStrokeProfile(e&&e.map(function(n){
return{index:n._index,width:n._width,aspect:n._aspect,angle:n._angle,smooth:n._smooth}}))},_changed:function t(e){if(t.base.call(this,e),e&8){if(this._length=this.
_area=A,e&32)this._version++;else if(this._curves)for(var n=0,i=this._curves.length;n<i;n++)this._curves[n]._changed()}e&72&&(this._strokeOutline=A)},_hasStrokeProfile:function(){
return!!this._strokeProfile&&this.hasStroke()&&!(this._parent instanceof pn)},_hasEffects:function t(){return t.base.call(this)||this._hasStrokeProfile()},_applyEffects:function t(e){
var n=t.base.call(this,e);if(this._hasStrokeProfile())if(n){var i=vn.get("outline");n=i&&i.onApply({art:n,item:this})||n}else{var r=this._getStrokeOutline().clone(
{insert:!1});r.set({fillColor:this.getStrokeColor(),strokeColor:null}),e.hasFill()?(e.setStrokeColor(null),n=new Fe({children:this.getPaintOrder()==="stroke"?[r,
e]:[e,r],insert:!1})):n=r}return n},getStyle:function(){var t=this._parent;return(t instanceof pn?t:this)._style},getSegments:function(){return this._segments},
setSegments:function(t){var e=this.isFullySelected(),n=t&&t.length,i=this._namedSegments,r=this._strokeProfile,s=r&&this.getLength(),a=r&&r.map(function(f){return s?
f.getOffset()/s:0});if(this._strokeProfile=null,i){for(var o in i)delete this._segments[o];this._namedSegments=null}if(this._segments.length=0,this._segmentSelection=
0,this._curves=A,n){var u=t[n-1];typeof u=="boolean"&&(this.setClosed(u),n--),this._add(bt.readList(t,0,{},n))}if(e&&this.setFullySelected(!0),r){this._strokeProfile=
r,s=this.getLength();for(var l=0,h=r.length;l<h;l++)r[l]._index=this._getIndexAt(a[l]*s);this._sortStrokeProfile()}},getFirstSegment:function(){return this._segments[0]},
getLastSegment:function(){return this._segments[this._segments.length-1]},getCurves:function(){var t=this._curves,e=this._segments;if(!t){var n=this._countCurves();
t=this._curves=new Array(n);for(var i=0;i<n;i++)t[i]=new X(this,e[i],e[i+1]||e[0])}return t},getFirstCurve:function(){return this.getCurves()[0]},getLastCurve:function(){
var t=this.getCurves();return t[t.length-1]},isClosed:function(){return this._closed},setClosed:function(t){if(this._closed!=(t=!!t)){if(!t&&this._strokeProfile){
var e=this._segments.length-1;this._filterStrokeProfile(function(i){return i._index<=e})}if(this._closed=t,this._curves){var n=this._curves.length=this._countCurves();
t&&(this._curves[n-1]=new X(this,this._segments[n-1],this._segments[0]))}this._changed(41)}}},{beans:!0,getPathData:function(t,e){var n=this._segments,i=n.length,
r=new ct(e),s=new Array(6),a=!0,o,u,l,h,f,g,d,p,m=[];function b(L,B){if(L._transformCoordinates(t,s),o=s[0],u=s[1],a)m.push("M"+r.pair(o,u)),a=!1;else if(f=s[2],
g=s[3],f===o&&g===u&&d===l&&p===h){if(!B){var T=o-l,E=u-h;m.push(T===0?"v"+r.number(E):E===0?"h"+r.number(T):"l"+r.pair(T,E))}}else m.push("c"+r.pair(d-l,p-h)+"\
 "+r.pair(f-l,g-h)+" "+r.pair(o-l,u-h));l=o,h=u,d=s[4],p=s[5]}if(!i)return"";for(var C=0;C<i;C++)b(n[C]);return this._closed&&i>0&&(b(n[0],!0),m.push("z")),m.join(
"")},isEmpty:function(){return!this._segments.length},_transformContent:function(t){for(var e=this._segments,n=new Array(6),i=0,r=e.length;i<r;i++)e[i]._transformCoordinates(
t,n,!0);return this._scaleStroke(t),!0},_add:function(t,a){for(var n=this._segments,i=this._curves,r=t.length,s=a==null,a=s?n.length:a,o=0;o<r;o++){var u=t[o];u.
_path&&(u=t[o]=u.clone()),u._path=this,u._index=a+o,u._name&&u.setName(u._name),u._selection&&this._updateSelection(u,0,u._selection)}if(s)w.push(n,t);else{n.splice.
apply(n,[a,0].concat(t));for(var o=a+r,l=n.length;o<l;o++)n[o]._index=o}if(i){var h=this._countCurves(),f=a>0&&a+r-1===h?a-1:a,g=f,d=Math.min(f+r,h);t._curves&&
(i.splice.apply(i,[f,0].concat(t._curves)),g+=t._curves.length);for(var o=g;o<d;o++)i.splice(o,0,new X(this,null,null));this._adjustCurves(f,d)}return this._strokeProfile&&
this._insertStrokeProfile(a,r),this._changed(41),t},_adjustCurves:function(t,e){for(var n=this._segments,i=this._curves,r,s=t;s<e;s++)r=i[s],r._path=this,r._segment1=
n[s],r._segment2=n[s+1]||n[0],r._changed();(r=i[this._closed&&!t?n.length-1:t-1])&&(r._segment2=n[t]||n[0],r._changed()),(r=i[e])&&(r._segment1=n[e],r._changed())},
_countCurves:function(){var t=this._segments.length;return!this._closed&&t>0?t-1:t},add:function(t){var e=arguments;return e.length>1&&typeof t!="number"?this._add(
bt.readList(e)):this._add([bt.read(e)])[0]},insert:function(t,e){var n=arguments;return n.length>2&&typeof e!="number"?this._add(bt.readList(n,1),t):this._add([
bt.read(n,1)],t)[0]},addSegment:function(){return this._add([bt.read(arguments)])[0]},insertSegment:function(t){return this._add([bt.read(arguments,1)],t)[0]},addSegments:function(t){
return this._add(bt.readList(t))},insertSegments:function(t,e){return this._add(bt.readList(e),t)},removeSegment:function(t){return this.removeSegments(t,t+1)[0]||
null},removeSegments:function(t,e,n){if(t=t||0,e=w.pick(e,this._segments.length),t>e&&this._closed)return this.removeSegments(t).concat(this.removeSegments(0,e));
var i=this._segments,r=i.length;this._strokeProfile&&t<Math.min(e,r)&&this._removeStrokeProfile(t,Math.min(e,r));var s=this._curves,a=i.splice(t,e-t),o=a.length;
if(!o)return a;for(var u=0;u<o;u++){var l=a[u];l._selection&&this._updateSelection(l,l._selection,0),l._name&&w.removeNamed(i,this._namedSegments,l._name,l),l._index=
l._path=null}for(var u=t,h=i.length;u<h;u++)i[u]._index=u;if(s){for(var f=t>0&&e===r+(this._closed?1:0)?t-1:t,s=s.splice(f,o),u=s.length-1;u>=0;u--)s[u]._path=null;
n&&(a._curves=s.slice(1)),this._adjustCurves(f,f)}return this._changed(41),a},clear:"#removeSegments",hasHandles:function(){for(var t=this._segments,e=0,n=t.length;e<
n;e++)if(t[e].hasHandles())return!0;return!1},clearHandles:function(){for(var t=this._segments,e=0,n=t.length;e<n;e++)t[e].clearHandles()},getLength:function(){
if(this._length==null){for(var t=this.getCurves(),e=0,n=0,i=t.length;n<i;n++)e+=t[n].getLength();this._length=e}return this._length},getArea:function(){var t=this.
_area;if(t==null){var e=this._segments,n=this._closed;t=0;for(var i=0,r=e.length;i<r;i++){var s=i+1===r;t+=X.getArea(X.getValues(e[i],e[s?0:i+1],null,s&&!n))}this.
_area=t}return t},isFullySelected:function(){var t=this._segments.length;return this.isSelected()&&t>0&&this._segmentSelection===t*7},setFullySelected:function(t){
t&&this._selectSegments(!0),this.setSelected(t)},setSelection:function t(e){e&1||this._selectSegments(!1),t.base.call(this,e)},_selectSegments:function(t){var e=this.
_segments,n=e.length,i=t?7:0;this._segmentSelection=i*n;for(var r=0;r<n;r++)e[r]._selection=i},_updateSelection:function(t,e,n){t._selection=n;var i=this._segmentSelection+=
n-e;i>0&&this.setSelected(!0)},divideAt:function(t){var e=this.getLocationAt(t),n;return e&&(n=e.getCurve().divideAt(e.getCurveOffset()))?n._segment1:null},splitAt:function(t){
var e=this.getLocationAt(t),n=e&&e.index,i=e&&e.time,r=1e-8,s=1-r;i>s&&(n++,i=0);var a=this.getCurves();if(e&&n<a.length){var o=e.getOffset(),u=this._strokeProfile&&
this._takeStrokeProfile();i>=r&&a[n++].divideAtTime(i);var l=this.removeSegments(n,this._segments.length,!0),h;return this._closed?(this.setClosed(!1),h=this):(h=
new ie(Jt.NO_INSERT),h.insertAbove(this),h.copyAttributes(this)),h._add(l,0),this.addSegment(l[0]),u&&(h===this?this._setStrokeProfilePart(u,o,o+u.length):(this.
_setStrokeProfilePart(u,0,o),h._setStrokeProfilePart(u,o,u.length))),h}return null},split:function(t,e){var n,i=e===A?t:(n=this.getCurves()[t])&&n.getLocationAtTime(
e);return i!=null?this.splitAt(i):null},join:function(t,e){var n=e||0,i=null;if(t&&t!==this){var r=t._segments,s=this.getLastSegment(),a=t.getLastSegment();if(!a)
return this;(this._strokeProfile||t._strokeProfile)&&(i=[this._takeStrokeProfile()]),s&&s._point.isClose(a._point,n)&&t.reverse();var o=t.getFirstSegment();if(s&&
s._point.isClose(o._point,n))i&&i.push(t._takeStrokeProfile()),s.setHandleOut(o._handleOut),this._add(r.slice(1));else{var u=this.getFirstSegment();u&&u._point.
isClose(o._point,n)&&t.reverse(),a=t.getLastSegment(),i&&i.push(t._takeStrokeProfile()),u&&u._point.isClose(a._point,n)?(i&&i.reverse(),u.setHandleIn(a._handleIn),
this._add(r.slice(0,r.length-1),0)):this._add(r.slice())}t._closed&&this._add([r[0]]),t.remove()}var l=this.getFirstSegment(),h=this.getLastSegment();return l!==
h&&l._point.isClose(h._point,n)&&(!i&&this._strokeProfile&&(i=[this._takeStrokeProfile()]),l.setHandleIn(h._handleIn),h.remove(),this.setClosed(!0)),i&&this._setStrokeProfileParts(
i),this},reduce:function(t){for(var e=this.getCurves(),n=t&&t.simplify,i=n?1e-7:0,r=e.length-1;r>=0;r--){var s=e[r];!s.hasHandles()&&(!s.hasLength(i)||n&&s.isCollinear(
s.getNext()))&&s.remove()}return this},reverse:function(){this._segments.reverse();for(var t=0,e=this._segments.length;t<e;t++){var n=this._segments[t],i=n._handleIn;
n._handleIn=n._handleOut,n._handleOut=i,n._index=t}this._curves=null,this._strokeProfile&&this._reverseStrokeProfile(),this._changed(9)},flatten:function(t){for(var e=new Ai(
this,t||.25,256,!0),n=e.parts,i=n.length,r=[],s=0;s<i;s++)r.push(new bt(n[s].curve.slice(0,2)));!this._closed&&i>0&&r.push(new bt(n[i-1].curve.slice(6))),this.setSegments(
r)},simplify:function(t){var e=typeof t=="number"?{tolerance:t}:t||{},n=this._segments,i=n.length,r=null;if(i>0){var s=this._getRange(e.from,e.to),a=s.loop,o=s.
from,u=s.to,l=n[o<0?o+i:o],h=n[u],f=function(d,p){return!a&&p&&!d.isZero()&&d.negate()};if(r=new rr(o<0?n.slice(o).concat(n.slice(0,u+1)):n.slice(o,u+1),a).fit(
e.tolerance||2.5,f(l._handleIn,l.getPrevious()),f(h._handleOut,h.getNext())),a||!l.getPrevious()&&!h.getNext())this.setSegments(r);else{var g=this.isFullySelected();
r[0].setHandleIn(l._handleIn),r[r.length-1].setHandleOut(h._handleOut),o<0?(this.removeSegments(o+i),this.removeSegments(0,u+1),this.addSegments(r)):(this.removeSegments(
o,u+1),this.insertSegments(o,r)),g&&this.setFullySelected(!0)}}return!!r},smooth:function(t){var e=t||{},n=e.type||"asymmetric",i=this._segments,r=i.length,s=this.
_closed,a=this._getRange(e.from,e.to),o=a.loop,u=a.from,l=a.to;if(/^(?:asymmetric|continuous)$/.test(n)){var h=n==="asymmetric",f=Math.min,g=l-u+1,d=g-1,p=o?f(g,
4):1,m=p,b=p,C=[];if(s||(m=f(1,u),b=f(1,r-l-1)),d+=m+b,d<=1)return;for(var L=0,B=u-m;L<=d;L++,B++)C[L]=i[(B<0?B+r:B)%r]._point;for(var T=C[0]._x+2*C[1]._x,E=C[0].
_y+2*C[1]._y,M=2,I=d-1,_=[T],v=[E],S=[M],N=[],c=[],L=1;L<d;L++){var y=L<I,P=y||h?1:2,k=y?4:h?2:7,V=y?4:h?3:8,R=y?2:h?0:1,H=P/M;M=S[L]=k-H,T=_[L]=V*C[L]._x+R*C[L+
1]._x-H*T,E=v[L]=V*C[L]._y+R*C[L+1]._y-H*E}N[I]=_[I]/S[I],c[I]=v[I]/S[I];for(var L=d-2;L>=0;L--)N[L]=(_[L]-N[L+1])/S[L],c[L]=(v[L]-c[L+1])/S[L];N[d]=(3*C[d]._x-
N[I])/2,c[d]=(3*C[d]._y-c[I])/2;for(var L=m,x=d-b,B=u;L<=x;L++,B++){var z=i[B<0?B+r:B],D=z._point,q=N[L]-D._x,Z=c[L]-D._y;(o||L<x)&&z.setHandleOut(q,Z),(o||L>m)&&
z.setHandleIn(-q,-Z)}}else for(var L=u;L<=l;L++)i[L<0?L+r:L].smooth(e,!o&&L===u,!o&&L===l)},_getRange:function(t,e){var n=this,i=this._segments.length,r=this._closed;
function s(u,l){var h=u&&u.index;if(h!=null){var f=u.path;if(f&&f!==n)throw new Error(u._class+" "+h+" of "+f+" is not part of "+n);l&&u instanceof X&&h++}else h=
typeof u=="number"?u:l;return Math.min(h>=0?h:r?(h%i+i)%i:h+i,i-1)}var a=r&&t===A&&e===A;if(t=s(t,0),e=s(e,i-1),t>e)if(r)t-=i;else{var o=t;t=e,e=o}return{from:t,
to:e,loop:a}},toShape:function(t){if(!this._closed)return null;var e=this._segments,n,i,r,s;function a(g,d){var p=e[g],m=p.getNext(),b=e[d],C=b.getNext();return p.
_handleOut.isZero()&&m._handleIn.isZero()&&b._handleOut.isZero()&&C._handleIn.isZero()&&m._point.subtract(p._point).isCollinear(C._point.subtract(b._point))}function o(g){
var d=e[g],p=d.getPrevious(),m=d.getNext();return p._handleOut.isZero()&&d._handleIn.isZero()&&d._handleOut.isZero()&&m._handleIn.isZero()&&d._point.subtract(p.
_point).isOrthogonal(m._point.subtract(d._point))}function u(g){var d=e[g],p=d.getNext(),m=d._handleOut,b=p._handleIn,C=.5522847498307936;if(m.isOrthogonal(b)){
var L=d._point,B=p._point,T=new ke(L,m,!0).intersect(new ke(B,b,!0),!0);return T&&st.isZero(m.getLength()/T.subtract(L).getLength()-C)&&st.isZero(b.getLength()/
T.subtract(B).getLength()-C)}return!1}function l(g,d){return e[g]._point.getDistance(e[d]._point)}if(!this.hasHandles()&&e.length===4&&a(0,2)&&a(1,3)&&o(1)?(n=Ye.
Rectangle,i=new ht(l(0,3),l(0,1)),s=e[1]._point.add(e[2]._point).divide(2)):e.length===8&&u(0)&&u(2)&&u(4)&&u(6)&&a(1,5)&&a(3,7)?(n=Ye.Rectangle,i=new ht(l(1,6),
l(0,3)),r=i.subtract(new ht(l(0,7),l(1,2))).divide(2),s=e[3]._point.add(e[4]._point).divide(2)):e.length===4&&u(0)&&u(1)&&u(2)&&u(3)&&(st.isZero(l(0,2)-l(1,3))?
(n=Ye.Circle,r=l(0,2)/2):(n=Ye.Ellipse,r=new ht(l(2,0)/2,l(3,1)/2)),s=e[1]._point),n){var h=this.getPosition(!0),f=new n({center:h,size:i,radius:r,insert:!1});return f.
copyAttributes(this,!0),f._matrix.prepend(this._matrix),f.rotate(s.subtract(h).getAngle()+90),w.pick(t,ce.settings.insertItems)&&f.insertAbove(this),f}return null},
toPath:"#clone",compare:function t(e){if(!e||e instanceof pn)return t.base.call(this,e);var n=this.getCurves(),i=e.getCurves(),r=n.length,s=i.length;if(!r||!s)return r==
s;for(var a=n[0].getValues(),o=[],u=0,l,h=0,f,g=0;g<s;g++){var b=i[g].getValues();o.push(b);var d=X.getOverlaps(a,b);if(d){l=!g&&d[0][0]>0?s-1:g,f=d[0][1];break}}
for(var p=Math.abs,m=1e-8,b=o[l],C;a&&b;){var d=X.getOverlaps(a,b);if(d){var L=d[0][0];if(p(L-h)<m){h=d[1][0],h===1&&(a=++u<r?n[u].getValues():null,h=0);var B=d[0][1];
if(p(B-f)<m){if(C||(C=[l,B]),f=d[1][1],f===1&&(++l>=s&&(l=0),b=o[l]||i[l].getValues(),f=0),!a)return C[0]===l&&C[1]===f;continue}}}break}return!1},_hitTestSelf:function(t,e,n,i){
var r=this,s=this.getStyle(),a=this._segments,o=a.length,u=this._closed,l=i&&i.inverted(),h=t.transform(l),f=l?new ht(Ot._getCircleExtents(Math.max(e.tolerance,
1e-12),this.getView()._matrix._shiftless())):e._tolerancePadding,g=f,d,p,m,b,C,L,B=e.all&&[],T=e.stroke&&s.hasStroke(),E=e.fill&&!!s.getFillColor(),M=e.curves,I=T?
s.getStrokeWidth()/2:E&&e.tolerance>0||M?0:null;I!==null&&(I>0?(d=s.getStrokeJoin(),p=s.getStrokeCap(),m=s.getMiterLimit(),g=g.add(I)):d=p="round");function _(J,K){
return h.subtract(J).divide(K).length<=1}function v(J,K,j){if(!e.selected||K.isSelected()){var nt=J._point;if(K!==nt&&(K=K.add(nt)),_(K.transform(l),g)){var it=new _n(
j,r,{segment:J,point:K});if(!B)return it;B.push(it)}}}function S(J,K){return(K||e.segments)&&v(J,J._point,"segment")||!K&&e.handles&&(v(J,J._handleIn,"handle-in")||
v(J,J._handleOut,"handle-out"))}function N(J){b.add(J)}function c(J,K){for(var j=0;J&&j<o;j++){if(J.hasLength())return J.getTangentAtTime(K?0:1);J=K?J.getNext():
J.getPrevious()}}function y(J){var K=J.getCurve(),j=c(K.getPrevious(),!1),nt=c(K,!0);return j&&nt&&j.isCollinear(nt)&&j.dot(nt)>0}function P(J){var K=u||J._index>
0&&J._index<o-1;if(K&&(J.isSmooth()||y(J))||(K?d:p)==="round")return _(J._point.transform(l),g);if(b=new ie({internal:!0,closed:!0}),K?ie._addBevelJoin(J,d,I,m,
l,null,N,!0):ie._addSquareCap(J,p,I,l,null,N,!0),!b.isEmpty()){var j;return b.contains(h)||(j=b.getNearestLocation(h))&&_(j.getPoint(),f)}}if(e.ends&&!e.segments&&
!u){if(L=S(a[0],!0)||S(a[o-1],!0))return L}else if(e.segments||e.handles){for(var k=0;k<o;k++)if(L=S(a[k]))return L}if(I!==null){for(var V=this.getCurves(),R=1/0,
H,k=0,x=V.length;k<x;k++){var z=V[k].getValues(l),D=X.getNearestTime(z,h),q=X.getPoint(z,D),Z=q.getDistance(h);Z<R&&(R=Z,C=new mn(V[k],D),H=q)}var G=T&&this._hasStrokeProfile()&&
this._getStrokeOutline();if(C&&G)!G.contains(h)&&!_(G.getNearestPoint(h),f)&&(C=null);else if(C){var Y=C.getTime();Y===0||Y===1&&o>1?P(C.getSegment())||(C=null):
_(H,g)||(C=null)}if(!C&&!G&&d==="miter"&&o>1)for(var k=0;k<o;k++){var et=a[k];if(h.getDistance(et._point.transform(l))<=m*I&&P(et)){C=et.getLocation();break}}}return L=
!C&&E&&this._contains(t)||C&&!T&&!M?new _n("fill",this):C?new _n(T?"stroke":"curve",this,{location:C,point:C.getPoint()}):null,B?(B.sort(function(J,K){return J.
point.getDistance(t)-K.point.getDistance(t)}),L&&B.push(L),B):L}},w.each(X._evaluateMethods,function(t){this[t+"At"]=function(e){var n=this.getLocationAt(e);return n&&
n[t]()}},{beans:!1,getLocationOf:function(){for(var t=F.read(arguments),e=this.getCurves(),n=0,i=e.length;n<i;n++){var r=e[n].getLocationOf(t);if(r)return r}return null},
getOffsetOf:function(){var t=this.getLocationOf.apply(this,arguments);return t?t.getOffset():null},getLocationAt:function(t){if(typeof t=="number"){for(var e=this.
getCurves(),n=0,i=0,r=e.length;i<r;i++){var s=n,a=e[i];if(n+=a.getLength(),n>t)return a.getLocationAt(t-s)}if(e.length>0&&t<=this.getLength())return new mn(e[e.
length-1],1)}else if(t&&t.getPath&&t.getPath()===this)return t;return null},getOffsetsWithTangent:function(){var t=F.read(arguments);if(t.isZero())return[];for(var e=[],
n=0,i=this.getCurves(),r=0,s=i.length;r<s;r++){for(var a=i[r],o=a.getTimesWithTangent(t),u=0,l=o.length;u<l;u++){var h=n+a.getOffsetAtTime(o[u]);e.indexOf(h)<0&&
e.push(h)}n+=a.length}return e}}),new function(){function t(n,i,r,s,a){var o=s/2,u=a/2,l=a-2,h=u-1,f=new Array(6),g,d;function p(T){var E=f[T],M=f[T+1];s>0&&(g!=
E||d!=M)&&(n.beginPath(),n.moveTo(g,d),n.lineTo(E,M),n.stroke(),n.beginPath(),n.arc(E,M,o,0,Math.PI*2,!0),n.fill())}for(var m=0,b=i.length;m<b;m++){var C=i[m],L=C.
_selection;if(C._transformCoordinates(r,f),g=f[0],d=f[1],L&2&&p(2),L&4&&p(4),!(a<=0)&&(n.fillRect(g-u,d-u,a,a),l>0&&!(L&1))){var B=n.fillStyle;n.fillStyle="#fff\
fff",n.fillRect(g-h,d-h,l,l),n.fillStyle=B}}}function e(n,i,r){var s=i._segments,a=s.length,o=new Array(6),u=!0,l,h,f,g,d,p,m,b;function C(B){if(r)B._transformCoordinates(
r,o),l=o[0],h=o[1];else{var T=B._point;l=T._x,h=T._y}if(u)n.moveTo(l,h),u=!1;else{if(r)d=o[2],p=o[3];else{var E=B._handleIn;d=l+E._x,p=h+E._y}d===l&&p===h&&m===
f&&b===g?n.lineTo(l,h):n.bezierCurveTo(m,b,d,p,l,h)}if(f=l,g=h,r)m=o[4],b=o[5];else{var E=B._handleOut;m=f+E._x,b=g+E._y}}for(var L=0;L<a;L++)C(s[L]);i._closed&&
a>0&&C(s[0])}return{_draw:function(n,i,r,s){var a=i.dontFinish||i.clip;i.dontStart||n.beginPath(),(this.hasFill()||this.hasStroke()||a)&&(e(n,this,s),this._closed&&
n.closePath()),a||this._paint(n,i,r,s)},_drawSelected:function(n,i){n.beginPath(),e(n,this,i),n.stroke();var r=ce.settings,s=r.handleSize,a=r.segmentSize;t(n,this.
_segments,i,s,a??s)}}},new function(){function t(n){var i=n._segments;if(!i.length)throw new Error("Use a moveTo() command first");return i[i.length-1]}function e(n,i,r,s,a,o){
var u=t(n),l=1e-5,h=Math.ceil((Math.abs(s)-l)/90);if(h){for(var f=s/h,g=f*Math.PI/360,d=4/3*Math.sin(g)/(1+Math.cos(g)),p=[],m=0;m<=h;m++){var b=a,C=null;if(m<h&&
(C=r.rotate(90).multiply(d),o?(b=o._transformPoint(r),C=o._transformPoint(r.add(C)).subtract(b)):b=i.add(r)),!m)u.setHandleOut(C);else{var L=r.rotate(-90).multiply(
d);o&&(L=o._transformPoint(r.add(L)).subtract(b)),p.push(new bt(b,L,C))}r=r.rotate(f)}n._add(p)}else s&&!a.equals(u._point)&&n.lineTo(a)}return{moveTo:function(){
var n=this._segments;n.length===1&&this.removeSegment(0),n.length||this._add([new bt(F.read(arguments))])},moveBy:function(){throw new Error("moveBy() is unsupp\
orted on Path items.")},lineTo:function(){this._add([new bt(F.read(arguments))])},cubicCurveTo:function(){var n=arguments,i=F.read(n),r=F.read(n),s=F.read(n),a=t(
this);a.setHandleOut(i.subtract(a._point)),this._add([new bt(s,r.subtract(s))])},quadraticCurveTo:function(){var n=arguments,i=F.read(n),r=F.read(n),s=t(this)._point;
this.cubicCurveTo(i.add(s.subtract(i).multiply(1/3)),i.add(r.subtract(i).multiply(1/3)),r)},curveTo:function(){var n=arguments,i=F.read(n),r=F.read(n),s=w.pick(
w.read(n),.5),a=1-s,o=t(this)._point,u=i.subtract(o.multiply(a*a)).subtract(r.multiply(s*s)).divide(2*s*a);if(u.isNaN())throw new Error("Cannot put a curve thro\
ugh points with parameter = "+s);this.quadraticCurveTo(u,r)},arcTo:function(){var n=arguments,i=Math.abs,r=Math.sqrt,s=t(this)._point,a=F.read(n),o,u=w.peek(n),
l=w.pick(u,!0),h,f,g,d;if(typeof l=="boolean")var p=s.add(a).divide(2),o=p.add(p.subtract(s).rotate(l?-90:90));else if(w.remain(n)<=2)o=a,a=F.read(n);else if(!s.
equals(a)){var m=ht.read(n),b=st.isZero;if(b(m.width)||b(m.height))return this.lineTo(a);var C=w.read(n),l=!!w.read(n),L=!!w.read(n),p=s.add(a).divide(2),B=s.subtract(
p).rotate(-C),T=B.x,E=B.y,M=i(m.width),I=i(m.height),_=M*M,v=I*I,S=T*T,N=E*E,c=r(S/_+N/v);if(c>1&&(M*=c,I*=c,_=M*M,v=I*I),c=(_*v-_*N-v*S)/(_*N+v*S),i(c)<1e-12&&
(c=0),c<0)throw new Error("Cannot create an arc with the given arguments");h=new F(M*E/I,-I*T/M).multiply((L===l?-1:1)*r(c)).rotate(C).add(p),d=new Ot().translate(
h).rotate(C).scale(M,I),g=d._inverseTransform(s),f=g.getDirectedAngle(d._inverseTransform(a)),!l&&f>0?f-=360:l&&f<0&&(f+=360)}if(o){var y=new ke(s.add(o).divide(
2),o.subtract(s).rotate(90),!0),P=new ke(o.add(a).divide(2),a.subtract(o).rotate(90),!0),k=new ke(s,a),V=k.getSide(o);if(h=y.intersect(P,!0),!h){if(!V)return this.
lineTo(a);throw new Error("Cannot create an arc with the given arguments")}g=s.subtract(h),f=g.getDirectedAngle(a.subtract(h));var R=k.getSide(h,!0);R===0?f=V*i(
f):V===R&&(f+=f<0?360:-360)}e(this,h,g,f,a,d)},arcAround:function(){var n=arguments,i=F.read(n),r=w.read(n),s=t(this)._point.subtract(i);e(this,i,s,r,i.add(s.rotate(
r)))},arcTowards:function(){var n=F.read(arguments),i=t(this),r=i.getPrevious(),s=i._point,a=r?new X(r,i).getTangentAtTime(1):new F,o=a.rotate(90),u=n.subtract(
s),l=u.dot(o);if(st.isZero(l))if(u.dot(a)>0)this.lineTo(n);else throw new Error("Cannot create an arc with the given arguments");else{var h=s.add(o.multiply(u.dot(
u)/(2*l))),f=s.subtract(h),g=f.getDirectedAngle(n.subtract(h));g*l<0&&(g+=l>0?360:-360),e(this,h,f,g,n)}},lineBy:function(){var n=F.read(arguments),i=t(this)._point;
this.lineTo(i.add(n))},curveBy:function(){var n=arguments,i=F.read(n),r=F.read(n),s=w.read(n),a=t(this)._point;this.curveTo(a.add(i),a.add(r),s)},cubicCurveBy:function(){
var n=arguments,i=F.read(n),r=F.read(n),s=F.read(n),a=t(this)._point;this.cubicCurveTo(a.add(i),a.add(r),a.add(s))},quadraticCurveBy:function(){var n=arguments,
i=F.read(n),r=F.read(n),s=t(this)._point;this.quadraticCurveTo(s.add(i),s.add(r))},arcBy:function(){var n=arguments,i=t(this)._point,r=i.add(F.read(n)),s=w.pick(
w.peek(n),!0);typeof s=="boolean"?this.arcTo(r,s):this.arcTo(r,i.add(F.read(n)))},closePath:function(n){this.setClosed(!0),this.join(this,n)}}},{_getBounds:function(t,e){
var n=e.handle?"getHandleBounds":e.stroke?"getStrokeBounds":"getBounds";return n==="getStrokeBounds"&&this._hasStrokeProfile()?this._getStrokeOutline().getBounds(
t):ie[n](this._segments,this._closed,this,t,e)},statics:{getBounds:function(t,e,n,i,r,s){var a=t[0];if(!a)return new vt;var o=new Array(6),u=a._transformCoordinates(
i,new Array(6)),l=u.slice(0,2),h=l.slice(),f=new Array(2);function g(m){m._transformCoordinates(i,o);for(var b=0;b<2;b++)X._addBounds(u[b],u[b+4],o[b+2],o[b],b,
s?s[b]:0,l,h,f);var C=u;u=o,o=C}for(var d=1,p=t.length;d<p;d++)g(t[d]);return e&&g(a),new vt(l[0],l[1],h[0]-l[0],h[1]-l[1])},getStrokeBounds:function(t,e,n,i,r){
var s=n.getStyle(),a=s.hasStroke(),o=s.getStrokeWidth()/2,u=a&&n._getStrokeMatrix(i,r),l=a&&Ot._getCircleExtents(o,u),h=ie.getBounds(t,e,n,i,r,l);if(!a)return h;
var f=s.getStrokeJoin(),g=s.getStrokeCap(),d=s.getMiterLimit(),p=new vt(new ht(l).multiply(2));function m(E){h=h.include(E)}function b(E){h=h.unite(p.setCenter(
E._point.transform(i)))}function C(E,M){M==="round"||E.isSmooth()?b(E):ie._addBevelJoin(E,M,o,d,i,u,m)}function L(E,M){M==="round"?b(E):ie._addSquareCap(E,M,o,i,
u,m)}var B=t.length-(e?0:1);if(B>0){for(var T=1;T<B;T++)C(t[T],f);e?C(t[0],f):(L(t[0],g),L(t[t.length-1],g))}return h},_getStrokeNormal:function(t,e,n,i,r){var s=i?
i._shiftless():new Ot,a=r&&r.inverted(),o=t.getTangentAtTime(e).transform(a?a.append(s):s);return new F(o.y,-o.x).normalize(n)},_addBevelJoin:function(t,e,n,i,r,s,a,o){
var u=t.getCurve(),l=u.getPrevious(),h=u.getPoint1().transform(r),f=ie._getStrokeNormal(l,1,n,r,s),g=ie._getStrokeNormal(u,0,n,r,s),d=f.getDirectedAngle(g);if((d<
0||d>=180)&&(f=f.negate(),g=g.negate()),o&&a(h),a(h.add(f.transform(s))),e==="miter"){var p=new ke(f,new F(-f.y,f.x),!0).intersect(new ke(g,new F(-g.y,g.x),!0),
!0);p&&p.getLength()<=i*n&&a(h.add(p.transform(s)))}a(h.add(g.transform(s)))},_addSquareCap:function(t,e,n,i,r,s,a){var o=t._point.transform(i),u=t.getLocation(),
l=u.getTime(),h=ie._getStrokeNormal(u.getCurve(),l,l===0?n:-n,i,r),f=h.transform(r);e==="square"&&(a&&(s(o.subtract(f)),s(o.add(f))),o=o.add(h.rotate(-90).transform(
r))),s(o.add(f)),s(o.subtract(f))},getHandleBounds:function(t,e,n,i,r){if(!t.length)return new vt;var s=n.getStyle(),a=r.stroke&&s.hasStroke(),o,u;if(a){var l=n.
_getStrokeMatrix(i,r),h=s.getStrokeWidth()/2,f=h;s.getStrokeJoin()==="miter"&&(f=h*s.getMiterLimit()),s.getStrokeCap()==="square"&&(f=Math.max(f,h*Math.SQRT2)),
o=Ot._getCircleExtents(h,l),u=Ot._getCircleExtents(f,l)}for(var g=new Array(6),d=1/0,p=-d,m=d,b=p,C=0,L=t.length;C<L;C++){var B=t[C];B._transformCoordinates(i,g);
for(var T=0;T<6;T+=2){var E=T?o:u,M=E?E[0]:0,I=E?E[1]:0,_=g[T],v=g[T+1],S=_-M,N=_+M,c=v-I,y=v+I;S<d&&(d=S),N>p&&(p=N),c<m&&(m=c),y>b&&(b=y)}}return new vt(d,m,p-
d,b-m)}}});ie.inject({statics:new function(){var t=.5522847498307936,e=[new bt([-1,0],[0,t],[0,-t]),new bt([0,-1],[-t,0],[t,0]),new bt([1,0],[0,-t],[0,t]),new bt(
[0,1],[t,0],[-t,0])];function n(r,s,a){var o=w.getNamed(a),u=new ie(o&&{insert:o.insert,project:o.project,parent:o.parent});return u._add(r),u._closed=s,u.set(o,
{insert:!0,project:!0,parent:!0})}function i(r,s,a){for(var o=new Array(4),u=0;u<4;u++){var l=e[u];o[u]=new bt(l._point.multiply(s).add(r),l._handleIn.multiply(
s),l._handleOut.multiply(s))}return n(o,!0,a)}return{Line:function(){var r=arguments;return n([new bt(F.readNamed(r,"from")),new bt(F.readNamed(r,"to"))],!1,r)},
Circle:function(){var r=arguments,s=F.readNamed(r,"center"),a=w.readNamed(r,"radius");return i(s,new ht(a),r)},Rectangle:function(){var r=arguments,s=vt.readNamed(
r,"rectangle"),a=ht.readNamed(r,"radius",0,{readNull:!0}),o=s.getBottomLeft(!0),u=s.getTopLeft(!0),l=s.getTopRight(!0),h=s.getBottomRight(!0),f;if(!a||a.isZero())
f=[new bt(o),new bt(u),new bt(l),new bt(h)];else{a=ht.min(a,s.getSize(!0).divide(2));var g=a.width,d=a.height,p=g*t,m=d*t;f=[new bt(o.add(g,0),null,[-p,0]),new bt(
o.subtract(0,d),[0,m]),new bt(u.add(0,d),null,[0,-m]),new bt(u.add(g,0),[-p,0],null),new bt(l.subtract(g,0),null,[p,0]),new bt(l.add(0,d),[0,-m],null),new bt(h.
subtract(0,d),null,[0,m]),new bt(h.subtract(g,0),[p,0])]}return n(f,!0,r)},RoundRectangle:"#Rectangle",Ellipse:function(){var r=arguments,s=Ye._readEllipse(r);return i(
s.center,s.radius,r)},Oval:"#Ellipse",Arc:function(){var r=arguments,s=F.readNamed(r,"from"),a=F.readNamed(r,"through"),o=F.readNamed(r,"to"),u=new ie(Jt.NO_INSERT);
return u.moveTo(s),u.arcTo(a,o),n(u._segments,!1,r)},RegularPolygon:function(){for(var r=arguments,s=F.readNamed(r,"center"),a=w.readNamed(r,"sides"),o=w.readNamed(
r,"radius"),u=-360/a,l=a%2?0:-.5,h=new F(0,-o),f=new Array(a),g=0;g<a;g++)f[g]=new bt(s.add(h.rotate((g+l)*u)));return n(f,!0,r)},Star:function(){for(var r=arguments,
s=F.readNamed(r,"center"),a=w.readNamed(r,"points")*2,o=w.readNamed(r,"radius1"),u=w.readNamed(r,"radius2"),l=360/a,h=new F(0,-1),f=new Array(a),g=0;g<a;g++)f[g]=
new bt(s.add(h.rotate(l*g).multiply(g%2?u:o)));return n(f,!0,r)}}}}),ie.inject(new function(){var t=1e-8,e=1-t,n={width:1,aspect:1,angle:0};function i(u){var l=u.
_strokeProfile||[];return l.map(function(h){return{offset:h.getOffset(),width:h._width,aspect:h._aspect,angle:h._angle,smooth:h._smooth}})}function r(u,l,h,f,g,d){
var p=u.filter(function(y){return y[l]!=null}),m=p.length,b=-1;function C(y){var P=Math.floor(y/m),k=p[y-P*m];return{offset:k.offset+P*f,value:k[l],smooth:k.smooth}}
function L(y,P){var k=C(y),V=C(P?y+1:y-1);return k.smooth?0:(V.value-k.value)/(V.offset-k.offset)}if(m){for(var B=0;B<m;B++){var T=p[B].offset;(T<h||T===h&&d)&&
(b=B)}if(g||b>=0&&b<m-1){var E=C(b),M=C(b+1),I=M.offset-E.offset,_=(h-E.offset)/I,v=E.value,S=M.value,N=L(b,!0)*I,c=L(b+1,!1)*I;return[((2*_-3)*_*_+1)*v+((_-2)*
_+1)*_*N+(3-2*_)*_*_*S+(_-1)*_*_*c,(6*(_-1)*_*(v-S)+((3*_-4)*_+1)*N+(3*_-2)*_*c)/I,((12*_-6)*(v-S)+(6*_-4)*N+(6*_-2)*c)/(I*I)]}return[p[b<0?0:m-1][l],0,0]}return null}
function s(u,l,h,f,g){var d={offset:l};for(var p in n){var m=r(u,p,l,h,f,g);d[p]=m&&m[0]}return d}function a(u,l,h,f,g,d,p,m){function b(M,I){var _=s(u,M,f,g,I);
for(var v in m)_[v]==null&&(_[v]=m[v]);for(var S=null,N=0,c=u.length;N<c;N++)u[N].offset===M&&(I||!S)&&(S=u[N]);return _.smooth=!!S&&S.smooth,_}for(var C=[],L=0,
B=u.length;L<B;L++){var T=u[L],E=T.offset;g&&E<l&&(E+=f),(E>l||E===l&&!d)&&(E<h||E===h&&!p)&&C.push(w.set({},T,{offset:E-l}))}return C.sort(function(M,I){return M.
offset-I.offset}),d&&C.unshift(w.set(b(l,!0),{offset:0})),p&&C.push(w.set(b(g?h%f:h),{offset:h-l})),C}function o(u,l,h,f){for(var g=u.getCurves(),d=[],p=0,C=0;C<
h;C++){var m=g[(l+C)%g.length].getLength();d.push(m),p+=m}for(var b=f*p,C=0;C<h-1&&b>=d[C];)b-=d[C++];var L=l+C+(d[C]?Math.min(b/d[C],1):0);return u._closed?L%g.
length:L}return{_strokeProfile:null,getStrokeProfile:function(){return this._strokeProfile},setStrokeProfile:function(u){var l=this._strokeProfile,h=null;if(u&&
u.length){h=[];for(var f=0,g=u.length;f<g;f++){var d=u[f];d instanceof Un?d._path&&d._path!==this&&(d=d.clone()):d=new Un(d),d._path!==this&&(d._index==null&&(d.
_index=this._getIndexAt(d._offset)),d._path=this),h.push(d)}}for(var f=0,g=l?l.length:0;f<g;f++){var d=l[f];(!h||h.indexOf(d)===-1)&&(d._offset=d.getOffset(),d.
_index=d._path=null)}this._strokeProfile=h,h&&this._sortStrokeProfile(),this._changed(193)},getStrokeProfileAt:function(u){var l=s(i(this),u,this.getLength(),this.
_closed,!0);for(var h in n)l[h]==null&&(l[h]=n[h]);return new Un(l)},_getStrokeProfilePens:function(){var u=i(this),l=this.getLength(),h=this._closed,f=[];function g(L,B){
var T=s(u,L,l,h,B);for(var E in n)T[E]==null&&(T[E]=n[E]);return T}for(var d=[0].concat(u.map(function(L){return L.offset}),l),p=0,m=d.length;p<m;p++){var b=d[p];
if((!p||b>d[p-1])&&(b>0&&f.push(g(b,!1)),b<l)){var C=g(b,!0);(!b||!w.equals(C,f[f.length-1]))&&f.push(C)}}return f},_getStrokeProfileValues:function(){var u=i(this),
l=this.getLength(),h=this._closed;return function(f,g){var d={};for(var p in n)d[p]=r(u,p,f,l,h,g)||[n[p],0,0];return d}},_getIndexAt:function(u){var l=this.getLength();
u=this._closed?l?(u%l+l)%l:0:Math.min(Math.max(u,0),l);var h=this.getLocationAt(u);if(h){var f=h.getTime(),g=h.getCurve().getLength();return h.getIndex()+(f<t||
!g?0:f>e?1:h.getCurveOffset()/g)}return this.getCurves().length},_getOffsetAtIndex:function(u){for(var l=this.getCurves(),h=Math.floor(u),f=0,g=0,d=Math.min(h,l.
length);g<d;g++)f+=l[g].getLength();return h<l.length?f+(u-h)*l[h].getLength():f},_sortStrokeProfile:function(){this._strokeProfile.sort(function(u,l){return u.
_index-l._index})},_filterStrokeProfile:function(u){var l=this._strokeProfile.filter(u);this.setStrokeProfile(l)},_insertStrokeProfile:function(u,l){var h=this.
_strokeProfile,f=this._segments.length-l,g=this._closed,d=g?(u+f-1)%f:u>0&&u<f?u-1:-1,p=d<u?d:d+l;if(f){for(var m=0,b=h.length;m<b;m++){var C=h[m],L=C._index;d>=
0&&L>d&&L<d+1?C._index=o(this,p,l+1,L-d):L>=u&&(C._index=L+l)}this._sortStrokeProfile()}},_removeStrokeProfile:function(u,l){var h=this._segments.length,f=this.
_closed,g=l-u,d=this.getCurves(),p=f?(u+h-1)%h:u-1,m=p<u?p:p-g,b=g+1;function C(c){var y=c._index;return f?g<h:u?l<h||y<=p:y>=l}this._filterStrokeProfile(C);for(var L=this.
_strokeProfile||[],B=0,T=L.length;B<T;B++){var E=L[B],M=E._index,I=f?(M-p+h)%h:M-p;if(p>=0&&I>0&&I<b){for(var _=0,v=0,S=0;S<b;S++){var N=d[(p+S)%d.length].getLength();
S<Math.floor(I)?_+=N:S===Math.floor(I)&&(_+=(I-S)*N),v+=N}E._index=m+(v?_/v:I/b)}else M>=l&&(E._index=M-g)}L.length&&this._sortStrokeProfile()},_reverseStrokeProfile:function(){
for(var u=this._strokeProfile,l=this._segments.length,h=0,f=u.length;h<f;h++){var g=u[h];g._index=this._closed?(2*l-1-g._index)%l:l-1-g._index}u.reverse(),this.
_sortStrokeProfile()},_takeStrokeProfile:function(){var u={entries:i(this),length:this.getLength(),closed:this._closed};return this._strokeProfile&&this.setStrokeProfile(
null),u},_setStrokeProfileParts:function(u){var l=this.getLength(),h=this._closed,f=[],g={};u.forEach(function(I){I.entries.forEach(function(_){for(var v in n)_[v]!=
null&&(g[v]=n[v])})});for(var d=0,p=u.length;d<p;d++){var m=u[d],b=d?l-m.length:0,C=h||d>0,L=h||d<p-1;if(m.entries.length||p>1||h)for(var B=a(m.entries,0,m.length,
m.length,m.closed,C,L,g),T=0,E=B.length;T<E;T++){var M=B[T];M.offset+=b,f.push(M)}}h&&f.length&&f.unshift(f.pop()),this.setStrokeProfile(f)},_setStrokeProfilePart:function(u,l,h){
var f=u.length;this.setStrokeProfile(a(u.entries,l,h,f,u.closed,u.closed||l>0,u.closed||h<f))}}});var Un=w.extend({_class:"StrokeProfileStop",_compactSerialize:!0,
initialize:function(e){e=e||{},this._path=null,this._index=e.index!=null?e.index:null,this._offset=e.offset||0,this._width=e.width!=null?e.width:null,this._aspect=
e.aspect!=null?e.aspect:null,this._angle=e.angle!=null?e.angle:null,this._smooth=e.smooth!==!1},clone:function(){return new Un({offset:this.getOffset(),width:this.
_width,aspect:this._aspect,angle:this._angle,smooth:this._smooth})},_serialize:function(t,e){var n={index:this._index};return["width","aspect","angle"].forEach(
function(i){var r=this["_"+i];r!=null&&(n[i]=r)},this),this._smooth||(n.smooth=!1),w.serialize(n,t,!0,e)},_changed:function(){this._path&&this._path._changed(193)},
getPath:function(){return this._path},getOffset:function(){var t=this._path;return t?t._getOffsetAtIndex(this._index):this._offset},setOffset:function(t){var e=this.
_path;e?(this._index=e._getIndexAt(t),e._sortStrokeProfile(),this._changed()):this._offset=t},getWidth:function(){return this._width},setWidth:function(t){this.
_width=t,this._changed()},getAspect:function(){return this._aspect},setAspect:function(t){this._aspect=t,this._changed()},getAngle:function(){return this._angle},
setAngle:function(t){this._angle=t,this._changed()},isSmooth:function(){return this._smooth},setSmooth:function(t){this._smooth=!!t,this._changed()},equals:function(t){
return t===this||t instanceof Un&&this._width===t._width&&this._aspect===t._aspect&&this._angle===t._angle&&this._smooth===t._smooth&&(this._path?this._index===
t._index:this._offset===t._offset)||!1}}),pn=on.extend({_class:"CompoundPath",_serializeFields:{children:[]},beans:!0,initialize:function(e){this._children=[],this.
_namedChildren={},this._initialize(e)||(typeof e=="string"?this.setPathData(e):this.addChildren(Array.isArray(e)?e:arguments))},_transformContent:function t(e){
return this._scaleStroke(e),t.base.apply(this,arguments)},insertChildren:function t(e,n){var i=n,r=i[0];r&&typeof r[0]=="number"&&(i=[i]);for(var s=n.length-1;s>=
0;s--){var a=i[s];i===n&&!(a instanceof ie)&&(i=w.slice(i)),Array.isArray(a)?i[s]=new ie({segments:a,insert:!1}):a instanceof pn&&(i.splice.apply(i,[s,1].concat(
a.removeChildren())),a.remove())}return t.base.call(this,e,i)},reduce:function t(e){for(var n=this._children,i=n.length-1;i>=0;i--){var r=n[i].reduce(e);r.isEmpty()&&
r.remove()}if(!n.length){var r=new ie(Jt.NO_INSERT);return r.copyAttributes(this),r.insertAbove(this),this.remove(),r}var s=t.base.call(this);return s!==this&&s.
copyAttributes(this,!0),s},isClosed:function(){for(var t=this._children,e=0,n=t.length;e<n;e++)if(!t[e]._closed)return!1;return!0},setClosed:function(t){for(var e=this.
_children,n=0,i=e.length;n<i;n++)e[n].setClosed(t)},getFirstSegment:function(){var t=this.getFirstChild();return t&&t.getFirstSegment()},getLastSegment:function(){
var t=this.getLastChild();return t&&t.getLastSegment()},getCurves:function(){for(var t=this._children,e=[],n=0,i=t.length;n<i;n++)w.push(e,t[n].getCurves());return e},
getFirstCurve:function(){var t=this.getFirstChild();return t&&t.getFirstCurve()},getLastCurve:function(){var t=this.getLastChild();return t&&t.getLastCurve()},getArea:function(){
for(var t=this._children,e=0,n=0,i=t.length;n<i;n++)e+=t[n].getArea();return e},getLength:function(){for(var t=this._children,e=0,n=0,i=t.length;n<i;n++)e+=t[n].
getLength();return e},getPathData:function(t,e){for(var n=this._children,i=[],r=0,s=n.length;r<s;r++){var a=n[r],o=a._matrix;i.push(a.getPathData(t&&!o.isIdentity()?
t.appended(o):t,e))}return i.join("")},_hitTestChildren:function t(e,n,i){return t.base.call(this,e,n.class===ie||n.type==="path"?n:w.set({},n,{fill:!1}),i)},_draw:function(t,e,n,i){
var r=this._children;if(r.length){e=e.extend({dontStart:!0,dontFinish:!0}),t.beginPath();for(var s=0,a=r.length;s<a;s++)r[s].draw(t,e,i);e.clip||this._paint(t,e,
n,i)}},_drawSelected:function(t,e,n){for(var i=this._children,r=0,s=i.length;r<s;r++){var a=i[r],o=a._matrix;n[a._id]||a._drawSelected(t,o.isIdentity()?e:e.appended(
o))}}},new function(){function t(e,n){var i=e._children;if(n&&!i.length)throw new Error("Use a moveTo() command first");return i[i.length-1]}return w.each(["lin\
eTo","cubicCurveTo","quadraticCurveTo","curveTo","arcTo","arcAround","arcTowards","lineBy","cubicCurveBy","quadraticCurveBy","curveBy","arcBy"],function(e){this[e]=
function(){var n=t(this,!0);n[e].apply(n,arguments)}},{moveTo:function(){var e=t(this),n=e&&e.isEmpty()?e:new ie(Jt.NO_INSERT);n!==e&&this.addChild(n),n.moveTo.
apply(n,arguments)},moveBy:function(){var e=t(this,!0),n=e&&e.getLastSegment(),i=F.read(arguments);this.moveTo(n?i.add(n._point):i)},closePath:function(e){t(this,
!0).closePath(e)}})},w.each(["reverse","flatten","smooth"],function(t){this[t]=function(e){for(var n=this._children,i=0,r=n.length;i<r;i++)n[i][t](e)}},{simplify:function(t){
for(var e=this._children,n=!1,i=0,r=e.length;i<r;i++)n=e[i].simplify(t)||n;return n}}));on.inject(new function(){var t=Math.min,e=Math.max,n=Math.abs,i={unite:function(B,T){
return B||T},intersect:function(B,T){return B&&T},subtract:function(B,T){return B&&!T},exclude:function(B,T){return B!==T}};function r(B){return B._children||[B]}
function s(B,T){var E=B.clone(!1).reduce({simplify:!0}).transform(null,!0,!0);return T?a(E):E}function a(B){for(var T=r(B),E=0,M=T.length;E<M;E++){var I=T[E];if(!I.
_closed&&!I.isEmpty()){var _=I._segments.length;I.closePath(1e-12),I._segments.length===_&&(I.getFirstSegment().setHandleIn(0,0),I.getLastSegment().setHandleOut(
0,0))}}return B}function o(B,T,E,M,I){var _=new pn(Jt.NO_INSERT);if(_.addChildren(B,!0),_=_.reduce({simplify:T}),w.pick(I&&I.insert,ce.settings.insertItems)){for(var v=E,
S=[].concat(M||[]),N=0,c=S.length;N<c;N++){var y=S[N];E.isSibling(y)&&y.getIndex()>v.getIndex()&&(v=y)}_.insertAbove(v)}return _.copyAttributes(E,!0),_}function u(B){
return B.hasOverlap()||B.isCrossing()}function l(B,T,E,M){if(M&&(M.trace==!1||M.stroke)&&/^(subtract|intersect)$/.test(E))return f(B,T,E,M);var I;if(E==="exclud\
e"&&Array.isArray(T)&&T.length>1){var _=[B].concat(T),v=new pn(Jt.NO_INSERT);v.setFillRule("evenodd");for(var S=0,N=_.length;S<N;S++)v.addChildren(C([s(_[S],!0)],
i.unite));I=C([v],i.unite)}else I=C(L(B,h(T,E)),i[E]);return o(I,!0,B,T,M)}function h(B,T){var E=T==="unite"||T==="subtract";function M(_){if(_.length>1){if(E){
for(var v=_[0].bounds,S=1,N=_.length;S<N;S++)v=v.unite(_[S].bounds);var c=v.width>v.height?"x":"y";_.sort(function(P,k){return P.center[c]-k.center[c]})}var y=_.
length>>1;return l(M(_.slice(0,y)),M(_.slice(y)),E?"unite":T,{insert:!1})}return _[0].path}var I=[].concat(B||[]).map(function(_){var v=_.getBounds();return{path:_,
bounds:v,center:v.getCenter()}});return I.length?M(I):null}function f(B,T,E,M){for(var I=s(B),_=s(h(T,E)),v=I.getIntersections(_,u),S=E==="subtract",N=E==="divi\
de",c=[],y=[],P=v.length-1;P>=0;P--){var k=v[P],V=k.getPath(),R=k.split();R&&(R.getFirstSegment().setHandleIn(0,0),V.getLastSegment().setHandleOut(0,0),c.indexOf(
R)===-1&&c.push(R))}for(var H=I._children||[I],P=0,x=H.length;P<x;P++)c.indexOf(H[P])===-1&&c.push(H[P]);for(var P=0,x=c.length;P<x;P++){var z=c[P];(N||_.contains(
z.getPointAt(z.getLength()/2))^S)&&y.unshift(z)}return o(y,!1,B,T,M)}function g(B,T){var E=0,M=B.x,I=B.y;if(I>=t(T[1],T[3],T[5],T[7])&&I<=e(T[1],T[3],T[5],T[7])&&
M<e(T[0],T[2],T[4],T[6]))for(var _=X.getMonoCurves(T),v=[],S=0,N=_.length;S<N;S++){var c=_[S],y=c[1],P=c[7],k=y<P?1:y>P?-1:0;if(k&&I>=t(y,P)&&I<e(y,P)){var V=X.
solveCubic(c,1,I,v,0,1)>0?X.getPoint(c,v[0]).x:n(I-y)<n(I-P)?c[0]:c[6];V>M&&(E+=k)}}return E}function d(B,T,E){var M=B&&B.length;if(M){var I=w.each(B,function(Y,et){
this[Y._id]={container:null,winding:Y.isClockwise()?1:-1,index:et}},{}),_=B.slice().sort(function(Y,et){return n(et.getArea())-n(Y.getArea())}),v=_[0],S=dt.findItemBoundsCollisions(
_,null,st.GEOMETRIC_EPSILON);E==null&&(E=v.isClockwise());for(var N=0;N<M;N++){var c=_[N],y=I[c._id],P=0,k=S[N];if(k){for(var V=null,R=k.length-1;R>=0;R--)if(k[R]<
N){V=V||c.getInteriorPoint();for(var H=_[k[R]],x=H.getCurves(),z=0,D=0,q=x.length;D<q;D++)z+=g(V,x[D].getValues());if(z){var Z=I[H._id];P=Z.winding,y.winding+=P,
y.container=Z.exclude?Z.container:H;break}}}if(T(y.winding)===T(P))y.exclude=!0,B[y.index]=null;else{var G=y.container;c.setClockwise(G?!G.isClockwise():E)}}}return B}
function p(B,T,E,M){var I=E?1:0,_=I^1,v=[B.x,B.y],S=v[I],N=v[_],c=1e-9,y=S-c,P=S+c,k=0,V=0,R=0,H=0,x=!1,z=!1,D=[],q,Z;function G(ot){var pt=ot[_+0],Pt=ot[_+6];if(!(N<
t(pt,Pt)||N>e(pt,Pt))){var mt=ot[I+0],re=ot[I+2],Kt=ot[I+4],ne=ot[I+6];if(pt===Pt){(mt<P&&ne>y||ne<P&&mt>y)&&(x=!0);return}var Ht=N===pt?0:N===Pt||y>e(mt,re,Kt,
ne)||P<t(mt,re,Kt,ne)?1:X.solveCubic(ot,_,N,D,0,1)>0?D[0]:1,jt=Ht===0?mt:Ht===1?ne:X.getPoint(ot,Ht)[E?"y":"x"],Q=pt>Pt?1:-1,yt=q[_]>q[_+6]?1:-1,Et=q[I+6];return N!==
pt?jt<y?R+=Q:jt>P?H+=Q:x=!0:Q!==yt?mt<y?R+=Q:mt>P&&(H+=Q):mt!=Et&&(Et<P&&jt>P?(H+=Q,x=!0):Et>y&&jt<y&&(R+=Q,x=!0)),q=ot,!M&&jt>y&&jt<P&&X.getTangent(ot,Ht)[E?"x":
"y"]===0&&p(B,T,!E,!0)}}function Y(ot){var pt=ot[_+0],Pt=ot[_+2],mt=ot[_+4],re=ot[_+6];if(N<=e(pt,Pt,mt,re)&&N>=t(pt,Pt,mt,re)){for(var Kt=ot[I+0],ne=ot[I+2],Ht=ot[I+
4],jt=ot[I+6],Q=y>e(Kt,ne,Ht,jt)||P<t(Kt,ne,Ht,jt)?[ot]:X.getMonoCurves(ot,E),yt,Et=0,Yt=Q.length;Et<Yt;Et++)if(yt=G(Q[Et]))return yt}}for(var et=0,J=T.length;et<
J;et++){var K=T[et],j=K._path,nt=K.getValues(),it;if((!et||T[et-1]._path!==j)&&(q=null,j._closed||(Z=X.getValues(j.getLastCurve().getSegment2(),K.getSegment1(),
null,!0),Z[_]!==Z[_+6]&&(q=Z)),!q)){q=nt;for(var at=j.getLastCurve();at&&at!==K;){var ft=at.getValues();if(ft[_]!==ft[_+6]){q=ft;break}at=at.getPrevious()}}if(it=
Y(nt))return it;if(et+1===J||T[et+1]._path!==j){if(Z&&(it=Y(Z)))return it;x&&!R&&!H&&(R=H=j.isClockwise()^E?1:-1),k+=R,V+=H,R=H=0,x&&(z=!0,x=!1),Z=null}}return k=
n(k),V=n(V),{winding:e(k,V),windingL:k,windingR:V,onPath:z}}function m(B,T,E,M,I,_){var v;if(T){v=X.getPart(B,E,M).slice();var S=I.x-v[0],N=I.y-v[1],c=_.x-v[6],
y=_.y-v[7];v[0]+=S,v[1]+=N,v[2]+=S,v[3]+=N,v[4]+=c,v[5]+=y,v[6]+=c,v[7]+=y}else v=[I.x,I.y,I.x,I.y,_.x,_.y,_.x,_.y];return v}function b(B){for(var T=[],E=[],M={},
I=[],xt=null,_=0,v=B.length;_<v;_++){var S=B[_],N=r(S);I.push(S.getFillRule()==="nonzero"),xt=xt?xt.unite(S.getBounds()):S.getBounds();for(var c=0,y=N.length;c<
y;c++){var P=N[c].getCurves();M[N[c]._id]=T.length;for(var k=0,V=P.length;k<V;k++)T.push(P[k]),E.push(_)}}var R=st.getEpsilon(e(n(xt.left),n(xt.right),n(xt.top),
n(xt.bottom)),xt.getTopLeft().getDistance(xt.getBottomRight())*1e-7),H=[],x=[],z=[],D=[],q=[];function Z(lt,_t,ut,gt){x[lt].push({time:_t,point:z.length}),z.push(
ut.x),D.push(ut.y),q.push(gt)}for(var _=0,v=T.length;_<v;_++){var G=T[_];H.push(G.getValues()),x.push([]),Z(_,0,G._segment1._point,!0),Z(_,1,G._segment2._point,
!0)}for(var Ct=dt.findCurveBoundsCollisions(H,H,2*R),Y=mn.expand(X.getIntersections(T,null,null,null,null,!1,R,Ct)),_=0,v=Y.length;_<v;_++){var et=Y[_],G=et.getCurve();
Z(M[G._path._id]+G.getIndex(),et.getTime(),et.getPoint(),!1)}for(var _=0,v=T.length;_<v;_++)for(var J=X.getReversals(H[_],R),c=0,y=J.length;c<y;c++)Z(_,J[c],X.getPoint(
H[_],J[c]),!1);for(var K=z.length,j=new Array(K),nt=new Array(K),_=0;_<K;_++)j[_]=nt[_]=_;function it(lt){for(;j[lt]!==lt;)lt=j[lt]=j[j[lt]];return lt}nt.sort(function(lt,_t){
return z[lt]-z[_t]});for(var _=0;_<K;_++)for(var at=nt[_],c=_+1;c<K&&z[nt[c]]-z[at]<=R;c++){var ft=nt[c],ot=z[ft]-z[at],pt=D[ft]-D[at];ot*ot+pt*pt<=R*R&&(j[it(at)]=
it(ft))}var Pt,mt;function re(){Pt={},mt=[];for(var lt=0;lt<K;lt++){var _t=it(lt),ut=Pt[_t];ut===A?(ut=Pt[_t]=mt.length,mt.push({x:z[lt],y:D[lt],isEnd:q[lt],point:lt,
outgoing:[]})):q[lt]&&!mt[ut].isEnd&&(mt[ut]={x:z[lt],y:D[lt],isEnd:!0,point:lt,outgoing:[]})}}re();function Kt(lt){return Pt[it(lt)]}function ne(lt,_t,ut){return m(
H[lt],T[lt].hasHandles(),_t.time,ut.time,mt[Kt(_t.point)],mt[Kt(ut.point)])}function Ht(lt){return lt.sort(function(_t,ut){return _t.time-ut.time})}var jt;function Q(lt){
for(var _t=H[lt],ut=t(_t[0],_t[2],_t[4],_t[6])-2*R,gt=t(_t[1],_t[3],_t[5],_t[7])-2*R,wt=e(_t[0],_t[2],_t[4],_t[6])+2*R,It=e(_t[1],_t[3],_t[5],_t[7])+2*R,Bt=Ct[lt],
kt=[],Qt=0,ue=Bt.length;Qt<ue;Qt++)for(var Tt=x[Bt[Qt]],xe=0,ge=Tt.length;xe<ge;xe++){var pe=Kt(Tt[xe].point);if(jt[pe]!==lt){var Ge=mt[pe];jt[pe]=lt,Ge.x>=ut&&
Ge.x<=wt&&Ge.y>=gt&&Ge.y<=It&&kt.push(pe)}}return kt.sort(function(Je,Te){return Je-Te})}function yt(lt,_t,ut){var gt=lt.values,wt=ut.x,It=ut.y;return Kt(lt.cut1.
point)!==_t&&Kt(lt.cut2.point)!==_t&&wt>=t(gt[0],gt[2],gt[4],gt[6])-R&&wt<=e(gt[0],gt[2],gt[4],gt[6])+R&&It>=t(gt[1],gt[3],gt[5],gt[7])-R&&It<=e(gt[1],gt[3],gt[5],
gt[7])+R}function Et(lt,_t,ut,gt){lt.push({values:ne(_t,ut,gt),cut1:ut,cut2:gt})}function Yt(lt){var _t=Q(lt);if(_t.length){for(var ut=Ht(x[lt]),gt=[],wt=1,It=ut.
length;wt<It;wt++)Et(gt,lt,ut[wt-1],ut[wt]);for(;gt.length;)for(var Bt=gt.pop(),wt=0,It=_t.length;wt<It;wt++){var kt=_t[wt],Qt=mt[kt];if(yt(Bt,kt,Qt)){var ue=new F(
Qt.x,Qt.y),Tt=X.getNearestTime(Bt.values,ue);if(Tt>0&&Tt<1&&ue.isClose(X.getPoint(Bt.values,Tt),R)){var xe=Bt.cut1,ge=Bt.cut2,pe={time:T[lt].hasHandles()?xe.time+
(ge.time-xe.time)*Tt:X.getNearestTime(H[lt],ue),point:Qt.point};x[lt].push(pe),Et(gt,lt,xe,pe),Et(gt,lt,pe,ge);break}}}}}function Wt(){for(var lt=[],_t=!1,ut=0,
gt=T.length;ut<gt;ut++)for(var wt=Ht(x[ut]),It=1,Bt=wt.length;It<Bt;It++){var kt=wt[It-1],Qt=wt[It];if(Kt(kt.point)!==Kt(Qt.point)){var ue=ne(ut,kt,Qt),Tt=ue[6]-
ue[0],xe=ue[7]-ue[1];Tt*Tt+xe*xe<16*R*R&&X.getLength(ue)<4*R&&lt.push([kt.point,Qt.point])}}for(var ut=0,gt=lt.length;ut<gt;ut++){var ge=it(lt[ut][0]),pe=it(lt[ut][1]);
ge!==pe&&(j[ge]=pe,_t=!0)}return _t&&re(),_t}do{jt=new Array(mt.length);for(var _=0,v=T.length;_<v;_++)Yt(_)}while(Wt());var Zt=[],de=[];function se(lt,_t){for(var ut=lt.
values,gt=_t.values,wt=[],It=1;It<=3;It++){var Bt=X.getPoint(gt,It/4),kt=X.getNearestTime(ut,Bt);if(!Bt.isClose(X.getPoint(ut,kt),R))return 0;wt.push(kt)}return wt[0]<
wt[2]?1:-1}function Vt(lt){for(var _t=t(lt.from,lt.to),ut=e(lt.from,lt.to),gt=de[_t]||(de[_t]=[]),wt=0,It=gt.length;wt<It;wt++){var Bt=gt[wt],kt=e(Bt.from,Bt.to)===
ut&&se(Bt,lt);if(kt){for(var Qt=0;Qt<2;Qt++)Bt.windings[Qt]+=kt*lt.windings[Qt];return}}gt.push(lt),Zt.push(lt)}for(var _=0,v=T.length;_<v;_++)for(var Dt=x[_],$t=!T[_].
hasHandles(),he=Dt[0],c=1,y=Dt.length;c<y;c++){var Ce=Dt[c],te=Kt(he.point),Me=Kt(Ce.point),ae=ne(_,he,Ce);if(te!==Me||X.getLength(ae)>=4*R){var Gt=[0,0];Gt[E[_]]=
1,Vt({values:ae,from:te,to:Me,isStraight:$t,windings:Gt,curve:_,time1:he.time,time2:Ce.time})}he=Ce}var At=[];function Re(lt,_t){var ut=lt.values,gt=lt.edge,wt=_t/
gt.length;return gt.isStraight?new F(ut[0]+(ut[6]-ut[0])*wt,ut[1]+(ut[7]-ut[1])*wt):X.getPoint(ut,X.getTimeAt(ut,_t))}function nn(lt,_t){var ut=lt.values,gt=Re(
_t,t(lt.edge.length,_t.edge.length)/2),wt=X.getNearestTime(ut,gt);return wt>0&&wt<1?X.getTangent(ut,wt).cross(gt.subtract(X.getPoint(ut,wt)))>0?-1:1:0}function $e(lt){
for(var _t=[],ut=0;ut<6;ut+=2){var gt=lt[ut+2]-lt[ut],wt=lt[ut+3]-lt[ut+1];(gt||wt)&&_t.push(Math.atan2(wt,gt))}for(var It=_t[0],Bt=0,kt=0,ut=1,Qt=_t.length;ut<
Qt;ut++){var ue=(_t[ut]-It+3*Math.PI)%(2*Math.PI)-Math.PI;Bt=t(Bt,ue),kt=e(kt,ue)}return kt-Bt<Math.PI?{start:(It+Bt+2*Math.PI)%(2*Math.PI),width:kt-Bt}:null}function wn(lt){
for(var _t=1/0,ut=0,gt=lt.length;ut<gt;ut++){var wt=At[lt[ut]],It=wt.values;if(wt.directions=$e(It),!wt.directions)return!1;_t=t(_t,Math.sqrt((It[6]-It[0])*(It[6]-
It[0])+(It[7]-It[1])*(It[7]-It[1]))/2)}for(var Bt=lt.slice().sort(function(xe,ge){return At[xe].directions.start-At[ge].directions.start}),kt=1/0,Qt=0,ut=0,gt=Bt.
length;ut<gt;ut++){var ue=At[Bt[ut]].directions,Tt=At[Bt[(ut+1)%gt]].directions;kt=t(kt,Tt.start-ue.start-ue.width+(ut+1<gt?0:2*Math.PI)),Qt=e(Qt,ue.width)}if(kt>
0&&_t*Math.cos(Qt/2)*Math.sin(t(kt,Math.PI/2))>2*R){for(var ut=0,gt=Bt.length;ut<gt;ut++)lt[ut]=Bt[ut];return!0}return!1}for(var _=0,v=Zt.length;_<v;_++){var Xt=Zt[_],
_e=Xt.values;Xt.reversed=[_e[6],_e[7],_e[4],_e[5],_e[2],_e[3],_e[0],_e[1]],At.push({edge:Xt,values:_e,from:Xt.from,to:Xt.to},{edge:Xt,values:Xt.reversed,from:Xt.
to,to:Xt.from}),mt[Xt.from].outgoing.push(2*_),mt[Xt.to].outgoing.push(2*_+1)}for(var _=0,v=mt.length;_<v;_++){var qe=mt[_],we=qe.outgoing;if(we.length>2&&!wn(we)){
for(var Ze=1/0,c=0,y=we.length;c<y;c++){var Xt=At[we[c]].edge;Xt.length=Xt.length||X.getLength(Xt.values),Ze=t(Ze,Xt.length/2)}for(var c=0,y=we.length;c<y;c++){
var Ne=At[we[c]],ln=Re(Ne,Ze);Ne.point=ln,Ne.angle=Math.atan2(ln.y-qe.y,ln.x-qe.x)}we.sort(function(ut,gt){return At[ut].angle-At[gt].angle});for(var Xe=-Math.PI,
Cn=0,c=0,y=we.length;c<y;c++){var fn=At[we[c]].angle,cn=At[we[(c||y)-1]].angle,On=(fn-cn+2*Math.PI)%(2*Math.PI)||2*Math.PI;On>Cn&&(Cn=On,Xe=fn)}for(var c=0,y=we.
length;c<y;c++){var Ne=At[we[c]];Ne.angle=(Ne.angle-Xe+2*Math.PI)%(2*Math.PI)}we.sort(function(ut,gt){var wt=At[ut],It=At[gt];return wt.point.isClose(It.point,R)&&
nn(wt,It)||wt.angle-It.angle})}for(var c=0,y=we.length;c<y;c++)At[we[c]].position=c}for(var _=0,v=At.length;_<v;_++){var we=mt[At[_].to].outgoing,An=At[_^1].position;
At[_].next=we[(An||we.length)-1]}for(var zn=[],_=0,v=At.length;_<v;_++)if(At[_].face===A){var Qe={halfEdges:[],area:0,windings:null,component:null},rn=_;do{var Ne=At[rn];
Ne.face=Qe,Qe.halfEdges.push(rn),Qe.area+=X.getArea(Ne.values),rn=Ne.next}while(rn!==_);zn.push(Qe)}for(var Rn=[],St=[],xt=[],_=0,v=zn.length;_<v;_++){var Qe=zn[_];
if(!Qe.component){var Lt={edges:[],bounds:[1/0,1/0,-1/0,-1/0],outside:Qe},Dt=[Qe];Qe.component=Lt;for(var c=0;c<Dt.length;c++){var Mt=Dt[c].halfEdges;Dt[c].area<
Lt.outside.area&&(Lt.outside=Dt[c]);for(var y=0,V=Mt.length;y<V;y++){var Nt=At[Mt[y]^1].face;Nt.component||(Nt.component=Lt,Dt.push(Nt))}}var qe=mt[At[Lt.outside.
halfEdges[0]].from];Rn.push(Lt),St.push([qe.x,qe.y,1/0,qe.y]),xt.push(Lt.bounds)}}for(var _=0,v=Zt.length;_<v;_++){var Xt=Zt[_],_e=Xt.values,Lt=At[2*_].face.component,
ft=Lt.bounds;Lt.edges.push(Xt),ft[0]=t(ft[0],_e[0],_e[2],_e[4],_e[6]),ft[1]=t(ft[1],_e[1],_e[3],_e[5],_e[7]),ft[2]=e(ft[2],_e[0],_e[2],_e[4],_e[6]),ft[3]=e(ft[3],
_e[1],_e[3],_e[5],_e[7])}for(var Ct=dt.findBoundsCollisions(St,xt,0,!0),_=0,v=Rn.length;_<v;_++){for(var Rt=Rn[_].outside,ln=new F(St[_][0],St[_][1]),Mt=Ct[_],Gt=[
0,0],c=0,y=Mt.length;c<y;c++)if(Mt[c]!==_)for(var Dt=Rn[Mt[c]].edges,k=0,V=Dt.length;k<V;k++){var Xt=Dt[k],oe=g(ln,Xt.values);Gt[0]+=oe*Xt.windings[0],Gt[1]+=oe*
Xt.windings[1]}Rt.windings=Gt;for(var ve=[Rt],c=0;c<ve.length;c++)for(var Qe=ve[c],Mt=Qe.halfEdges,y=0,V=Mt.length;y<V;y++){var rn=Mt[y],Nt=At[rn^1].face;if(!Nt.
windings){var Gt=At[rn].edge.windings,Ut=rn&1?-1:1;Nt.windings=[Qe.windings[0]-Ut*Gt[0],Qe.windings[1]-Ut*Gt[1]],ve.push(Nt)}}}return{curves:T,values:H,vertices:mt,
edges:Zt,halfEdges:At,faces:zn,nonZeros:I,epsilon:R}}function C(B,T){for(var E=b(B),M=E.halfEdges,I=E.faces,_=E.nonZeros,v=0,S=I.length;v<S;v++){var N=I[v],c=N.
windings;N.isInside=!!T(_[0]?!!c[0]:!!(c[0]&1),_[1]?!!c[1]:!!(c[1]&1))}function y(it){return M[it].face.isInside&&!M[it^1].face.isInside}function P(it){var at=M[it].
edge;return it&1?[at.time2,at.time1]:[at.time1,at.time2]}function k(it,at){return M[it].edge.curve===M[at].edge.curve&&P(it)[1]===P(at)[0]}for(var V=[],R=[],v=0,
S=M.length;v<S;v++)if(!R[v]&&y(v)){var H=[],x=v;do for(R[x]=!0,H.push(x),x=M[x].next;!y(x);)x=M[x^1].next;while(x!==v);for(var z=H.length,D=0;D<z&&k(H[(D||z)-1],
H[D]);)D++;for(var q=[],Z=null,G=0;G<z;){for(var Y=H[(D+G)%z],et=Y;++G<z&&k(et,H[(D+G)%z]);)et=H[(D+G)%z];var J=M[Y].edge,K=J.isStraight,j=Y===et?M[Y].values:m(
E.values[J.curve],!K,P(Y)[0],P(et)[1],E.vertices[M[Y].from],E.vertices[M[et].to]);q.push(new bt(new F(j[0],j[1]),Z,!K&&new F(j[2]-j[0],j[3]-j[1]))),Z=!K&&new F(
j[4]-j[6],j[5]-j[7])}Z&&q[0].setHandleIn(Z);var nt=new ie(Jt.NO_INSERT);nt.setSegments(q),nt.setClosed(!0),nt.getArea()!==0&&V.push(nt)}return V}function L(B,T){
var E=[s(B,!0)];return T&&E.push(s(T,!0)),E}return{statics:{_createGraph:function(B,T){return b(L(B,T))}},_getWinding:function(B){return p(B,this.getCurves())},
unite:function(B,T){return l(this,B,"unite",T)},intersect:function(B,T){return l(this,B,"intersect",T)},subtract:function(B,T){return l(this,B,"subtract",T)},exclude:function(B,T){
return l(this,B,"exclude",T)},divide:function(B,T){return T&&(T.trace==!1||T.stroke)?f(this,B,"divide",T):o([this.subtract(B,T),this.intersect(B,T)],!0,this,B,T)},
resolveCrossings:function(){var B=this._children,T=C([a(this.clone(!1))],function(I){return I}),E=T.length,M;return E>1&&B?(T!==B&&this.setChildren(T),M=this):E===
1&&!B&&(T[0]!==this&&this.setSegments(T[0].removeSegments()),M=this),M||(M=new pn(Jt.NO_INSERT),M.addChildren(T),M=M.reduce(),M.copyAttributes(this),this.replaceWith(
M)),M},reorient:function(B,T){var E=this._children;return E&&E.length?this.setChildren(d(this.removeChildren(),function(M){return!!(B?M:M&1)},T)):T!==A&&this.setClockwise(
T),this},getInteriorPoint:function(){var B=this.getBounds(),T=B.getCenter(!0);if(!this.contains(T)||this.getNearestPoint(T).isClose(T,1e-7)){for(var E=this.getCurves(),
M=[],I=[],_=[],v=[],S=0,N=E.length;S<N;S++)w.push(M,X.getMonoCurves(E[S].getValues()));for(var S=0,N=M.length;S<N;S++)I.push(M[S][1],M[S][7]);I.sort(function(H,x){
return H-x});for(var c=T.y,y=c,P=c,S=0,N=I.length;S<N&&P===c;S++)I[S]<=c?y=I[S]:P=I[S];c=T.y=(y+P)/2;for(var S=0,N=M.length;S<N;S++){var k=M[S],V=k[1],R=k[7];c>
t(V,R)&&c<e(V,R)&&_.push(X.solveCubic(k,1,c,v,0,1)===1?X.getPoint(k,v[0]).x:(k[0]+k[6])/2)}_.length>1&&(_.sort(function(H,x){return H-x}),T.x=(_[0]+_[1])/2)}return T}}}),
on.inject(new function(){for(var t=Math.abs,e=st.clamp,n=.1,i=1e-12,r=1e-7,s=[],a=0;a<=32;a++){var o=(a+.5)*Math.PI/16;s.push({phi:o,cos:Math.cos(o),sin:Math.sin(
o)})}function u(I,_,v,S,N){var c=Math.min(n,_/100),y=[];function P(J,K,j){for(var nt=new ie({segments:J,insert:!1}),it=K.length-1;it>=0;it--)nt.add(K[it].reversed());
nt.setClosed(!0),nt=nt.unite(),(j?!k(nt):!nt.isEmpty())&&y.push(nt)}function k(J){var K=c/2;if(t(J.getArea())>K*J.getLength())return!1;for(var j=J.getCurves(),nt=0,
it=j.length;nt<it;nt++){var at=j[nt],ft=at.getPointAtTime(.5).subtract(at.getNormalAtTime(.5).multiply(K));if(J.contains(ft)&&J.getNearestPoint(ft).getDistance(
ft)>K*.99)return!1}return!0}function V(J){var K=X.getCurvature(J,.5);if(t(K)*_>1){var j=K>0?-_:_,nt=p(J,j,c);P(m(J,-j,c),nt),P(m(J,j,c),nt)}else P(m(J,_,c),m(J,
-_,c))}function R(J,K,j,nt){var it=new ie({insert:!1});it.moveTo(J),it.lineTo(J.add(K)),it.arcTo(J.add(nt.normalize(_)),J.add(j)),it.closePath(),y.push(it)}function H(J){
y.push(new ie({segments:J,closed:!0,insert:!1}))}function x(J,K,j){var nt=new F(K.y,-K.x).multiply(_),it=new F(j.y,-j.x).multiply(_),at=nt.getDirectedAngle(it);
if(!st.isZero(K.cross(j))||K.dot(j)<0){at<0&&(nt=nt.negate(),it=it.negate());var ft=Math.sqrt(c/_)*180/Math.PI*(at<0?-1:1),ot=nt.rotate(-ft),pt=it.rotate(ft),Pt=nt.
add(it);if(Pt.getLength()<r*_&&(Pt=K),v==="round")R(J,ot,pt,Pt);else{var mt=_/Math.cos(t(at)*Math.PI/360),re=[J,J.add(ot),J.add(nt)];v==="miter"&&mt<=N*_&&re.push(
J.add(Pt.normalize(mt))),H(re.concat(J.add(it),J.add(pt)))}}}function z(J,K){var j=new F(-K.y,K.x).multiply(_);if(S==="round")R(J,j,j.negate(),K);else if(S==="s\
quare"){var nt=K.multiply(_);H([J.add(j),J.add(j).add(nt),J.subtract(j).add(nt),J.subtract(j)])}}function D(J,K,j){return h(J,K,j)*_<c&&(t(X.getCurvature(J,(K+j)/
2))*_>1||X.getLength(J,K,j)<c)}function q(J){for(var K=J._segments,j=J._closed,nt=J.getCurves(),it=0,at=K.length;it<at;it++){var ft=K[it],ot=ft._handleIn,pt=ft.
_handleOut;if(!ot.isZero()&&!pt.isZero()){var Pt=t(pt.getDirectedAngle(ot.negate()))*Math.PI/180,mt=ot.getLength(),re=pt.getLength();if(Pt&&Pt*Math.max(_,mt,re)<
c){var Kt=pt.normalize().subtract(ot.normalize());ft.setHandleIn(Kt.normalize(-mt)),ft.setHandleOut(Kt.normalize(re))}}}if(J.getLength()){for(var Ht=[],it=0,at=nt.
length;it<at;it++){var jt=nt[it];if(jt.hasLength(r)){var Q=L(jt.getValues(),c/4),yt=X.getReversals(Q,c),Et=X.getTangent(Q,0),Yt=X.getTangent(Q,1);if(yt.length){
for(var Wt=[new F(Q[0],Q[1])],Zt=0,de=yt.length;Zt<de;Zt++)Wt.push(X.getPoint(Q,yt[Zt]));Wt.push(new F(Q[6],Q[7])),Et=Wt[1].subtract(Wt[0]).normalize(),Yt=Wt[Wt.
length-1].subtract(Wt[Wt.length-2]).normalize();for(var Zt=1,de=Wt.length;Zt<de;Zt++){var se=Wt[Zt-1],Vt=Wt[Zt];if(V([se.x,se.y,se.x,se.y,Vt.x,Vt.y,Vt.x,Vt.y]),
Zt<de-1){var Dt=Vt.subtract(se).normalize(),$t=new F(-Dt.y,Dt.x).multiply(_);R(Vt,$t,$t.negate(),Dt),R(Vt,$t.negate(),$t,Dt.negate())}}}else for(var he=f(Q,_).concat(
1),Zt=0,Ce=0,de=he.length;Zt<de;Zt++){var te=he[Zt];(te===1||!D(Q,Ce,te)&&!D(Q,te,he[Zt+1]))&&(V(X.getPart(Q,Ce,te)),Ce=te)}Ht.push({curve:jt,start:Et,end:Yt})}}
for(var it=1,at=Ht.length;it<=at;it++){var Me=Ht[it-1],ae=Ht[it%at];(it<at||j)&&x(ae.curve._segment1._point,Me.end,ae.start)}if(!j&&Ht.length){var Gt=Ht[0],At=Ht[Ht.
length-1];z(Gt.curve._segment1._point,Gt.start.negate()),z(At.curve._segment2._point,At.end)}}else if(K.length&&!j&&S!=="butt"){var ne=K[0]._point;y.push(S==="r\
ound"?new ie.Circle({center:ne,radius:_,insert:!1}):new ie.Rectangle({point:ne.subtract(_),size:[2*_,2*_],insert:!1}))}}function Z(J){var K=J._getStrokeProfilePens(),
j=J._getStrokeProfileValues(),nt=J._closed,it=J.getLength(),at=J.getCurves(),ft=[],ot=[],pt=[];function Pt(St,xt){var Lt=j(St,xt),Mt=Lt.width,Nt=Lt.aspect,Ct=Lt.
angle,Rt=Math.PI/180,oe=_*Mt[0];return{a:oe,b:oe*Nt[0],angle:Ct[0]*Rt,da:_*Mt[1],db:_*(Mt[1]*Nt[0]+Mt[0]*Nt[1]),dda:_*Mt[2],ddb:_*(Mt[2]*Nt[0]+2*Mt[1]*Nt[1]+Mt[0]*
Nt[2]),dAngle:Ct[1]*Rt,ddAngle:Ct[2]*Rt}}function mt(St,xt){var Lt=St.next.offset;return xt<Lt?Pt(Math.max(xt,St.entry.offset),!0):Pt(Lt,!1)}function re(St,xt){
return St.offset+St.length*X.getLength(St.v,0,xt)/St.curveLength}function Kt(St,xt){var Lt=St.offset;return xt<=Lt?0:xt>=Lt+St.length?1:X.getTimeAt(St.v,(xt-Lt)*
St.curveLength/St.length)}function ne(St,xt){nt&&!xt&&!St&&(St=it);for(var Lt=0,Mt=ft.length;Lt<Mt;Lt++){var Nt=ft[Lt];if(xt?St<Nt.next.offset:St<=Nt.next.offset)
return Nt}return ft[ft.length-1]}function Ht(St,xt,Lt){function Mt(wt){return new F(Math.cos(wt),Math.sin(wt))}if(xt.a>0&&xt.b>0){var Nt=2*Math.PI,Ct=[],Rt=new ie(
{insert:!1});(Lt||[]).forEach(function(wt){[wt.from.phi,wt.to.phi].forEach(function(It){Ct.push((It%Nt+Nt)%Nt)})}),Ct.sort(function(wt,It){return wt-It}),Ct.length||
Ct.push(0),Ct.push(Ct[0]+Nt),Rt.moveTo(Mt(Ct[0]));for(var oe=1,ve=Ct.length;oe<ve;oe++){var Ut=Ct[oe-1],lt=Ct[oe]-Ut,_t=Math.ceil(lt/(Math.PI/2)-1e-9),ut=lt/_t;
if(lt>r)for(var gt=1;gt<=_t;gt++)Rt.arcTo(Mt(Ut+(gt-.5)*ut),Mt(Ut+gt*ut))}Rt.closePath(r),y.push(Rt.transform(new Ot().translate(St).rotate(xt.angle*180/Math.PI).
scale(xt.a,xt.b)))}}function jt(St){var xt=Math.cos(St.angle),Lt=Math.sin(St.angle);return[new F(xt,Lt),new F(-Lt,xt)]}function Q(St,xt,Lt){var Mt=St.v,Nt=mt(Lt,
re(St,xt)),Ct=Nt.a,Rt=Nt.b,oe=Nt.da,ve=Nt.db,Ut=Nt.dAngle,lt={sides:null,strips:[]};if(Ct>0){for(var _t=X.getPoint(Mt,xt),ut=X.getTangent(Mt,xt),gt=new F(-ut.y,
ut.x),wt=X.getCurvature(Mt,xt),It=jt(Nt),Bt=ut.dot(It[0]),kt=ut.dot(It[1]),Qt=(Ut-wt)*kt,ue=(wt-Ut)*Bt,Tt=function(Se,Ae){return Bt*Rt*Se+kt*Ct*Ae+oe*Rt*Se*Se+Ct*
ve*Ae*Ae+Ut*(Ct*Ct-Rt*Rt)*Ae*Se},xe=function(Se,Ae){return-Bt*Rt*Ae+kt*Ct*Se+2*(Ct*ve-oe*Rt)*Ae*Se+Ut*(Ct*Ct-Rt*Rt)*(Se*Se-Ae*Ae)},ge=function(Se){return Tt(Math.
cos(Se),Math.sin(Se))},pe=function(Se){return xe(Math.cos(Se),Math.sin(Se))},Ge=function(Se){var Ae=Math.cos(Se),un=Math.sin(Se);return-Bt*Rt*Ae-kt*Ct*un+2*(Ct*
ve-oe*Rt)*(Ae*Ae-un*un)-4*Ut*(Ct*Ct-Rt*Rt)*un*Ae},Je=function(Se,Ae,un,Ln,hn,yn){var Sn=hn<0?1:-1;return st.findRoot(function(Kn){return Sn*Se(Kn)},function(Kn){
return Sn*Ae(Kn)},(yn*un-hn*Ln)/(yn-hn),un,Ln,32,i)},Te=s[0],Ke=Te.phi,qt=Tt(Te.cos,Te.sin),ye=xe(Te.cos,Te.sin),le=[],Ie=function(Se,Ae,un,Ln){var hn=Je(ge,pe,
Se,Ae,un,Ln),yn=Math.cos(hn),Sn=Math.sin(hn),Kn=(Qt*Rt+Bt*ve)*yn+(ue*Ct+kt*oe)*Sn+oe*ve+Nt.dda*Rt*yn*yn+Ct*Nt.ddb*Sn*Sn+(Nt.ddAngle*(Ct*Ct-Rt*Rt)+2*Ut*(Ct*oe-Rt*
ve))*Sn*yn,Li=pe(hn),Ni=Li?-Kn/Li:0,wi={phi:hn,point:_t.add(It[0].multiply(Ct*yn)).add(It[1].multiply(Rt*Sn)),derivative:It[0].multiply(Bt+oe*yn-(Ct*Ni+Ut*Rt)*Sn).
add(It[1].multiply(kt+ve*Sn+(Rt*Ni+Ut*Ct)*yn))};wi.distance=wi.point.subtract(_t).dot(gt),le.push(wi)},Oe=1,Be=s.length;Oe<Be;Oe++){var Te=s[Oe],je=Te.phi,De=Tt(
Te.cos,Te.sin),Ue=xe(Te.cos,Te.sin);if(qt*De<=0&&qt!==De)Ie(Ke,je,qt,De);else if(ye*Ue<0){var He=Je(pe,Ge,Ke,je,ye,Ue),sn=ge(He);sn*qt<0&&(Ie(Ke,He,qt,sn),Ie(He,
je,sn,De))}Ke=je,qt=De,ye=Ue}for(var gn=le.length,Oe=0;Oe<gn;Oe++){var dn=le[Oe],Pn=le[(Oe+1)%gn],He=dn.phi+((Pn.phi-dn.phi+2*Math.PI)%(2*Math.PI)||2*Math.PI)/2;
ge(He)>0&&lt.strips.push({from:dn,to:Pn,distance:It[0].multiply(Ct*Math.cos(He)).add(It[1].multiply(Rt*Math.sin(He))).dot(gt)})}lt.strips.sort(function(Se,Ae){return Ae.
distance-Se.distance}),gn>1&&(le.sort(function(Se,Ae){return Ae.distance-Se.distance}),lt.sides=[le[0],le[gn-1]])}return lt}function yt(St,xt,Lt){return Q(St,xt,
Lt).sides}function Et(St,xt,Lt,Mt){var Nt=St.v,Ct=t(mt(xt,re(St,Mt)).angle-mt(xt,re(St,Lt)).angle)+h(Nt,Lt,Mt),Rt=Math.max(16,Math.ceil(Ct*18/Math.PI)),oe=[[Lt,
Lt],[Mt,Mt]],ve={};function Ut(qt){return ve[qt]||(ve[qt]=Q(St,qt,xt).strips)}function lt(qt,ye,le){var Ie=Ut(qt)[ye];return Ie?Ie[le].point:X.getPoint(Nt,qt)}function _t(qt){
var ye=qt.to.point.subtract(qt.from.point),le=new F(-ye.y,ye.x);return[qt.from.derivative.dot(le),qt.to.derivative.dot(le)]}function ut(qt){var ye=qt[0]._point;
return qt.some(function(le){var Ie=le._point;return Ie.getDistance(ye)>c||Ie.add(le._handleIn).getDistance(ye)>c||Ie.add(le._handleOut).getDistance(ye)>c})}function gt(qt,ye){
if(qt.length!==ye.length)return!1;for(var le=0,Ie=qt.length;le<Ie;le++)for(var Oe=qt[le].from.phi,Be=0;Be<Ie;Be++)if(Be!==le&&wt(Oe,ye[Be].from.phi)<wt(Oe,ye[le].
from.phi))return!1;return!0}function wt(qt,ye){var le=Math.abs(qt-ye)%(2*Math.PI);return Math.min(le,2*Math.PI-le)}function It(qt,ye){return qt.every(function(le,Ie){
var Oe=ye[Ie];return wt(le.from.phi,Oe.from.phi)<.35&&wt(le.to.phi,Oe.to.phi)<.35})}for(var Bt=[],kt=0;kt<Rt;kt++)Bt.push(Lt+(Mt-Lt)*kt/Rt);Bt.push(Mt),d(Nt).concat(
C(Nt)).forEach(function(qt){qt>Lt&&qt<Mt&&Bt.push(qt)}),Bt.sort(function(qt,ye){return qt-ye});for(var kt=1,Qt=Lt,ue=Ut(Lt);kt<Bt.length;kt++){var Tt=Bt[kt],xe=Ut(
Tt);if(gt(xe,ue)&&!It(xe,ue)&&Tt-Qt>1e-8){Bt.splice(kt--,0,(Qt+Tt)/2);continue}for(;!gt(xe,ue);){for(var ge=Qt,pe=Tt,Ge=0;Ge<40;Ge++){var Je=(ge+pe)/2;gt(Ut(Je),
ue)?ge=Je:pe=Je}oe.push([ge,pe]),Ht(X.getPoint(Nt,ge),mt(xt,re(St,ge)),Ut(ge).concat(Ut(pe))),Qt=pe,ue=Ut(pe)}ue.forEach(function(ye,le){for(var Ie=_t(ye),Oe=_t(
xe[le]),Be=0;Be<2;Be++)if(Ie[Be]*Oe[Be]<0){var je=st.findSignChange(function(De){var Ue=Ut(De)[le];return Ue?_t(Ue)[Be]:0},Qt,Tt,Ie[Be],Oe[Be],1e-9);oe.push([je,
je])}}),Qt=Tt,ue=xe}oe.sort(function(qt,ye){return qt[0]-ye[0]});for(var kt=1,Te=oe.length;kt<Te;kt++){var Qt=oe[kt-1][1],Tt=oe[kt][0],Ke=Tt-Qt>r?Ut((Qt+Tt)/2):
[];Ke.forEach(function(Ie,Oe){var Be=_t(Ie),je=Wt(function(He){return lt(He,Oe,"from")},Qt,Tt),De=Wt(function(He){return lt(He,Oe,"to")},Qt,Tt);if(Be[0]*Be[1]<0&&
(ut(je)||ut(De))){var Ue=Wt(function(He){var sn=Ut(He)[Oe];if(!sn)return X.getPoint(Nt,He);var gn=_t(sn),dn=sn.from.point,Pn=e(gn[0]/(gn[0]-gn[1]),0,1);return dn.
add(sn.to.point.subtract(dn).multiply(Pn))},Qt,Tt);P(je,Ue,!0),P(De,Ue,!0)}else P(je,De,!0)})}}function Yt(St){var xt=St.offset,Lt=xt+St.length;St.curveLength=X.
getLength(St.v);for(var Mt=0,Nt=ft.length;Mt<Nt;Mt++){var Ct=ft[Mt],Rt=Math.max(Ct.entry.offset,xt),oe=Math.min(Ct.next.offset,Lt),ve=Kt(St,Rt),Ut=Kt(St,oe);oe>
Rt&&Ut>ve&&Et(St,Ct,ve,Ut)}}function Wt(St,xt,Lt){var Mt=8,Nt=[new bt(St(xt))];function Ct(Rt,oe,ve,Ut,lt){var _t=(oe-Rt)*1e-5,ut=Ut.subtract(ve),gt=St(Rt+_t).subtract(
ve),wt=Ut.subtract(St(oe-_t)),It=[],Bt=[],kt=0,Qt=0,ue;gt=(gt.isZero()?ut:gt).normalize(),wt=(wt.isZero()?ut:wt).normalize();for(var Tt=0,xe=ve;Tt<=Mt;Tt++){var ge=Tt<
Mt?St(Rt+(oe-Rt)*(Tt+1)/(Mt+1)):Ut,pe=ge.getDistance(xe);kt+=pe,pe>Qt&&(Qt=pe,ue=Tt),Tt<Mt&&(It.push(ge),Bt.push(kt)),xe=ge}for(var Tt=0;Tt<Mt;Tt++)Bt[Tt]=kt?Bt[Tt]/
kt:0;for(var Ge=ut.getLength(),Je,Te,Ke,qt,ye=0;ye<4;ye++){for(var le=0,Ie=0,Oe=0,Be=0,je=0,Tt=0;Tt<Mt;Tt++){var De=Bt[Tt],Ue=1-De,He=gt.multiply(3*Ue*Ue*De),sn=wt.
multiply(-3*Ue*De*De),gn=It[Tt].subtract(ve.multiply(Ue*Ue*(Ue+3*De))).subtract(Ut.multiply(De*De*(De+3*Ue)));le+=He.dot(He),Ie+=He.dot(sn),Oe+=sn.dot(sn),Be+=He.
dot(gn),je+=sn.dot(gn)}var dn=le*Oe-Ie*Ie,Pn=dn?(Be*Oe-je*Ie)/dn:0,Se=dn?(le*je-Ie*Be)/dn:0;Pn>i&&Se>i&&Pn<2*kt&&Se<2*kt||(Pn=Se=Ge/3),Je=gt.multiply(Pn),Te=wt.
multiply(-Se),Ke=[ve.x,ve.y,ve.x+Je.x,ve.y+Je.y,Ut.x+Te.x,Ut.y+Te.y,Ut.x,Ut.y],qt=0;for(var Tt=0;Tt<Mt;Tt++){var Ae=X.getNearestTime(Ke,It[Tt]);qt=Math.max(qt,It[Tt].
getDistance(X.getPoint(Ke,Ae))),Bt[Tt]=Ae}if(qt<=c)break}for(var Tt=0;Tt<=Mt;Tt++){var ge=St(Rt+(oe-Rt)*(Tt+.5)/(Mt+1));qt=Math.max(qt,ge.getDistance(X.getPoint(
Ke,X.getNearestTime(Ke,ge))))}if(Qt>Math.max(kt/2,c)){var un=ue?It[ue-1]:ve,Ln=ue<Mt?It[ue]:Ut,ge=X.getPoint(Ke,((ue?Bt[ue-1]:0)+(ue<Mt?Bt[ue]:1))/2);qt=Math.max(
qt,ke.getDistance(un.x,un.y,Ln.x,Ln.y,ge.x,ge.y))}if(qt>c&&lt<12){var hn=(Rt+oe)/2,ge=St(hn);Ct(Rt,hn,ve,ge,lt+1),Ct(hn,oe,ge,Ut,lt+1)}else Nt[Nt.length-1].setHandleOut(
Je),Nt.push(new bt(Ut,Te))}return Ct(xt,Lt,Nt[0]._point,St(Lt),0),Nt}function Zt(St,xt){var Lt=xt.point,Mt=St.last,Nt=xt.first,Ct=Nt.offset,Rt=St.end,oe=xt.start,
ve=Rt.cross(oe),Ut=ne(Ct,!0),lt=mt(Ut,Ct);if(!st.isZero(ve)||Rt.dot(oe)<0)if(v==="round")Ht(Lt,lt,Q(Mt,1,ne(Ct,!1)).strips.concat(Q(Nt,0,Ut).strips));else{var _t=ne(
Ct,!1),ut=ve>0?1:0,gt=yt(Mt,1,_t),wt=yt(Nt,0,Ut);if(gt&&wt){var It=Math.sqrt(c/_),Bt=function(pe,Ge,Je){var Te=jt(Ge),Ke=Math.cos(pe.phi),qt=Math.sin(pe.phi),ye=Te[0].
multiply(-Ge.a*qt).add(Te[1].multiply(Ge.b*Ke)).dot(pe.derivative),le=pe.phi+It*(ye>0?Je:-Je);return pe.point.add(Te[0].multiply(Ge.a*(Math.cos(le)-Ke))).add(Te[1].
multiply(Ge.b*(Math.sin(le)-qt)))},kt=gt[ut].point,Qt=wt[ut].point,ue=gt[ut].derivative.normalize(),Tt=wt[ut].derivative.normalize(),xe=[gt[1-ut].point,Bt(gt[ut],
mt(_t,Mt.offset+Mt.length),-1),kt];if(v==="miter"){var ge=ke.intersect(kt.x,kt.y,ue.x,ue.y,Qt.x,Qt.y,Tt.x,Tt.y,!0,!0);ge&&ge.getDistance(Lt)<=N*lt.a&&xe.push(ge)}
H(xe.concat(Qt,Bt(wt[ut],lt,1),wt[1-ut].point))}}}function de(St,xt,Lt){var Mt=St.offset+(xt?St.length:0),Nt=ne(Mt,!xt),Ct=mt(Nt,Mt);if(S==="round")Ht(X.getPoint(
St.v,xt),Ct,Q(St,xt,Nt).strips);else if(S==="square"){var Rt=yt(St,xt,Nt);if(Rt){var oe=jt(Ct),ve=new F(Ct.a*Lt.dot(oe[0]),Ct.b*Lt.dot(oe[1])).getLength(),Ut=Lt.
multiply(ve),lt=Rt[0].point,_t=Rt[1].point;H([lt,lt.add(Ut),_t.add(Ut),_t])}}}if(it){for(var te=1,Me=K.length;te<Me;te++)K[te].offset>K[te-1].offset&&ft.push({entry:K[te-
1],next:K[te]});for(var te=0,ae=0,Me=at.length;te<Me;te++){var Gt=at[te],At=Gt.getLength();if(Gt.hasLength(r)){var Re=L(Gt.getValues(),c/4),nn=X.getReversals(Re,
c),$e=[];if(nn.length){for(var wn=[new F(Re[0],Re[1])],Xt=0,_e=nn.length;Xt<_e;Xt++)wn.push(X.getPoint(Re,nn[Xt]));wn.push(new F(Re[6],Re[7]));for(var Xt=1,qe=ae,
_e=wn.length;Xt<_e;Xt++){var we=wn[Xt-1],Ze=wn[Xt],Ne=Ze.subtract(we).divide(3),ln=we.getDistance(Ze);$e.push({v:[we.x,we.y,we.x+Ne.x,we.y+Ne.y,Ze.x-Ne.x,Ze.y-Ne.
y,Ze.x,Ze.y],offset:qe,length:ln}),qe+=ln}}else $e.push({v:B(Re,c/4),offset:ae,length:At});$e.forEach(Yt);for(var Xt=1,_e=$e.length;Xt<_e;Xt++){var Xe=$e[Xt],qe=Xe.
offset,Cn=ne(qe);Ht(new F(Xe.v[0],Xe.v[1]),mt(Cn,qe),Q($e[Xt-1],1,Cn).strips.concat(Q(Xe,0,Cn).strips))}pt.push.apply(pt,$e);var fn=$e[0],cn=$e[$e.length-1];ot.
push({point:Gt._segment1._point,first:fn,last:cn,start:X.getTangent(fn.v,0),end:X.getTangent(cn.v,1)})}ae+=At}for(var te=0,Me=K.length;te<Me;te++){var ae=K[te].
offset,On=te>0&&K[te-1].offset===ae||te<Me-1&&K[te+1].offset===ae;if(!On&&(nt||ae>0)&&ae<it){var Dt=Pt(ae,!0),An=Pt(ae,!1),zn=Math.max(Dt.a,Dt.b),Qe=zn*(Math.abs(
Dt.da-An.da)+Math.abs(Dt.db-An.db)+zn*Math.abs(Dt.dAngle-An.dAngle));if(Qe>r){for(var Xt=0;pt[Xt].offset+pt[Xt].length<=ae;Xt++);var Xe=pt[Xt],rn=Kt(Xe,ae),Rn=rn?
Xe:pt[Xt-1]||pt[pt.length-1];Ht(X.getPoint(Xe.v,rn),Dt,Q(Rn,rn||1,ne(ae,!1)).strips.concat(Q(Xe,rn,ne(ae,!0)).strips))}}}for(var te=1,Me=ot.length;te<=Me;te++)(te<
Me||nt)&&Zt(ot[te-1],ot[te%Me]);if(!nt&&ot.length){var fn=ot[0],cn=ot[ot.length-1];de(fn.first,0,fn.start.negate()),de(cn.last,1,cn.end)}}else{var se=J._segments;
if(se.length&&!nt&&S!=="butt"){var Vt=se[0]._point,Dt=Pt(0,!0),$t=jt(Dt);if(S==="round")Ht(Vt,Dt);else{var he=$t[0].multiply(Dt.a),Ce=$t[1].multiply(Dt.b);H([Vt.
subtract(he).subtract(Ce),Vt.add(he).subtract(Ce),Vt.add(he).add(Ce),Vt.subtract(he).add(Ce)])}}}}for(var G=0,Y=I.length;G<Y;G++){var et=I[G];et._strokeProfile?
Z(et):q(et)}return y.length?y.length>1?y[0].unite(y.slice(1)):y[0]:new ie({insert:!1})}function l(I,_,v,S){var N=t(_),c=u([I],N,v,"butt",S),y=I.getFirstSegment(),
P=I.getLastSegment(),k=[[y._point,I.getFirstCurve().getNormalAtTime(0)],[P._point,I.getLastCurve().getNormalAtTime(1)]],V=N/1e4,R=[];function H(it){if(!it.hasHandles())
for(var at=0;at<2;at++){var ft=k[at][0],ot=k[at][1],pt=it._segment1._point.subtract(ft),Pt=it._segment2._point.subtract(ft);if(t(pt.cross(ot))<V&&t(Pt.cross(ot))<
V)return!0}return!1}function x(it){var at=it.getPointAtTime(.5),ft=I.getNearestLocation(at);return!H(it)&&at.subtract(ft.getPoint()).dot(ft.getNormal())*_>0}function z(it){
for(var at=[new bt(it[0]._segment1._point,null,it[0]._segment1._handleOut)],ft=0,ot=it.length;ft<ot;ft++){var pt=it[ft]._segment2;at.push(new bt(pt._point,pt._handleIn,
ft<ot-1?pt._handleOut:null))}var Pt=new ie({segments:at,insert:!1});I.getNearestLocation(Pt.getFirstSegment()._point).getOffset()>I.getNearestLocation(Pt.getLastSegment().
_point).getOffset()&&Pt.reverse(),R.push(Pt)}for(var D=c._children||[c],q=0,Z=D.length;q<Z;q++){for(var G=D[q].getCurves(),Y=G.length,et=[],J=-1,K=0;K<Y;K++)et.
push(x(G[K])),et[K]||(J=K);if(Y&&J===-1)R.push(D[q].clone({insert:!1}));else for(var j=[],K=1;K<=Y;K++){var nt=(J+K)%Y;et[nt]?j.push(G[nt]):j.length&&(z(j),j=[])}}
return R}function h(I,_,v){for(var S=[_].concat(C(I).filter(function(P){return P>_&&P<v}),v),N=0,c=1,y=S.length;c<y;c++)N+=t(X.getTangent(I,S[c-1]).getDirectedAngle(
X.getTangent(I,S[c])));return N*Math.PI/180}function f(I,_){var v=d(I).concat(C(I),0,1).sort(function(H,x){return H-x}),S=[];function N(H){var x=X.getCurvature(
I,H)*_;return 1-x*x}for(var c=1,y=v.length;c<y;c++){var P=v[c-1],k=v[c],V=N(P),R=N(k);V*R<0&&S.push(st.findSignChange(N,P,k,V,R,i))}return S}function g(I,_){var v=I[0],
S=I[1],N=3*(I[2]-v),c=3*(I[3]-S),y=3*(I[4]-I[2])-N,P=3*(I[5]-I[3])-c,k=I[6]-v-N-y,V=I[7]-S-c-P,R=(3*k*_+2*y)*_+N,H=(3*V*_+2*P)*_+c,x=6*k*_+2*y,z=6*V*_+2*P,D=R*z-
H*x,q=R*R+H*H,Z=3*(R*x+H*z)*D-q*(R*6*V-H*6*k),G=new F(-H,R);return{point:X.getPoint(I,_).add(G.multiply(q/D)),derivative:G.multiply(Z/(D*D)),speed:Z,radius:q*Math.
sqrt(q)/D}}function d(I){var _=32,v=[];function S(V){return g(I,V).speed}for(var N=1,c=S(0);N<=_;N++){var y=(N-1)/_,P=N/_,k=S(P);c*k<0&&v.push(st.findSignChange(
S,y,P,c,k,i)),c=k}return v}function p(I,_,v){var S=B(I,v/4),N=d(S).concat(1),c=0,y=k(0),P=[new bt(y.point)];function k(z){var D=g(S,z),q=_>0?-D.radius:D.radius;
if(!(q>=0&&q<t(_)-v)){var Z=X.getWeightedTangent(S,z);D={point:X.getPoint(S,z).add(X.getNormal(S,z).multiply(_)),derivative:Z.multiply(1+_*X.getCurvature(S,z))}}
return D}function V(z,D,q,Z,G){var Y=(z+q)/2,et=k(Y),J=D.derivative.multiply((q-z)/3),K=Z.derivative.multiply((z-q)/3),j=D.point.add(Z.point).multiply(.5).add(J.
add(K).multiply(3/8));G<8&&j.getDistance(et.point)>v/10?(V(z,D,Y,et,G+1),V(Y,et,q,Z,G+1)):(P[P.length-1].setHandleOut(J),P.push(new bt(Z.point,K)))}for(var R=0,
H=N.length;R<H;R++){var x=k(N[R]);V(c,y,N[R],x,0),c=N[R],y=x}return P}function m(I,_,v){return X.isStraight(I)?[new bt(new F(I[0],I[1]).add(X.getNormal(I,0).multiply(
_))),new bt(new F(I[6],I[7]).add(X.getNormal(I,1).multiply(_)))]:b(I,-_,v)}function b(I,_,v){for(var S=B(I,v/4),N=new F(S[0],S[1]),c=new F(S[2],S[3]),y=new F(S[4],
S[5]),P=new F(S[6],S[7]),k=c.subtract(N).multiply(3),V=y.subtract(c).multiply(3),R=P.subtract(y).multiply(3),H=V.cross(k),x=R.cross(k),z=R.cross(V),D=2*_*H,q=2*
_*(x-2*H),Z=2*_*(z-x+H),G=X.getTangent(S,0),Y=X.getTangent(S,1),et=[new bt(N.add(it(G,_)))],J=8,K=[],j=0;j<J;j++){var nt=(j+1)/(J+1);K.push(3*(1-nt)*(1-nt)*nt)}
function it(Q,yt){return new F(-Q.y,Q.x).multiply(yt)}function at(Q){return X.getPoint(S,Q)}function ft(Q){var yt=1-Q,Et=yt*yt,Yt=2*Q*yt,Wt=Q*Q;return new F(Et*
k.x+Yt*V.x+Wt*R.x,Et*k.y+Yt*V.y+Wt*R.y)}function ot(Q){var yt=ft(Q).dot(ft(Q));return((Z*Q+q)*Q+D)/(yt*Math.sqrt(yt))+1}function pt(Q,yt){var Et=Math.max(Q.getLength(),
i);return yt/(Et*Et*Et)+1}function Pt(Q,yt,Et){var Yt=(Q.t1-Q.t0)/3,Wt=at(Q.t0).add(it(Q.utan0,_)),Zt=at(Q.t1).add(it(Q.utan1,_)),de=Yt*ft(Q.t0).getLength()+yt*
_,se=Yt*ft(Q.t1).getLength()-Et*_;return[Wt,de*Q.cusp0>0?Wt.add(Q.utan0.multiply(de)):Wt,se*Q.cusp1>0?Zt.subtract(Q.utan1.multiply(se)):Zt,Zt]}function mt(Q,yt,Et){
for(var Yt=0,Wt=[],Zt=[],de=yt[0].x,se=yt[0].y,Vt=yt[1].x,Dt=yt[1].y,$t=yt[2].x,he=yt[2].y,Ce=yt[3].x,te=yt[3].y,Me=Q.cusp0<0?-1:1,ae=0;ae<J;ae++){var Gt=(ae+1)/
(J+1),At=1-Gt,Re=At*At*At,nn=3*At*At*Gt,$e=3*At*Gt*Gt,wn=Gt*Gt*Gt,Xt=Re*de+nn*Vt+$e*$t+wn*Ce,_e=Re*se+nn*Dt+$e*he+wn*te,qe=(Vt-de)*At*At+($t-Vt)*2*At*Gt+(Ce-$t)*
Gt*Gt,we=(Dt-se)*At*At+(he-Dt)*2*At*Gt+(te-he)*Gt*Gt,Ze=Et[ae],Ne=at(Ze),ln=ft(Ze);Ze+=(qe*(Xt-Ne.x)+we*(_e-Ne.y))/(qe*ln.x+we*ln.y),Ze=Et[ae]=e(Ze,Q.t0,Q.t1),Ne=
at(Ze);var Xe=Math.sqrt(qe*qe+we*we),Cn=-we/Xe*Me,fn=qe/Xe*Me,cn=Xt-Ne.x-Cn*_,On=_e-Ne.y-fn*_,An=cn*cn+On*On;Wt.push(new F(Cn,fn)),Zt.push(new F(cn,On)),Yt=Math.
max(Yt,isFinite(An)?An:1e12)}return{squared:Yt,normals:Wt,vectors:Zt}}function re(Q,yt,Et,Yt){for(var Wt=.001,Zt=0,de=0,se=0,Vt=0,Dt=0,$t=0;$t<J;$t++){var he=Yt.
normals[$t],Ce=Yt.vectors[$t],te=Ce.dot(he),Me=Ce.cross(he),ae=K[$t]*Q.utan0.dot(he),Gt=K[$t]*Q.utan0.cross(he),At=K[J-1-$t]*Q.utan1.dot(he),Re=K[J-1-$t]*Q.utan1.
cross(he);Zt+=ae*ae+Wt*Gt*Gt,de+=ae*At+Wt*Gt*Re,se+=ae*te+Wt*Gt*Me,Vt+=At*At+Wt*Re*Re,Dt+=At*te+Wt*Re*Me}var nn=1/(_*(Zt*Vt-de*de));return[yt-nn*(se*Vt-de*Dt),Et-
nn*(Zt*Dt-se*de)]}function Kt(Q,yt,Et,Yt,Wt){var Zt=Yt.cross(k),de=Yt.cross(V),se=Yt.cross(R),Vt=[],Dt=st.solveQuadratic(se-2*de+Zt,2*(de-Zt),Zt,Vt,yt,Et),$t=Vt[0];
if(Dt!==1){if(!Wt)return null;$t=ft(yt).getLength()>ft(Et).getLength()?Et:yt}var he=ft($t);return{t:$t,utan:Dt===1&&he.dot(he)>=i?he.normalize():Yt.dot(Yt)>=i?Yt.
normalize():it(Q,1)}}function ne(Q){var yt=(Q.t0+Q.t1)/2,Et=ft(yt),Yt=t(Q.utan0.cross(Et)),Wt=t(Q.utan1.cross(Et));if(Yt>.1*Wt&&Wt>.1*Yt)return{t:yt,utan:Et.normalize()};
var Zt=at(Q.t1).subtract(at(Q.t0));if(Zt.cross(Q.utan0)*Zt.cross(Q.utan1)<0){var de=Kt(Q.utan0,Q.t0,Q.t1,Q.utan0.add(Q.utan1),!1);if(de)return de}for(var se=[Q.
utan0],Vt=[Q.t0],Dt=C(S),$t=0;$t<Dt.length;$t++){var he=Dt[$t];he>Q.t0&&he<Q.t1&&(se.push(ft(he)),Vt.push(he))}se.push(Q.utan1),Vt.push(Q.t1);for(var Ce=[],te=0,
$t=0;$t<se.length-1;$t++){var Me=Math.atan2(se[$t].cross(se[$t+1]),se[$t].dot(se[$t+1]));te+=t(Me),Ce.push(Me)}for(var ae=te/2,Gt=0;t(Ce[Gt])<ae;)ae-=t(Ce[Gt]),
Gt++;var At=se[Gt],Re=Ce[Gt]<0?-ae:ae,nn=At.rotate(Re*180/Math.PI);return Kt(Gt?At.normalize():Q.utan0,Vt[Gt],Vt[Gt+1],nn,!0)}function Ht(Q,yt,Et,Yt,Wt){jt({t0:Q.
t0,t1:yt,utan0:Q.utan0,utan1:Et,cusp0:Q.cusp0,cusp1:Yt,depth:Q.depth+1}),jt({t0:yt,t1:Q.t1,utan0:Et,utan1:Q.utan1,cusp0:Wt,cusp1:Q.cusp1,depth:Q.depth+1})}function jt(Q){
if(Q.cusp0*Q.cusp1<0){var yt=st.findSignChange(ot,Q.t0,Q.t1,Q.cusp0,Q.cusp1,i);Ht(Q,yt,ft(yt).normalize(),Q.cusp0<0?-i:i,Q.cusp1<0?-i:i);return}for(var Et=Math.
atan2(Q.utan1.cross(Q.utan0),Q.utan1.dot(Q.utan0)),Yt=2/3/(1+Math.cos(Et/2))*2*Math.sin(Et/2),Wt=-Yt,Zt=(Q.t1-Q.t0)/(J+1),de=[],se=0;se<J;se++)de.push(Q.t0+(se+
1)*Zt);for(var Vt=Pt(Q,Yt,Wt),Dt=mt(Q,Vt,de),$t=v*v,se=0;se<2&&Dt.squared>$t;se++){var he=re(Q,Yt,Wt,Dt),Ce=Pt(Q,he[0],he[1]),te=mt(Q,Ce,de);if(te.squared>=Dt.squared)
break;Yt=he[0],Wt=he[1],Vt=Ce,Dt=te}var Me=Vt[1].getDistance(Vt[0])<v&&Vt[2].getDistance(Vt[0])<v&&Vt[3].getDistance(Vt[0])<v;if(Q.depth<8&&Dt.squared>$t&&!Me){
var ae=ne(Q),Gt=ot(ae.t);Ht(Q,ae.t,ae.utan,Gt,Gt)}else{var At=et[et.length-1];At.setHandleOut(Vt[1].subtract(Vt[0])),et.push(new bt(Vt[3],Vt[2].subtract(Vt[3])))}}
return jt({t0:0,t1:1,utan0:G,utan1:Y,cusp0:pt(k,D),cusp1:pt(R,D+q+Z),depth:0}),et}function C(I){var _=new F(I[0],I[1]),v=new F(I[2],I[3]),S=new F(I[4],I[5]),N=new F(
I[6],I[7]),c=v.subtract(_),y=S.subtract(v).subtract(c),P=N.subtract(_).subtract(S.subtract(v).multiply(3)),k=[],V=st.solveQuadratic(y.cross(P),c.cross(P),c.cross(
y),k,0,1);return V>0?k.slice(0,V):[]}function L(I,_){var v=new F(I[0],I[1]),S=new F(I[2],I[3]),N=new F(I[4],I[5]),c=new F(I[6],I[7]),y=S.subtract(v),P=N.subtract(
c);return y.getLength()<_&&(y.isZero()?v.getDistance(N)>=_?S=v.add(N.subtract(v).normalize(_)):(S=v.add(c.subtract(v).divide(3)),N=c.add(v.subtract(c).divide(3))):
S=v.add(y.normalize(_))),P.getLength()<_&&(P.isZero()?c.getDistance(S)>=_?N=c.add(S.subtract(c).normalize(_)):(S=v.add(c.subtract(v).divide(3)),N=c.add(v.subtract(
c).divide(3))):N=c.add(P.normalize(_))),[v.x,v.y,S.x,S.y,N.x,N.y,c.x,c.y]}function B(I,_){var v=new F(I[0],I[1]),S=new F(I[2],I[3]),N=new F(I[4],I[5]),c=new F(I[6],
I[7]),y=S.subtract(v),P=N.subtract(v),k=c.subtract(v),V=N.subtract(S),R=c.subtract(N),H=y.cross(P),x=V.cross(R),z=y.cross(k),D=P.cross(k);if(H*x>0&&H*z<0&&H*D<0){
var q=y.multiply(3),Z=V.multiply(3),G=R.multiply(3),Y=X.getNearestTime([q.x,q.y,q.x+(Z.x-q.x)*2/3,q.y+(Z.y-q.y)*2/3,G.x+(Z.x-G.x)*2/3,G.y+(Z.y-G.y)*2/3,G.x,G.y],
new F(0,0)),et=1-Y,J=q.multiply(et*et).add(Z.multiply(2*Y*et)).add(G.multiply(Y*Y)),K=Z.subtract(q).multiply(2*et).add(G.subtract(Z).multiply(2*Y)),j=J.cross(K),
nt=J.dot(J);if(nt*nt*nt<=j*_*j*_){var it=3*H+D-2*z,at=-3*H+z,ft=at*at-4*it*H,ot=y.getLength(),pt=R.getLength();ft>0?(ot>2*_&&(S=S.subtract(y.multiply(_/ot))),pt>
2*_&&(N=N.add(R.multiply(_/pt)))):(S=S.add(y.multiply(_/ot)),N=N.subtract(R.multiply(_/pt)))}}return[v.x,v.y,S.x,S.y,N.x,N.y,c.x,c.y]}function T(I){return I.clone(
{insert:!1}).transform(null,!0,!0).reduce()}function E(I,_,v){var S=_.length,N=_.some(function(R){return R>0}),c=[];function y(R){return _[(R%S+S)%S]}function P(R){
var H=R.getCurves(),x=R.getLength(),z=R._strokeProfile&&R._takeStrokeProfile(),D=0,q=0,Z=-v,G=0;function Y(K){for(var j=H[D];D<H.length-1&&q+j.getLength()<K;)q+=
j.getLength(),j=H[++D];return{index:D,time:X.getTimeAt(j.getValues(),Math.min(K-q,j.getLength()))||0}}function et(K,j){for(var nt=Y(K),it=Y(j),at=[],ft=nt.index;ft<=
it.index;ft++){var ot=X.getPart(H[ft].getValues(),ft===nt.index?nt.time:0,ft===it.index?it.time:1);at.length?at[at.length-1].setHandleOut(ot[2]-ot[0],ot[3]-ot[1]):
at.push(new bt(new F(ot[0],ot[1]),null,new F(ot[2]-ot[0],ot[3]-ot[1]))),at.push(new bt(new F(ot[6],ot[7]),new F(ot[4]-ot[6],ot[5]-ot[7])))}var pt=new ie({segments:at,
insert:!1});z&&pt._setStrokeProfilePart(z,K,j),c.push(pt)}for(;Z>0;)Z-=y(--G)+y(--G);for(;Z<x;){var J=Z+y(G++);Math.min(J,x)-Math.max(Z,0)>1e-7&&et(Math.max(Z,0),
Math.min(J,x)),Z=J+y(G++)}}for(var k=0,V=I.length;k<V;k++)N?P(I[k]):c.push(I[k]);return c}function M(I,_,v){return w.pick(v&&v.insert,ce.settings.insertItems)&&
_.insertAbove(I),_.copyAttributes(I,!0),_}return{offset:function(I,_){var v=_&&_.join||"miter",S=_&&_.miterLimit||10,N=T(this),c=N._children||[N],y;if(!I)y=N;else if(this.
_children||this._closed){var P=u(c,t(I),v,"butt",S);y=N[I>0?"unite":"subtract"](P,{insert:!1})}else y=new pn({children:N.isEmpty()?[]:l(N,I,v,S),insert:!1}).reduce();
return M(this,y,_)},outline:function(I){I=I||{};var _;if(!this._children&&this._matrix.isIdentity()&&I.width===A&&!I.join&&!I.cap&&!I.miterLimit)_=this._getStrokeOutline().
clone({insert:!1});else{var v=T(this);_=u(E(v._children||[v],this.getDashArray(),this.getDashOffset()),w.pick(I.width,this.getStrokeWidth())/2,I.join||this.getStrokeJoin(),
I.cap||this.getStrokeCap(),I.miterLimit||this.getMiterLimit()).reduce()}return _=M(this,_,I),_.setFillColor(this.getStrokeColor()),_.setStrokeColor(null),_},dash:function(I){
I=I||{};var _=T(this),v=new Fe({children:E(_._children||[_],w.pick(I.dashArray,this.getDashArray()),w.pick(I.dashOffset,this.getDashOffset())),insert:!1});return v=
M(this,v,I),v.setDashArray([]),v},_getStrokeOutline:function(){return this._strokeOutline||(this._strokeOutline=u(E([this.clone({insert:!1}).reduce()],this.getDashArray(),
this.getDashOffset()),this.getStrokeWidth()/2,this.getStrokeJoin(),this.getStrokeCap(),this.getMiterLimit()).reduce())}}});var Ai=w.extend({_class:"PathFlattene\
r",initialize:function(t,e,n,i,r){var s=[],a=[],o=0,u=1/(n||32),l=t._segments,h=l[0],f;function g(b,C){var L=X.getValues(b,C,r);s.push(L),d(L,b._index,0,1)}function d(b,C,L,B){
if(B-L>u&&!(i&&X.isStraight(b))&&!X.isFlatEnough(b,e||.25)){var T=X.subdivide(b,.5),E=(L+B)/2;d(T[0],C,L,E),d(T[1],C,E,B)}else{var M=b[6]-b[0],I=b[7]-b[1],_=Math.
sqrt(M*M+I*I);_>0&&(o+=_,a.push({offset:o,curve:b,index:C,time:B,isStraight:X.isStraight(b)}))}}for(var p=1,m=l.length;p<m;p++)f=l[p],g(h,f),h=f;t._closed&&g(f||
h,l[0]),this.curves=s,this.parts=a,this.length=o,this.index=0},_get:function(t){for(var e=this.parts,n=e.length,i,r,s=this.index;r=s,!(!s||e[--s].offset<t););for(;r<
n;r++){var a=e[r];if(a.offset>=t){this.index=r;var o=e[r-1],u=o&&o.index===a.index?o.time:0,l=o?o.offset:0,h=(t-l)/(a.offset-l);if(a.isStraight){var f=a.curve;h=
X.getTimeOf(f,new F(f[0]+(f[6]-f[0])*h,f[1]+(f[7]-f[1])*h))}return{index:a.index,time:u+(a.time-u)*h}}}return{index:e[n-1].index,time:1}}},w.each(X._evaluateMethods,
function(t){this[t+"At"]=function(e){var n=this._get(e);return X[t](this.curves[n.index],n.time)}},{})),rr=w.extend({initialize:function(t,e){for(var n=this.points=
[],i=0,r,s=t.length;i<s;i++){var a=t[i].point;(!r||!r.equals(a))&&n.push(r=a.clone())}e&&(n.unshift(n[n.length-1]),n.push(n[1])),this.closed=e},fit:function(t,e,n){
var i=this.points,r=i.length,s=null;return r>0&&(s=[new bt(i[0])],r>1&&(this.fitCubic(s,t,0,r-1,e||i[1].subtract(i[0]),n||i[r-2].subtract(i[r-1])),this.closed&&
(s.shift(),s.pop()))),s},fitCubic:function(t,e,n,i,r,s){var a=this.points;if(i-n===1){var o=a[n],u=a[i],l=o.getDistance(u)/3;this.addCurve(t,[o,o.add(r.normalize(
l)),u.add(s.normalize(l)),u]);return}for(var h=this.chordLengthParameterize(n,i),f=Math.max(e,e*e),g,d=!0,p=0;p<=4;p++){var m=this.generateBezier(n,i,h,r,s),b=this.
findMaxError(n,i,m,h);if(b.error<e&&d){this.addCurve(t,m);return}if(g=b.index,b.error>=f)break;d=this.reparameterize(n,i,h,m),f=b.error}var C=a[g-1].subtract(a[g+
1]);this.fitCubic(t,e,n,g,r,C),this.fitCubic(t,e,g,i,C.negate(),s)},addCurve:function(t,e){var n=t[t.length-1];n.setHandleOut(e[1].subtract(e[0])),t.push(new bt(
e[3],e[2].subtract(e[3])))},generateBezier:function(t,e,n,i,r){for(var s=1e-12,a=Math.abs,o=this.points,u=o[t],l=o[e],h=[[0,0],[0,0]],f=[0,0],g=0,d=e-t+1;g<d;g++){
var p=n[g],m=1-p,b=3*p*m,C=m*m*m,L=b*m,B=b*p,T=p*p*p,E=i.normalize(L),M=r.normalize(B),I=o[t+g].subtract(u.multiply(C+L)).subtract(l.multiply(B+T));h[0][0]+=E.dot(
E),h[0][1]+=E.dot(M),h[1][0]=h[0][1],h[1][1]+=M.dot(M),f[0]+=E.dot(I),f[1]+=M.dot(I)}var _=h[0][0]*h[1][1]-h[1][0]*h[0][1],v,S;if(a(_)>s){var N=h[0][0]*f[1]-h[1][0]*
f[0],c=f[0]*h[1][1]-f[1]*h[0][1];v=c/_,S=N/_}else{var y=h[0][0]+h[0][1],P=h[1][0]+h[1][1];v=S=a(y)>s?f[0]/y:a(P)>s?f[1]/P:0}var k=l.getDistance(u),V=s*k,R,H;if(v<
V||S<V)v=S=k/3;else{var x=l.subtract(u);R=i.normalize(v),H=r.normalize(S),R.dot(x)-H.dot(x)>k*k&&(v=S=k/3,R=H=null)}return[u,u.add(R||i.normalize(v)),l.add(H||r.
normalize(S)),l]},reparameterize:function(t,e,n,i){for(var r=t;r<=e;r++)n[r-t]=this.findRoot(i,this.points[r],n[r-t]);for(var r=1,s=n.length;r<s;r++)if(n[r]<=n[r-
1])return!1;return!0},findRoot:function(t,e,n){for(var i=[],r=[],s=0;s<=2;s++)i[s]=t[s+1].subtract(t[s]).multiply(3);for(var s=0;s<=1;s++)r[s]=i[s+1].subtract(i[s]).
multiply(2);var a=this.evaluate(3,t,n),o=this.evaluate(2,i,n),u=this.evaluate(1,r,n),l=a.subtract(e),h=o.dot(o)+l.dot(u);return st.isMachineZero(h)?n:n-l.dot(o)/
h},evaluate:function(t,e,n){for(var i=e.slice(),r=1;r<=t;r++)for(var s=0;s<=t-r;s++)i[s]=i[s].multiply(1-n).add(i[s+1].multiply(n));return i[0]},chordLengthParameterize:function(t,e){
for(var n=[0],i=t+1;i<=e;i++)n[i-t]=n[i-t-1]+this.points[i].getDistance(this.points[i-1]);for(var i=1,r=e-t;i<=r;i++)n[i]/=n[r];return n},findMaxError:function(t,e,n,i){
for(var r=Math.floor((e-t+1)/2),s=0,a=t+1;a<e;a++){var o=this.evaluate(3,n,i[a-t]),u=o.subtract(this.points[a]),l=u.x*u.x+u.y*u.y;l>=s&&(s=l,r=a)}return{error:s,
index:r}}}),xn=Jt.extend({_class:"TextItem",_applyMatrix:!1,_canApplyMatrix:!1,_serializeFields:{content:null,orientation:"horizontal"},_prioritize:["applyMatri\
x","content","runs"],_orientation:"horizontal",_boundsOptions:{handle:!1},initialize:function(e){this._story=new jn([this]);var n=e&&w.isPlainObject(e)&&e.x===A&&
e.y===A;this._initialize(n&&e,!n&&F.read(arguments))},_serialize:function t(e,n){var i=t.base.call(this,e,n),r=i[1],s=this._story,a=s._content,o=s._getRuns(),u=s.
_paragraphs,l=s._paragraphKeys,h=s._itemKeys;function f(g,d,p){var m=d[p];m!==A&&!w.equals(m,d._defaults[p])&&(g[p]=w.serialize(m,e,!1,n))}return o.length>1&&(r.
runs=o.map(function(g){var d=g.style,p=d._values,m={content:a.slice(g.start,g.end)};for(var b in d._defaults)b in p&&!(b in l||b in h)&&f(m,d,b);return m}),delete r.
content),u.some(function(g){return!g.equals(u[0])})&&(r.paragraphs=u.map(function(g){var d={};for(var p in l)f(d,g,p);return d})),i},_equals:function(t){var e=this.
_story,n=t._story,i=e._getRuns(),r=n._getRuns(),s=e._paragraphs,a=n._paragraphs;return e._content===n._content&&i.length===r.length&&i.every(function(o,u){var l=r[u];
return o.end===l.end&&o.style.equals(l.style)})&&s.length===a.length&&s.every(function(o,u){return o.equals(a[u])})},_changed:function t(e){if(t.base.call(this,
e),e&136){this._layout=this._fontMetrics=null;var n=this.getNextTextItem();n&&n._changed(9)}},copyContent:function t(e){t.base.call(this,e),this._story=e._story.
_clone([this]),this._orientation=e._orientation,this._changed(521)},_getStyles:function(t,e){var n=this._story;return e in n._itemKeys?null:e in n._paragraphKeys?
n._paragraphs:n._runs.map(function(i){return i.style})},getOrientation:function(){return this._orientation},setOrientation:function(t){t!==this._orientation&&(this.
_orientation=t,this._changed(9))},getTextPath:function(){return this._children&&this._children[0]||null},setTextPath:function(t){this.removeChildren(),t&&this.addChild(
t),this._changed(9)},getChildren:function(){return null},getFirstChild:function(){return null},getLastChild:function(){return null},_hitTestChildren:function(){
return null},getStory:function(){return this._story},link:function(t){var e=this._story,n=t._story;if(n===e)return!1;var i=e._items,r=n._items;e._append(n),i.splice.
apply(i,[i.indexOf(this)+1,0].concat(r));for(var s=0,a=r.length;s<a;s++)r[s]._story=e;return e._changed(521),!0},isLinked:function(){return this._story._items.length>
1},unlink:function(t){var e=this._story,n=e._items,i=n.indexOf(this);if(t=t||"both",n.length>1&&!(t==="before"&&i===0||t==="after"&&i===n.length-1)){if(t==="bot\
h"){var r=this.getVisibleRange()._start,s=new jn([this]);s._runs[0].style=new Ve(e._getRangeStyles("fontSize",r,r)[0],s),n.splice(i,1),this._story=s,e._changed(
521),this._changed(521)}else{for(var a=t==="before"?i:i+1,r=n[a].getVisibleRange()._start,o=n.splice(a,n.length-a),u=e._extract(r,o),l=0,h=o.length;l<h;l++)o[l].
_story=u;e._changed(521),u._changed(521)}return!0}return!1},getNextTextItem:function(){var t=this._story._items;return t[t.indexOf(this)+1]||null},getPreviousTextItem:function(){
var t=this._story._items;return t[t.indexOf(this)-1]||null},getVisibleRange:function(){var t=this._getVisibleRange();return new en(this._story,t[0],t[1])},_getVisibleRange:function(){
return this._getLayout(),[this._getStart(),this._visibleEnd]},_getLayout:function(){return this._layout||(this._layout=this._layOut())},_layOut:function(){},_getStart:function(){
var t=this.getPreviousTextItem();return t?t._getVisibleRange()[1]:0},isEmpty:function(){return!this._story._content},_measure:function(t,e,n,i){var r=this.getView(),
s=this._story,a=s._content,o=s._runs,u=null,l=0,h=[],f=0,g=0,d=0,p=0,m="",b=0,C=null;function L(k,V){C&&C.font===k.font&&C.tracking===k.tracking&&C.scale.equals(
k.scale)&&C.y===k.y||(m="",b=0);var R=b;return m+=V,b=r.getTextWidth(k.font,[m],k.tracking,n)*k.scale.x,b-R}function B(k,V,R,H,x){var z=k.capitals?V.toUpperCase():
V,D=L(k,z)+x;h.push(C=w.set({},k,{content:z,start:R,end:H,x:f,width:D})),f+=D}for(var T=0,E=o.length,M=0;T<E;T++){var I=o[T],_=M+I.length,v=Math.max(M,t),S=Math.
min(_,e);if(v<S||t===e&&v===S&&!g){var N=I.style,c=this._getPiece(N),y=N.getLetterKerning();if(i||y!=null||c.rotation)for(u=u||s._getLetters();l<u.length&&u[l].
_start<S;){var P=u[l++];P._start>=v&&(y!=null&&(C=null),B(c,P.getContent(),P._start,P._end,(y||0)/1e3*c.size))}else B(c,a.slice(v,S),v,S,0);g=Math.max(g,c.lineHeight),
d=Math.max(d,c.ascent-c.y),p=Math.max(p,c.descent+c.y)}M=_}return{pieces:h,start:t,end:e,x:0,y:0,width:f,lineHeight:g,ascent:d,descent:p}},getLines:function(){var t=this,
e=this._story;return this._getLayout().map(function(n){var i=new en(e,n.start,n.end);return i.baseline=new ke(new F(n.x,n.y),new F(n.x+n.width,n.y)),i.bounds=t.
_getBox(n,n.x,n.y),i})},_getPiece:function(t){var e=t._getFontSize(),n=t._getCanvasFont(),i=t.getBaselinePosition(),r=F.read([t.getLetterScaling()]),s=this._fontMetrics||
(this._fontMetrics={}),a=s[n]||(s[n]=this.getView().getFontMetrics(n)||{ascent:.75*e,descent:.25*e});return{style:t,font:n,tracking:t._getCanvasLetterSpacing(),
size:e,ascent:a.ascent*r.y,descent:a.descent*r.y,lineHeight:t._getLineHeight(),y:-t.getBaselineShift()-(i==="superscript"?1:i==="subscript"?-1:0)*e*t._scriptShift,
scale:r,rotation:t.getLetterRotation(),capitals:t.getCapitals()==="all"}},_getBox:function(t,e,n){var i=(t.lineHeight-t.ascent-t.descent)/2;return new vt(e,n-t.
ascent-i,t.width,t.lineHeight)},_indent:function(t,e,n,i){var r=t.getDirection()==="rtl",s=t.getStartIndent()+(e?t.getFirstLineIndent():0),a=t.getEndIndent();return[
n+(r?a:s),i-(r?s:a)]},_place:function(t,e,n,i){var r=e.getJustification(),s=e.getJustifyLast(),a=e.getDirection(),o=this._getSide(r==="justify"&&n&&s!=="all"?s:
r,a),u=i[0],l=i[1];(o==="justify"||o==="all")&&this._justify(t,l-u,a),a==="rtl"&&this._mirror(t.pieces,t.width),this._shift(t,o==="right"?l-t.width:o==="center"?
(u+l-t.width)/2:u,0)},_justify:function(t,e,n){var i=t.pieces,r=this._story._content,s=(r.slice(i.length?i[0].start:0,i.length?i[i.length-1].end:0).match(/\s+/g)||
[]).length;if(s&&e>t.width){for(var a=(e-t.width)/s,o=0,u=[],l=0,h=i.length;l<h;l++){var f=i[l],g=f.content.split(/(\s+)/),d=f.start,p=f.x;if(g.length===1)u.push(
w.set({},f,{x:p+o}));else for(var m=0,b=g.length;m<b;m++){var C=g[m];if(C){var L=this._measure(d,d+C.length,n).width;/^\s+$/.test(C)?o+=a:u.push(w.set({},f,{content:C,
start:d,end:d+C.length,x:p+o,width:L})),p+=L,d+=C.length}}}t.pieces=u,t.width=e}},_mirror:function(t,e){for(var n=0,i=t.length;n<i;n++){var r=t[n];r.x=e-r.x-r.width}},
_shift:function(t,e,n){var i=t.pieces;t.x=(t.x||0)+e,t.y+=n;for(var r=0,s=i.length;r<s;r++)i[r].x+=e},_getSide:function(t,e){var n=e==="rtl";return t==="start"?
n?"right":"left":t==="end"?n?"left":"right":t},_draw:function(t,e,n){if(e.dontFinish||e.clip){var i=this.getInternalBounds();e.dontStart||t.beginPath(),t.rect(i.
x,i.y,i.width,i.height)}else if(this._story._content){var r=this._story,s=this._getLayout(),a=null,o=!this._style.getStrokeScaling()&&n._getMeanScale();t.textAlign=
"left";for(var u=0,l=s.length;u<l;u++){var h=s[u],f=h.pieces;if(!a||h.start>a.end){a=r._getParagraph(h.start);var g=a.style.getDirection()||"ltr";t.direction!==
g&&(t.direction=g)}for(var d=0,p=f.length;d<p;d++){var m=f[d],b=m.style,C=b.hasFill(),L=b.hasStroke(),B=L&&b.getPaintOrder()==="stroke",T=m.size,E=m.dx||0;if(this.
_setStyles(t,e,n,null,b),L&&o&&(t.lineWidth/=o,t.setLineDash(t.getLineDash().map(function(I){return I/o})),t.lineDashOffset/=o),t.save(),t.translate(m.x,h.y+m.y),
m.rotation&&t.rotate(m.rotation*Math.PI/180),C){var M=T/15;b.getUnderline()&&t.fillRect(E,T/8,m.width,M),b.getStrikethrough()&&t.fillRect(E,-T*.3,m.width,M)}t.scale(
m.scale.x,m.scale.y),E/=m.scale.x,t.font=m.font,t.letterSpacing=m.tracking,B&&(t.strokeText(m.content,E,0),t.shadowColor="rgba(0,0,0,0)"),C&&(t.fillText(m.content,
E,0),t.shadowColor="rgba(0,0,0,0)"),L&&!B&&t.strokeText(m.content,E,0),t.restore()}}}},_hitTestSelf:function(t,e){if(e.fill)for(var n=this._getLayout(),i=0,r=n.
length;i<r;i++)for(var s=n[i],a=s.pieces,o=0,u=a.length;o<u;o++){var l=a[o],h=t.subtract(l.x,s.y+l.y).rotate(-l.rotation),f=this._getBox(l,l.dx||0,0),g=h.clamp(
f.getTopLeft(!0),f.getBottomRight(!0));if(l.style.getFillColor()&&h.subtract(g).divide(e._tolerancePadding).getLength()<=1)return new _n("fill",this)}},getCharacterStyle:"\
#getStyle",setCharacterStyle:"#setStyle",getParagraphStyle:"#getStyle",setParagraphStyle:"#setStyle"});xn.inject(w.each(["getContent","setContent","replace","ra\
nge","getRuns","setRuns","getParagraphs","setParagraphs","getWords","getLetters"],function(t){this[t]=function(){var e=this._story;return e[t].apply(e,arguments)}},
{beans:!0}));var ki=xn.extend({_class:"PointText",initialize:function(){xn.apply(this,arguments)},getPoint:function(){var t=this._matrix.getTranslation();return new Ft(
t.x,t.y,this,"setPoint")},setPoint:function(){var t=F.read(arguments);this.translate(t.subtract(this._matrix.getTranslation()))},_layOut:function(){for(var t=this.
_story,e=t._content.length,n=new en(t,this._getStart(),e).getParagraphs(),i=[],r=0,s=0,a=0,o=n.length;a<o;a++){var u=n[a],l=t._getParagraph(u._start).style,h=this.
_measure(u._start,u._end,l.getDirection());a>0&&(r+=h.lineHeight+Math.max(s,l.getSpaceBefore())),s=l.getSpaceAfter(),h.y=r,this._place(h,l,!0,this._indent(l,!0,
0,0)),i.push(h)}return this._visibleEnd=e,i},_getBounds:function(t,e){for(var n=this._getLayout(),i=new vt,r=0,s=0,a=n.length;s<a;s++){var o=n[s],u=this._getBox(
o,o.x,o.y);i=s?i.unite(u):u;for(var l=0,h=o.pieces.length;l<h;l++){var f=o.pieces[l].style;f.hasStroke()&&(r=Math.max(r,f.getStrokeWidth()))}}return e.stroke&&r&&
(i=i.expand(r)),t?t._transformBounds(i,i):i}}),Xr=xn.extend(new function(){var t={startOffset:0,endOffset:null,alignment:"baseline",spacing:0};return w.each(t,function(e,n){
var i=w.capitalize(n),r="_"+n;this[r]=e,this["get"+i]=function(){return this[r]},this["set"+i]=function(s){this[r]=s,this._changed(9)}},{_class:"PathText",_serializeFields:w.
set({textPath:null},t),copyContent:function e(n){e.base.call(this,n);for(var i in t){var r="_"+i;this[r]=n[r]}}})},{initialize:function(e,n){var i=w.isPlainObject(
e);this._children=[],xn.call(this,i?e:null),i||(this.setTextPath(e),n&&this.setOrientation(n))},_layOut:function(){for(var t=this.getTextPath(),e=this._story,n=this.
_getStart(),i=(t?t._children||[t]:[]).map(function(N){return new Ai(N,.25,32,!1,N===t?t._matrix:t._matrix.appended(N._matrix))}),r=i.map(function(N){return N.length}),
s=r.reduce(function(N,c){return N+c},0),a=Math.max(0,Math.min(this._startOffset,s)),o=this._endOffset==null?s:Math.max(a,Math.min(this._endOffset,s)),u=this._spacing,
l=e._getParagraph(n).style,h=this._measure(n,e._content.length,l.getDirection(),!0),f=h.pieces,g=[],d=0,p=0,m=f.length;p<m;p++){var b=f[p];if(d+b.width>o-a)break;
b.x=d,g.push(b),d+=b.width+u}d-=g.length?u:0,l.getDirection()==="rtl"&&this._mirror(g,d);for(var C=this._getSide(l.getJustification(),l.getDirection()),L=C==="r\
ight"?o-d:C==="center"?a+(o-a-d)/2:a,B=this._alignment,T=B==="ascender"?h.ascent:B==="descender"?-h.descent:B==="center"?(h.ascent-h.descent)/2:0,p=0,m=g.length;p<
m;p++){for(var b=g[p],E=L+b.x+b.width/2,M=0;M<r.length-1&&E>r[M];)E-=r[M],M++;var I=i[M],_=I.getTangentAt(E).normalize(),v=I.getPointAt(E).add(_.rotate(90).multiply(
T+b.y));b.x=v.x,b.y=v.y,b.dx=-b.width/2,b.rotation+=_.getAngle()}var S=g[g.length-1];return this._visibleEnd=S?S.end:n,[w.set(h,{pieces:g,end:this._visibleEnd,width:d})]},
_getBounds:function(t,e){for(var n=this._getLayout()[0].pieces,i=null,r=0,s=n.length;r<s;r++){var a=n[r],o=this._getBox(a,a.dx,0),u=new Ot().translate(a.x,a.y).
rotate(a.rotation);t&&u.prepend(t),o=u._transformBounds(o,o),i=i?i.unite(o):o}return i||new vt}}),Qr=xn.extend(new function(){var t={columns:1,rows:1,gutter:18,
inset:0,verticalAlign:"top"};return w.each(t,function(e,n){var i=w.capitalize(n),r="_"+n;this[r]=e,this["get"+i]=function(){return this[r]},this["set"+i]=function(s){
this[r]=s,this._changed(9)}},{_class:"AreaText",_serializeFields:w.set({textPath:null},t),copyContent:function e(n){e.base.call(this,n);for(var i in t){var r="_"+
i;this[r]=n[r]}}})},{initialize:function(e,n){var i=w.isPlainObject(e)&&e.width===A;this._children=[],xn.call(this,i?e:null),i||(this.setTextPath(e instanceof on?
e:new ie.Rectangle({rectangle:vt.read([e]),insert:!1})),n&&this.setOrientation(n))},_installEvents:function t(e){t.base.call(this,e),this._layout=null},fitHeight:function(){
var t=this,e=this.getTextPath();if(e){var n=e.getBounds();n.height||(e=new ie.Rectangle({rectangle:new vt(n.x,n.y,n.width,1),insert:!1}),this.setTextPath(e));for(var i=n.
getTopCenter(),r=function(l){return e.scale(1,l/e.getBounds().height,i),t._getVisibleRange()[1]===t._story._content.length},s=0,a=e.getBounds().height,o=0;!r(a)&&
o++<32;)s=a,a*=2;if(o<=32){for(;a-s>.01;){var u=(s+a)/2;r(u)?a=u:s=u}r(a)}else r(n.height||1)}return this},_getLayout:function t(){var e=this.getLayer(),n=e&&e.
_textWrapVersion;return this._textWrapVersion!==n&&(this._textWrapVersion=n,this._layout=null),t.base.call(this)},_layOut:function(){var t=this,e=this._story,n=e.
_content,i=this._getRegions(),r=this._getTextWraps(),s=i.map(function(){return 0}),a,o=function(E){for(var M=a.pos,I=a.region,_=a.y,v=e._getParagraph(M),S=v.style,
N=M===v.start&&_!==null?Math.max(a.spaceAfter,S.getSpaceBefore()):0,c=[],y=!1;i[I];){var P=i[I],k=t._measure(M,Math.min(M+1,v.end),S.getDirection()),V=_===null?
P.top+s[I]+k.ascent:_+k.lineHeight+N;if(!k.lineHeight||k.lineHeight<0)break;if(V+k.descent>P.bottom){I++,_=null;continue}var R=t._getSpans(P,V,k,r);S.getDirection()===
"rtl"&&R.reverse();for(var H=0,x=R.length;H<x&&!y;H++){var z=R[H],D=t._breakLine(M,v,M===v.start,z,E?E(c.length):0,z[1]-z[0]>=P.width-1e-7);D&&(D.y=V,D.region=I,
c.push(D),M=D.end,y=M===v.end)}if(_=V,N=0,y)break}return{lines:c,paragraph:S,isComplete:y,state:{pos:M,region:I,y:_,spaceAfter:S.getSpaceAfter()}}},u=function(E,M,I){
for(var _=0;E-_>M;){var v=(_+E)/2;I(v)?E=v:_=v}return[_,E]},l=function(E,M){return E.isComplete&&E.lines.length===M},h=function(E,M){var I=function(S){return function(N){
return N>=M?S:0}},_=i.reduce(function(S,N){return Math.max(S,N.width)},0),v=u(_,.5,function(S){return!l(o(I(S)),E)})[0];return v>0&&o(I(v))},f=function(){var E=[],
M,I;a={pos:t._getStart(),region:0,y:null,spaceAfter:0};do{M=o();var _=M.lines,v=_.length,S=M.paragraph.getLineWrap();M.isComplete&&v>1&&(S==="balance"?M=h(v,0)||
M:S==="pretty"&&_[v-1].width<_[v-2].width/3&&(M=h(v,Math.max(0,v-4))||M)),E.push.apply(E,M.lines),a=M.state,I=M.isComplete&&/^(\r\n|\n|\r)/.exec(n.slice(a.pos)),
I&&(a.pos+=I[0].length)}while(I);return E},g=function(E,M){for(var I=E.length-1;I>=0;I--){var _=E[I];if(_.region===M)return{line:_,free:i[M].bottom-_.y-_.descent}}
return null},d=f(),p=this._verticalAlign;if(p!=="top")for(var m=0,b=i.length;m<b;m++){var C=g(d,m);if(C&&C.free>0){var L=C.line.end,B=function(E){s[m]=E;var M=g(
f(),m);return M&&M.line.end===L?M.free-(p==="center"?E:0):null},T=B(p==="center"?C.free/2:C.free);(T===null||Math.abs(T)>.01)&&(s[m]=u(C.free,.01,function(E){var M=B(
E);return M===null||M<0})[0]),d=f()}}return this._visibleEnd=a.pos,d},_getRegions:function(){var t=this.getTextPath(),e=[];if(t)for(var n=t.getBounds().expand(-2*
this._inset),i=this._gutter,r=Math.max(1,this._rows),s=Math.max(1,this._columns),a=(n.width-i*(s-1))/s,o=(n.height-i*(r-1))/r,u=0;u<r;u++)for(var l=0;l<s;l++)e.
push(new vt(n.x+l*(a+i),n.y+u*(o+i),a,o));return e},_getSpans:function(t,e,n,i){for(var r=this,s=e-n.ascent,a=e+n.descent,o=(s+a)/2,u=function(T,E){for(var M=T.
concat(E).sort(function(c,y){return c[0]-y[0]}),I=[],_=0,v=M.length;_<v;_++){var S=I[I.length-1],N=M[_];S&&N[0]<=S[1]?S[1]=Math.max(S[1],N[1]):I.push(N.slice())}
return I},l=function(T,E){for(var M=[],I=0,_=T.length;I<_;I++)for(var v=0,S=E.length;v<S;v++){var N=Math.max(T[I][0],E[v][0]),c=Math.min(T[I][1],E[v][1]);c>N&&M.
push([N,c])}return M},h=function(T,E){return l(T,E.reduce(function(M,I){var _=M.pop();return M.concat([[_[0],I[0]],[I[1],_[1]]])},[[-1/0,1/0]]))},f=function(T,E){
for(var M=[],I=0,_=T.length;I<_;I++)for(var v=T[I],S=v.getBounds(),N=v.getIntersections(new ie.Line({from:[S.left-1,E],to:[S.right+1,E],insert:!1})).map(function(y){
return y.point.x}).sort(function(y,P){return y-P}),c=0;c+1<N.length;c+=2)M.push([N[c],N[c+1]]);return u(M,[])},g=[s,o,a].reduce(function(T,E){return l(T,f([r.getTextPath()],
E))},[[t.left,t.right]]),d=0,p=i.length;d<p;d++){var m=i[d],b=m.offset,C=m.invert,L=[s-b,s,o,a,a+b],B=L.reduce(function(T,E){var M=f(m.paths,E);return T?C?l(T,M):
u(T,M):M},null).map(function(T){return C?[T[0]+b,T[1]-b]:[T[0]-b,T[1]+b]});g=C?l(g,B):h(g,u(B,[]))}return g},_getTextWraps:function(){var t=this.getLayer(),e=t&&
t._textWrapItems,n=this.getGlobalMatrix(!0).inverted(),i=[],r=function(u){for(;u!==t;u=u._parent)if(!u._visible)return!1;return!0},s=function(u,l){var h=n.appended(
u._parent.getGlobalMatrix(!0));if(u instanceof on){var f=u.clone({insert:!1,deep:!0});f.transform(h),l.push(f)}else if(u instanceof Fe)for(var g=u._getClipItem(),
d=g?[g]:u._children,p=0,m=d.length;p<m;p++)d[p]._visible&&s(d[p],l);else l.push(new ie.Rectangle({rectangle:u.getBounds(h),insert:!1}));return l};for(var a in e){
var o=e[a];o!==this&&o.isAbove(this)&&r(o)&&i.push(w.set({paths:s(o,[])},o._textWrap))}return i},_breakLine:function(t,e,n,i,r,s){for(var a=this,o=this._story._content,
u=e.style,l=u.getDirection(),h=this._indent(u,n,i[0],i[1]),f=/[^\s\u00ad]*\u00ad|\S+\s*|\s+/g,g=o.slice(t,e.end),d=[],p,m=function(I){var _=a._measure(t,t+o.slice(
t,I).replace(/\s+$/,"").length,l);if(o[I-1]==="\xAD"){var v=_.pieces[_.pieces.length-1],S=a.getView().getTextWidth(v.font,["-"],v.tracking,l)*v.scale.x;_.pieces.
push(w.set({},v,{content:"-",start:I,end:I,x:v.x+v.width,width:S})),_.width+=S}return _};p=f.exec(g);)d.push(t+p.index+p[0].length);for(var b=h[1]-h[0]-r,C=function(I){
return m(d[I]).width<=b},L=-1,B=0;B<d.length&&C(B);)L=B,B=2*B+1;for(B=Math.min(B,d.length);B-L>1;){var T=L+B>>1;C(T)?L=T:B=T}var E=L>=0?d[L]:t;if(E===t&&d.length){
if(!s)return null;E=d[0]}var M=m(E);return this._place(M,u,E===e.end,h),M.end=E,M}}),jn=w.extend({_class:"TextStory",beans:!0,_paragraphKeys:{justification:!0,justifyLast:!0,
justifySpacing:!0,startIndent:!0,endIndent:!0,firstLineIndent:!0,spaceBefore:!0,spaceAfter:!0,hyphenation:!0,composer:!0,lineWrap:!0,tabs:!0,direction:!0},_itemKeys:{
fillRule:!0,strokeScaling:!0,shadowColor:!0,shadowBlur:!0,shadowOffset:!0,selectedColor:!0},initialize:function(e){this._content="",this._runs=[{length:0,style:new Ve(
null,this)}],this._paragraphs=[new Ve(null,this)],this._items=e||[]},getTextItems:function(){return this._items.slice()},_clone:function(t){var e=new jn(t);return e.
_content=this._content,e._runs=this._runs.map(function(n){return{length:n.length,style:new Ve(n.style,e)}}),e._paragraphs=this._paragraphs.map(function(n){return new Ve(
n,e)}),e},_append:function(t){var e=this,n=t._runs.map(function(i){return{length:i.length,style:new Ve(i.style,e)}});this._content+=t._content,this._runs=this._runs.
concat(n).filter(function(i){return i.length>0}),this._runs.length||(this._runs=[n[0]]),this._paragraphs=this._paragraphs.concat(t._paragraphs.slice(1).map(function(i){
return new Ve(i,e)}))},_extract:function(t,e){var n=this._clone(e),i=this._content,r=this._paragraphs[this._countBreaks(i.slice(0,t))];return n.replace("",0,t),
n._paragraphs[0]=new Ve(r,n),this.replace("",t,i.length),n},_getStyles:function(){},_changed:function(t){for(var e=this._items,n=0,i=e.length;n<i;n++)e[n]._changed(
t)},getContent:function(){return this._content},setContent:function(t){this.replace(t,0,this._content.length)},replace:function(t,e,n){e&&e.start!==A&&(n=e.end,
e=e.start);var i=this._content,r=i.length,s=this._runs,a=this._paragraphs;t=""+t,e=Math.max(0,Math.min(e,r)),n=Math.max(e,Math.min(n,r));var o=this._split(e),u=this.
_split(n),l=(o<u?s[o]:s[o-1]||s[o]).style;s.splice(o,u-o,{length:t.length,style:new Ve(l,this)}),this._runs=s.filter(function(b){return b.length>0}),this._runs.
length||(this._runs=[s[o]]);for(var h=this._countBreaks(i.slice(0,e)),f=this._countBreaks(i.slice(e,n)),g=this._countBreaks(t),d=a[h],p=[],m=0;m<g;m++)p.push(new Ve(
d,this));a.splice.apply(a,[h+1,f].concat(p)),this._content=i.slice(0,e)+t+i.slice(n),this._changed(521)},_getParagraph:function(t){var e=this._content,n=e.slice(
0,t),i=/(\r\n|\n|\r)[^\r\n]*$/.exec(n),r=/\r\n|\n|\r/.exec(e.slice(t));return{style:this._paragraphs[this._countBreaks(n)],start:i?i.index+i[1].length:0,end:r?t+
r.index:e.length}},_countBreaks:function(t){var e=t.match(/\r\n|\n|\r/g);return e?e.length:0},_split:function(t){for(var e=this._runs,n=0,i=e.length,r=0;n<i;n++){
var s=e[n];if(r===t)return n;if(t<r+s.length)return e.splice(n+1,0,{length:r+s.length-t,style:new Ve(s.style,this)}),s.length=t-r,n+1;r+=s.length}return e.length},
_getRangeStyles:function(t,e,n,i){var r=this._runs;if(t in this._itemKeys)return[];if(t in this._paragraphKeys){var s=this._content,a=this._countBreaks(s.slice(
0,e)),o=this._countBreaks(s.slice(0,Math.max(e,n-1)));return this._paragraphs.slice(a,o+1)}else if(i){var u=this._split(e);return r.slice(u,this._split(n)).map(
function(b){return b.style})}else{for(var l=e<n?e:Math.max(0,e-1),h=e<n?n:l+1,f=[],u=0,g=r.length,d=0;u<g;u++){var p=r[u],m=d+p.length;l<m&&h>d&&f.push(p.style),
d=m}return f.length?f:[r[0].style]}},range:function(t,e){return new en(this,t,e)},getRuns:function(){var t=this;return this._getRuns().map(function(e){return new en(
t,e.start,e.end)})},_getRuns:function(){for(var t=this._runs,e=[],n=0,i=t.length,r=0,s=0;n<i;n++){var a=t[n],o=t[n+1];s+=a.length,(!o||!a.style.equals(o.style))&&
(e.push({start:r,end:s,style:a.style}),r=s)}return e},setRuns:function(t){var e=this;t=t.map(function(i){return i instanceof en?i.toJSON():i});var n=t.map(function(i){
return i.content||""}).join("");this.setContent(n),this._runs=t.map(function(i){var r=new Ve(e._runs[0].style,e);return r.set(i),{length:(i.content||"").length,
style:r}}).filter(function(i){return i.length>0}),this._runs.length||(this._runs=[{length:0,style:new Ve(null,this)}]),this._changed(521)},getParagraphs:function(){
for(var t=[],e=/\r\n|\n|\r/g,n=this._content,i=0,r;r=e.exec(n);)t.push(new en(this,i,r.index)),i=r.index+r[0].length;return t.push(new en(this,i,n.length)),t},setParagraphs:function(t){
for(var e=this._paragraphs,n=this._paragraphKeys,i=0,r=Math.min(t.length,e.length);i<r;i++){var s=t[i],a=e[i];for(var o in n){var u=s[o];u!==A&&(a[o]=u)}}},getWords:function(){
return this._segment("word",/\S+/g)},getLetters:function(){return this._segment("grapheme",/[\s\S]/g)},_getLetters:function(){return this._lettersOf!==this._content&&
(this._letters=this.getLetters(),this._lettersOf=this._content),this._letters},_segment:function(t,e){var n=this._content,i=[],r=typeof Intl<"u"&&Intl.Segmenter;
if(r)for(var s=new r(A,{granularity:t}).segment(n),a=s[Symbol.iterator](),o;!(o=a.next()).done;){var u=o.value;(t!=="word"||u.isWordLike)&&i.push(new en(this,u.
index,u.index+u.segment.length))}else for(var l;l=e.exec(n);)i.push(new en(this,l.index,l.index+l[0].length));return i}}),en=w.extend({_class:"TextRange",beans:!0,
initialize:function(e,n,i){var r=e._content.length;this._story=e,this._start=Math.max(0,Math.min(n,r)),this._end=Math.max(this._start,Math.min(i,r)),this._style=
new Ve(null,this)},getStory:function(){return this._story},getStart:function(){return this._start},getEnd:function(){return this._end},getContent:function(){return this.
_story._content.slice(this._start,this._end)},getStyle:function(){return this._style},setStyle:function(t){this._style.set(t)},_getStyles:function(t,e,n){return this.
_story._getRangeStyles(e,this._start,this._end,n)},_changed:function(t){this._story._changed(t)},toJSON:function(){var t=this._style,e=t._defaults,n={start:this.
_start,end:this._end,content:this.getContent()};for(var i in e){var r=t[i];r!==A&&!w.equals(r,e[i])&&(n[i]=w.serialize(r))}return n},toString:function(){return this.
getContent()}},w.each(["Runs","Paragraphs","Words","Letters"],function(t){var e="get"+t;this[e]=function(){var n=this._story,i=this._start,r=this._end;return n[e]().
filter(function(s){return s._start<r&&s._end>i||s._start===s._end&&s._start>=i&&s._start<=r}).map(function(s){return new en(n,Math.max(s._start,i),Math.min(s._end,
r))})}},{beans:!0})),Ee=w.extend(new function(){var t={gray:["gray"],rgb:["red","green","blue"],hsb:["hue","saturation","brightness"],hsl:["hue","saturation","l\
ightness"],gradient:["gradient","origin","destination","highlight","aspect"],pattern:["pattern","matrix"]},e={},n={transparent:[0,0,0,0]},i;function r(h,f){var g=h&&
h.inverted();return f&&g?f.appended(g):f||g}function s(h,f,g){var d=h[1],p=h[3],m=h[4],b=h[2].subtract(d),C=b.rotate(90),L=g._shiftless(),B=L._transformPoint(b),
T=g._transformPoint(d),E=B;if(!b.isZero())if(h[0]._radial){var M=L._transformPoint(C.multiply(m)),I=M.rotate(-90),_=B.add(I),v=B.subtract(I),S=_.getLength(),N=v.
getLength(),c=(S+N)/2,y=Math.abs(S-N)/2,P=B.normalize();m=1,Math.min(S,N)>1e-12*c&&(P=new F({angle:(_.getAngle()+v.getAngle())/2,length:1}),Math.abs(P.cross(B))>
Math.abs(P.dot(B))?(P=P.rotate(90),m=c/y,c=y):m=y/c,P.dot(B)<0&&(P=P.negate())),E=P.multiply(c)}else{var k=L._transformPoint(C),V=k.rotate(90);V.isZero()||(E=V.
multiply(B.dot(V)/V.dot(V)))}return f[1]=(f[1]||new F)._set(T.x,T.y,!0),f[2]=(f[2]||new F)._set(T.x+E.x,T.y+E.y,!0),p&&(f[3]=g._transformPoint(p,f[3],!0)),f[4]=
m,f}function a(h){var f=h[4];if(h[0]._radial&&f!==1){var g=h[1],d=h[2].subtract(g).getAngle();return new Ot().translate(g).rotate(d).scale(1,f).rotate(-d).translate(
g.negate())}}function o(h){var f=h.match(/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})?$/i)||h.match(/^#([\da-f])([\da-f])([\da-f])([\da-f])?$/i),g="rgb",
d;if(f){var p=f[4]?4:3;d=new Array(p);for(var m=0;m<p;m++){var b=f[m+1];d[m]=parseInt(b.length==1?b+b:b,16)/255}}else if(f=h.match(/^(rgb|hsl)a?\((.*)\)$/)){g=f[1],
d=f[2].trim().split(/[,\s]+/g);for(var C=g==="hsl",m=0,L=Math.min(d.length,4);m<L;m++){var B=d[m],b=parseFloat(B);if(C)if(m===0){var T=B.match(/([a-z]*)$/)[1];b*=
{turn:360,rad:180/Math.PI,grad:.9}[T]||1}else m<3&&(b/=100);else m<3&&(b/=/%$/.test(B)?100:255);d[m]=b}}else{var E=n[h];if(!E)if(i||(i=Le.getContext(1,1,{willReadFrequently:!0}),
i&&(i.globalCompositeOperation="copy")),i){i.fillStyle="rgba(0,0,0,0)",i.fillStyle=h,i.fillRect(0,0,1,1);var M=i.getImageData(0,0,1,1).data;E=n[h]=[M[0]/255,M[1]/
255,M[2]/255]}else E=[0,0,0];d=E.slice()}return[g,d]}var u=[[0,3,1],[2,0,1],[1,0,3],[1,2,0],[3,1,0],[0,1,2]],l={"rgb-hsb":function(h,f,g){var d=Math.max(h,f,g),
p=Math.min(h,f,g),m=d-p,b=m===0?0:(d==h?(f-g)/m+(f<g?6:0):d==f?(g-h)/m+2:(h-f)/m+4)*60;return[b,d===0?0:m/d,d]},"hsb-rgb":function(h,f,g){h=(h/60%6+6)%6;var p=Math.
floor(h),d=h-p,p=u[p],m=[g,g*(1-f),g*(1-f*d),g*(1-f*(1-d))];return[m[p[0]],m[p[1]],m[p[2]]]},"rgb-hsl":function(h,f,g){var d=Math.max(h,f,g),p=Math.min(h,f,g),m=d-
p,b=m===0,C=b?0:(d==h?(f-g)/m+(f<g?6:0):d==f?(g-h)/m+2:(h-f)/m+4)*60,L=(d+p)/2,B=b?0:L<.5?m/(d+p):m/(2-d-p);return[C,B,L]},"hsl-rgb":function(h,f,g){if(h=(h/360%
1+1)%1,f===0)return[g,g,g];for(var d=[h+1/3,h,h-1/3],p=g<.5?g*(1+f):g+f-g*f,m=2*g-p,b=[],C=0;C<3;C++){var L=d[C];L<0&&(L+=1),L>1&&(L-=1),b[C]=6*L<1?m+(p-m)*6*L:
2*L<1?p:3*L<2?m+(p-m)*(2/3-L)*6:m}return b},"rgb-gray":function(h,f,g){return[h*.2989+f*.587+g*.114]},"gray-rgb":function(h){return[h,h,h]},"gray-hsb":function(h){
return[0,0,h]},"gray-hsl":function(h){return[0,0,h]},"gradient-rgb":function(){return[]},"rgb-gradient":function(){return[]},"pattern-rgb":function(){return[]},
"rgb-pattern":function(){return[]}};return w.each(t,function(h,f){e[f]=[],w.each(h,function(g,d){var p=w.capitalize(g),m=/^(hue|saturation)$/.test(g),b=e[f][d]=
f==="gradient"?g==="gradient"?function(C){var L=this._components[0];return C=ti.read(Array.isArray(C)?C:arguments,0,{readNull:!0}),L!==C&&(L&&L._removeOwner(this),
C&&C._addOwner(this)),C}:g==="aspect"?function(C){return C==null?1:+C}:function(){return F.read(arguments,0,{readNull:g==="highlight",clone:!0})}:f==="pattern"?
g==="pattern"?function(){return ei.read(arguments,0,{readNull:!0})}:function(C){return C?new Ot(C):new Ot}:function(C){return C==null||isNaN(C)?0:+C};this["get"+
p]=function(){return this._type===f||m&&/^hs[bl]$/.test(this._type)?this._components[d]:this._convert(f)[d]},this["set"+p]=function(C){this._type!==f&&!(m&&/^hs[bl]$/.
test(this._type))&&(this._components=this._convert(f),this._properties=t[f],this._type=f),this._components[d]=b.call(this,C),this._changed()}},this)},{_class:"C\
olor",_readIndex:!0,initialize:function h(f){var g=arguments,d=this.__read,p=0,m,b,C,L;Array.isArray(f)&&(g=f,f=g[0]);var B=f!=null&&typeof f;if(B==="string"&&f in
t&&(m=f,f=g[1],Array.isArray(f)?(b=f,C=g[2]):(d&&(p=1),g=w.slice(g,1),B=typeof f)),!b){if(L=B==="number"?g:B==="object"&&f.length!=null?f:null,L){m||(m=L.length>=
3?"rgb":"gray");var T=t[m].length;C=L[T],d&&(p+=L===arguments?T+(C!=null?1:0):1),L.length>T&&(L=w.slice(L,0,T))}else if(B==="string"){var E=o(f);m=E[0],b=E[1],b.
length===4&&(C=b[3],b.length--)}else if(B==="object")if(f.constructor===h)if(m=f._type,b=f._components.slice(),C=f._alpha,m==="gradient")for(var M=1;M<4;M++){var I=b[M];
I&&(b[M]=I.clone())}else m==="pattern"&&(b[1]=b[1].clone());else if(f.constructor===ti)m="gradient",L=g;else if(f.constructor===ei)m="pattern",L=g;else{m="hue"in
f?"lightness"in f?"hsl":"hsb":"gradient"in f||"stops"in f||"radial"in f?"gradient":"pattern"in f?"pattern":"gray"in f?"gray":"rgb";var _=t[m],v=e[m];this._components=
b=[];for(var M=0,S=_.length;M<S;M++){var N=f[_[M]];N==null&&!M&&m==="gradient"&&"stops"in f&&(N={stops:f.stops,radial:f.radial}),N=v[M].call(this,N),N!=null&&(b[M]=
N)}C=f.alpha}d&&m&&(p=1)}if(this._type=m||"rgb",!b){this._components=b=[];for(var v=e[this._type],M=0,S=v.length;M<S;M++){var N=v[M].call(this,L&&L[M]);N!=null&&
(b[M]=N)}}return this._components=b,this._properties=t[this._type],this._alpha=C,d&&(this.__read=p),this},set:"#initialize",_serialize:function(h,f){var g=this.
getComponents(),d=this._alpha!=null;return this._type==="gradient"&&g[4]===1&&!d&&(g.length=g[3]?4:3),this._type==="pattern"&&g[1].isIdentity()&&!d&&(g.length=1),
w.serialize(/^(gray|rgb)$/.test(this._type)?g:[this._type].concat(g),h,!0,f)},_changed:function(){this._canvasStyle=null,this._owner&&(this._setter?this._owner[this.
_setter](this):this._owner._changed(129))},_convert:function(h){var f;return this._type===h?this._components.slice():(f=l[this._type+"-"+h])?f.apply(this,this._components):
l["rgb-"+h].apply(this,l[this._type+"-rgb"].apply(this,this._components))},convert:function(h){return new Ee(h,this._convert(h),this._alpha)},getType:function(){
return this._type},setType:function(h){this._components=this._convert(h),this._properties=t[h],this._type=h},getComponents:function(){var h=this._components.slice();
return this._alpha!=null&&h.push(this._alpha),h},getAlpha:function(){return this._alpha!=null?this._alpha:1},setAlpha:function(h){this._alpha=h==null?null:Math.
min(Math.max(h,0),1),this._changed()},hasAlpha:function(){return this._alpha!=null},equals:function(h){var f=w.isPlainValue(h,!0)?Ee.read(arguments):h;return f===
this||f&&this._class===f._class&&this._type===f._type&&this.getAlpha()===f.getAlpha()&&w.equals(this._components,f._components)||!1},toString:function(){for(var h=this.
_properties,f=[],g=/^(gradient|pattern)$/.test(this._type),d=ct.instance,p=0,m=h.length;p<m;p++){var b=this._components[p];b!=null&&f.push(h[p]+": "+(g?b:d.number(
b)))}return this._alpha!=null&&f.push("alpha: "+d.number(this._alpha)),"{ "+f.join(", ")+" }"},toCSS:function(h){var f=this._convert("rgb"),g=h||this._alpha==null?
1:this._alpha;function d(p){return Math.round((p<0?0:p>1?1:p)*255)}return f=[d(f[0]),d(f[1]),d(f[2])],g<1&&f.push(g<0?0:g),h?"#"+((1<<24)+(f[0]<<16)+(f[1]<<8)+f[2]).
toString(16).slice(1):(f.length==4?"rgba(":"rgb(")+f.join(",")+")"},_getCanvasComponents:function(h,f){var g=this._components,d=r(h,f);return d?s(g,[g[0]],d):g},
_getEllipseMatrix:function(h,f){return this._type==="gradient"&&a(this._getCanvasComponents(h,f))||null},toCanvasStyle:function(h,f,g,d){if(this._type==="patter\
n"){var p=r(f,g),m=this._components[1];return this._components[0]._toCanvasStyle(h,p?p.appended(m):m)}var b=!(this._type==="gradient"&&(g||this._components[4]!==
1));if(this._canvasStyle&&b)return this._canvasStyle;if(this._type!=="gradient")return this._canvasStyle=this.toCSS();var C=this._getCanvasComponents(f,g),L=C[0],
B=L._stops,T=C[1],E=C[2],M=C[3],I;if(d&&M&&(M=a(C)._inverseTransform(M)),L._radial){var _=E.getDistance(T);if(M){var v=M.subtract(T);v.getLength()>_&&(M=T.add(v.
normalize(_-.1)))}var S=M||T;I=h.createRadialGradient(S.x,S.y,0,T.x,T.y,_)}else I=h.createLinearGradient(T.x,T.y,E.x,E.y);for(var N=0,c=B.length;N<c;N++){var y=B[N],
P=y._offset;I.addColorStop(P??N/(c-1),y._color.toCanvasStyle())}return b&&(this._canvasStyle=I),I},transform:function(h){var f=this._components;this._type==="gr\
adient"?(s(f,f,h),this._changed()):this._type==="pattern"&&(f[1].prepend(h),this._changed())},statics:{_types:t,random:function(){var h=Math.random;return new Ee(
h(),h(),h())},_setOwner:function(h,f,g){return h&&(h._owner&&f&&h._owner!==f&&(h=h.clone()),!h._owner^!f&&(h._owner=f||null,h._setter=g||null)),h}}})},new function(){
var t={add:function(e,n){return e+n},subtract:function(e,n){return e-n},multiply:function(e,n){return e*n},divide:function(e,n){return e/n}};return w.each(t,function(e,n){
this[n]=function(i){i=Ee.read(arguments);for(var r=this._type,s=this._components,a=i._convert(r),o=0,u=s.length;o<u;o++)a[o]=e(s[o],a[o]);return new Ee(r,a,this.
_alpha!=null?e(this._alpha,i.getAlpha()):null)}},{})}),ti=w.extend({_class:"Gradient",initialize:function(e,n){this._id=zt.get(),e&&w.isPlainObject(e)&&(this.set(
e),e=n=null),this._stops==null&&this.setStops(e||["white","black"]),this._radial==null&&this.setRadial(typeof n=="string"&&n==="radial"||n||!1)},_serialize:function(t,e){
return e.add(this,function(){return w.serialize([this._stops,this._radial],t,!0,e)})},_changed:function(){for(var t=0,e=this._owners&&this._owners.length;t<e;t++)
this._owners[t]._changed()},_addOwner:function(t){this._owners||(this._owners=[]),this._owners.push(t)},_removeOwner:function(t){var e=this._owners?this._owners.
indexOf(t):-1;e!=-1&&(this._owners.splice(e,1),this._owners.length||(this._owners=A))},clone:function(){for(var t=[],e=0,n=this._stops.length;e<n;e++)t[e]=this.
_stops[e].clone();return new ti(t,this._radial)},getStops:function(){return this._stops},setStops:function(t){if(t.length<2)throw new Error("Gradient stop list \
needs to contain at least two stops.");var e=this._stops;if(e)for(var n=0,i=e.length;n<i;n++)e[n]._owner=A;e=this._stops=vi.readList(t,0,{clone:!0});for(var n=0,
i=e.length;n<i;n++)e[n]._owner=this;this._changed()},getRadial:function(){return this._radial},setRadial:function(t){this._radial=t,this._changed()},equals:function(t){
if(t===this)return!0;if(t&&this._class===t._class){var e=this._stops,n=t._stops,i=e.length;if(i===n.length){for(var r=0;r<i;r++)if(!e[r].equals(n[r]))return!1;return!0}}
return!1}}),vi=w.extend({_class:"GradientStop",initialize:function(e,n){var i=e,r=n;typeof e=="object"&&n===A&&(Array.isArray(e)&&typeof e[0]!="number"?(i=e[0],
r=e[1]):("color"in e||"offset"in e||"rampPoint"in e)&&(i=e.color,r=e.offset||e.rampPoint||0)),this.setColor(i),this.setOffset(r)},clone:function(){return new vi(
this._color.clone(),this._offset)},_serialize:function(t,e){var n=this._color,i=this._offset;return w.serialize(i==null?[n]:[n,i],t,!0,e)},_changed:function(){this.
_owner&&this._owner._changed(129)},getOffset:function(){return this._offset},setOffset:function(t){this._offset=t,this._changed()},getRampPoint:"#getOffset",setRampPoint:"\
#setOffset",getColor:function(){return this._color},setColor:function(){Ee._setOwner(this._color,null),this._color=Ee._setOwner(Ee.read(arguments,0),this,"setCo\
lor"),this._changed()},equals:function(t){return t===this||t&&this._class===t._class&&this._color.equals(t._color)&&this._offset==t._offset||!1}}),ei=Qn.extend(
{_class:"PatternDefinition",initialize:function(e,n){this._tile=null,this._spacing=new ht,Qn.call(this,e),n&&this.set(n)},_serialize:function(t,e){return e.add(
this,function(){var n=[this._class,this._item],i={};return this._tile&&(i.tile=this._tile),this._spacing.isZero()||(i.spacing=this._spacing),this._name&&(i.name=
this._name),Object.keys(i).length&&n.push(i),w.serialize(n,t,!1,e)})},_changed:function t(e){t.base.call(this,e),e&1&&(this._canvases={})},getTile:function(){return this.
_tile||this._item.getBounds()},setTile:function(){this._tile=vt.read(arguments,0,{readNull:!0,clone:!0}),this._changed(129)},getSpacing:function(){return this._spacing},
setSpacing:function(){this._spacing=ht.read(arguments,0,{clone:!0}),this._changed(129)},clone:function(){return new ei(this._item.clone(!1),{tile:this._tile,spacing:this.
_spacing,name:this._name})},equals:function(t){return t===this||t&&this._class===t._class&&this._item.equals(t._item)&&w.equals(this._tile,t._tile)&&this._spacing.
equals(t._spacing)||!1},_toCanvasStyle:function(t,e){var n=t.getTransform(),i=new Ot(n.a,n.b,n.c,n.d,0,0).append(e),r=Math.max(Math.sqrt(i._a*i._a+i._b*i._b),Math.
sqrt(i._c*i._c+i._d*i._d)),s=Math.ceil(Math.log(r)/Math.LN2*4-1e-12),a=this.getTile(),o=a.getSize().add(this._spacing),u=o.multiply(Math.pow(2,s/4)).ceil();if(!(u.
width>0&&u.height>0))return"rgba(0,0,0,0)";var l=this._canvases[s];if(!l){l=this._canvases[s]=O.OffscreenCanvas?new O.OffscreenCanvas(u.width,u.height):Le.getCanvas(
u);var h=l.getContext("2d"),f=new Ot().scale(u.divide(o)).translate(a.getPoint().negate());f.applyToContext(h),this._spacing.isZero()||(h.beginPath(),h.rect(a.x,
a.y,a.width,a.height),h.clip()),this._item.draw(h,new w({matrices:[f],updateMatrix:!1}))}var g=t.createPattern(l,"repeat"),d=e.appended(new Ot().translate(a.getPoint()).
scale(o.divide(u)));return n.a=d._a,n.b=d._b,n.c=d._c,n.d=d._d,n.e=d._tx,n.f=d._ty,g.setTransform(n),g}}),Ve=w.extend(new function(){var t={fillColor:null,fillRule:"\
nonzero",strokeColor:null,strokeWidth:1,strokeCap:"butt",strokeJoin:"miter",strokeScaling:!0,miterLimit:10,dashOffset:0,dashArray:[],paintOrder:"fill",shadowColor:null,
shadowBlur:0,shadowOffset:new F,selectedColor:null},e=w.set({},t,{fontFamily:"sans-serif",fontWeight:"normal",fontStyle:"normal",fontSize:12,fontVariations:null,
lineHeight:"auto",letterTracking:0,letterKerning:null,baselineShift:0,baselinePosition:"normal",letterScaling:1,letterRotation:0,capitals:"normal",underline:!1,
strikethrough:!1,features:null,justification:"left",justifyLast:"left",justifySpacing:null,startIndent:0,endIndent:0,firstLineIndent:0,spaceBefore:0,spaceAfter:0,
hyphenation:!1,composer:"paragraph",lineWrap:"normal",tabs:null,direction:null}),n=w.set({},e,{fillColor:new Ee}),i={strokeWidth:193,strokeCap:193,strokeJoin:193,
dashArray:193,dashOffset:193,strokeScaling:201,miterLimit:193},r={beans:!0},s={_class:"Style",beans:!0,initialize:function(o,u,l){this._values={},this._owner=u,
this._project=u&&u._project||l||ce.project,this._defaults=!u||u instanceof Fe?e:u instanceof xn||u instanceof jn||u instanceof en?n:t,o&&this.set(o)}};return w.
each(e,function(a,o){var u=/Color$/.test(o),l=o==="shadowOffset",h=w.capitalize(o),f=!(o in t)&&o!=="underline"&&o!=="strikethrough"?9:i[o],g="set"+h,d="get"+h;
s[g]=function(p){var m=this._owner,b=m&&m._getStyles(this,o,!0);if(b&&Ve.apply(b,o,p),(o==="selectedColor"||!b)&&o in this._defaults){var C=this._values[o];C!==
p&&(u&&(C&&C.constructor===Ee&&(Ee._setOwner(C,null),C._canvasStyle=null),p&&p.constructor===Ee&&(p=Ee._setOwner(p,m,b&&g))),this._values[o]=p,m&&m._changed(f||
129))}},s[d]=function(p){var m=this._owner,b=m&&m._getStyles(this,o),C;if(b&&!p)C=Ve.merge(b,o);else if(o in this._defaults){var C=this._values[o];if(C===A)C=this.
_defaults[o],C&&C.clone&&(C=C.clone());else{var L=u?Ee:l?F:null;L&&!(C&&C.constructor===L)&&(this._values[o]=C=L.read([C],0,{readNull:!0,clone:!0}))}}return C&&
u&&(C=Ee._setOwner(C,m,b&&g)),C},r[d]=function(p){return this._style[d](p)},r[g]=function(p){this._style[g](p)}}),w.each({Font:"FontFamily",WindingRule:"FillRul\
e"},function(a,o){var u="get"+o,l="set"+o;s[u]=r[u]="#get"+a,s[l]=r[l]="#set"+a}),s.getTracking=r.getTracking="#getLetterTracking",s.setTracking=r.setTracking="\
#setLetterTracking",r.getLeading=function(){return this._style.getLeading()},r.setLeading=function(a){this._style.setLeading(a)},Jt.inject(r),en.inject(r),s},{statics:{
merge:function(t,e){for(var n="get"+w.capitalize(e),i,r=0,s=t.length;r<s;r++){var a=t[r][n]();if(!r)i=a;else if(!w.equals(i,a))return A}return i},apply:function(t,e,n){
for(var i="set"+w.capitalize(e),r=0,s=t.length;r<s;r++)t[r][i](n)}},set:function(t){var e=t instanceof Ve,n=e?t._values:t;if(n){for(var i in n)if(i in this._defaults||
i in this._formerNames){var r=n[i];this[i]=r&&e&&r.clone?r.clone():r}}},equals:function(t){function e(n,i,r){var s=n._values,a=i._values,o=i._defaults;for(var u in s){
var l=s[u],h=a[u];if(!(r&&u in a)&&!w.equals(l,h===A?o[u]:h))return!1}return!0}return t===this||t&&this._class===t._class&&e(this,t)&&e(t,this,!0)||!1},_dispose:function(){
for(var t=[this.getFillColor(),this.getStrokeColor(),this.getShadowColor()],e=0;e<3;e++)t[e]&&(t[e]._canvasStyle=null)},hasFill:function(){var t=this.getFillColor();
return!!t&&t.alpha>0},hasStroke:function(){var t=this.getStrokeColor();return!!t&&t.alpha>0&&this.getStrokeWidth()>0},hasShadow:function(){var t=this.getShadowColor();
return!!t&&t.alpha>0&&(this.getShadowBlur()>0||!this.getShadowOffset().isZero())},getView:function(){return this._project._view},_getCanvasFont:function(){var t=this.
getFontSize(),e=this.getFontStyle(),n=this.getFontFamily().split(",").map(function(i){return i=i.trim(),/^(["'].*|[a-z-]+)$/i.test(i)?i:'"'+i.replace(/["\\]/g,"\
\\$&")+'"'});return this.getBaselinePosition()!=="normal"&&!isNaN(t)&&(t*=this._scriptSize),(e!=="normal"?e+" ":"")+(this.getCapitals()==="small"?"small-caps ":
"")+this.getFontWeight()+" "+t+(/[a-z]/i.test(t+"")?" ":"px ")+n.join(", ")},_scriptSize:.583,_scriptShift:.333,_formerNames:{tracking:!0,leading:!0},_getCanvasLetterSpacing:function(){
return this.getLetterTracking()/1e3+"em"},_getFontSize:function(){var t=this.getFontSize();return/pt|em|%|px/.test(t)?this.getView().getPixelSize(t):t},_getLineHeight:function(){
var t=this.getLineHeight();return t==="auto"?1.2*this._getFontSize():typeof t=="string"?this.getView().getPixelSize(t):t*this._getFontSize()},getLeading:function(){
return this.getLineHeight()===A?A:this._getLineHeight()},setLeading:function(t){this.setLineHeight(t==null?"auto":typeof t=="number"?t+"px":t)}}),Pe=new function(){
function t(e,n,i,r){for(var s=["","webkit","moz","Moz","ms","o"],a=n[0].toUpperCase()+n.substring(1),o=0;o<6;o++){var u=s[o],l=u?u+a:n;if(l in e){if(i)e[l]=r;else
return e[l];break}}}return{getStyles:function(e){var n=e&&e.nodeType!==9?e.ownerDocument:e,i=n&&n.defaultView;return i&&i.getComputedStyle(e,"")},getBounds:function(e,n){
var i=e.ownerDocument,r=i.body,s=i.documentElement,a=e.getBoundingClientRect(),o=a.left-(s.clientLeft||r.clientLeft||0),u=a.top-(s.clientTop||r.clientTop||0);if(!n){
var l=i.defaultView;o+=l.pageXOffset||s.scrollLeft||r.scrollLeft,u+=l.pageYOffset||s.scrollTop||r.scrollTop}return new vt(o,u,a.width,a.height)},getViewportBounds:function(e){
var n=e.ownerDocument,i=n.defaultView,r=n.documentElement;return new vt(0,0,i.innerWidth||r.clientWidth,i.innerHeight||r.clientHeight)},getOffset:function(e,n){
return Pe.getBounds(e,n).getPoint()},getSize:function(e){return Pe.getBounds(e,!0).getSize()},getInsets:function(e,n){var i=Pe.getStyles(e);function r(s){return parseFloat(
i["padding"+s])+parseFloat(i["border"+s+"Width"])}return n?new ht(r("Left"),r("Top")):new ht(r("Left")+r("Right"),r("Top")+r("Bottom"))},isInvisible:function(e){
return Pe.getSize(e).equals(new ht(0,0))},isInView:function(e){return!Pe.isInvisible(e)&&Pe.getViewportBounds(e).intersects(Pe.getBounds(e,!0))},isInserted:function(e){
return U.body.contains(e)},getPrefixed:function(e,n){return e&&t(e,n)},setPrefixed:function(e,n,i){if(typeof n=="object")for(var r in n)t(e,r,!0,n[r]);else t(e,
n,!0,i)}}},We={add:function(t,e){if(t)for(var n in e)for(var i=e[n],r=n.split(/[\s,]+/g),s=0,a=r.length;s<a;s++){var o=r[s],u=t===U&&(o==="touchstart"||o==="tou\
chmove")?{passive:!1}:!1;t.addEventListener(o,i,u)}},remove:function(t,e){if(t)for(var n in e)for(var i=e[n],r=n.split(/[\s,]+/g),s=0,a=r.length;s<a;s++)t.removeEventListener(
r[s],i,!1)},getPoint:function(t,e){function n(s){for(var a=0,o=s.length;a<o;a++)if(s[a].target===e)return s[a]}var i=t.targetTouches,r=t;return i&&(r=n(t.touches)||
n(t.changedTouches)||(i.length?i[0]:t.changedTouches[0])),new F(r.pageX||r.clientX+U.documentElement.scrollLeft,r.pageY||r.clientY+U.documentElement.scrollTop)},
getTarget:function(t){return t.target},getRelatedTarget:function(t){return t.relatedTarget},getOffset:function(t,e){return e=e||We.getTarget(t),We.getPoint(t,e).
subtract(Pe.getOffset(e))}};We.requestAnimationFrame=new function(){var t=Pe.getPrefixed(W,"requestAnimationFrame"),e=!1,n=[],i;function r(){var s=n;n=[];for(var a=0,
o=s.length;a<o;a++)s[a]();e=t&&n.length,e?t(r):i&&!n.length&&(clearInterval(i),i=null)}return function(s){n.push(s),t?e||(t(r),e=!0):i||(i=setInterval(r,16.666666666666668))}};
var ze=w.extend($,{_class:"View",initialize:function t(e,n){function i(f){return n[f]||parseInt(n.getAttribute(f),10)}function r(){var f=new ht(n.offsetWidth,n.
offsetHeight);return f.isNaN()||f.isZero()?new ht(i("width"),i("height")):f.subtract(Pe.getInsets(n))}var s;if(W&&n){this._id=n.getAttribute("id"),this._id==null&&
n.setAttribute("id",this._id="paper-view-"+t._id++),We.add(n,this._viewEvents);var a="none";if(Pe.setPrefixed(n.style,{userDrag:a,userSelect:a,touchCallout:a,contentZooming:a,
tapHighlightColor:"rgba(0,0,0,0)"}),tt.hasAttribute(n,"resize")){var o=this;We.add(W,this._windowEvents={resize:function(){o.setViewSize(r())}})}if(s=r(),tt.hasAttribute(
n,"stats")&&typeof Stats<"u"){this._stats=new Stats;var u=this._stats.domElement,l=u.style,h=Pe.getOffset(n);l.position="absolute",l.left=h.x+"px",l.top=h.y+"px",
U.body.appendChild(u)}}else s=new ht(n),n=null;this._project=e,this._scope=e._scope,this._element=n,this._pixelRatio||(this._pixelRatio=W&&W.devicePixelRatio||1),
this._setElementSize(s.width,s.height),this._viewSize=s,t._views.push(this),t._viewsById[this._id]=this,(this._matrix=new Ot)._owner=this,t._focused||(t._focused=
this),this._frameItems={},this._frameItemCount=0,this._itemEvents={native:{},virtual:{}},this._autoUpdate=!ce.agent.node,this._needsUpdate=!1},remove:function(){
if(!this._project)return!1;ze._focused===this&&(ze._focused=null),ze._views.splice(ze._views.indexOf(this),1),delete ze._viewsById[this._id];var t=this._project;
return t._view===this&&(t._view=null),We.remove(this._element,this._viewEvents),We.remove(W,this._windowEvents),this._element=this._project=null,this.off("frame"),
this._animate=!1,this._frameItems={},!0},_events:w.each(Jt._itemHandlers.concat(["onResize","onKeyDown","onKeyUp"]),function(t){this[t]={}},{onFrame:{install:function(){
this.play()},uninstall:function(){this.pause()}}}),_animate:!1,_time:0,_count:0,getAutoUpdate:function(){return this._autoUpdate},setAutoUpdate:function(t){this.
_autoUpdate=t,t&&this.requestUpdate()},update:function(t){},draw:function(){this.update()},requestUpdate:function(){if(!this._requested){var t=this;We.requestAnimationFrame(
function(){if(t._requested=!1,t._animate){t.requestUpdate();var e=t._element;(!e||(!Pe.getPrefixed(U,"hidden")||tt.getAttribute(e,"keepalive")==="true")&&Pe.isInView(
e))&&t._handleFrame()}t._autoUpdate&&t.update()}),this._requested=!0}},play:function(){this._animate=!0,this.requestUpdate()},pause:function(){this._animate=!1},
_handleFrame:function(){ce=this._scope;var t=Date.now()/1e3,e=this._last?t-this._last:0;this._last=t,this.emit("frame",new w({delta:e,time:this._time+=e,count:this.
_count++})),this._stats&&this._stats.update()},_animateItem:function(t,e){var n=this._frameItems;e?(n[t._id]={item:t,time:0,count:0},++this._frameItemCount===1&&
this.on("frame",this._handleFrameItems)):(delete n[t._id],--this._frameItemCount===0&&this.off("frame",this._handleFrameItems))},_handleFrameItems:function(t){for(var e in this.
_frameItems){var n=this._frameItems[e];n.item.emit("frame",new w(t,{time:n.time+=t.delta,count:n.count++}))}},_changed:function(){this._project._changed(4097),this.
_bounds=this._decomposed=A},getElement:function(){return this._element},getProject:function(){return this._project},getScope:function(){return this._scope},getPixelRatio:function(){
return this._pixelRatio},getResolution:function(){return this._pixelRatio*72},getViewSize:function(){var t=this._viewSize;return new me(t.width,t.height,this,"s\
etViewSize")},setViewSize:function(){var t=ht.read(arguments),e=t.subtract(this._viewSize);e.isZero()||(this._setElementSize(t.width,t.height),this._viewSize.set(
t),this._changed(),this.emit("resize",{size:t,delta:e}),this._autoUpdate&&this.update())},_setElementSize:function(t,e){var n=this._element;n&&(n.width!==t&&(n.
width=t),n.height!==e&&(n.height=e))},getBounds:function(){return this._bounds||(this._bounds=this._matrix.inverted()._transformBounds(new vt(new F,this._viewSize))),
this._bounds},setBounds:function(){this.fitBounds(vt.read(arguments))},getSize:function(){return this.getBounds().getSize()},isVisible:function(){return Pe.isInView(
this._element)},isInserted:function(){return Pe.isInserted(this._element)},getPixelSize:function(t){var e=ce.agent,n=this._element,i,r;if(n&&e&&e.firefox){var s=n.
parentNode,a=U.createElement("div");a.style.fontSize=t,s.appendChild(a),r=parseFloat(Pe.getStyles(a).fontSize),s.removeChild(a)}else if(i=this._context||Le.getContext(
1,1)){var o=i.font;i.font=t+" serif",r=parseFloat(i.font),i.font=o,i!==this._context&&Le.release(i)}else r=parseFloat(t);return r},getTextWidth:function(t,e,n,i){
var r=this._context||Le.getContext(1,1),s=0;if(r){var a=r.font,o=r.letterSpacing,u=r.direction,l=i||"ltr";r.font=t,r.letterSpacing=n,u!==l&&(r.direction=l);for(var h=0,
f=e.length;h<f;h++)s=Math.max(s,r.measureText(e[h]).width);r.font=a,r.letterSpacing=o,u!==l&&(r.direction=u),r!==this._context&&Le.release(r)}return s},getFontMetrics:function(t){
var e=this._context||Le.getContext(1,1),n=null;if(e){var i=e.font;e.font=t;var r=e.measureText("H"),s=r.fontBoundingBoxAscent,a=r.fontBoundingBoxDescent;s===A&&
(s=r.emHeightAscent,a=r.emHeightDescent),s!==A&&(n={ascent:s,descent:a}),e.font=i,e!==this._context&&Le.release(e)}return n}},w.each(["rotate","scale","shear","\
skew"],function(t){var e=t==="rotate";this[t]=function(){var n=arguments,i=(e?w:F).read(n),r=F.read(n,0,{readNull:!0});return this.transform(new Ot()[t](i,r||this.
getCenter(!0)))}},{_decompose:function(){return this._decomposed||(this._decomposed=this._matrix.decompose())},translate:function(){var t=new Ot;return this.transform(
t.translate.apply(t,arguments))},getCenter:function(){return this.getBounds().getCenter()},setCenter:function(){var t=F.read(arguments);this.translate(this.getCenter().
subtract(t))},getZoom:function(){var t=this._decompose().scaling;return(Math.abs(t.x)+Math.abs(t.y))/2},setZoom:function(t){t>0&&isFinite(t)&&this.transform(new Ot().
scale(t/this.getZoom(),this.getCenter()))},getRotation:function(){return this._decompose().rotation},setRotation:function(t){var e=this.getRotation();e!=null&&t!=
null&&this._matrix.prepend(new Ot().rotate(t-e,this.projectToView(this.getCenter())))},getScaling:function(){var t=this._decompose().scaling;return new Ft(t.x,t.
y,this,"setScaling")},setScaling:function(){var t=this.getScaling(),e=F.read(arguments,0,{clone:!0,readNull:!0});t&&e&&this.scale(e.x/t.x,e.y/t.y)},getMatrix:function(){
return this._matrix},setMatrix:function(){var t=this._matrix;t.set.apply(t,arguments)},transform:function(t){this._matrix.append(t)},fitBounds:function(t,e){t=vt.
read(arguments),e=w.read(arguments);var n=this._matrix,i=this._viewSize,r=n._transformBounds(t),s=new F(n._a,n._c).getLength(),a=new F(n._b,n._d).getLength(),o=[
i.width/r.width*s,i.height/r.height*a].filter(function(l){return l>0&&isFinite(l)});if(this.setCenter(t.getCenter()),o.length){var u=e==="cover"?Math.max.apply(
Math,o):Math.min.apply(Math,o);n.prepend(new Ot().scale(new F(u/s,u/a),i.divide(2)))}},scrollBy:function(){this.translate(F.read(arguments).negate())}}),{projectToView:function(){
return this._matrix._transformPoint(F.read(arguments))},viewToProject:function(){return this._matrix._inverseTransform(F.read(arguments))},getEventPoint:function(t){
var e=this._element,n=We.getOffset(t,e),i=Pe.getSize(e);if(!i.isZero()){var r=new ht(e.offsetWidth,e.offsetHeight);n=n.multiply(r.divide(i)).subtract(Pe.getInsets(
e,!0)).multiply(this.getViewSize().divide(r.subtract(Pe.getInsets(e))))}return this.viewToProject(n)}},{statics:{_views:[],_viewsById:{},_id:0,create:function(t,e){
U&&typeof e=="string"&&(e=U.getElementById(e));var n=W?sr:ze;return new n(t,e)}}},new function(){var t,e,n=!1,i=!1;function r(c){var y=We.getTarget(c);return y.
getAttribute&&ze._viewsById[y.getAttribute("id")]}function s(){var c=ze._focused;if(!c||!c.isVisible()){for(var y=0,P=ze._views.length;y<P;y++)if((c=ze._views[y]).
isVisible()){ze._focused=e=c;break}}}function a(c,y,P){c._handleMouseEvent("mousemove",y,P)}var o={};if(W){var u="touchstart",l="touchmove",h="touchend touchcan\
cel";"ontouchstart"in W&&W.navigator.userAgent.match(/mobile|tablet|ip(ad|hone|od)|android|silk/i)||(u+=" mousedown",l+=" mousemove",h+=" mouseup");var f={mouseout:function(c){
var y=ze._focused,P=We.getRelatedTarget(c);y&&(!P||P.nodeName==="HTML")&&a(y,c)},scroll:s};o[u]=function(c){var y=ze._focused=r(c);n||(n=!0,y._handleMouseEvent(
"mousedown",c))},f[l]=function(c){var y=ze._focused;if(!i){var P=r(c);P?y!==P&&(y&&a(y,c),t||(t=y),y=ze._focused=e=P):e&&e===y&&(t&&!t.isInserted()&&(t=null),y=
ze._focused=t,t=null,s())}y&&a(y,c)},f[u]=function(){i=!0},f[h]=function(c){var y=ze._focused;y&&n&&y._handleMouseEvent("mouseup",c),i=n=!1},We.add(U,f),We.add(
W,{load:s})}var g=!1,d=!1,p={doubleclick:"click",mousedrag:"mousemove"},m=!1,b,C,L,B,T,E,M,I;function _(c,y,P,k,V,R,H){var x=!1,z;function D(q,Z){if(q.responds(
Z)){if(z||(z=new or(Z,k,V,y||q,R?V.subtract(R):null)),q.emit(Z,z)&&(g=!0,z.prevented&&(d=!0),z.stopped))return x=!0}else{var G=p[Z];if(G)return D(q,G)}}for(;c&&
c!==H&&!D(c,P);)c=c._parent;return x}function v(c,y,P,k,V,R){return c._project.removeOn(P),d=g=!1,T&&_(T,null,P,k,V,R)||y&&y!==T&&!y.isDescendant(T)&&_(y,null,P===
"mousedrag"?"mousemove":P,k,V,R,T)||_(c,T||y||c,P,k,V,R)}function S(c,y){return y.modifiers&&Jn.modifiers.set(y.modifiers),{type:c,timeStamp:y.time!=null?y.time*
1e3:y.timeStamp!=null?y.timeStamp:Date.now(),button:y.button||0,cancelable:!0,defaultPrevented:!1,preventDefault:function(){this.defaultPrevented=!0},stopPropagation:function(){}}}
var N={mousedown:{mousedown:1,mouseup:1,mousedrag:1,click:1,doubleclick:1},mouseup:{mouseup:1,mousedrag:1,click:1,doubleclick:1},mousemove:{mousedrag:1,mousemove:1,
mouseenter:1,mouseleave:1}};return{_viewEvents:o,dispatchMouseEvent:function(c,y,P){if(!/^mouse(down|move|up)$/.test(c))throw new Error("Unknown mouse event typ\
e: '"+c+"'.");var k=S(c,P||{});return c==="mousedown"&&(ze._focused=this,i=n=!0),this._handleMouseEvent(c,k,new F(y),!0),c==="mouseup"&&(i=n=!1),k.defaultPrevented},
dispatchKeyEvent:function(c,y,P){if(!/^key(down|up)$/.test(c))throw new Error("Unknown key event type: '"+c+"'.");P=P||{},Jn._handleKey(c==="keydown",y,P.character,
S(c,P),this)},_handleMouseEvent:function(c,y,P,k){var V=this._itemEvents,R=V.native[c],H=c==="mousemove",x=this._scope.tool,z=this;function D(at){return V.virtual[at]||
z.responds(at)||x&&x.responds(at)}function q(at){if(z.responds("mouseup")||x&&x.responds("mouseup"))return!0;for(var ft=at;ft;ft=ft._parent)for(var ot in N.mouseup)
if(ft.responds(ot))return!0;return!1}y.shiftKey!==A&&Jn.modifiers.set({shift:y.shiftKey,control:y.ctrlKey,alt:y.altKey,meta:y.metaKey}),H&&n&&D("mousedrag")&&(c=
"mousedrag"),P||(P=this.getEventPoint(y));var Z=We.getTarget(y),G=H&&!n&&Z&&Z.nodeType===1&&!Z.contains(this._element),Y=k||!G&&this.getBounds().contains(P),et=R&&
Y&&z._project.hitTest(P,{tolerance:z._scope.settings.hitTolerance,fill:!0,stroke:!0}),J=et&&et.item||null,K=!1,j={};if(j[c.substr(5)]=!0,R&&J!==B&&(B&&_(B,null,
"mouseleave",y,P),J&&_(J,null,"mouseenter",y,P),B=J),m^Y&&(_(this,null,Y?"mouseenter":"mouseleave",y,P),K=!0),(Y||j.drag)&&!P.equals(C)&&(v(this,J,H?c:"mousemov\
e",y,P,C),K=!0),m=Y,j.down&&Y||j.up&&b){if(v(this,J,c,y,P,b),j.down){var nt=Date.now();if(I=!I&&J===E&&nt-M<300&&P.getDistance(b)<3,L=E=J,M=nt,!d&&J){for(var it=J;it&&
!it.responds("mousedrag");)it=it._parent;it&&(T=J)}b=P}else j.up&&(!d&&J===L&&v(this,J,I?"doubleclick":"click",y,P,b),L=T=null);m=!1,K=!0}C=P,K&&x&&(g=x._handleMouseEvent(
c,y,P,j)||g),y.cancelable!==!1&&(g&&!j.move||j.down&&q(J))&&y.preventDefault()},_handleKeyEvent:function(c,y,P,k){var V=this._scope,R=V.tool,H;function x(z){z.responds(
c)&&(ce=V,z.emit(c,H=H||new ar(c,y,P,k)))}x(this),R&&R.responds(c)&&x(R)},_countItemEvent:function(c,y){var P=this._itemEvents,k=P.native,V=P.virtual;for(var R in N)
k[R]=(k[R]||0)+(N[R][c]||0)*y;V[c]=(V[c]||0)+y},statics:{updateFocus:s,_resetState:function(){n=i=g=m=!1,t=e=b=C=L=B=T=E=M=I=null}}}}),sr=ze.extend({_class:"Can\
vasView",initialize:function(e,n){if(!(n instanceof W.HTMLCanvasElement)){var i=ht.read(arguments,1);if(i.isZero())throw new Error("Cannot create CanvasView wit\
h the provided argument: "+w.slice(arguments,1));n=Le.getCanvas(i)}var r=this._context=n.getContext("2d");r.save(),this._pixelRatio=1,/^off|false$/.test(tt.getAttribute(
n,"hidpi"))||(this._pixelRatio=W.devicePixelRatio||1),ze.call(this,e,n),this._needsUpdate=!0},remove:function t(){return this._context.restore(),t.base.call(this)},
_setElementSize:function t(e,n){var i=this._pixelRatio,r=this._element;if(t.base.call(this,e*i,n*i),!tt.hasAttribute(r,"resize")){var s=r.style,a=Pe.getStyles(r).
boxSizing==="border-box"?Pe.getInsets(r):new ht;s.width=e+a.width+"px",s.height=n+a.height+"px"}if(i!==1){var o=this._context;o.restore(),o.save(),o.scale(i,i)}},
getContext:function(){return this._context},update:function(t){if(!this._needsUpdate&&!t)return!1;var e=this._project,n=this._context,i=this._viewSize;return n.
clearRect(0,0,i.width+1,i.height+1),e&&(t&&e._bufferVersion++,e.draw(n,this._matrix,this._pixelRatio,this)),this._needsUpdate=!1,!0}}),ni=w.extend({_class:"Even\
t",initialize:function(e){this.event=e,this.type=e&&e.type},prevented:!1,stopped:!1,preventDefault:function(){this.prevented=!0,this.event.preventDefault()},stopPropagation:function(){
this.stopped=!0,this.event.stopPropagation()},stop:function(){this.stopPropagation(),this.preventDefault()},getTime:function(){return this.event.timeStamp/1e3},
getTimeStamp:function(){return this.event.timeStamp},getModifiers:function(){return Jn.modifiers}}),Ei=w.extend({_class:"DrawEvent",initialize:function(e){w.set(
this,e)},prevented:!1,preventDefault:function(){this.prevented=!0},stop:"#preventDefault"}),ar=ni.extend({_class:"KeyEvent",initialize:function(e,n,i,r){this.type=
e,this.event=n,this.key=i,this.character=r},toString:function(){return"{ type: '"+this.type+"', key: '"+this.key+"', character: '"+this.character+"', modifiers:\
 "+this.getModifiers()+" }"}}),Jn=new function(){var t={"	":"tab"," ":"space","\xA0":"space","\b":"backspace","\x7F":"delete",Spacebar:"space",Del:"delete",Win:"\
meta",Esc:"escape"},e={tab:"	",space:" ",enter:"\r"},n={},i={},r,s,a=new w({shift:!1,control:!1,alt:!1,meta:!1,capsLock:!1,space:!1}).inject({option:{get:function(){
return this.alt}},command:{get:function(){var l=ce&&ce.agent;return l&&l.mac?this.meta:this.control}}});function o(l){var h=l.key;return h=/^Arrow[A-Z]/.test(h)?
h.substr(5):h==="Unidentified"||h===A?String.fromCharCode(l.keyCode):h,t[h]||(h.length>1?w.hyphenate(h):h.toLowerCase())}function u(l,h,f,g,d){d||(ze.updateFocus(),
d=ze._focused,d&&!d.isVisible()&&(d=null)),f==null&&(f=l?e[h]||(h.length>1?"":h):i[h]||"");var p;if(n[h]=l,l?i[h]=f:delete i[h],h.length>1&&(p=w.camelize(h))in a){
a[p]=l;var m=ce&&ce.agent;if(p==="meta"&&m&&m.mac)if(l)r={};else{for(var b in r)b in i&&u(!1,b,r[b],g,d);r=null}}else l&&r&&(r[h]=f);d&&d._handleKeyEvent(l?"key\
down":"keyup",g,h,f)}return We.add(U,{keydown:function(l){var h=o(l);h.length>1||l.ctrlKey||l.altKey||l.metaKey?u(!0,h,null,l):s=h},keypress:function(l){if(s){var h=o(
l),f=l.charCode,g=f>=32?String.fromCharCode(f):h.length>1?"":h;h!==s&&(h=g.toLowerCase()),u(!0,h,g,l),s=null}},keyup:function(l){var h=o(l);h in i&&u(!1,h,i[h],
l)}}),We.add(W,{blur:function(l){for(var h in i)u(!1,h,i[h],l)}}),{_handleKey:u,modifiers:a,isDown:function(l){return!!n[l]}}},or=ni.extend({_class:"MouseEvent",
initialize:function(e,n,i,r,s){this.type=e,this.event=n,this.point=i,this.target=r,this.delta=s},toString:function(){return"{ type: '"+this.type+"', point: "+this.
point+", target: "+this.target+(this.delta?", delta: "+this.delta:"")+", modifiers: "+this.getModifiers()+" }"}}),zi=ni.extend({_class:"ToolEvent",_item:null,initialize:function(e,n,i){
this.tool=e,this.type=n,this.event=i},_choosePoint:function(t,e){return t||(e?e.clone():null)},getPoint:function(){return this._choosePoint(this._point,this.tool.
_point)},setPoint:function(t){this._point=t},getLastPoint:function(){return this._choosePoint(this._lastPoint,this.tool._lastPoint)},setLastPoint:function(t){this.
_lastPoint=t},getDownPoint:function(){return this._choosePoint(this._downPoint,this.tool._downPoint)},setDownPoint:function(t){this._downPoint=t},getMiddlePoint:function(){
return!this._middlePoint&&this.tool._lastPoint?this.tool._point.add(this.tool._lastPoint).divide(2):this._middlePoint},setMiddlePoint:function(t){this._middlePoint=
t},getDelta:function(){return!this._delta&&this.tool._lastPoint?this.tool._point.subtract(this.tool._lastPoint):this._delta},setDelta:function(t){this._delta=t},
getVelocity:function(){return this._velocity||this.tool._velocity.clone()},setVelocity:function(t){this._velocity=t},getElapsed:function(){return this._elapsed!=
null?this._elapsed:this.tool._elapsed},setElapsed:function(t){this._elapsed=t},getCount:function(){return this.tool[this._getCountName()]},setCount:function(t){
this.tool[this._getCountName()]=t},_getCountName:function(){return/^mouse(down|up)$/.test(this.type)?"_downCount":"_moveCount"},getItem:function(){if(!this._item){
var t=this.tool._scope.project.hitTest(this.getPoint());if(t){for(var e=t.item,n=e._parent;/^(Group|CompoundPath)$/.test(n._class);)e=n,n=n._parent;this._item=e}}
return this._item},setItem:function(t){this._item=t},toString:function(){return"{ type: "+this.type+", point: "+this.getPoint()+", count: "+this.getCount()+", m\
odifiers: "+this.getModifiers()+" }"}}),jr=rt.extend({_class:"Tool",_list:"tools",_reference:"tool",_events:["onMouseDown","onMouseUp","onMouseDrag","onMouseMov\
e","onActivate","onDeactivate","onEditOptions","onKeyDown","onKeyUp"],initialize:function(e){rt.call(this),this._moveCount=-1,this._downCount=-1,this.set(e)},getMinDistance:function(){
return this._minDistance},setMinDistance:function(t){this._minDistance=t,t!=null&&this._maxDistance!=null&&t>this._maxDistance&&(this._maxDistance=t)},getMaxDistance:function(){
return this._maxDistance},setMaxDistance:function(t){this._maxDistance=t,this._minDistance!=null&&t!=null&&t<this._minDistance&&(this._minDistance=t)},getEventInterval:function(){
return this._eventInterval},setEventInterval:function(t){this._eventInterval=t},getFixedDistance:function(){return this._minDistance==this._maxDistance?this._minDistance:
null},setFixedDistance:function(t){this._minDistance=this._maxDistance=t},_handleMouseEvent:function(t,e,n,i){ce=this._scope,i.drag&&!this.responds(t)&&(t="mous\
emove");var r=i.move||i.drag,s=this.responds(t),a=!1,o=this,u=e.timeStamp/1e3,l=this._time!=null?u-this._time:0,h=!i.down&&this._point&&l>0?n.subtract(this._point).
divide(l):new F;function f(d,p){var m=n,b=r?o._point:o._downPoint||m;if(r){if(o._moveCount>=0&&m.equals(b))return!1;if(b&&(d!=null||p!=null)){var C=m.subtract(b),
L=C.getLength();if(L<(d||0))return!1;p&&(m=b.add(C.normalize(Math.min(L,p))))}o._moveCount++}return o._point=m,o._lastPoint=b||m,o._velocity=h,o._elapsed=l,o._time=
u,i.down&&(o._moveCount=-1,o._downPoint=m,o._downCount++),!0}function g(){s&&(a=o.emit(t,new zi(o,t,e))||a)}if(i.down)f(),g(),this._eventInterval>0&&(clearInterval(
this._timer),this._timer=setInterval(function(){o.isActive()?(ce=o._scope,o._lastPoint=o._point,o._velocity=new F,o._elapsed=o._eventInterval/1e3,o._moveCount++,
o.responds("mousedrag")&&o.emit("mousedrag",new zi(o,"mousedrag",e))):clearInterval(o._timer)},this._eventInterval));else if(i.up)clearInterval(this._timer),f(null,
this._maxDistance),g();else if(s)for(;f(this._minDistance,this._maxDistance);)g();return a}}),ur=w.extend($,{_class:"Tween",statics:{easings:new w({linear:function(t){
return t},easeInQuad:function(t){return t*t},easeOutQuad:function(t){return t*(2-t)},easeInOutQuad:function(t){return t<.5?2*t*t:-1+2*(2-t)*t},easeInCubic:function(t){
return t*t*t},easeOutCubic:function(t){return--t*t*t+1},easeInOutCubic:function(t){return t<.5?4*t*t*t:(t-1)*(2*t-2)*(2*t-2)+1},easeInQuart:function(t){return t*
t*t*t},easeOutQuart:function(t){return 1- --t*t*t*t},easeInOutQuart:function(t){return t<.5?8*t*t*t*t:1-8*--t*t*t*t},easeInQuint:function(t){return t*t*t*t*t},easeOutQuint:function(t){
return 1+--t*t*t*t*t},easeInOutQuint:function(t){return t<.5?16*t*t*t*t*t:1+16*--t*t*t*t*t},easeInSine:function(t){return 1-Math.cos(t*Math.PI/2)},easeOutSine:function(t){
return Math.sin(t*Math.PI/2)},easeInOutSine:function(t){return(1-Math.cos(t*Math.PI))/2},easeInExpo:function(t){return t===0?0:Math.pow(2,10*t-10)},easeOutExpo:function(t){
return t===1?1:1-Math.pow(2,-10*t)},easeInOutExpo:function(t){return t===0||t===1?t:t<.5?Math.pow(2,20*t-10)/2:1-Math.pow(2,10-20*t)/2},easeInCirc:function(t){return 1-
Math.sqrt(1-t*t)},easeOutCirc:function(t){return Math.sqrt(1- --t*t)},easeInOutCirc:function(t){return t<.5?(1-Math.sqrt(1-4*t*t))/2:(1+Math.sqrt(1-4*--t*t))/2}})},
initialize:function t(e,n,i,r,s,a){this.object=e;var o=typeof s,u=o==="function";this.type=u?o:o==="string"?s:"linear",this.easing=u?s:t.easings[this.type],this.
duration=r,this.running=!1,this._then=null,this._startTime=null;var l=n||i;this._keys=l?Object.keys(l):[],this._parsedKeys=this._parseKeys(this._keys),this._from=
l&&this._getState(n),this._to=l&&this._getState(i),a!==!1&&this.start()},then:function(t){return this._then=t,this},start:function(){return this._startTime=null,
this.running=!0,this},stop:function(){return this.running=!1,this},update:function(t){if(this.running){t>=1&&(t=1,this.running=!1);for(var e=this.easing(t),n=this.
_keys,i=function(h){return typeof h=="function"?h(e,t):h},r=0,s=n&&n.length;r<s;r++){var a=n[r],o=i(this._from[a]),u=i(this._to[a]),l=o&&u&&o.multiply&&u.multiply?
u.subtract(o).multiply(e).add(o):(u-o)*e+o;this._setProperty(this._parsedKeys[a],l)}this.responds("update")&&this.emit("update",new w({progress:t,factor:e})),!this.
running&&this._then&&this._then(this.object)}return this},_events:{onUpdate:{}},_handleFrame:function(t){var e=this._startTime;e==null&&(e=this._startTime=t),this.
update((t-e)/this.duration)},_getState:function(t){for(var e=this._keys,n={},i=0,r=e.length;i<r;i++){var s=e[i],a=this._parsedKeys[s],o=this._getProperty(a),u;if(t){
var l=this._resolveValue(o,t[s]);this._setProperty(a,l),u=this._getProperty(a),u=u&&u.clone?u.clone():u,this._setProperty(a,o)}else u=o&&o.clone?o.clone():o;n[s]=
u}return n},_resolveValue:function(t,e){if(e){if(Array.isArray(e)&&e.length===2){var n=e[0];return n&&n.match&&n.match(/^[+\-\*\/]=/)?this._calculate(t,n[0],e[1]):
e}else if(typeof e=="string"){var i=e.match(/^[+\-*/]=(.*)/);if(i){var r=JSON.parse(i[1].replace(/(['"])?([a-zA-Z0-9_]+)(['"])?:/g,'"$2": '));return this._calculate(
t,e[0],r)}}}return e},_calculate:function(t,e,n){var i={"+":"add","-":"subtract","*":"multiply","/":"divide"}[e];if(t&&t[i])return t[i](n);switch(e){case"+":return t+
n;case"-":return t-n;case"*":return t*n;case"/":return t/n}},_parseKeys:function(t){for(var e={},n=0,i=t.length;n<i;n++){var r=t[n],s=r.replace(/\.([^.]*)/g,"/$\
1").replace(/\[['"]?([^'"\]]*)['"]?\]/g,"/$1");e[r]=s.split("/")}return e},_getProperty:function(t,e){for(var n=this.object,i=0,r=t.length-(e||0);i<r&&n;i++)n=n[t[i]];
return n},_setProperty:function(t,e){var n=this._getProperty(t,1);n&&(n[t[t.length-1]]=e)}}),hr={request:function(t){var e=new O.XMLHttpRequest;return e.open((t.
method||"get").toUpperCase(),t.url,w.pick(t.async,!0)),t.mimeType&&e.overrideMimeType(t.mimeType),e.onload=function(){var n=e.status;n===0||n===200?t.onLoad&&t.
onLoad.call(e,e.responseText):e.onerror()},e.onerror=function(){var n=e.status,i='Could not load "'+t.url+'" (Status: '+n+")";if(t.onError)t.onError(i,n);else throw new Error(
i)},e.send(null)}},Le=w.exports.CanvasProvider={canvases:[],getCanvas:function(t,e,n){if(!W&&!O.OffscreenCanvas)return null;typeof t=="object"&&(n=e,e=t.height,
t=t.width);for(var i=n&&n.minimum,r=this.canvases,s=function(h){return i?h.width>=t&&h.height>=e:h.width===t&&h.height===e},a=r.length-1,o=a;o>=0;o--)if(s(r[o])){
a=o;break}var u=a>=0?r.splice(a,1)[0]:W?U.createElement("canvas"):new O.OffscreenCanvas(t,e),l=u.getContext("2d",n||{});if(!l)throw new Error("Canvas "+u+" is u\
nable to provide a 2D context.");return s(u)?l.reset?l.reset():(l.setTransform(1,0,0,1,0,0),l.clearRect(0,0,u.width,u.height),l.globalAlpha=1,l.globalCompositeOperation=
"source-over",l.filter="none",l.shadowColor="transparent",l.shadowBlur=l.shadowOffsetX=l.shadowOffsetY=0):(u.width=t,u.height=e),u},getContext:function(t,e,n){var i=this.
getCanvas(t,e,n);return i?i.getContext("2d"):null},release:function(t){var e=t&&t.canvas?t.canvas:t;e&&e.getContext&&(e.width*e.height>256*256&&(e.width=e.height=
0),this.canvases.length<8&&this.canvases.push(e))}},mi=new function(){var t=Math.min,e=Math.max,n=Math.abs,i,r,s,a,o,u,l,h,f,g,d,p={add:function(){f=t(o+i,255),
g=t(u+r,255),d=t(l+s,255)},subtract:function(){f=e(o-i,0),g=e(u-r,0),d=e(l-s,0)},average:function(){f=(o+i)/2,g=(u+r)/2,d=(l+s)/2},"pin-light":function(){f=i<128?
t(o,2*i):e(o,2*i-255),g=r<128?t(u,2*r):e(u,2*r-255),d=s<128?t(l,2*s):e(l,2*s-255)},negation:function(){f=255-n(255-i-o),g=255-n(255-r-u),d=255-n(255-s-l)}};this.
nativeModes=w.each(["source-over","source-in","source-out","source-atop","destination-over","destination-in","destination-out","destination-atop","lighter","dar\
ker","copy","xor","multiply","screen","overlay","soft-light","hard-light","color-dodge","color-burn","darken","lighten","difference","exclusion","hue","saturati\
on","luminosity","color"],function(m){this[m]=!0},w.each(p,function(m,b){this[b]=!1},{})),this.process=function(m,b,C,L,B,T){var E=T.width,M=T.height,I=m==="nor\
mal",_=p[m];if(!_)C.save(),C.setTransform(1,0,0,1,0,0),C.globalAlpha=L,I||(C.globalCompositeOperation=m),C.drawImage(b.canvas,0,0,E,M,B.x,B.y,E,M),C.restore();else{
for(var v=C.getImageData(B.x,B.y,E,M),S=v.data,N=b.getImageData(0,0,E,M).data,c=0,y=S.length;c<y;c+=4){i=N[c],o=S[c],r=N[c+1],u=S[c+1],s=N[c+2],l=S[c+2],a=N[c+3],
h=S[c+3],_();var P=a*L/255,k=1-P;S[c]=P*f+k*o,S[c+1]=P*g+k*u,S[c+2]=P*d+k*l,S[c+3]=a*L+k*h}C.putImageData(v,B.x,B.y)}}},be=new function(){var t="http://www.w3.o\
rg/2000/svg",e="http://www.w3.org/2000/xmlns",n="http://www.w3.org/1999/xlink",i={href:n,xlink:e,xmlns:e+"/","xmlns:xlink":e+"/"};function r(o,u,l){return a(U.createElementNS(
t,o),u,l)}function s(o,u){var l=i[u],h=l?o.getAttribute(u)||o.getAttributeNS(l,u):o.getAttribute(u);return h==="null"?null:h}function a(o,u,l){for(var h in u){var f=u[h],
g=i[h];typeof f=="number"&&l&&(f=l.number(f)),g?o.setAttributeNS(g,h,f):o.setAttribute(h,f)}return o}return{svg:t,xmlns:e,xlink:n,create:r,get:s,set:a}},pi=w.each(
{fillColor:["fill","color"],fillRule:["fill-rule","string"],strokeColor:["stroke","color"],strokeWidth:["stroke-width","number"],strokeCap:["stroke-linecap","st\
ring"],strokeJoin:["stroke-linejoin","string"],strokeScaling:["vector-effect","lookup",{true:"none",false:"non-scaling-stroke"},function(t,e){return!e&&(t instanceof
on||t instanceof Ye||t instanceof xn)}],miterLimit:["stroke-miterlimit","number"],dashArray:["stroke-dasharray","array"],dashOffset:["stroke-dashoffset","number"],
paintOrder:["paint-order","order"],fontFamily:["font-family","string"],fontWeight:["font-weight","font"],fontSize:["font-size","number"],letterTracking:["letter\
-spacing","tracking"],justification:["text-anchor","lookup",{justify:"start",start:"start",end:"end",left:"start",center:"middle",right:"end"}],opacity:["opacit\
y","number",null,function(t,e){return e!==1}],blendMode:["mix-blend-mode","style",null,function(t,e){return e!=="normal"}]},function(t,e){var n=w.capitalize(e),
i=t[2];this[e]={type:t[1],property:e,attribute:t[0],toSVG:i,fromSVG:i&&w.each(i,function(r,s){this[r]=s},{}),exportFilter:t[3],get:"get"+n,set:"set"+n}},{});new function(){
var t,e,n;function i(c,y,P){var k=new w,V=c.getTranslation();if(y){var R;c.isInvertible()?(c=c._shiftless(),R=c._inverseTransform(V),V=null):R=new F,k[P?"cx":"x"]=
R.x,k[P?"cy":"y"]=R.y}if(!c.isIdentity()){var H=c.decompose();if(H){var x=[],z=H.rotation,D=H.scaling,q=H.skewing;V&&!V.isZero()&&x.push("translate("+t.point(V)+
")"),z&&x.push("rotate("+t.number(z)+")"),(!st.isZero(D.x-1)||!st.isZero(D.y-1))&&x.push("scale("+t.point(D)+")"),q.x&&x.push("skewX("+t.number(q.x)+")"),q.y&&x.
push("skewY("+t.number(q.y)+")"),k.transform=x.join(" ")}else k.transform="matrix("+c.getValues().join(",")+")"}return n=c,k}function r(c,y){for(var P=i(c._matrix),
k=c._children,V=be.create("g",P,t),R=0,H=k.length;R<H;R++){var x=k[R];if(x.isClipMask()){var z=s(x,y);M(x,z,"clip",y),be.set(V,{"clip-path":"url(#"+z.id+")"})}else{
var D=v(x,y);D&&V.appendChild(D)}}return V}function s(c,y){var P=be.create("clipPath");function k(V){if(V instanceof Fe)for(var R=V._children,H=0,x=R.length;H<x;H++)
R[H]._clipMask||k(R[H]);else{var z=v(V,y);z&&P.appendChild(z)}}return c instanceof Fe&&(c=c.clone({insert:!1}),c.matrix.apply(!0,!0)),k(c),P}function a(c,y){var P=i(
c._matrix,!0),k=c.getSize(),V=c.getImage(),R=y.embedImages==!1&&V&&V.src||c.toDataURL();if(P.x-=k.width/2,P.y-=k.height/2,y.reuseImages){var H=E(R,"image");return H||
(H=be.create("image",{width:k.width,height:k.height,href:R},t),M(R,H,"image",y)),P.href="#"+H.id,be.create("use",P,t)}else return P.width=k.width,P.height=k.height,
P.href=R,be.create("image",P,t)}function o(c,y){var P=y.matchShapes,k=h(c);if(P&&!k){var V=c.toShape(!1);if(V)return u(V,y)}var R=c._segments,H=R.length,x,z=i(c.
_matrix);if(P&&H>=2&&!c.hasHandles())if(H>2){x=c._closed?"polygon":"polyline";for(var D=[],q=0;q<H;q++)D.push(t.point(R[q]._point));z.points=D.join(" ")}else{x=
"line";var Z=R[0]._point,G=R[1]._point;z.set({x1:Z.x,y1:Z.y,x2:G.x,y2:G.y})}else x="path",z.d=c.getPathData(null,y.precision);return k&&(z["data-paper-segments"]=
k),be.create(x,z,t)}function u(c){var y=c._type,P=c._radius,k=i(c._matrix,!0,y!=="rectangle");if(y==="rectangle"){y="rect";var V=c._size,R=V.width,H=V.height;k.
x-=R/2,k.y-=H/2,k.width=R,k.height=H,P.isZero()&&(P=null)}return P&&(y==="circle"?k.r=P:(k.rx=P.width,k.ry=P.height)),be.create(y,k,t)}function l(c,y){var P=i(c.
_matrix),k=c.getPathData(null,y.precision),V=h(c);return k&&(P.d=k),V&&(P["data-paper-segments"]=V),be.create("path",P,t)}function h(c){for(var y=c._children||[
c],P=null,k=0,V=0,R=y.length;V<R;V++)for(var H=y[V]._segments,x=0,z=H.length;x<z;x++,k++){var D=H[x],q=D._name,Z=D._data,G=Z&&!w.equals(Z,{});if(q||G){var Y=(P=
P||{})[k]={};q&&(Y.name=q),G&&(Y.data=Z)}}return P&&JSON.stringify(P)}function f(c,y){var P=i(c._matrix,!0),k=c._definition,V=E(k,"symbol"),R=k._item,H=R.getStrokeBounds();
return V||(V=be.create("symbol",{viewBox:t.rectangle(H)}),V.appendChild(v(R,y)),M(k,V,"symbol",y)),P.href="#"+V.id,P.x+=H.x,P.y+=H.y,P.width=H.width,P.height=H.
height,P.overflow="visible",be.create("use",P,t)}function g(c,y){n.isIdentity()||(c=c.clone(),c.transform(n.inverted()));var P=E(c,"color");if(!P){var k=c.getGradient(),
V=k._radial,R=c.getOrigin(),H=c.getDestination(),x;if(V){var z=c.getAspect(),D=c.getHighlight(),q=R;if(x={r:R.getDistance(H)},z!==1){var Z=H.subtract(R).getAngle(),
G=new Ot().translate(R).rotate(Z).scale(1,z);q=new F,D&&(D=G._inverseTransform(D)),x.gradientTransform="translate("+t.point(R)+") rotate("+t.number(Z)+") scale(\
1,"+t.number(z)+")"}x.cx=q.x,x.cy=q.y,D&&(x.fx=D.x,x.fy=D.y)}else x={x1:R.x,y1:R.y,x2:H.x,y2:H.y};x.gradientUnits="userSpaceOnUse",P=be.create((V?"radial":"line\
ar")+"Gradient",x,t);for(var Y=k._stops,et=0,J=Y.length;et<J;et++){var K=Y[et],j=K._color,nt=j.getAlpha(),it=K._offset;x={offset:it??et/(J-1)},j&&(x["stop-color"]=
j.toCSS(!0)),nt<1&&(x["stop-opacity"]=nt),P.appendChild(be.create("stop",x,t))}M(c,P,"color",y)}return"url(#"+P.id+")"}function d(c,y){var P=n;P.isIdentity()||(c=
c.clone(),c.transform(P.inverted()));var k=E(c,"pattern");if(!k){var V=c.getPattern(),R=V._item,H=V.getTile(),x=V._spacing,z=new vt(H.getPoint(),H.getSize().add(
x)),D=i(c.getMatrix()).transform,q={x:z.x,y:z.y,width:z.width,height:z.height,viewBox:t.rectangle(z),patternUnits:"userSpaceOnUse"},Z=v(R,y);if(D&&(q.patternTransform=
D),k=be.create("pattern",q,t),!x.isZero()&&!H.contains(R.getStrokeBounds())){var G=new Ye.Rectangle({rectangle:H,insert:!1}),Y=s(G,y),et=be.create("g");M(G,Y,"c\
lip",y),et.setAttribute("clip-path","url(#"+Y.id+")"),et.appendChild(Z),Z=et}k.appendChild(Z),M(c,k,"pattern",y)}return n=P,"url(#"+k.id+")"}function p(c,y){var P=c.
getInternalBounds();if(!P.width||!P.height)return null;var k=c._style,V=k.getShadowColor(),R=k.getShadowOffset(),H=k.getShadowBlur()/2,x=c.getStrokeBounds(new Ot),
z=x.unite(new vt(x.getPoint().add(R),x.getSize())).expand(6*H),D=new Ot().scale(100/P.width,100/P.height).translate(P.getPoint().negate())._transformBounds(z),q=be.
create("filter");function Z(G,Y){q.appendChild(be.create(G,Y,t))}return w.each(["x","y","width","height"],function(G){q.setAttribute(G,t.number(D[G])+"%")}),H>0&&
Z("feGaussianBlur",{in:"SourceAlpha",stdDeviation:H,result:"blur"}),Z("feOffset",{in:H>0?"blur":"SourceAlpha",dx:R.x,dy:R.y,result:"offset"}),Z("feFlood",{"floo\
d-color":V.toCSS(!0),"flood-opacity":V.getAlpha(),result:"color"}),Z("feComposite",{in:"color",in2:"offset",operator:"in",result:"shadow"}),Z("feComposite",{in:"\
SourceGraphic",in2:"shadow",operator:"over"}),M(c,q,"filter",y),"url(#"+q.id+")"}function m(c,y){var P=i(c._matrix,!0),k=be.create("text",P,t),V=c._story,R=c._getLayout(),
H=c instanceof ki;function x(Pt,mt,re,Kt){re=w.set({},re),w.each(pi,function(Ht){if(Ht.property in V._paragraphKeys===Kt&&c[Ht.get]()===A){var jt=mt[Ht.get]();jt!==
A&&L(re,[],Ht,jt,y)}});var ne=be.create("tspan",re,t);return Pt!=null&&(ne.textContent=Pt),ne}function z(Pt,mt){for(var re=mt.pieces,Kt=[],ne=0,Ht=re.length;ne<
Ht;ne++){var jt=re[ne],Q=Kt[Kt.length-1];Q&&Q.style.equals(jt.style)?Q.content+=jt.content:Kt.push({content:jt.content,style:jt.style})}var yt=Kt.some(function(Et){
return x(null,Et.style,null,!1).attributes.length>0});if(yt)for(var ne=0,Ht=Kt.length;ne<Ht;ne++)Pt.appendChild(x(Kt[ne].content,Kt[ne].style,null,!1));else Pt.
textContent=Kt.map(function(Et){return Et.content}).join("")}if(H)if(R.length>1)for(var D=0,q=R.length;D<q;D++){var Z=R[D],G=V._getParagraph(Z.start).style,Y=c.
_getSide(G.getJustification(),G.getDirection()),et=x(null,G,{x:P.x+Z.x+(Y==="right"?Z.width:Y==="center"?Z.width/2:0),y:P.y+Z.y},!0);z(et,Z),k.appendChild(et)}else
R.length&&z(k,R[0]);else for(var J=c.getJustification(),K=J&&J!=="left"&&{"text-anchor":"start"},D=0,q=R.length;D<q;D++){for(var Z=R[D],j=Z.pieces,et=be.create(
"tspan",w.set({x:P.x+Z.x,y:P.y+Z.y},K),t),nt=0,it=j.length;nt<it;nt++){var at=j[nt],ft=at.rotation,ot=new F(at.dx||0,0).rotate(ft).add(at.x,Z.y+at.y),pt={x:P.x+
ot.x,y:P.y+ot.y};ft&&(pt.rotate=ft),et.appendChild(x(at.content,at.style,pt,!1))}k.appendChild(et)}return k}var b={Group:r,Layer:r,Raster:a,Path:o,Shape:u,CompoundPath:l,
SymbolItem:f,PointText:m,PathText:m,AreaText:m},C=w.each(["normal","multiply","screen","overlay","darken","lighten","color-dodge","color-burn","hard-light","sof\
t-light","difference","exclusion","hue","saturation","color","luminosity"],function(c){this[c]=!0},{});function L(c,y,P,k,V){var R=P.type;if(R==="color"&&k!=null){
var H=k.getAlpha();H<1&&(c[P.attribute+"-opacity"]=H)}if(R==="style")C[k]?y.push(P.attribute+": "+k):c["data-paper-blend-mode"]=k;else if(R==="font"){var x=(""+
k).match(/^(.*?)\s*\b(italic|oblique)\b\s*(.*)$/i);c[P.attribute]=x?(x[1]+" "+x[3]).trim()||"normal":k,x&&(c["font-style"]=x[2].toLowerCase())}else c[P.attribute]=
k==null?"none":R==="color"?k.gradient?g(k,V):k.pattern?d(k,V):k.toCSS(!0):R==="array"?k.join(","):R==="lookup"?P.toSVG[k]:R==="tracking"?k&&k/1e3+"em":k}function B(c,y,P,k){
var V={},R=!k&&c.getParent(),H=R&&(e[R._id]=e[R._id]||{}),x=c instanceof Fe,z=[];c._name!=null&&(V.id=c._name),w.each(pi,function(q){var Z=q.get,G=c[Z](),Y=q.type===
"color"&&G&&(G.gradient||G.pattern);R&&!(Z in H)&&(H[Z]=R[Z]()),G!==A&&(Y?!x:q.exportFilter?q.exportFilter(c,G):P.reduceAttributes==!1||!R||!w.equals(H[Z],G))&&
L(V,z,q,G,P)});var D=c._style.getShadowColor(!0)&&c.hasShadow()&&p(c,P);return D&&(V.filter=D),z.length&&(V.style=z.join(";")),c._visible||(V.visibility="hidden"),
be.set(y,V,t)}var T;function E(c,y){return T||(T={ids:{},svgs:{}}),c&&T.svgs[I(c,y)]}function M(c,y,P,k){T||E();var V=T.ids[P]=(T.ids[P]||0)+1;y.id=(k.idPrefix||
"")+P+"-"+V,T.svgs[I(c,P)]=y}function I(c,y){return y+"-"+(typeof c=="string"?c:c._id||c.__id||(c.__id=zt.get("svg")))}function _(c,y){var P=c,k=null;if(T){P=c.
nodeName.toLowerCase()==="svg"&&c;for(var V in T.svgs)k||(P||(P=be.create("svg"),P.appendChild(c)),k=P.insertBefore(be.create("defs"),P.firstChild)),k.appendChild(
T.svgs[V]);T=null}return e=null,y.asString?new O.XMLSerializer().serializeToString(P).replace(/<defs>|<\/filter>|<\/defs>/g,`$&
`):P}function v(c,y,P){var k=c.getEffectOutput();if(k)return k=k.clone({insert:!1}),k.transform(c._matrix),v(k,y,P);var V=b[c._class],R=V&&V(c,y);if(R){var H=y.
onExport,x=y.processNode||H&&function(D){return H(D.item,D.node,y)};x&&(R=x({item:c,node:R})||R);var z=JSON.stringify(c._data);z&&z!=="{}"&&z!=="null"&&R.setAttribute(
"data-paper-data",z),c instanceof In&&R.setAttribute("data-paper-layer","")}return R&&B(c,R,y,P)}function S(c){return c||(c={}),t=new ct(c.precision),e={},c}function N(c,y,P,k){
var V=k.matrix||P==="view"&&y._matrix,R=V&&Ot.read([V]),H=P==="view"?new vt([0,0],y.getViewSize()):P==="content"?Jt._getBounds(c,R,{stroke:!0}).rect:vt.read([P],
0,{readNull:!0}),x={version:"1.1",xmlns:be.svg,"xmlns:xlink":be.xlink};H&&(x.width=H.width,x.height=H.height,(H.x||H.x===0||H.y||H.y===0)&&(x.viewBox=t.rectangle(
H)));var z=be.create("svg",x,t),D=z;R&&!R.isIdentity()&&(D=z.appendChild(be.create("g",i(R),t)));for(var q=0,Z=c.length;q<Z;q++)D.appendChild(v(c[q],k,!0));return _(
z,k)}Jt.inject({exportSVG:function(c){c=S(c);var y=c.bounds;return y||c.matrix?N([this],this.getView(),y,c):_(v(this,c,!0),c)}}),tn.inject({exportSVG:function(c){
return c=S(c),N(this._children,this.getView(),w.pick(c.bounds,"view"),c)}})},new function(){var t={},e={},n,i={in:96,pt:1.3333333333333333,pc:16,cm:37.79527559055118,
mm:3.7795275590551185};function r(x){var z=/(in|pt|pc|cm|mm)\s*$/.exec(x);return parseFloat(x)*(z?i[z[1]]:1)}function s(x,z,D,q,Z,G){var Y=be.get(x,z)||G,et=Y==
null?q?null:D?"":0:D?Y:r(Y);return/%\s*$/.test(Y)?et/100*(Z?1:n[/x|^width/.test(z)?"width":"height"]):et}function a(x,z,D,q,Z,G,Y){return z=s(x,z||"x",!1,q,Z,G),
D=s(x,D||"y",!1,q,Z,Y),q&&(z==null||D==null)?null:new F(z,D)}function o(x,z,D,q,Z){return z=s(x,z||"width",!1,q,Z),D=s(x,D||"height",!1,q,Z),q&&(z==null||D==null)?
null:new ht(z,D)}function u(x,z,D,q){return x==="none"?null:z==="number"?r(x):z==="array"?x?x.split(/[\s,]+/g).map(r):[]:z==="color"?N(x,q)||x:z==="lookup"?D[x]:
z==="order"?/^(markers\s+)?stroke\b/.test(x)?"stroke":"fill":x}function l(x,z,D,q){var Z=x.childNodes,G=z==="clippath"||z==="mask",Y=z==="defs",et=z==="pattern",
J=x.hasAttribute("data-paper-layer")?In:Fe,K=new J,j=K._project,nt=j._currentStyle,it=n,at=[];if(!G&&!Y&&!et&&(K=_(K,x,D,q),j._currentStyle=K._style.clone()),z===
"svg"&&!q&&(n=new ht(s(x,"width",!1,!1,!1,"100%"),s(x,"height",!1,!1,!1,"100%"))),q)for(var ft=x.querySelectorAll("defs"),ot=0,pt=ft.length;ot<pt;ot++)R(ft[ot],
D,!1);for(var ot=0,pt=Z.length;ot<pt;ot++){var Pt=Z[ot],mt;Pt.nodeType===1&&!/^defs$/i.test(Pt.nodeName)&&(mt=R(Pt,D,!1))&&!(mt instanceof Tn)&&at.push(mt)}return K.
addChildren(at),G&&(K=_(K.reduce(),x,D,q),z==="mask"&&!h(K,be.get(x,"mask-type")==="alpha")&&console.warn("Approximating SVG mask '"+x.id+"' as a clipping mask.")),
j._currentStyle=nt,n=it,(G||Y)&&(K.remove(),K=null),K}function h(x,z){if(x.getOpacity()!==1)return!1;if(x instanceof Fe)return x._children.every(function(q){return h(
q,z)});var D=x.getFillColor();return(x instanceof on||x instanceof Ye)&&!x.hasStroke()&&!!D&&!D.gradient&&!D.pattern&&D.getAlpha()===1&&(z||D.getBrightness()===
1&&D.getSaturation()===0)}function f(x,z){for(var D=x.getAttribute("points").match(/[+-]?(?:\d*\.\d+|\d+\.?)(?:[eE][+-]?\d+)?/g),q=[],Z=0,G=D.length;Z<G;Z+=2)q.
push(new F(parseFloat(D[Z]),parseFloat(D[Z+1])));var Y=new ie(q);return z==="polygon"&&Y.closePath(),Y}function g(x){return on.create(x.getAttribute("d"))}function d(x,z,D){
var q=(s(x,"href",!0)||"").substring(1),Z=v(q,D),G=z==="radialgradient",Y;if(Z)Y=Z.getGradient(),Y._radial^G&&(Y=Y.clone(),Y._radial=G);else{for(var et=x.childNodes,
J=[],K=0,j=et.length;K<j;K++){var nt=et[K];nt.nodeType===1&&J.push(_(new vi,nt,D))}Y=new ti(J,G)}var it,at,ft,ot=s(x,"gradientUnits",!0)!=="userSpaceOnUse";G?(it=
a(x,"cx","cy",!1,ot,"50%","50%"),at=it.add(s(x,"r",!1,!1,ot,"50%"),0),ft=a(x,"fx","fy",!0,ot)):(it=a(x,"x1","y1",!1,ot,"0%","0%"),at=a(x,"x2","y2",!1,ot,"100%",
"0%"));var pt=_(new Ee(Y,it,at,ft),x,D);return pt._scaleToBounds=ot,null}function p(x,z,D){var q=l(x,z,D),Z=new vt(a(x),o(x)),G=s(x,"viewBox",!0),Y=new Ot().translate(
Z.getPoint());if(G){var et=new vt(u(G,"array"));Y.scale(Z.getSize().divide(et.getSize())).translate(et.getPoint().negate())}return q.transform(Y),_(new Ee(new ei(
q,{tile:Z})),x,D),null}var m={"#document":function(x,z,D,q){for(var Z=x.childNodes,G=0,Y=Z.length;G<Y;G++){var et=Z[G];if(et.nodeType===1)return R(et,D,q)}},g:l,
svg:l,clippath:l,mask:l,polygon:f,polyline:f,path:g,lineargradient:d,radialgradient:d,pattern:p,image:function(x,z,D){var q=new Gn({crossOrigin:D.crossOrigin,source:s(
x,"href",!0)}),Z=/none|x(Min|Mid|Max)Y(Min|Mid|Max)/.exec(s(x,"preserveAspectRatio",!0))||[null,"Mid","Mid"];return q.on("load",function(){var G=this.getSize(),
Y=o(x,null,null,!0)||G,et=a(x);if(Z[0]!=="none"){var J={Min:0,Mid:.5,Max:1},K=G.multiply(Math.min(Y.width/G.width,Y.height/G.height));et=et.add(Y.subtract(K).multiply(
[J[Z[1]],J[Z[2]]])),Y=K}var j=et.add(Y.divide(2));this._matrix.append(new Ot().translate(j).scale(Y.divide(G)))}),q},symbol:function(x,z,D,q){return new Tn(l(x,
z,D,q),!0)},defs:l,use:function(x,z,D){var q=(s(x,"href",!0)||"").substring(1),Z=v(q,D),G=a(x),Y=null;if(Z instanceof Tn)Y=Z.place(G);else if(Z&&!e[q]){e[q]=!0;
try{Y=R(V(q),D,!1).translate(G)}finally{delete e[q]}}return Y},circle:function(x){return new Ye.Circle(a(x,"cx","cy"),s(x,"r"))},ellipse:function(x){return new Ye.
Ellipse({center:a(x,"cx","cy"),radius:o(x,"rx","ry")})},rect:function(x){var z=s(x,"rx",!1,!0),D=s(x,"ry",!1,!0);return new Ye.Rectangle(new vt(a(x),o(x)),new ht(
z??(D||0),D??(z||0)))},line:function(x){return new ie.Line(a(x,"x1","y1"),a(x,"x2","y2"))},text:function(x){var z=new ki(a(x).add(a(x,"dx","dy"))),D=w.each(x.childNodes,
function(q){/^tspan$/i.test(q.nodeName)&&q.hasAttribute("y")&&this.push(q.textContent.trim())},[]);return z.setContent(D.length>1?D.join(`
`):x.textContent.trim()),z},switch:l};function b(x,z,D,q){if(x.transform){for(var Z=(q.getAttribute(D)||"").split(/\)\s*/g),G=new Ot,Y=0,et=Z.length;Y<et;Y++){var J=Z[Y];
if(!J)break;for(var K=J.split(/\(\s*/),j=K[0].trim(),nt=K[1].split(/[\s,]+/g),it=0,at=nt.length;it<at;it++)nt[it]=parseFloat(nt[it]);switch(j){case"matrix":G.append(
new Ot(nt[0],nt[1],nt[2],nt[3],nt[4],nt[5]));break;case"rotate":G.rotate(nt[0],nt[1]||0,nt[2]||0);break;case"translate":G.translate(nt[0],nt[1]||0);break;case"s\
cale":G.scale(nt);break;case"skewX":G.skew(nt[0],0);break;case"skewY":G.skew(0,nt[0]);break}}x.transform(G)}}function C(x,z,D,q,Z,G){var Y=N(z,G);if(Y)if(Y=Y.clone(),
Y.setClipMask(!0),x instanceof Fe)x.insertChild(0,Y);else return new Fe(Y,x)}function L(x,z,D){var q=D==="fill-opacity"?"getFillColor":"getStrokeColor",Z=x[q]&&
x[q]();Z&&Z.setAlpha(parseFloat(z))}var B="feOffset,feFlood,feComposite,feComposite";function T(x){var z=w.slice(x&&x.children||[]),D=z.map(function(J){return J.
nodeName}).join(),q=D==="feGaussianBlur,"+B&&z.shift();if(!q&&D!==B)return null;var Z=z[0],G=z[1],Y=new Ee(G.getAttribute("flood-color")||"black"),et=G.getAttribute(
"flood-opacity");return et&&Y.setAlpha(Y.getAlpha()*parseFloat(et)),{color:Y,blur:q?2*parseFloat(q.getAttribute("stdDeviation")):0,offset:new F(parseFloat(Z.getAttribute(
"dx"))||0,parseFloat(Z.getAttribute("dy"))||0)}}function E(x){var z=x.match(/^\s*drop-shadow\((.*)\)\s*$/),D=z&&z[1].match(/(?:rgba?|hsla?)\([^)]*\)|#[0-9a-f]+|\b[a-z]+\b/i),
q=z&&z[1].replace(D&&D[0],"").match(/-?[\d.]+/g);return q&&q.length>=2?{color:new Ee(D?D[0]:"black"),blur:parseFloat(q[2])||0,offset:new F(parseFloat(q[0]),parseFloat(
q[1]))}:null}var M=w.set(w.each(pi,function(x){this[x.attribute]=function(z,D,q,Z,G,Y){if(z[x.set]&&(z[x.set](u(D,x.type,x.fromSVG,Y)),x.type==="color")){var et=z[x.
get]();if(et&&et._scaleToBounds){var J=z.getBounds();et.transform(new Ot().translate(J.getPoint()).scale(J.getSize()))}}}},{}),{id:function(x,z){t[z]=x,x.setName&&
z!==+z+""&&x.setName(z)},"clip-path":C,mask:C,gradientTransform:b,patternTransform:b,transform:b,"fill-opacity":L,"stroke-opacity":L,visibility:function(x,z){x.
setVisible&&x.setVisible(z==="visible")},display:function(x,z){x.setVisible&&x.setVisible(z!==null)},filter:function(x,z){var D=z&&!(x instanceof Fe)&&x.setShadowColor&&
(/^url\(/.test(z)?T(V(S(z))):E(z));D&&(x.setShadowColor(D.color),x.setShadowBlur(D.blur),x.setShadowOffset(D.offset))},"data-paper-blend-mode":function(x,z){x.setBlendMode&&
x.setBlendMode(z)},"font-style":function(x,z){if(x.setFontWeight&&/^(italic|oblique)$/.test(z)){var D=(""+x.getFontWeight()).replace(/\s*\b(italic|oblique)\b/gi,
"");x.setFontWeight(/^(normal|400)$/.test(D)?z:D+" "+z)}},"letter-spacing":function(x,z){if(x.setLetterTracking){var D=parseFloat(z)||0;x.setLetterTracking(1e3*
(/em$/.test(z)?D:D/parseFloat(x.getFontSize())))}},"stop-color":function(x,z){x.setColor&&x.setColor(z)},"stop-opacity":function(x,z){x._color&&x._color.setAlpha(
parseFloat(z))},offset:function(x,z){if(x.setOffset){var D=z.match(/(.*)%$/);x.setOffset(D?D[1]/100:parseFloat(z))}},viewBox:function(x,z,D,q,Z){var G=new vt(u(
z,"array")),Y=o(q,null,null,!0),et,J;if(x instanceof Fe){var K=Y?Y.divide(G.getSize()):1,J=new Ot().scale(K).translate(G.getPoint().negate());et=x}else x instanceof
Tn&&(Y&&G.setSize(Y),et=x._item);if(et){if(I(q,"overflow",Z)!=="visible"){var j=new Ye.Rectangle(G);j.setClipMask(!0),et.addChild(j)}J&&et.transform(J)}}});function I(x,z,D){
var q=w.camelize(z),Z=x.style&&x.style[q];if(!Z){var G=x.attributes[z];Z=G&&G.value,!Z&&x.style&&D.node[q]!==D.parent[q]&&(Z=D.node[q])}return Z?Z==="none"?null:
Z:A}function _(x,z,D,q){var Z=z.parentNode,G={node:Pe.getStyles(z)||{},parent:!q&&Pe.getStyles(Z)||{}};return q&&!G.node.fill&&x.setFillColor&&x.setFillColor("b\
lack"),w.each(M,function(Y,et){var J=I(z,et,G);x=J!==A&&Y(x,J,et,z,G,D)||x}),x}function v(x,z){if(x&&!t[x]){var D=V(x);D&&R(D,z,!1)}return t[x]}function S(x){var z=x&&
x.match(/\((?:["'#]*)([^"')]+)/),D=z&&z[1];return D&&W?D.replace(W.location.href.split("#")[0]+"#",""):D}function N(x,z){var D=S(x),q=D&&v(D,z);return q&&q._scaleToBounds&&
(q=q.clone(),q._scaleToBounds=!0),q}function c(x){for(var z=null,D=x.attributes,q=x.getAttribute("data-paper-data"),Z=0,G=D.length;Z<G;Z++){var Y=D[Z].name.match(
/^data-(?!paper-)(.+)$/);Y&&(z=z||{},z[w.camelize(Y[1])]=D[Z].value)}return q?w.set(z||{},JSON.parse(q)):z}function y(x,z){var D=z.getAttribute("data-paper-segm\
ents");if(D){for(var q=JSON.parse(D),Z=x._children||[x],G=[],Y=0,et=Z.length;Y<et;Y++)G.push.apply(G,Z[Y]._segments);if(Math.max.apply(Math,Object.keys(q))<G.length)
for(var J in q){var K=q[J],j=G[J];K.name&&j.setName(K.name),K.data&&(j._data=K.data)}}}var P;function k(){if(!(P&&P.contentDocument)){P=U.createElement("iframe"),
P.setAttribute("sandbox","allow-same-origin"),P.style.cssText="position: absolute; visibility: hidden; width: 0; height: 0; border: 0",U.body.appendChild(P);var x=P.
contentDocument,z=x.createElement("meta");z.httpEquiv="Content-Security-Policy",z.content="default-src 'none'; style-src 'unsafe-inline'",x.head.appendChild(z)}
return P.contentDocument.body}function V(x){return k().ownerDocument.getElementById(x)}function R(x,z,D){var q=x.nodeName.toLowerCase(),Z=q!=="#document",G,Y,et;
D&&Z&&(n=ce.getView().getSize(),n=o(x,null,null,!0)||n,G=be.create("svg",{style:"stroke-width: 1px; stroke-miterlimit: 10"}),Y=x.parentNode,et=x.nextSibling,G.appendChild(
x),k().appendChild(G));var J=ce.settings,K=J.applyMatrix,j=J.insertItems,nt=m[q],it;try{J.applyMatrix=!1,J.insertItems=!1;try{it=nt&&nt(x,q,z,D)||null}finally{J.
insertItems=j,J.applyMatrix=K}if(it){Z&&it instanceof on&&y(it,x),Z&&nt!==l&&(it=_(it,x,z,D));var at=Z&&c(x);at&&(it._data=at);var ft=z.onImport,ot=Z&&(z.processItem||
ft&&function(pt){return ft(pt.node,pt.item,z)});ot&&(it=ot({item:it,node:x})||it),z.expandShapes&&it instanceof Ye&&(it.remove(),it=it.toPath())}}finally{G&&(G.
parentNode.removeChild(G),Y&&(et?Y.insertBefore(x,et):Y.appendChild(x))),D&&(t={})}return D&&it&&w.pick(z.applyMatrix,K)&&it.matrix.apply(!0,!0),it}function H(x,z,D){
if(!x)return null;z=typeof z=="function"?{onLoad:z}:z||{};var q=ce,Z=null;function G(K){try{var j=typeof K=="object"?K:new O.DOMParser().parseFromString(K.trim(),
"image/svg+xml");if(!j.nodeName)throw j=null,new Error("Unsupported SVG source: "+x);ce=q,Z=R(j,z,!0),(!z||z.insert!==!1)&&D._insertItem(A,Z);var nt=z.onLoad;nt&&
nt(Z,K)}catch(it){Y(it)}}function Y(K,j){var nt=z.onError;if(nt)nt(K,j);else throw new Error(K)}if(typeof x=="string"&&!/^[\s\S]*</.test(x)){var et=U.getElementById(
x);et?G(et):hr.request({url:x,async:!0,onLoad:G,onError:Y})}else if(typeof File<"u"&&x instanceof File){var J=new FileReader;return J.onload=function(){G(J.result)},
J.onerror=function(){Y(J.error)},J.readAsText(x)}else G(x);return Z}Jt.inject({importSVG:function(x,z){return H(x,z,this)}}),tn.inject({importSVG:function(x,z){
return this.activate(),H(x,z,this)}})};var ce=new(tt.inject(w.exports,{Base:w,Numerical:st,ChangeFlag:fe,Key:Jn,DomEvent:We,DomElement:Pe,document:U,window:W,PlacedSymbol:gi,
Symbol:Tn}));return ce.agent.node&&qi()(ce),typeof define=="function"&&define.amd?define("paper",ce):typeof Dn=="object"&&Dn&&(Dn.exports=ce),ce})(typeof self==
"object"?self:null)});var $r=Ri(Si(),1);var ee=Ri(Si(),1),vr=12,mr=Number.EPSILON*1024,pr=.995,ri=[{algorithm:"adaptive",splitSelfIntersectingCurves:!0,guardInsideJoins:!0,simplifySelfIntersectingStroke:!0,
adaptiveFallback:!0},{algorithm:"robust",splitSelfIntersectingCurves:!0,guardInsideJoins:!0,simplifySelfIntersectingStroke:!0,adaptiveFallback:!1},{algorithm:"s\
plit",splitSelfIntersectingCurves:!0,guardInsideJoins:!1,simplifySelfIntersectingStroke:!1,adaptiveFallback:!1},{algorithm:"legacy",splitSelfIntersectingCurves:!1,
guardInsideJoins:!1,simplifySelfIntersectingStroke:!1,adaptiveFallback:!1}],wr=ri.filter(function(O){return O.algorithm!=="robust"});function Ji(O){return O==="\
auto"?ri[0]:ri.find(function(A){return A.algorithm===O})||ri[0]}function Hi(O,A,W,U){var w=O.curve===A,$=A.getNormalAtTime(w?0:1).multiply(U),tt=O.point.add($),
rt=new ee.default.Segment(tt),dt=w?"handleOut":"handleIn";return rt[dt]=O[dt].add(W.subtract($).divide(2)),rt}function xi(O,A,W,U){U===void 0&&(U=0);var w=new ee.default.
Curve(O.segment1.handleOut.add(O.segment1.point),new ee.default.Point(0,0),new ee.default.Point(0,0),O.segment2.handleIn.add(O.segment2.point)).getNormalAtTime(
.5).multiply(A),$=Hi(O.segment1,O,w,A),tt=Hi(O.segment2,O,w,A),rt=Math.min(Math.abs(A)/10,1),dt=Math.max(rt*.25,1e-4);if(U>=vr||O.length<=dt)return[$,tt];var ct=new ee.default.
Curve($,tt),st=ct.getIntersections(ct),zt=ct.getPointAtTime(.5).getDistance(O.getPointAtTime(.5)),F=W.splitSelfIntersectingCurves?st.length>0||Math.abs(zt-Math.
abs(A))>rt:st.length===0&&Math.abs(zt-Math.abs(A))>rt;if(F){var Ft=O.divideAtTime(.5);if(Ft!=null)return xi(O,A,W,U+1).concat(xi(Ft,A,W,U+1))}return[$,tt]}function yr(O,A,W,U){
var w=O.point.subtract(W).add(A.point.subtract(W)).normalize(Math.abs(U)).add(W),$=new ee.default.Path.Arc({from:O.point,to:A.point,through:w,insert:!1});return O.
handleOut=$.firstSegment.handleOut,A.handleIn=$.lastSegment.handleIn,$.segments.length===3?$.segments[1]:null}function si(O,A){return O.x*A.y-O.y*A.x}function Sr(O,A,W,U){
var w=O.subtract(A),$=W.subtract(U),tt=si(O,A),rt=si(W,U);return new ee.default.Point(tt*$.x-w.x*rt,tt*$.y-w.y*rt).divide(si(w,$))}function br(O,A){var W,U=(W=O.
previous)===null||W===void 0?void 0:W.curve,w=O.curve;if(!U||!w)return!0;var $=U.getTangentAtTime(1),tt=w.getTangentAtTime(0),rt=si($,tt);return Math.abs(rt)<1e-9||
rt*A>0}function Wi(O,A,W,U,w,$,tt,rt){var dt=new ee.default.Curve(O[0],O[1]),ct=new ee.default.Curve(A[0],A[1]),st=dt.getIntersections(ct),zt=O[1].point.getDistance(
A[0].point),F=!tt||!rt.guardInsideJoins||br(W,w);if(W.isSmooth())A[0].handleOut=A[0].handleOut.project(W.handleOut),A[0].handleIn=O[1].handleIn.project(W.handleIn),
A[0].point=O[1].point.add(A[0].point).divide(2),O.pop();else if(st.length===0)if(zt>Math.abs(w)*.1)switch(U){case"miter":if(F){var Ft=Sr(dt.point2,dt.point2.add(
dt.getTangentAtTime(1)),ct.point1,ct.point1.add(ct.getTangentAtTime(0))),ht=Math.max(Ft.getDistance(dt.point2),Ft.getDistance(ct.point1));ht<Math.abs(w)*$&&O.push(
new ee.default.Segment(Ft))}break;case"round":if(F){var me=yr(O[1],A[0],W.point,w);me&&O.push(me)}break}else A[0].handleIn=O[1].handleIn,O.pop();else{var vt=dt.
divideAt(st[0]);if(vt){var Ft=vt.segment1,an=ct.divideAt(ct.getIntersections(dt)[0]);Ft.handleOut=an?an.segment1.handleOut:A[0].handleOut,O.pop(),A[0]=Ft}else A[0].
handleIn=O[1].handleIn,O.pop()}}function xr(O,A,W,U,w,$){for(var tt=W.segments,rt=O[0].slice(),dt=0;dt<O.length-1;++dt)Wi(O[dt],O[dt+1],tt[dt+1],A,U,w,W.closed,
$);return W.closed&&(Wi(O[O.length-1],rt,tt[0],A,U,w,W.closed,$),O[0][0]=rt[0]),O}function Ci(O){return O.children.length===1&&(O=O.children[0],O.remove()),O}function Cr(O){
var A=Math.max(O.bounds.width,O.bounds.height,1);return Math.max(A*A*mr,Number.EPSILON)}function kn(O){if(O instanceof ee.default.CompoundPath&&(O.children.filter(
function(W){return!W.closed}).forEach(function(W){return W.remove()}),O.children.length===1&&(O=Ci(O))),O.closed){var A=Cr(O);if(O.clockwise||O.reverse(),O=O.unite(
O,{insert:!1}),O=O.resolveCrossings(),O instanceof ee.default.CompoundPath&&(O.children.filter(function(W){return!W.closed||Math.abs(W.area)<A}).forEach(function(W){
return W.remove()}),O.children.length===1))return Ci(O)}return O}function Zi(O,A,W){var U=kn(O);if(W.simplifySelfIntersectingStroke&&li(U)>0){var w=U.clone({insert:!1});
w.simplify(Math.max(Math.min(Math.abs(A)*.02,.5),.1)),U=kn(w)}return U}function Ki(O,A){var W=O.segments[0].location.offset,U=O.segments[Math.max(1,Math.floor(O.
segments.length/2))].location.offset,w=(W+U)/3,$=A.getNearestLocation(O.getPointAt(w)).offset,tt=A.getNearestLocation(O.getPointAt(2*w)).offset;return $<tt}function Pr(O){
if(O.closed){var A=O.unite(O,{insert:!1});if(A instanceof ee.default.CompoundPath)return A.children.filter(function(W){return W.segments.length>1?!Ki(W,O):!0}).
forEach(function(W){return W.remove()}),Ci(A)}return O}function Wn(O){return O instanceof ee.default.CompoundPath?O.children.map(function(A){return A.segments}).
flat():O.segments}function Yi(O){return O.curves.some(function(A){return Number.isFinite(A.length)&&A.length>0})}function Mr(O,A){var W=Wn(O).slice();W.forEach(
function(U){A.contains(U.point)||U.remove()})}function Ir(O,A){var W=O.clone({insert:!1});return W.reduce({}),O.closed&&!O.clockwise&&(W.reverse(),A=-A),[W,A]}function Tr(O){
if(!O.closed||!O.applyMatrix||O.segments.length!==4)return null;var A=O.bounds,W=(A.width+A.height)/4,U=Math.max(W*1e-6,1e-7);if(W<=U||Math.abs(A.width-A.height)>
U)return null;var w=Math.max(W*5e-4,1e-6),$=A.center,tt=[0,.25,.5,.75,1],rt=O.curves.every(function(dt){return tt.every(function(ct){var st=dt.getPointAtTime(ct);
return Math.abs(st.getDistance($)-W)<=w})});return rt?W:null}function Or(O,A){var W=Tr(O);if(W===null)return null;var U=O.clockwise?A:-A,w=W+U,$=Math.max(W*1e-6,
1e-7);if(w<=$)return fi(O);var tt=new ee.default.Path.Circle({center:O.bounds.center,radius:w,insert:!1});return tt.clockwise!==O.clockwise&&tt.reverse(),tt}function ai(O,A,W,U,w){
var $,tt=Or(O,A);if(tt)return tt;var rt;$=Ir(O,A),rt=$[0],A=$[1];for(var dt=rt.curves.slice(),ct=dt.map(function(vt){return xi(vt,A,w)}).flat(),st=[],zt=0;zt<ct.
length;zt+=2)st.push(ct.slice(zt,zt+2));var F=xr(st,W,rt,A,U,w).flat(),Ft=Pr(new ee.default.Path({segments:F,insert:!1,closed:O.closed}));Ft.reduce({}),rt.closed&&
(rt.clockwise&&A<0||!rt.clockwise&&A>0)&&Mr(Ft,O),rt.clockwise!==O.clockwise&&Ft.reverse();var ht=kn(Ft);if(rt.closed&&A<0&&kr(rt,ht,A)){var me=ht.intersect(rt,
{insert:!1});ht.remove(),ht=kn(me)}return ht}function Gi(O,A,W){var U=O.point.add(A.point).divide(2),w=A.point.subtract(O.point).rotate(-90,new ee.default.Point(
0,0)).normalize(W),$=U.add(w),tt=new ee.default.Path.Arc({from:O.point,to:A.point,through:$,insert:!1});return tt.segments}function Ar(O,A,W,U){if(O instanceof ee.default.
CompoundPath){var w=O.children.map(function(st){return{c:st,a:Math.abs(st.area)}});w=w.sort(function(st,zt){return zt.a-st.a}),O=w[0].c}var $=O.segments.slice(),
tt=A.segments.slice();if(U==="round"){var rt=Gi(tt[tt.length-1],$[0],W),dt=Gi($[$.length-1],tt[0],W),ct=new ee.default.Path({segments:rt.concat($,dt,tt),closed:!0,
insert:!1});return ct.reduce({}),ct}else return new ee.default.Path({segments:$.concat(tt),closed:!0,insert:!1})}function Ui(O,A,W,U,w,$){A=O.closed&&!O.clockwise?
-A:A;var tt=ai(O,A,W,w,$),rt=ai(O,-A,W,w,$);if(O.closed)return Zi(tt.subtract(rt,{insert:!1}),A,$);var dt=rt,ct=new Array;rt instanceof ee.default.CompoundPath&&
(ct=rt.children.filter(function(ht){return ht.closed}),ct.forEach(function(ht){return ht.remove()}),dt=rt.children[0]),dt.reverse();var st=Ar(tt,dt,A,U);if(ct.length>
0)for(var zt=0,F=ct;zt<F.length;zt++){var Ft=F[zt];st=st.subtract(Ft,{insert:!1})}return Zi(st,A,$)}function $n(O){return O instanceof ee.default.CompoundPath?O.
children:[O]}function Fn(O){return Number.isFinite(O)}function li(O){if(!O.closed)return 0;try{var A=$n(O),W=0;return A.forEach(function(U,w){W+=U.getIntersections(
U).filter(function(tt){return tt.isCrossing()||tt.hasOverlap()}).length;for(var $=w+1;$<A.length;$+=1)W+=U.getIntersections(A[$]).filter(function(tt){return tt.
isCrossing()||tt.hasOverlap()}).length}),W}catch{return 0}}function $i(O){if(!(O instanceof ee.default.CompoundPath))return!1;var A=O.children;return A.some(function(W){
return!W.closed||W.segments.length===0})||li(O)>0}function Yn(O,A){A===void 0&&(A=16);var W=[];return $n(O).forEach(function(U){if(!(!U.length||U.segments.length===
0))for(var w=Math.min(A,Math.max(4,Math.ceil(U.length/30))),$=0;$<w;$+=1){var tt=U.closed?$/w:$/Math.max(w-1,1),rt=U.getPointAt(U.length*tt);rt&&W.push(rt)}}),W}
function kr(O,A,W){var U=Math.max(Math.abs(W)*.08,.5);return Yn(A).some(function(w){return!qn(O,w)&&Xn(O,w)>U})}function qn(O,A){try{return O.contains(A)}catch{
return!1}}function Xn(O,A){try{var W=O.getNearestLocation(A);return W?W.distance:Number.POSITIVE_INFINITY}catch{return Number.POSITIVE_INFINITY}}function Er(O,A){
var W=1e-7,U=O.time<=W||O.time>=1-W;if((A.join||"miter")!=="round"&&U)return!0;if(A.stroke&&(A.cap||"butt")!=="round"&&!O.path.closed){var w=Math.max(O.path.length*
1e-8,1e-7);return O.offset<=w||O.path.length-O.offset<=w}return!1}function Mn(O,A){O.indexOf(A)===-1&&O.push(A)}function Bn(O,A,W,U){U===void 0&&(U={});var w=new Array,
$=U.stroke?!0:O.closed,tt=Wn(A).length,rt=Math.abs(A.area||0),dt=Math.abs(W),ct=O.closed&&W<0&&!U.stroke,st=tt*.01,zt=0,F=0,Ft=A.bounds;tt===0&&(st+=ct?500:1e5,
Mn(w,"empty-result")),(!Ft||!Fn(Ft.x)||!Fn(Ft.y)||!Fn(Ft.width)||!Fn(Ft.height))&&(st+=1e5,Mn(w,"non-finite-bounds")),A.closed!==$&&!(ct&&tt===0)&&(st+=5e4,Mn(w,
"unexpected-closed-state"));var ht=li(A);if(ht>0&&(st+=ht*1e4,Mn(w,"self-intersection")),O.closed&&A.closed&&!U.stroke){var me=Math.abs(O.area||0);if(me>0&&W>0&&
rt<me*.95&&(st+=(me-rt)/me*2e3,Mn(w,"positive-offset-area-shrank")),me>0&&W<0&&rt>me*1.05&&(st+=(rt-me)/me*2e3,Mn(w,"negative-offset-area-grew")),me>0&&W>0){var vt=O.
bounds,an=A.bounds.center.getDistance(vt.center),En=Math.max(dt*1.15,Math.min(vt.width,vt.height)*.08);an>En&&(st+=(an-En)*80,Mn(w,"offset-center-shift"))}var Ot=Math.
max(dt*.08,.5),ke=W>=0?Yn(O):Yn(A);ke.forEach(function(bn){var tn=W>=0?A:O;!qn(tn,bn)&&Xn(tn,bn)>Ot&&(zt+=1)}),zt>0&&(st+=zt*150,Mn(w,W>=0?"source-outside-posit\
ive-offset":"negative-offset-outside-source"))}if(dt>.001){var fe=Math.max(dt*.7,.75);Yn(A).forEach(function(bn){var tn=null;try{tn=O.getNearestLocation(bn)}catch{
tn=null}tn&&Fn(tn.distance)&&tn.distance<fe&&!Er(tn,U)&&(F+=1)}),F>0&&(st+=F*200,Mn(w,"offset-distance-collapse"))}return{score:st,warnings:w,selfIntersections:ht,
containmentErrors:zt,distanceErrors:F,segmentCount:tt,area:rt}}function oi(O,A){return A===void 0&&(A=!1),O.warnings.some(function(W){return A||W!=="offset-dist\
ance-collapse"})}function Xi(O,A,W){return O.closed&&A<0&&W.segmentCount===0&&!ui(O,A)}function Qi(O,A,W){for(var U=null,w=null,$=null,tt=0,rt=wr;tt<rt.length;tt++){
var dt=rt[tt];try{var ct=W(dt),st=ct.quality||Bn(O,ct.result,A,ct.qualityOptions);if(st.algorithm=dt.algorithm,(!w||st.score<w.score)&&(U=ct.result,w=st),dt.algorithm===
"adaptive"&&(!oi(st,A<0&&!ct.qualityOptions.stroke)||Xi(O,A,st)))return ct.result}catch(zt){!$&&zt instanceof Error&&($=zt)}}if(!U)throw $||new Error("Unable to\
 offset path with any algorithm");return U}function ji(O){return O.closed&&(!O.clockwise||li(O)>0)?O.unite(O,{insert:!1}):O}function ii(O,A,W,U,w,$){if(O.segments.
length<=1)return null;Ki(O,A)||O.reverse();var tt=ai(O,W,U,w,$);return $i(tt)&&(tt=kn(tt)),tt.clockwise!==O.clockwise&&tt.reverse(),tt instanceof ee.default.CompoundPath?
(tt.applyMatrix=!0,tt.children):tt}function zr(O){var A=O.filter(function(U){return U.clockwise}).map(function(U){return{outer:U,holes:[]}}),W=new Array;return O.
filter(function(U){return!U.clockwise}).forEach(function(U){var w=Math.abs(U.area),$=-1,tt=Number.POSITIVE_INFINITY;A.forEach(function(rt,dt){var ct=Math.abs(rt.
outer.area);ct>w&&ct<tt&&rt.outer.contains(U.interiorPoint)&&($=dt,tt=ct)}),$>=0?A[$].holes.push(U):W.push(U)}),{groups:A,standalone:W}}function bi(O){return O instanceof
Array?new ee.default.CompoundPath({children:O,insert:!1}):O}function Lr(O,A,W,U,w){var $=O.children.filter(Yi),tt=$.filter(function(zt){return zt.clockwise}),rt=$.
filter(function(zt){return!zt.clockwise});if(tt.length===0||rt.length===0){var dt=$.map(function(zt){return ii(zt,O,A,W,U,w)});return new ee.default.CompoundPath(
{children:dt.flat().filter(function(zt){return!!zt}),insert:!1})}var ct=zr($),st=ct.groups.map(function(zt){var F=ii(zt.outer,O,A,W,U,w),Ft=bi(F);return zt.holes.
forEach(function(ht){var me=ii(ht,O,A,W,U,w);if(me){var vt=bi(me),an=Ft.subtract(vt,{insert:!1});Ft.remove(),vt.remove(),Ft=an}}),Ft});return ct.standalone.forEach(
function(zt){var F=ii(zt,O,A,W,U,w);F&&st.push(bi(F))}),st.length===1?st[0]:st.slice(1).reduce(function(zt,F){var Ft=zt.unite(F,{insert:!1});return zt.remove(),
F.remove(),Ft},st[0])}function Nr(O){if(!(O instanceof ee.default.CompoundPath))return!1;var A=O.children;return A.some(function(W){return W.clockwise})&&A.some(
function(W){return!W.clockwise})}function tr(O){return{algorithm:"robust",splitSelfIntersectingCurves:O.splitSelfIntersectingCurves,guardInsideJoins:O.guardInsideJoins,
simplifySelfIntersectingStroke:O.simplifySelfIntersectingStroke,adaptiveFallback:!1}}function Vn(O,A,W){try{O.push({result:W(),qualityOptions:A})}catch{}}function Pi(O,A,W){
var U=W[0];if(W.length===1)return U;for(var w=U.quality||Bn(O,U.result,A,U.qualityOptions),$=1;$<W.length;$+=1){var tt=W[$].quality||Bn(O,W[$].result,A,W[$].qualityOptions);
tt.score<w.score&&(U=W[$],w=tt)}return U.quality=w,U}function Mi(O,A,W){if(!O.closed||W>=0)return!1;var U=Yn(A).map(function($){return Xn(O,$)}).filter(Fn).sort(
function($,tt){return $-tt});if(U.length===0)return!1;var w=U.filter(function($){return $<Math.abs(W)*.7}).length;return w*2<U.length?!1:!Br(O,W)}function Br(O,A){
return Oi(O,Math.abs(A)*pr)!==null}function ui(O,A){var W=Math.abs(A),U=Math.max(W*1e-6,1e-7);return Oi(O,W+U)!==null}function Oi(O,A){var W=$n(O).map(function(fe){
return fe.interiorPoint}),U=O.bounds;W.push(U.center);for(var w=11,$=0;$<w;$+=1)for(var tt=0;tt<w;tt+=1)W.push(new ee.default.Point(U.left+U.width*(tt+.5)/w,U.top+
U.height*($+.5)/w));for(var rt=null,dt=0,ct=function(fe){if(!qn(O,fe))return!1;var bn=Xn(O,fe);return bn>dt&&(rt=fe,dt=bn),bn>=A?fe:null},st=0,zt=W;st<zt.length;st++){
var F=zt[st],Ft=ct(F);if(Ft)return Ft}for(var ht=U.width/w,me=U.height/w,vt=0;vt<6&&rt;vt+=1){for(var an=rt,En=new Array,$=-1;$<=1;$+=1)for(var tt=-1;tt<=1;tt+=
1)En.push(an.add(new ee.default.Point(ht*tt,me*$)));for(var Ot=0,ke=En;Ot<ke.length;Ot++){var F=ke[Ot],Ft=ct(F);if(Ft)return Ft}ht/=2,me/=2}return null}function fi(O){
var A=new ee.default.Path({insert:!1});return A.copyAttributes(O,!1),A}function Rr(O,A){var W=new Array,U=Math.max(.01,Math.min(A*.02,.5));if($n(O).forEach(function(dt){
var ct=dt.clone({insert:!1});ct.flatten(U),ct.segments.forEach(function(st){var zt=st.next;if(zt){var F=zt.point.subtract(st.point);if(!(F.length<=1e-8)){var Ft=F.
normalize(A),ht=Ft.rotate(90,new ee.default.Point(0,0)),me=new ee.default.Path({segments:[st.point.add(ht)],insert:!1});me.lineTo(zt.point.add(ht)),me.arcTo(zt.
point.add(Ft),zt.point.subtract(ht)),me.lineTo(st.point.subtract(ht)),me.arcTo(st.point.subtract(Ft),st.point.add(ht)),me.closed=!0,W.push(me)}}}),ct.remove()}),
W.length===0)return null;for(var w=W;w.length>1;){for(var $=new Array,tt=0;tt<w.length;tt+=2){if(tt+1===w.length){$.push(w[tt]);continue}var rt=w[tt].unite(w[tt+
1],{insert:!1});w[tt].remove(),w[tt+1].remove(),$.push(rt)}w=$}return w[0]}function Dr(O,A){var W=Rr(O,Math.abs(A));if(!W)return fi(O);var U=kn(O.subtract(W,{insert:!1}));
return W.remove(),U}function Fr(O,A,W){var U=Math.abs(W)*1.02,w=$n(O).some(function(dt){var ct=dt.interiorPoint;return qn(O,ct)&&Xn(O,ct)>=U&&!qn(A,ct)});if(w)return!0;
var $=Math.abs(O.area||0),tt=Math.abs(A.area||0);if($===0||tt>=$*.05)return!1;var rt=Oi(O,U);return rt!==null&&!qn(A,rt)}function Vr(O,A,W){var U=Bn(O,A,W,{join:"\
round"});return U.selfIntersections>0||U.containmentErrors>0||U.distanceErrors>0?!0:U.segmentCount===0?ui(O,W):ui(O,W)?Fr(O,A,W):!0}function qr(O,A,W,U,w){var $=Math.
abs(A)*4+Math.max(O.bounds.width,O.bounds.height),tt=new ee.default.Path.Rectangle({rectangle:O.bounds.expand($),insert:!1}),rt=tt.subtract(O,{insert:!1}),dt=Hn(
rt,Math.abs(A),W,U,w),ct=kn(tt.subtract(dt,{insert:!1}));return rt.remove(),dt.remove(),tt.remove(),ct}function Hr(O,A,W){if(!O.closed||W>=0||Wn(A).length===0)return!1;
var U=Math.abs(O.area||0);return U>0&&Math.abs(A.area||0)<=U*.4}function Wr(O,A,W,U){var w=Math.abs(O.area||0),$=Math.abs(A.area||0),tt=Math.abs(W.area||0),rt=Math.
max(w*1e-5,.5);if(Wn(W).length===0)return Wn(A).length>0;if(tt<=rt)return $>rt;var dt=$/tt,ct=U==="miter"?1.25:4;return dt<.9||dt>ct}function er(O,A,W,U,w){var $,
tt=tr(w),rt=new Array,dt=!1;if(Vn(rt,{join:W},function(){return Hn(O,A,W,U,tt)}),W!=="round"&&rt.length>0){var ct=rt[0];if(ct.quality=Bn(O,ct.result,A,ct.qualityOptions),
dt=Hr(O,ct.result,A),(!oi(ct.quality,A<0)||Xi(O,A,ct.quality))&&!Mi(O,ct.result,A)&&!dt)return ct}var st=rt.length;if(W!=="round"&&Vn(rt,{join:"round"},function(){
return Hn(O,A,"round",U,tt)}),rt.length===0)return{result:Hn(O,A,W,U,tt),qualityOptions:{join:W}};var zt=rt.length>st,F=dt&&zt&&Wr(O,rt[0].result,rt[st].result,
W),Ft=!!(!(($=rt[0])===null||$===void 0)&&$.quality&&oi(rt[0].quality,A<0)),ht=dt&&zt?F?rt[st]:Ft?Pi(O,A,rt):rt[0]:Pi(O,A,rt);return Mi(O,ht.result,A)?{result:fi(
O),qualityOptions:ht.qualityOptions}:ht}function Hn(O,A,W,U,w){if(w.adaptiveFallback)return er(O,A,W,U,w).result;var $=ji(O),tt=!Nr($),rt=$;if($ instanceof ee.default.
Path?rt=ai($,A,W,U,w):rt=Lr($,A,W,U,w),tt&&$i(rt)&&(rt=kn(rt)),w.guardInsideJoins&&W==="round"&&A<0&&O.closed&&Vr($,rt,A)){var dt=Dr($,A);rt.remove(),rt=dt,Mi($,
rt,A)&&(rt.remove(),rt=fi($))}var ct=A<0&&O.closed&&Wn(rt).length===0&&ui($,A);return ct&&(rt.remove(),rt=qr($,A,W,U,w)),rt.copyAttributes($,!1),rt.remove(),rt}
function Zr(O,A,W,U,w){return w===void 0&&(w="auto"),w==="auto"?Qi(O,A,function($){return $.adaptiveFallback?er(O,A,W,U,$):{result:Hn(O,A,W,U,$),qualityOptions:{
join:W}}}):Hn(O,A,W,U,Ji(w))}function Nn(O,A,W,U,w,$){if($.adaptiveFallback)return nr(O,A,W,U,w,$).result;var tt=ji(O),rt=tt;if(tt instanceof ee.default.Path)rt=
Ui(tt,A,W,U,w,$);else{var dt=tt.children.filter(Yi).flatMap(function(ct){return Ui(ct,A,W,U,w,$)});rt=dt.reduce(function(ct,st){return ct.unite(st,{insert:!1})})}
return rt.strokeWidth=0,rt.fillColor=tt.strokeColor,rt.shadowBlur=tt.shadowBlur,rt.shadowColor=tt.shadowColor,rt.shadowOffset=tt.shadowOffset,rt}function nr(O,A,W,U,w,$){
var tt=tr($),rt=new Array;if(Vn(rt,{stroke:!0,join:W,cap:U},function(){return Nn(O,A,W,U,w,tt)}),(W!=="round"||U!=="round")&&rt.length>0){var dt=rt[0];if(dt.quality=
Bn(O,dt.result,A,dt.qualityOptions),!oi(dt.quality))return dt}return W!=="round"&&Vn(rt,{stroke:!0,join:"round",cap:U},function(){return Nn(O,A,"round",U,w,tt)}),
U!=="round"&&Vn(rt,{stroke:!0,join:W,cap:"round"},function(){return Nn(O,A,W,"round",w,tt)}),W!=="round"&&U!=="round"&&Vn(rt,{stroke:!0,join:"round",cap:"round"},
function(){return Nn(O,A,"round","round",w,tt)}),rt.length===0?{result:Nn(O,A,W,U,w,tt),qualityOptions:{stroke:!0,join:W,cap:U}}:Pi(O,A,rt)}function Gr(O,A,W,U,w,$){
return $===void 0&&($="auto"),$==="auto"?Qi(O,A,function(tt){return tt.adaptiveFallback?nr(O,A,W,U,w,tt):{result:Nn(O,A,W,U,w,tt),qualityOptions:{stroke:!0,join:W,
cap:U}}}):Nn(O,A,W,U,w,Ji($))}function ci(O,A){if(!Number.isFinite(O))throw new TypeError("".concat(A," must be a finite number"))}function Ii(O){return O.curves.
some(function(A){return Number.isFinite(A.length)&&A.length>0})}function ir(O){var A,W,U,w,$=(A=O?.join)!==null&&A!==void 0?A:"miter",tt=(W=O?.cap)!==null&&W!==
void 0?W:"butt",rt=(U=O?.limit)!==null&&U!==void 0?U:10,dt=(w=O?.algorithm)!==null&&w!==void 0?w:"auto";if($!=="miter"&&$!=="bevel"&&$!=="round")throw new RangeError(
"Unsupported join type: ".concat(String($)));if(tt!=="butt"&&tt!=="round")throw new RangeError("Unsupported cap type: ".concat(String(tt)));if(ci(rt,"Miter limi\
t"),rt<0)throw new RangeError("Miter limit must be greater than or equal to zero");if(dt!=="auto"&&dt!=="adaptive"&&dt!=="robust"&&dt!=="split"&&dt!=="legacy")throw new RangeError(
"Unsupported offset algorithm: ".concat(String(dt)));return{join:$,cap:tt,limit:rt,algorithm:dt}}function Zn(O,A){if(!(O instanceof ee.default.Path)&&!(O instanceof
ee.default.CompoundPath))throw new TypeError("Offset source must be a Paper.js Path or CompoundPath");if(A){var W=O instanceof ee.default.CompoundPath?O.children:
[O],U=W.some(Ii);if(!U)throw new RangeError("Offset source must contain at least one non-zero-length curve")}}function Ti(O,A,W){(!W||W.insert!==!1)&&(O.parent||
ee.default.project.activeLayer).addChild(A)}function hi(O,A){var W=O instanceof ee.default.CompoundPath?O.children:[],U=!O.matrix.isIdentity()||W.some(function(tt){
return!tt.matrix.isIdentity()}),w=U||W.some(function(tt){return!Ii(tt)}),$=w?O.clone({insert:!1}):O;try{return U&&($ instanceof ee.default.CompoundPath&&$.children.
forEach(function(tt){tt.applyMatrix=!0}),$.applyMatrix=!0),w&&$ instanceof ee.default.CompoundPath&&$.children.slice().forEach(function(tt){Ii(tt)||tt.remove()}),
A($)}finally{$!==O&&$.remove()}}function Ur(O,A,W){ci(A,"Offset distance"),Zn(O,A!==0);var U=ir(W);if(A===0){var w=O.clone({insert:!1});return Ti(O,w,W),w}var $=hi(
O,function(tt){return tt!==O&&Zn(tt,!0),Zr(tt,A,U.join,U.limit,U.algorithm)});return Ti(O,$,W),$}function Jr(O,A,W){ci(A,"Offset distance"),Zn(O,!0);var U=ir(W),
w=hi(O,function($){return $!==O&&Zn($,!0),Gr($,Math.abs(A),U.join,U.cap,U.limit,U.algorithm)});return Ti(O,w,W),w}function Kr(O,A,W,U){return ci(W,"Offset dista\
nce"),Zn(O,!1),Zn(A,!1),hi(O,function(w){return hi(A,function($){return Bn(w,$,W,U||{})})})}var Yr=(function(){function O(){}return O.offset=function(A,W,U){return Ur(
A,W,U)},O.offsetStroke=function(A,W,U){return Jr(A,W,U)},O.analyze=function(A,W,U,w){return Kr(A,W,U,w)},O})();var export_paper=$r.default;export{Yr as PaperOffset,export_paper as paper};
/*! Bundled license information:

paper/dist/paper-core.js:
  (*!
   * Paper.js v0.17.0 - The Swiss Army Knife of Vector Graphics Scripting.
   * http://paperjs.org/
   *
   * Copyright (c) 2011 - 2020, Jürg Lehni & Jonathan Puckey
   * http://juerglehni.com/ & https://puckey.studio/
   *
   * Distributed under the MIT license. See LICENSE file for details.
   *
   * All rights reserved.
   *
   * Date: Tue Nov 3 20:27:46 2026 +0100
   *
   ***
   *
   * Straps.js - Class inheritance library with support for bean-style accessors
   *
   * Copyright (c) 2006 - 2020 Jürg Lehni
   * http://juerglehni.com/
   *
   * Distributed under the MIT license.
   *
   ***
   *
   * Acorn.js
   * https://marijnhaverbeke.nl/acorn/
   *
   * Acorn is a tiny, fast JavaScript parser written in JavaScript,
   * created by Marijn Haverbeke and released under an MIT license.
   *
   *)
*/
