// 원본 '판매글 작성.numbers'(탭 6개)의 글자·가격만 바꿔 .numbers 파일을 만든다.
// 판매글 탭: @@C3@@ 같은 자리표시자와 가격 777777. 나머지 네 탭의 수식 결과에도 같은 표시가 있다.
// Cost 탭: 3~37행(상품 35줄). 글자 셀마다 고유한 문자열 키가 있어 키의 내용만 교체한다.
const FKNumbers=(()=>{
const ROWS=35,enc=new TextEncoder(),cat=a=>{const o=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let i=0;for(const x of a){o.set(x,i);i+=x.length}return o};
const rv=(b,i)=>{let r=0,m=1,x;do{x=b[i++];r+=(x&127)*m;m*=128}while(x>127);return[r,i]};
const wv=n=>{const o=[];while(n>127){o.push(n%128|128);n=Math.floor(n/128)}o.push(n);return Uint8Array.from(o)};
// protobuf: [필드, 종류, 값, 원본 바이트]
const parse=b=>{const o=[];let i=0;while(i<b.length){const s=i;let t,v,n;[t,i]=rv(b,i);const w=t&7;if(w===0)[v,i]=rv(b,i);else if(w===2){[n,i]=rv(b,i);v=b.subarray(i,i+n);i+=n}else if(w===5||w===1){n=w===5?4:8;v=b.subarray(i,i+n);i+=n}else throw Error('protobuf '+w);o.push([t>>>3,w,v,b.subarray(s,i)])}return o};
const num=(f,n)=>cat([wv(f*8),wv(n)]),len=(f,b)=>cat([wv(f*8+2),wv(b.length),b]);
const get=(p,f)=>(p.find(x=>x[0]===f)||[])[2];
function unsnappy(b){let[n,i]=rv(b,0);const o=new Uint8Array(n);let p=0;while(i<b.length){const t=b[i++],k=t&3;let l,d;
 if(k===0){l=t>>2;if(l>59){const c=l-59;l=0;for(let j=0;j<c;j++)l+=b[i++]*2**(8*j)}l++;o.set(b.subarray(i,i+l),p);p+=l;i+=l;continue}
 if(k===1){l=(t>>2&7)+4;d=(t>>5)<<8|b[i++]}else if(k===2){l=(t>>2)+1;d=b[i]|b[i+1]<<8;i+=2}else{l=(t>>2)+1;d=b[i]+b[i+1]*256+b[i+2]*65536+b[i+3]*16777216;i+=4}
 for(;l--;p++)o[p]=o[p-d]}return o}
const unIwa=b=>{const a=[];for(let i=0;i<b.length;){const n=b[i+1]|b[i+2]<<8|b[i+3]<<16;a.push(unsnappy(b.subarray(i+4,i+4+n)));i+=4+n}return cat(a)};
const iwa=b=>{const a=[];for(let i=0;i<b.length;i+=65536){const c=b.subarray(i,i+65536),s=cat([wv(c.length),Uint8Array.of(61<<2,c.length-1&255,c.length-1>>8),c]);a.push(Uint8Array.of(0,s.length&255,s.length>>8&255,s.length>>16),s)}return cat(a)};
// IWA 안의 모든 메시지를 fn(종류, 필드들)으로 고친다. fn이 null을 주면 그대로 둔다
function edit(file,fn){const b=unIwa(file),out=[];let i=0,hit=false;while(i<b.length){const[n,s]=rv(b,i),h=parse(b.subarray(s,s+n));i=s+n;const bodies=[];
 const h2=h.map(x=>{if(x[0]!==2)return x[3];const mi=parse(x[2]),L=get(mi,3)||0,raw=b.subarray(i,i+L);i+=L;const nb=fn(get(mi,1),raw);if(!nb){bodies.push(raw);return x[3]}hit=true;bodies.push(nb);return len(2,cat(mi.map(y=>y[0]===3?num(3,nb.length):y[3])))});
 const hh=cat(h2);out.push(wv(hh.length),hh,...bodies)}return hit?iwa(cat(out)):file}
function dec128(c,at,v,ex=-3){c.fill(0,at,at+16);for(let j=0;j<13&&v;j++){c[at+j]=v%256;v=Math.floor(v/256)}const e=0x1820+ex;c[at+14]=(e&127)<<1;c[at+15]=e>>7}
const COLS=[1,3,4,5,6,7,8,9],RATE={10:1.035,11:1.08,12:1.22},E4=x=>Math.round(x*10000);
// 수식 안의 배율 상수를 바꾼다 (실수값과 십진값 두 벌)
const big=n=>{const o=[];while(n>127n){o.push(Number(n&127n)|128);n>>=7n}o.push(Number(n));return Uint8Array.from(o)};
function rate(b,from,to){const f8=v=>{const a=new Uint8Array(8);new DataView(a.buffer).setFloat64(0,v,true);return a},F=f8(from),has=x=>{for(let i=0;i+8<=x.length;i++){let j=0;while(j<8&&x[i+j]===F[j])j++;if(j===8)return true}return false};let n=0;
 const fix=m=>{const p=parse(m),hit=p.some(x=>x[1]===1&&has(x[2]));return cat(p.map(x=>hit&&x[1]===1&&has(x[2])?(n++,cat([wv(x[0]*8+1),f8(to)])):hit&&x[0]===42?cat([wv(42*8),big(BigInt(E4(to)))]):hit&&x[0]===43?cat([wv(43*8),big(BigInt(0x1820-4)<<49n)]):x[1]===2&&has(x[2])?len(x[0],fix(x[2])):x[3]))};
 const o=fix(b);if(n!==1)throw Error('틀 형식이 다릅니다');return o}
function tile(p,rows,text,rates){return cat(p.map(x=>{if(x[0]!==5)return x[3];const r=parse(x[2]),ri=get(r,1)-2;if(ri<0||ri>=ROWS)return x[3];
 const d=rows[ri],buf=get(r,6),off=get(r,7),o2=off.slice(),dv=new DataView(off.buffer,off.byteOffset,off.length),d2=new DataView(o2.buffer),wide=get(r,8)?4:1;
 const at=[];for(let c=0;c<off.length/2;c++){const v=dv.getInt16(c*2,true);if(v>=0)at.push([c,v*wide])}
 const cells=[];let pos=0;at.forEach(([c,s],k)=>{let cell=buf.slice(s,k+1<at.length?at[k+1][1]:buf.length);const f=new DataView(cell.buffer).getUint32(8,true);
  if(COLS.includes(c)){if(cell[1]!==3||(f&15)!==8)throw Error('틀 형식이 다릅니다');const key=new DataView(cell.buffer).getUint32(12,true),t=d?d[c]:'';text.set(key,t||null);
   if(!t){cell=cat([cell.subarray(0,12),cell.subarray(16)]);cell[1]=0;cell[8]&=~8}}
  else if(RATE[c]){if(!(f&1))throw Error('틀 형식이 다릅니다');dec128(cell,12,d?Number(d[7]||0)*E4(rates[c]):0,-4)}
  d2.setInt16(c*2,pos/wide,true);cells.push(cell);pos+=cell.length});
 const nb=cat(cells);return len(5,cat(r.map(y=>y[0]===6?len(6,nb):y[0]===7?len(7,o2):y[3])))}))}
const strings=(p,text)=>cat(p.flatMap(x=>{if(x[0]!==3)return[x[3]];const e=parse(x[2]),k=get(e,1);if(!text.has(k))return[x[3]];const t=text.get(k);return t===null?[]:[len(3,cat(e.map(y=>y[0]===3?len(3,enc.encode(t)):y[3])))]}));
const T=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?n>>>1^0xEDB88320:n>>>1;return n>>>0});
const crc=b=>{let c=-1;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^c>>>8;return(c^-1)>>>0};
// 압축하지 않는 ZIP
function zip(files){const a=[],dir=[];let pos=0;const D=new Date(),tm=D.getHours()<<11|D.getMinutes()<<5|D.getSeconds()>>1,dt=D.getFullYear()-1980<<9|D.getMonth()+1<<5|D.getDate();
 for(const[name,b]of files){const n=enc.encode(name),h=new Uint8Array(30),v=new DataView(h.buffer),c=crc(b);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,2048,true);v.setUint16(10,tm,true);v.setUint16(12,dt,true);v.setUint32(14,c,true);v.setUint32(18,b.length,true);v.setUint32(22,b.length,true);v.setUint16(26,n.length,true);
  const e=new Uint8Array(46),w=new DataView(e.buffer);w.setUint32(0,0x02014b50,true);w.setUint16(4,20,true);e.set(h.subarray(4,30),6);w.setUint32(42,pos,true);dir.push(e,n);a.push(h,n,b);pos+=30+n.length+b.length}
 const ds=dir.reduce((s,x)=>s+x.length,0),z=new Uint8Array(22),v=new DataView(z.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,ds,true);v.setUint32(16,pos,true);return cat([...a,...dir,z])}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const dec=new TextDecoder(),MARK=/@@([A-Z]+\d+)@@/g,PRICE=777777;
// 판매글과 연결된 탭의 글자 교체: 문자열 목록(6005)과 서식 있는 글(2001)
function marks(type,raw,main){if(type!==6005&&type!==2001)return null;let hit=false;const put=x=>{const s=dec.decode(x[2]),t=s.replace(MARK,(m,k)=>main[k]||'');if(t===s)return x[3];hit=true;return len(3,enc.encode(t))};
 const p=parse(raw),o=cat(p.map(x=>x[0]!==3||x[1]!==2?x[3]:type===2001?put(x):(()=>{const e=parse(x[2]).map(y=>y[0]===3&&y[1]===2?put(y):y[3]);return len(3,cat(e))})()));return hit?o:null}
function price(raw,won){let hit=false;const o=cat(parse(raw).map(x=>{if(x[0]!==5)return x[3];const r=parse(x[2]),buf=get(r,6);if(!buf||!buf.length)return x[3];const off=get(r,7),dv=new DataView(off.buffer,off.byteOffset,off.length),w=get(r,8)?4:1,nb=buf.slice(),v=new DataView(nb.buffer);let h=false;
 for(let c=0;c<off.length/2;c++){const a=dv.getInt16(c*2,true)*w;if(a<0||!(v.getUint32(a+8,true)&1))continue;const e=((nb[a+27]&127)<<7|nb[a+26]>>1)-0x1820;let m=0;for(let j=12;j>=0;j--)m=m*256+nb[a+12+j];if(Math.round(m*10**e)===PRICE){dec128(nb,a+12,won*1000);h=true}}
 if(!h)return x[3];hit=true;return len(5,cat(r.map(y=>y[0]===6?len(6,nb):y[3])))}));return hit?o:null}
// main: 판매글 탭 {C3:'나이키',...,price:94000}
// rows: Cost 탭 [{1:코드,3:풋볼킷츠,4:인스타,5:번개장터,6:레사모,7:가격,8:번개,9:이베이}], 최대 35줄
// rates: {10:아임웹,11:번개,12:이베이} 배율
function build(tpl,main,rows,rates=RATE){const f=Object.entries(tpl).map(([n,s])=>[n,b64(s)]),text=new Map();let m=0,c=0,w=0;
 for(const x of f)if(x[0]==='Index/Tables/Tile.iwa')x[1]=edit(x[1],(t,raw)=>{c++;return tile(parse(raw),rows,text,rates)});
 for(const x of f){if(!/Tables\/(Tile|DataList)/.test(x[0])||x[0]==='Index/Tables/Tile.iwa')continue;
  if(x[0]==='Index/Tables/DataList-10144872-2.iwa')x[1]=edit(x[1],(t,raw)=>{c++;return strings(parse(raw),text)});
  else if(x[0]==='Index/Tables/DataList-10144852-2.iwa')x[1]=edit(x[1],(t,raw)=>t===6005?[10,11,12].reduce((b,k)=>E4(rates[k])===E4(RATE[k])?b:rate(b,RATE[k],rates[k]),raw):null);
  else if(/DataList/.test(x[0]))x[1]=edit(x[1],(t,raw)=>{const o=marks(t,raw,main);if(o)m++;return o});
  else x[1]=edit(x[1],(t,raw)=>{const o=price(raw,main.price||0);if(o)w++;return o})}
 if(c!==2||m<5||w!==4)throw Error('틀 형식이 다릅니다 '+[c,m,w]);return zip(f)}
return{ROWS,build,zip}})();
if(typeof module!=='undefined')module.exports=FKNumbers;
