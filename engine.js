const STOP=new Set('a an the is are do you your we our of in on to for and i me what which can could please tell about have has with want know explain kind al ghalbi هل ما هي هو ماذا من عن في على الي انا اريد الغالبي شركه'.split(' '));
const SYN={offer:'service',provide:'service',offering:'service',activity:'service',customer:'client',firm:'company',business:'company',located:'location',safety:'hse',established:'founded',staff:'manpower'};
function words(t){
  t=t.toLowerCase().replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const all=t.split(' ').map(w=>w.replace(/^و?ال(?=..)/,'').replace(/^([a-z]{3,}[^s])s$/,'$1'));
  const key=all.filter(w=>!STOP.has(w));
  return (key.length?key:all).map(w=>SYN[w]||w);
}
function near(a,b){
  if(a===b)return 1;
  if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>2)return 0;
  let p=[...Array(b.length+1).keys()];
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c;}
  const d=p[b.length];return d===1?.9:d===2&&a.length>6?.75:0;
}
function match(text,kb){
  const q=words(text);
  const docs=kb.filter(e=>e.on).map(e=>({e,v:[...e.q,...e.aq].map(words)}));
  const w=t=>Math.log(1+docs.length/(1+docs.filter(d=>d.v.some(v=>v.includes(t))).length));
  const cover=(x,y)=>x.reduce((s,t)=>s+w(t)*Math.max(0,...y.map(u=>near(t,u))),0)/x.reduce((s,t)=>s+w(t),0);
  const r=docs.map(d=>({e:d.e,s:Math.max(...d.v.map(v=>{const a=cover(q,v),b=cover(v,q);return a+b?2*a*b/(a+b):0}))})).sort((a,b)=>b.s-a.s);
  if(r[0].s>=.62&&r[0].s-r[1].s>=.05)return{type:'hit',e:r[0].e};
  if(r[0].s>=.4)return{type:'ask',list:r.filter(x=>x.s>=.4).slice(0,3).map(x=>x.e)};
  const related=/ghalbi|company|service|you|project|pipe|oil|gas|الشركه|الغالبي|شركة|خدم|لديكم|مشروع/i.test(text);
  return{type:related?'unknown':'offtopic'};
}
if(typeof module!=='undefined')module.exports={match};
