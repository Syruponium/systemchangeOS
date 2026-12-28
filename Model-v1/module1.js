import { direction, parts, prompts } from "./richting.js";
import { rate, scoreFields, shortlist } from "./schalen.js";
import { nextSteps } from "./vervolg.js";
import { renderCard, cardCSS } from "./kaart.js";
import { verdieping } from "./verdieping.js";
import { reflect } from "./reflectie.js";
import motivation from "./motivatie.js";
import behavior from "./gedrag.js";
import { group, ranking } from "./ranking.js";
import issues from "./vraagstukken.js";
import { createProfile } from "./profielen.js";
import start from "./drijfveren.js";
import topics from "./interesses.js";

export function mount(root, context={}) {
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
    ${cardCSS}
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
  let scores, rounds, tools;
  let reasons, domains, motives, reactions, actions, answers, route;
  function reset() {
    tools=direction();
    rounds=[];
    scores=Object.fromEntries(Object.keys(start.options).map(k=>[k,{}]));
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
  function show(index,step=null) {
    const detail=verdieping(reactions);
    const groups=[reasons,domains,...route.map(id=>answers.get(id)),motives,reactions,actions];
    const names=["Startvragen","Interessegebieden",...route.map(id=>topics.options[id]),"Mijn motivatie","Mijn reacties","In de praktijk"];
    const short=step=>Object.fromEntries(Object.entries(step.options).map(([id,[label]])=>[id,label]));
    const labels=[start.options,topics.options,...route.map(id=>issues.byTopic[id]),short(motivation),short(behavior),short(detail)];
    const end=groups.length+2;
    const questions=new Map(route.flatMap(id=>answers.get(id).ids.map(key=>[
      key,topics.options[id]+" · "+issues.byTopic[id][key].split(/[.:]\s/)[0]
    ])));
    if(index>=groups.length) tools.prune(questions);
    context.complete?.(index===end);
    const topic=route[index-2];
    const titles=[start.title,"Welke onderwerpen wil je verder verkennen?",...route.map(()=>issues.title),motivation.title,behavior.prompt,detail.title];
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
      const fields=groups.slice(0,Math.min(index+1,end)).map((g,i)=>
        [names[i],g.ids.length ? ranking(g,labels[i],()=>{if(index===end) report()}) : null]);
      if(index>0) {
        if(step!==null) fields.pop();
        fields.splice(1,0,...scoreFields(rounds.slice(0,step===null ? rounds.length : step+1),scores,topics.options));
      }
      if(index>=groups.length) fields.push(...tools.fields().slice(0,index-groups.length+1));
      profile.update(fields);
    }
    refresh();
    const phase=index===end ? "Mijn overzicht" : index>=groups.length ? parts[index-groups.length+2] :
      step!==null && step<rounds.length ? parts[["boos","frustratie"].includes(rounds[step])?0:1] : names[index];
    add("small","Module 1 · Persoonlijke richting / "+phase);
    if(index===0){
      const overview=add("details","");
      const head=document.createElement("summary");
      head.textContent="1A – 1D · Bekijk de vier onderdelen";
      head.style.cursor="pointer";
      overview.append(head);
      parts.forEach((name,i)=>{
        const title=document.createElement("strong"), line=document.createElement("p");
        title.textContent=name;line.textContent=prompts[i];
        overview.append(title,line);
      });
    }
    if(index===groups.length || index===groups.length+1){
      const first=index===groups.length;
      add("h1",prompts[first?2:3]);
      if(first) tools.instruments(add,refresh);
      else tools.apply(add,questions,refresh);
      add("button",first?"Verder →":"Bekijk mijn eerste analyse →",()=>show(index+1)).className="next";
      add("button","← Terug",()=>show(index-1));
      add("button","Opnieuw beginnen",reset);
      return;
    }
    if(step!==null) {
      if(step<rounds.length) {
        add("p","Startvraag "+(step+1)+" van "+rounds.length);
        rate(add,rounds[step],scores[rounds[step]],topics.options,refresh,()=>show(1,step+1));
      } else {
        add("h1","Hoe wil je verder verkennen?");
        add("p","Een hoge score bij één startvraag is genoeg. Je kunt je selectie hierna aanpassen.");
        for(const [name,min] of [["Gericht verkennen",4],["Breder verkennen",3],["Zelf kiezen",0]]) {
          const ids=min ? shortlist(rounds,scores,min) : [];
          const b=add("button",name,()=>{
            domains=group();
            domains.ids=ids;
            show(1);
          });
          b.disabled=Boolean(min && !ids.length);
          renderCard(b,name,min ? "Vanaf "+min+" van 5 · "+ids.length+" onderwerpen" : "Begin met een lege selectie, los van je scores.");
        }
        if(domains.ids.length) add("button","Mijn vorige selectie behouden",()=>show(1));
      }
      add("button","← Terug",()=>step ? show(1,step-1) : show(0));
      add("button","Opnieuw beginnen",reset);
      return;
    }
    if(topic) add("p","Verdieping "+(index-1)+" van "+route.length);
    add("h1",index<end ? titles[index] : "Je persoonlijke richting");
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
      } else if(index===0){
        [["boos","frustratie"],["interesse","praten"]].forEach((ids,i)=>{
          add("strong",parts[i]);
          add("p",prompts[i]);
          ids.forEach(id=>choice(id));
        });
      } else for(const id of Object.keys(labels[index])) choice(id);
      const next=add("button","Verder →",()=>{
        if(g===reactions) {
          const options=verdieping(reactions).options;
          const keep=actions.ids.filter(key=>Object.hasOwn(options,key));
          if(keep.length!==actions.ids.length) actions.ranked=false;
          actions.ids=keep;
        }
        if(index===0) {
          rounds=[...reasons.ids];
          show(1,0);
          return;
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
      if(tools.links.size) {
        add("strong","Mijn toepassingen");
        for(const link of tools.links.values()) add("p",link);
      }
      nextSteps(panel,context);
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
    if(index) add("button","← Terug",()=>index===1 ? show(1,rounds.length) : show(index-1));
    add("button","Opnieuw beginnen",reset);
  }
  reset();
}
