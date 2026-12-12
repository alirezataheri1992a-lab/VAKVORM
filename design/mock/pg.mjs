import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b=await chromium.launch(); const out=process.argv[2]||'shots';
const pages=(process.argv[3]||'verbouwing,mijn-nederdam').split(',');
const res=[];
for(const w of [1440,1181,390,320]){
  const ctx=await b.newContext({viewport:{width:w,height:900}}); const p=await ctx.newPage();
  const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  for(const pg of ['_test',...pages]){
    await p.goto('file://'+process.cwd()+'/'+pg+'.html'); await p.waitForTimeout(400);
    const r=await p.evaluate(()=>{const hd=document.querySelector('.hd-in');const items=[...document.querySelectorAll('.hd-act > *, .nav li')].filter(e=>e.offsetParent);const tops=new Set(items.map(e=>Math.round(e.getBoundingClientRect().height)));return {sw:document.documentElement.scrollWidth,hdH:hd?hd.getBoundingClientRect().height:0,heights:[...tops]}});
    res.push([pg,w,JSON.stringify(r),errs.splice(0).join(' | ')]);
    if(pg!=='_test' && (w===1440||w===390)) await p.screenshot({path:`${out}/${pg}-${w}.png`,fullPage:true});
    if(pg==='_test' && (w===1440||w===390)){const el=await p.$('#ervaringen'); await el.screenshot({path:`${out}/rev-${w}.png`});}
    if(pg==='_test' && w===1181){await p.screenshot({path:`${out}/hd-1181.png`,clip:{x:0,y:0,width:1181,height:90}})}
  }
  await ctx.close();
}
console.log(res.map(r=>r.join('  ')).join('\n')); await b.close();
