import behavior from "./gedrag.js";
import { group, ranking } from "./ranking.js";
import issues from "./vraagstukken.js";
import { createProfile } from "./profielen.js";
import start from "./drijfveren.js";
import topics from "./interesses.js";

export function mount(root) {
  const panel = document.createElement("main");
  const style = document.createElement("style");
  style.textContent = `
    body {margin:0;background:#f6f7ef;color:#143f36;font:16px system-ui}
    main {max-width:540px;margin:auto;padding:clamp(16px,5vw,40px)}
    small {font-weight:700;color:#397367}
    h1 {font-size:clamp(24px,5vw,34px);letter-spacing:-.04em;margin:16px 0}
    button {display:flex;justify-content:space-between;width:100%;margin:8px 0;
      border:1px solid #c9d8cd;border-radius:12px;padding:13px 16px;
      background:white;color:inherit;font:inherit;text-align:left;cursor:pointer}
    button:hover,button:focus-visible {background:#d9f2cc;border-color:#377558}
    main button[aria-pressed]::after {content:"○";margin-left:8px}
    main button[aria-pressed=true] {background:#d9f2cc;border-color:#377558}
    main button[aria-pressed=true]::after {content:"✓"}
    main button.next {background:#16463c;color:white}
    main button:disabled {opacity:.45;cursor:default}
    main h1 {font-size:clamp(21px,4vw,30px)}
  `;
  const profile = createProfile();
  const layout = document.createElement("div");
  layout.className = "journey";
  layout.append(profile.box,panel);
  root.replaceChildren(style,layout);
  let groups = [group(),group(),group(),group()];
  const names = ["Startvragen","Interessegebieden","Vraagstukken","Mijn reacties"];
  function show(index) {
    const [reasons,domains,questions,reactions] = groups;
    const available = Object.assign({},...domains.ids.map(id=>issues.byTopic[id] || {}));
    questions.ids = questions.ids.filter(id=>Object.hasOwn(available,id));
    if (questions.ids.length < 2) questions.ranked = false;
    const hasIssues = Object.keys(available).length > 0;
    const short = Object.fromEntries(Object.entries(behavior.options).map(([id,[label]])=>[id,label]));
    const labels = [start.options,topics.options,available,short];
    const end = labels.length;
    const titles = [start.title,reasons.ids.length===1 ? topics.titles[reasons.ids[0]] : "Welke onderwerpen raken je?",issues.title,behavior.title];
    window.scrollTo(0,0);
    panel.replaceChildren();
    function add(tag,text,action) {
      const el=document.createElement(tag);
      el.textContent=text;
      if(action) el.onclick=action;
      panel.append(el);
      return el;
    }
    function refresh() {
      profile.update(groups.slice(0,Math.min(index+1,end)).map((g,i)=>
        [names[i],g.ids.length ? ranking(g,labels[i]) : null]).filter((_,i)=>i!==2 || hasIssues));
    }
    refresh();
    add("small","systemchangeOS / "+(names[index] && index<end ? names[index] : "Jouw keuzes"));
    add("h1",index<end ? titles[index] : "Je profiel is bijgewerkt");
    if(index<end) {
      const g=groups[index];
      if(g===reactions) add("p",behavior.prompt);
      add("p","Kies één of meer antwoorden.");
      for(const [id,label] of Object.entries(labels[index])) {
        const b=add("button",label,()=>{
          g.toggle(id);
          b.setAttribute("aria-pressed",g.ids.includes(id));
          next.disabled=!g.ids.length;
          refresh();
        });
        if(g===reactions) {
          const line=document.createElement("span");
          const name=document.createElement("strong");
          name.textContent=label;
          const detail=document.createElement("small");
          detail.style.cssText="display:block;font-weight:400;margin-top:4px";
          detail.textContent=behavior.options[id][1];
          line.append(name,detail);
          b.replaceChildren(line);
        }
        b.setAttribute("aria-pressed",g.ids.includes(id));
      }
      const next=add("button","Verder →",()=>show(index===1 && !domains.ids.some(id=>Object.keys(issues.byTopic[id]||{}).length) ? 3 : index+1));
      next.className="next";
      next.disabled=!g.ids.length;
    } else add("p","Hier eindigt de eerste testversie.");
    if(index) add("button","← Terug",()=>show(index===3 && !hasIssues ? 1 : index-1));
    add("button","Opnieuw beginnen",()=>{groups=groups.map(()=>group());show(0)});
  }
  show(0);
}
