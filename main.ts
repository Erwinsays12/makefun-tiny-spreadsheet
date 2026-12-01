import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',mn=Math.min,ma=Math.max;
const E=c=>({e:c}),V=E('#VALUE!'),U=E('#NUM!'),D=E('#DIV/0!'),A=E('#N/A'),R=E('#REF!'),G=E('#NAME?');
const isE=v=>v?.e!==undefined,nu=v=>typeof v==='number',st=v=>typeof v==='string',bo=v=>typeof v==='boolean';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Z]\d{1,3}(?::[A-Z]\d{1,3})?)(?![A-Za-z0-9_.(])|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fin=x=>isFinite(x)?x:U;
const N=v=>{if(nu(v))return v;if(v===null)return 0;if(isE(v))return v;if(bo(v))return v?1:0;const m=NT.exec(v);return m?m[2]?+m[1]/100:+m[1]:V};
const T=v=>st(v)?v:v===null?'':isE(v)?v:bo(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>{if(bo(v))return v;if(isE(v))return v;if(v===null)return false;if(nu(v))return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>nu(v)?0:st(v)?1:2;
const ord=(a,b)=>{a??=nu(b)?0:st(b)?'':false;b??=nu(a)?0:st(a)?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
const cd=s=>new Date((s-25569)*864e5).toISOString().slice(0,10).split('-').map(Number);
const ch=s=>s.charCodeAt(0)-64;
function parse(s){s=s.replaceAll('$','');const t=[];let m;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);let i=0;
const op=v=>t[i]?.[5]===v,lv=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']],prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const p=x[3].split(':'),a=[ch(p[0]),+p[0].slice(1)];if(p.length<2)return['r',a[0],a[1],a[0],a[1]];const b=[ch(p[1]),+p[1].slice(1)];return['g',mn(a[0],b[0]),mn(a[1],b[1]),ma(a[0],b[0]),ma(a[1],b[1])]}if(x[4]){const w=x[4].toUpperCase();if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['x',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(0));i++;return['f',w,a]}const e=ex(0);i++;return e},un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim()),pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a},ex=d=>{let a=d>4?pc():ex(d+1);while(d<5&&t[i]&&lv[d].includes(t[i][5]))a=['b',t[i++][5],a,d>4?pc():ex(d+1)];return a};
return ex(0)}
const con=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function wb(text){const at=new Map(),od=[];
for(const ln of text.split('\n')){if(!ln)continue;const p=ln.split('\t'),ref=p[0],s=p[1],c=ch(ref),r=+ref.slice(1),f=s[0]==='=';const x={c,r,ref,f,t:f?s.slice(1):null,a:f?parse(s.slice(1)):null,v:f?undefined:con(s)};at.set(r*32+c,x);if(f)od.push(x)}
const F0=[...at.values()].filter(x=>x.f),dep=new Map();
for(const f of F0){const o=new Set();for(const m of f.t.matchAll(/\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?/g)){const a=ch(m[1]),b=+m[2],c=m[3]?ch(m[3]):a,d=m[4]?+m[4]:b;for(let r=mn(b,d);r<=ma(b,d);r++)for(let cc=mn(a,c);cc<=ma(a,c);cc++){const y=at.get(r*32+cc);if(y&&y.f)o.add(y)}}dep.set(f,[...o])}
const ci=new Set();
for(const f of F0){const sn=new Set(),q=[...dep.get(f)];while(q.length){const w=q.pop();if(w===f){ci.add(f);break}if(sn.has(w))continue;sn.add(w);for(const u of dep.get(w))q.push(u)}}
const val=(c,r)=>{const x=at.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(ci.has(x))return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v},rc=n=>'rg'.includes(n[0])?n:null,co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(val(c,r));return o},nums=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){const w=q?v:N(v);if(isE(w))return w;if(nu(w))o.push(w)}}return o},lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const d=ord(x,v);if(t===0){if(d===0)return k}else if(t===1?d<=0:d>=0)f=k;else break}return f},wh=v=>isE(v)?v:Math.trunc(v),wn=a=>wh(N(ev(a)));
function sd(a,l){const t=T(ev(a[0]));if(isE(t))return t;const n=a.length>1?wn(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){const v=N(ev(a[0]));if(isE(v))return v;const n=Math.floor(v);return n<61||n>2958465?U:cd(n)[k]}
const sm=a=>{const x=nums(a);return isE(x)?x:[x.reduce((s,y)=>s+y,0),x.length]},F={
SUM:[0,99,a=>{const s=sm(a);return isE(s)?s:fin(s[0])}],
AVERAGE:[0,99,a=>{const s=sm(a);return isE(s)?s:s[1]?fin(s[0]/s[1]):D}],
MIN:[0,99,a=>{const x=nums(a);return isE(x)?x:x.length?mn(...x):0}],MAX:[0,99,a=>{const x=nums(a);return isE(x)?x:x.length?ma(...x):0}],
COUNT:[0,99,a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){if(nu(v))n++;else if(!q&&(bo(v)||(st(v)&&!isE(N(v)))))n++}}return n}],
IF:[2,3,a=>{const c=B(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false}],
VLOOKUP:[3,4,a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const c=wn(a[2]);if(isE(c))return c;const p=a.length>3?B(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?A:val(q[1]+c-1,q[2]+k)}],
INDEX:[2,3,a=>{const q=rc(a[0]);if(!q)return V;let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length>2){c=wn(a[2]);if(isE(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return val(q[1]+c-1,q[2]+r-1)}],
MATCH:[2,3,a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a.length>2){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1}],
CONCAT:[0,99,a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t}}return s}],
LEFT:[1,2,a=>sd(a,1)],RIGHT:[1,2,a=>sd(a,0)],
LEN:[1,1,a=>{const t=T(ev(a[0]));return isE(t)?t:t.length}],
DATE:[3,3,a=>{const p=[];for(const x of a){const v=wn(x);if(isE(v))return v;p.push(v)}if(p[0]<1900||p[0]>9999)return U;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?U:s}],
YEAR:[1,1,a=>pt(a,0)],MONTH:[1,1,a=>pt(a,1)],DAY:[1,1,a=>pt(a,2)]};
function bn(o,a,b){if(o==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}if(o[0]>='<'&&o[0]<='>'){if(isE(a))return a;if(isE(b))return b;const d=ord(a,b);return o==='='?d===0:o==='<>'?d!==0:o==='<'?d<0:o==='>'?d>0:o==='<='?d<=0:d>=0}const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;if(o==='/')return y===0?D:fin(x/y);if(o!=='^')return fin(o==='+'?x+y:o==='-'?x-y:x*y);if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=Math.pow(x,y);return p!=p?U:fin(p)}
function ev(n){const k=n[0];if(k==='l')return n[1];if(k==='r')return val(n[1],n[2]);if(k==='g'||k==='x')return k==='g'?V:G;if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x}if(k==='p'){const x=N(ev(n[1]));return isE(x)?x:x/100}if(k==='f'){const f=F[n[1]];if(!f)return G;const a=n[2];return a.length<f[0]||a.length>f[1]?V:f[2](a)}return bn(n[1],ev(n[2]),ev(n[3]))}
const fmt=v=>isE(v)?v.e:bo(v)?v?'TRUE':'FALSE':st(v)?JSON.stringify(v):''+(v||0);
return od.map(x=>x.ref+'\t'+fmt(val(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
