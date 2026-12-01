import fs from'node:fs';
const E='#VALUE! #N/A #REF! #NUM! #DIV/0! #CIRC! #NAME?'.split(' ').map(e=>({e}));const[VL,NA,RF,NM,DV,CI,NE]=E;
const isE=v=>v?.e;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function parse(s,RL){const T=[];let i=0,m;TR.lastIndex=0;while(m=TR.exec(s))T.push(m);
const O=v=>T[i]&&T[i][5]===v;
function ex(p){let a,o;if(O('-')||O('+')){const q=T[i++][5];a=['u',q,ex(6)];}else a=pr();
while(O('%')){i++;a=['p',a];}
while(o=T[i]?.[5]){const b=o[1]?1:+'544332111'['^*/+-&=<>'.indexOf(o[0])];if(!(b>=p))break;i++;a=['b',o,a,ex(b+1)];}return a;}
function pr(){const t=T[i++];
if(t[1]!==undefined)return['l',+t[1]];
if(t[2]!==undefined)return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]!==undefined){const p=t[3].replaceAll('$','').split(':'),a=rc(p[0]),b=rc(p[1]||p[0]);
const g=p.length<2?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RL.push(g);return g;}
if(t[4]!==undefined){const w=t[4].toUpperCase();if(O('(')){i++;const A=[];while(!O(')')){A.push(ex(0));if(O(','))i++;else break;}i++;return['f',w,A];}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w];}
if(t[5]==='('){const e=ex(0);i++;return e;}}
return ex(0);}
const NUMRE=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const fin=x=>Number.isFinite(x)?x:NM;
const N=v=>{if(typeof v!='string')return isE(v)?v:+v;const m=NUMRE.exec(v);if(m===null)return VL;return m[2]?+m[1]/100:+m[1];};
const S=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const G=v=>{if(typeof v!='string')return isE(v)?v:v===null?false:+v!==0;v=v.toUpperCase();return v==='TRUE'?true:v==='FALSE'?false:VL;};
const rk=v=>v===+v?0:typeof v=='string'?1:2;
const z=t=>t===+t?0:typeof t=='string'?'':false;
const ord=(a,b)=>{if(a==null)a=z(b);if(b==null)b=z(a);
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}
return Math.sign(a-b);};
function evaluate(text){
const cells=[],at={};
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=rc(ref),x={f:ref,c,r};
if(s[0]==='='){const RL=[];x.ast=parse(s.slice(1),RL);x.refs=RL;x.fm=1;}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells.push(x);at[r*32+c]=x;}
const F=cells.filter(x=>x.fm);
for(const f of F){const out=new Set();
for(const e of f.refs){if(e[0]==='r'){const g=at[e[2]*32+e[1]];if(g&&g.fm)out.add(g);}
else for(const g of F)if(g.c>=e[1]&&g.c<=e[3]&&g.r>=e[2]&&g.r<=e[4])out.add(g);}
f.ds=out;}
const circ=new Set();
for(const f of F){const st=[f];let c=0;for(let i=0;i<st.length&&!c;i++){for(const w of st[i].ds)if(w===f)c=1;else if(!st.includes(w))st.push(w);}if(c)circ.add(f);}
const cv=(c,r)=>{const x=at[r*32+c];if(!x||!x.fm)return x?x.v:null;if(circ.has(x))return CI;x.v??=ev(x.ast)??0;return x.v;};
const rect=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cellsOf=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cv(c,r));return o;};
const nums=A=>{const o=[];for(const a of A){const q=rect(a);if(q===null){const v=N(ev(a));if(isE(v))return v;o.push(v);continue;}for(const v of cellsOf(q)){if(isE(v))return v;if(v===+v)o.push(v);}}return o;};
const look=(v,L,t)=>{let f=-1,k=-1;for(const x of L){k++;if(x==null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const Z=a=>{const v=N(ev(a));return isE(v)?v:Math.trunc(v);};
const ag=(A,f)=>{const x=nums(A);return isE(x)?x:f(x);};
function side(A,l){if(A.length>2||!A.length)return VL;const t=S(ev(A[0]));if(isE(t))return t;const q=A[1]?Z(A[1]):1;if(isE(q))return q;if(q<0)return VL;return l?t.slice(0,q):q?t.slice(-q):'';}
function part(A,k){if(A.length!==1)return VL;let q=N(ev(A[0]));if(isE(q))return q;if((q=Math.floor(q))<61||q>2958465)return NM;const d=new Date((q-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const FN={
SUM:A=>ag(A,x=>fin(x.reduce((a,b)=>a+b,0))),
AVERAGE:A=>ag(A,x=>x.length?fin(x.reduce((a,b)=>a+b,0)/x.length):DV),
MIN:A=>ag(A,x=>x.reduce((m,v)=>v<m?v:m,x[0]||0)),MAX:A=>ag(A,x=>x.reduce((m,v)=>v>m?v:m,x[0]||0)),
COUNT(A){let n=0;for(const a of A){const q=rect(a);if(q!==null){for(const v of cellsOf(q))n+=v===+v;continue;}const v=ev(a);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&!isE(N(v));}return n;},
IF(A){if(A.length<2||A.length>3)return VL;const c=G(ev(A[0]));if(isE(c))return c;return c?ev(A[1]):A[2]?ev(A[2]):false;},
VLOOKUP(A){if(A.length<3||A.length>4)return VL;const v=ev(A[0]);if(isE(v))return v;if(v===null)return NA;const q=rect(A[1]);if(q===null)return VL;const col=Z(A[2]);if(isE(col))return col;const ap=!A[3]||G(ev(A[3]));if(isE(ap))return ap;if(col<1)return VL;if(col>q[3]-q[1]+1)return RF;const k=look(v,cellsOf(['g',q[1],q[2],q[1],q[4]]),ap?1:0);if(k<0)return NA;return cv(q[1]+col-1,q[2]+k);},
INDEX(A){if(A.length<2||A.length>3)return VL;const q=rect(A[0]);if(q===null)return VL;let row=Z(A[1]),col=A[2]?Z(A[2]):1;if(isE(row))return row;if(isE(col))return col;if(!A[2]&&q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return VL;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return RF;return cv(q[1]+col-1,q[2]+row-1);},
MATCH(A){if(A.length<2||A.length>3)return VL;const v=ev(A[0]);if(isE(v))return v;if(v===null)return NA;const q=rect(A[1]);if(q===null)return VL;let t=A[2]?Z(A[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=look(v,cellsOf(q),t);return k<0?NA:k+1;},
CONCAT(A){let s='';for(const a of A){const q=rect(a);for(const v of q!==null?cellsOf(q):[ev(a)]){const t=S(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN(A){if(A.length!==1)return VL;const t=S(ev(A[0]));return isE(t)?t:t.length;},
DATE(A){if(A.length!==3)return VL;const p=A.map(Z);for(const x of p)if(isE(x))return x;if(p[0]<1900||p[0]>9999)return NM;const s=Math.round(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;if(!(s>=61&&s<=2958465))return NM;return s;},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function bin(o,a,b){
if(o==='&'){const s=S(a);if(isE(s))return s;const t=S(b);return isE(t)?t:s+t;}
if(/^[=<>]/.test(o)){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'<=':r<=0,'>':r>0,'>=':r>=0}[o];}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(o==='/')return y===0?DV:fin(x/y);
if(o==='^'){if(x===0&&y===0)return NM;if(x===0&&y<0)return DV;const p=x**y;return Number.isNaN(p)?NM:fin(p);}
return fin(o==='+'?x+y:o==='-'?x-y:x*y);}
function ev(n){switch(n[0]){
case 'l':return n[1];
case 'r':return cv(n[1],n[2]);
case 'g':return VL;
case 'n':return NE;
case 'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:x===0?0:-x;}
case 'p':{const x=N(ev(n[1]));return isE(x)?x:x/100;}
case 'f':{const f=FN[n[1]];return f===undefined?NE:f(n[2]);}
default:return bin(n[1],ev(n[2]),ev(n[3]));}}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return cells.map(x=>x.fm?x.f+'\t'+fmt(cv(x.c,x.r))+'\n':'').join('');}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of fs.readdirSync(I)){const d=I+'/'+id,e=O+'/'+id;fs.mkdirSync(e,{recursive:true});fs.writeFileSync(e+'/values.txt',evaluate(fs.readFileSync(d+'/workbook.txt','utf8')));}
