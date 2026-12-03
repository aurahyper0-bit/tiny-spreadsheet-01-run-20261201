import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),[VE,NA,RF,NM,DV,NU,CI]=['#VALUE!','#N/A','#REF!','#NAME?','#DIV/0!','#NUM!','#CIRC!'].map(E);
const e=v=>v&&typeof v=='object'&&typeof v.e=='string',R=v=>typeof v=='number'?0:typeof v=='string'?1:2,fn=x=>isFinite(x)?x:NU;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let mm;
const N=v=>typeof v=='number'?v:v===null?0:e(v)?v:typeof v=='boolean'?v?1:0:(mm=NT.exec(v))?mm[2]?+mm[1]/100:+mm[1]:VE;
const T=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:VE;
const X=(a,b)=>{if(a===null)a=[0,'',false][R(b)];if(b===null)b=[0,'',false][R(a)];const x=R(a),y=R(b);if(x!=y)return(x>y)-(x<y);if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const K=v=>e(v)?v:Math.trunc(v),S=s=>[s.charCodeAt(0)-64,+s.slice(1)],Z=(a,b)=>a<b?[a,b]:[b,a];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|([<>=]{1,2}|[-+*/^&%(),]))/y;
function U(s){s=s.trim();const o=[];let a=0,w;while(a<s.length){TR.lastIndex=a;w=TR.exec(s);if(!w)throw 0;a=TR.lastIndex;o.push(w[1]?[0,+w[1]]:w[2]?[1,w[2].slice(1,-1).replaceAll('""','"')]:w[3]?[2,w[3].replaceAll('$','')]:w[4]?[3,w[4].toUpperCase()]:[4,w[5]])}return o}
const Y=v=>e(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0);
function runWB(t){
const at=new Map(),vis=new Set();
for(const l of t.split('\n')){if(!l)continue;const i=l.indexOf('\t'),ref=l.slice(0,i),c=ref.charCodeAt(0)-64,r=+ref.slice(1),s=l.slice(i+1),f=s[0]=='=';at.set(r*32+c,{c,r,ref,a:f?P(s.slice(1)):0,v:f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
function V(c,r){const k=r*32+c,x=at.get(k);if(!x||!x.a)return x?x.v:null;if(x.v!==undefined)return x.v;if(vis.has(k))return CI;vis.add(k);const v=x.a();vis.delete(k);return x.v=v===null?0:v}
function C(q){const o=[];for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++)o.push(V(c,r));return o}
function M(a){const o=[];for(const n of a){const q=n.q;if(q){for(const v of C(q)){if(e(v))return v;typeof v=='number'&&o.push(v)}}else{const v=N(n());if(e(v))return v;o.push(v)}}return o}
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||R(x)!=R(v))continue;const o=X(x,v);if(t==0){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
const s=x=>x.reduce((a,b)=>a+b,0);
const G=(a,f)=>{const x=M(a);return e(x)?x:f(x)};
const n=a=>K(N(a()));
const Y2=(a,f)=>{const v=a[0]();if(e(v))return v;if(v===null)return NA;const q=a[1].q;return q?f(v,q):VE};
const A=(n,m,f)=>a=>a.length<n||a.length>m?VE:f(a);
const H=(a,l)=>{const t=T(a[0]());if(e(t))return t;const c=a.length==2?n(a[1]):1;if(e(c))return c;if(c<0)return VE;return l?t.slice(0,c):c==0?'':t.slice(-c)};
const J=(a,k)=>{let n=N(a[0]());if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return NU;const d=new Date(-2209161600000+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={SUM:a=>G(a,x=>fn(s(x))),AVERAGE:a=>G(a,x=>x.length?fn(s(x)/x.length):DV),MIN:a=>G(a,x=>x.length?Math.min(...x):0),MAX:a=>G(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const x of a){const q=x.q;if(q){for(const v of C(q))typeof v=='number'&&n++;continue}const v=x();typeof v=='number'?n++:typeof v!='object'&&!e(N(v))&&n++}return n},IF:A(2,3,a=>{const c=B(a[0]());if(e(c))return c;return c?a[1]():a.length==3?a[2]():false}),VLOOKUP:A(3,4,a=>Y2(a,(v,q)=>{const c=n(a[2]);if(e(c))return c;const p=a.length==4?B(a[3]()):true;if(e(p))return p;if(c<1)return VE;if(c>q[1]-q[0]+1)return RF;const k=L(v,C([q[0],q[0],q[2],q[3]]),p?1:0);return k<0?NA:V(q[0]+c-1,q[2]+k)})),INDEX:A(2,3,a=>{const q=a[0].q;if(!q)return VE;let r=n(a[1]);if(e(r))return r;let c=1;if(a.length==3){c=n(a[2]);if(e(c))return c}else if(q[2]==q[3]&&q[1]>q[0]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[3]-q[2]+1||c>q[1]-q[0]+1)return RF;return V(q[0]+c-1,q[2]+r-1)}),MATCH:A(2,3,a=>Y2(a,(v,q)=>{let t=1;if(a.length==3){t=n(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[2]!=q[3]&&q[0]!=q[1])return NA;const k=L(v,C(q),t);return k<0?NA:k+1})),CONCAT:a=>{let s='';for(const x of a){const q=x.q;for(const v of q?C(q):[x()]){const t=T(v);if(e(t))return t;s+=t}}return s},LEFT:A(1,2,a=>H(a,1)),RIGHT:A(1,2,a=>H(a,0)),LEN:A(1,1,a=>{const t=T(a[0]());return e(t)?t:t.length}),DATE:A(3,3,a=>{const p=[];for(const x of a){const v=n(x);if(e(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return NU;const y=Math.round((Date.UTC(p[0],p[1]-1,p[2])+2209161600000)/864e5);return y<61||y>2958465?NU:y}),YEAR:A(1,1,a=>J(a,0)),MONTH:A(1,1,a=>J(a,1)),DAY:A(1,1,a=>J(a,2))};
function Q(o,a,b){if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}if('<=>=<>'.includes(o)){if(e(a))return a;if(e(b))return b;const d=X(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0}const x=N(a),y=N(b);if(e(x))return x;if(e(y))return y;if(o=='+')return fn(x+y);if(o=='-')return fn(x-y);if(o=='*')return fn(x*y);if(o=='/')return y==0?DV:fn(x/y);if(x==0)return y==0?NU:y<0?DV:0;const p=Math.pow(x,y);return p!=p?NU:fn(p)}
function P(s){const t=U(s);let i=0;const pc={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},is=v=>t[i]&&t[i][0]==4&&t[i][1]==v;
const ex=v=>{let a=un();while(t[i]&&t[i][0]==4&&pc[t[i][1]]>=v){const o=t[i++][1],b=ex(pc[o]+1),c=a;a=()=>Q(o,c(),b())}return a};
const un=()=>{let a;if(is('-')||is('+')){const o=t[i++][1],b=un();a=o=='+'?()=>b():()=>{const x=N(b());return e(x)?x:-x||0}}else a=pr();while(is('%')){i++;const b=a;a=()=>{const x=N(b());return e(x)?x:x/100}}return a};
const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]<2)return()=>x[1];if(x[0]==2){const q=x[1].split(':'),a=S(q[0]),b=S(q[1]||q[0]);if(q.length<2){const f=()=>V(a[0],a[1]);f.q=[a[0],a[0],a[1],a[1]];return f}const f=()=>VE;f.q=[...Z(a[0],b[0]),...Z(a[1],b[1])];return f}if(x[0]==3){if(is('(')){i++;const g=[];while(!is(')')){g.push(ex(1));if(is(','))i++}i++;return()=>{const f=F[x[1]];return f?f(g):NM}}return()=>x[1]=='TRUE'?true:x[1]=='FALSE'?false:NM}if(x[1]=='('){const y=ex(1);i++;return y}throw 0};
const r=ex(1);if(i<t.length)throw 0;return r}
let o='';
for(const x of at.values())if(x.a)o+=x.ref+'\t'+Y(V(x.c,x.r))+'\n';
return o}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',runWB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
