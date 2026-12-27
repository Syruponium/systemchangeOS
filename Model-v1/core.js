import { verdieping } from "./verdieping.js";
import { reflect } from "./reflectie.js";
import motivation from "./motivatie.js";
import behavior from "./gedrag.js";
import { group, ranking } from "./ranking.js";
import issues from "./vraagstukken.js";
import { createProfile } from "./profielen.js";
import start from "./drijfveren.js";
import topics from "./interesses.js";

// Alle keuzelagen delen deze kaart. Nieuwe inhoud kan [kop, toelichting] gebruiken.
function renderCard(button, label, description, splitIssue) {
  let title = label;
  if (splitIssue && !description) {
    const parts = label.match(/^(.+?)[.:]\s+(.+)$/);
    if (parts) [,title,description] = parts;
  }
  button.classList.add("choice-card");
  const content = document.createElement("span");
  const heading = document.createElement("strong");
  heading.textContent = title;
  content.append(heading);
  if (description) {
    const detail = document.createElement("small");
    detail.textContent = description;
    content.append(detail);
  }
  button.replaceChildren(content);
}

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
    .journey main .choice-card {align-items:flex-start;line-height:1.4}
    .choice-card > span {min-width:0;overflow-wrap:anywhere}
    .choice-card strong {display:block;font-weight:700}
    .choice-card small {display:block;font-size:.875em;font-weight:400;line-height:1.5;margin-top:4px;color:#356454}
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
  let reasons, domains, motives, reactions, actions, answers, route;
  function reset() {
    reasons=group(); domains=group(); motives=group(); reactions=group(); actions=group();
    answers=new Map();
    route=[];
    show(0);
  }
  function prepareRoute() {
    route=domains.ids.filter(id=>issues.byTopic[id]);
    for (const id of answers.keys()) if (!route.includes(id)) answers.delete(id);
    for (const id of route) if (!answers.has(id)) answers.set(id,group());
  }
  function show(index) {
    const detail=verdieping(reactions);
    const groups=[reasons,domains,...route.map(id=>answers.get(id)),motives,reactions,actions];
    const names=["Startvragen","Interessegebieden",...route.map(id=>topics.options[id]),"Mijn motivatie","Mijn reacties","In de praktijk"];
    const short=step=>Object.fromEntries(Object.entries(step.options).map(([id,[label]])=>[id,label]));
    const labels=[start.options,topics.options,...route.map(id=>issues.byTopic[id]),short(motivation),short(behavior),short(detail)];
    const end=groups.length;
    const topic=route[index-2];
    const titles=[start.title,reasons.ids.length===1 ? topics.titles[reasons.ids[0]] : "Welke onderwerpen raken je?",...route.map(()=>issues.title),motivation.title,behavior.prompt,detail.title];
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
        [names[i],g.ids.length ? ranking(g,labels[i],()=>{if(index===end) report()}) : null]));
    }
    refresh();
    add("small","Module 1 · Maatschappelijke betrokkenheid / "+(names[index] && index<end ? names[index] : "Jouw keuzes"));
    if(topic) add("p","Verdieping "+(index-1)+" van "+route.length);
    add("h1",index<end ? titles[index] : "Je maatschappelijke betrokkenheid");
    if(index<end) {
      const g=groups[index];
      const descriptions=g===motives ? motivation.options : g===reactions ? behavior.options : g===actions ? detail.options : null;
      if(g===reactions) add("p","Denk aan verschillende situaties uit je leven, ook buiten de thema’s die je net koos.");
      if(g===actions) add("p","Denk terug aan een concreet moment. Wat deed je toen?");
      add("p","Kies één of meer antwoorden.");
      function choice(id,parent,updateCount) {
        const label=labels[index][id];
        const b=add("button",label,()=>{
          g.toggle(id);
          b.setAttribute("aria-pressed",g.ids.includes(id));
          next.disabled=!g.ids.length;
          if(updateCount) updateCount();
          refresh();
        });
        if(parent) parent.append(b);
        renderCard(b,label,descriptions?.[id]?.[1],Boolean(topic));
        b.setAttribute("aria-pressed",g.ids.includes(id));
      }
      if(topic) {
        for(const [heading,ids] of Object.entries(issues.headings[topic])) {
          const block=document.createElement("details");
          const summary=document.createElement("summary");
          summary.style.cssText="cursor:pointer;padding:14px 0;font-weight:600;border-bottom:1px solid #c9d8cd";
          const count=()=>ids.filter(id=>g.ids.includes(id)).length;
          function updateCount() {
            summary.textContent=heading+(count() ? " · "+count()+" gekozen" : "");
          }
          updateCount();
          block.open=count()>0;
          block.append(summary);
          panel.append(block);
          for(const id of ids) choice(id,block,updateCount);
        }
      } else for(const id of Object.keys(labels[index])) choice(id);
      const next=add("button",g===actions ? "Bekijk mijn eerste analyse →" : "Verder →",()=>{
        if(g===reactions) {
          const options=verdieping(reactions).options;
          const keep=actions.ids.filter(key=>Object.hasOwn(options,key));
          if(keep.length!==actions.ids.length) actions.ranked=false;
          actions.ids=keep;
        }
        if(index===1) prepareRoute();
        show(index+1);
      });
      next.className="next";
      next.disabled=!g.ids.length;
    } else {
      add("p","Je eerste analyse · Bij een rangschikking zie je de eerste keuze. Gelijkwaardige keuzes tellen allemaal mee.");
      add("section","").className="reflection";
      report();
    }
    function report() {
      const area=panel.querySelector(".reflection");
      area.replaceChildren();
      for(const [heading,body] of reflect({domains,answers,topics,issues,motives,motivation,reactions,behavior,actions,detail})) {
        const name=document.createElement("strong");
        name.textContent=heading;
        const line=document.createElement("p");
        line.textContent=body;
        area.append(name,line);
      }
    }
    if(index) add("button","← Terug",()=>show(index-1));
    add("button","Opnieuw beginnen",reset);
  }
  reset();
}
