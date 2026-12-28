// Een ontbrekende score blijft onbekend. Iedere startvraag heeft een eigen schaal.
export const scales = {
  boos: ["Boosheid","Hoe boos maakt elk onderwerp je?",["Helemaal niet boos","Een beetje boos","Matig boos","Boos","Heel boos"],"😐 😕 😠 😡 🤬"],
  praten: ["Praatstof","Hoeveel heb je hierover te vertellen?",["Niets","Een beetje","Redelijk wat","Veel","Eindeloos veel"],"💬 💬 💬 💬 💬"],
  interesse: ["Nieuwsgierigheid","Hoe nieuwsgierig maakt elk onderwerp je?",["Helemaal niet","Een beetje","Redelijk","Erg","Ontzettend"],"🔎 🔎 🔎 🔎 🔎"],
  frustratie: ["Frustratie","Hoeveel frustratie roept elk onderwerp bij je op?",["Geen","Een beetje","Matig","Veel","Heel veel"],"😌 😕 😣 😤 😫"]
};

export function shortlist(keys,scores,minimum) {
  return [...new Set(keys.flatMap(k=>Object.keys(scores[k]).filter(id=>scores[k][id]>=minimum)))];
}

export function scoreFields(keys,scores,topics) {
  return keys.map(k=>{
    const box=document.createElement("section");
    const rows=Object.entries(scores[k]).sort((a,b)=>b[1]-a[1]);
    for(const [id,n] of rows){
      const row=document.createElement("article");
      row.textContent=topics[id]+" · "+(n ? n+"/5" : "?");
      box.append(row);
    }
    return [scales[k][0],rows.length ? box : null];
  });
}

export function rate(add,key,values,topics,refresh,next) {
  const [,title,words,icons]=scales[key];
  add("style",`
    .journey .scale-key {position:sticky;top:0;background:#f6f7ef;padding:10px 0;font-size:13px;line-height:1.55;z-index:1}
    .journey .scale-row {background:white;border:1px solid #c9d8cd;border-radius:14px;padding:12px;margin:9px 0}
    .scale-row strong {display:block;margin-bottom:9px}
    .journey .scale-options {display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px}
    .journey main .scale-options button {padding:5px 0;display:grid;justify-items:center;justify-content:center;gap:2px;margin:0;font:600 14px system-ui;min-height:48px}
    .journey main .scale-options button::after {display:none}
    .journey main .scale-options button[aria-pressed=true] {background:#16463c;color:#fff}
    .scale-options span {font-size:18px}
  `);
  add("h1",title);
  add("div",words.map((w,i)=>(i+1)+" "+w).concat("? Weet ik nog niet").join("  ·  ")).className="scale-key";
  const progress=add("small","");
  const list=Object.entries(topics).filter(([id])=>id!=="open");
  const update=()=>progress.textContent=Object.keys(values).length+" van "+list.length+" beantwoord · overslaan mag";
  update();
  for(const [id,name] of list) {
    const row=add("div","");
    row.className="scale-row";
    const label=document.createElement("strong");
    label.textContent=name;
    const bar=document.createElement("div");
    bar.className="scale-options";
    bar.setAttribute("role","group");
    bar.setAttribute("aria-label",name);
    row.append(label,bar);
    const buttons=[1,2,3,4,5,0].map(n=>{
      const btn=document.createElement("button");
      const icon=document.createElement("span");
      icon.setAttribute("aria-hidden","true");
      icon.textContent=n ? icons.split(" ")[n-1] : "○";
      if(n && (key==="praten" || key==="interesse")) icon.style.fontSize=(10+n*2)+"px";
      btn.append(icon,String(n||"?"));
      btn.title=words[n-1] || "Weet ik nog niet";
      btn.setAttribute("aria-label",name+" · "+(n||"?")+" · "+btn.title);
      btn.setAttribute("aria-pressed",values[id]===n);
      btn.onclick=()=>{
        if(values[id]===n) delete values[id]; else values[id]=n;
        for(const b of buttons) b.setAttribute("aria-pressed",b===btn && values[id]===n);
        update();
        refresh();
      };
      bar.append(btn);
      return btn;
    });
  }
  add("button","Verder →",next).className="next";
}
