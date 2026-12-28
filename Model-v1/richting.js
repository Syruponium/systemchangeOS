import catalog from "./instrumenten.js";

export const parts=["1A — Emotionele drijfveren","1B — Intrinsieke interesses","1C — Instrumenten","1D — Toepassing"];
export const prompts=["Waar ben ik boos over? Wat raakt mij?","Wat fascineert mij, los van wat ik ermee wil doen?","Waarmee geef ik van nature vorm aan mijn ideeën?","Waar zou ik die instrumenten voor willen inzetten?"];
const scale=["Weet ik nog niet","Helemaal niet graag","Niet graag","Neutraal","Graag","Heel graag"];

function node(parent,tag,text=""){
  const item=document.createElement(tag);
  item.textContent=text;
  parent.append(item);
  return item;
}

export function direction(){
  const scores=new Map(), links=new Map();
  const sorted=()=>[...scores].sort((a,b)=>b[1]-a[1]);
  function fields(){
    return [sorted().map(([name,n])=>name+" · "+(n?n+"/5":"?")), [...links.values()]].map((lines,i)=>{
      const box=document.createElement("section");
      for(const line of lines) node(box,"article",line);
      return [parts[i+2],lines.length?box:null];
    });
  }
  function instruments(add,refresh){
    add("p","Hoe graag doe je dit? Denk ook aan hobby’s en wat je jezelf hebt geleerd. Beoordeel alleen wat je wilt.");
    add("style",`
      .journey .tools summary {cursor:pointer;font-weight:650;padding:14px 0;border-bottom:1px solid #ccd9cd}
      .journey .tools input {width:100%;box-sizing:border-box;font:inherit;border:1px solid #b6ccbf;border-radius:10px;padding:12px}
      .tools .legend {position:sticky;top:0;background:#f6f7ef;padding:10px 0;font-size:13px;line-height:1.55}
      .tools .rating {display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
      .journey main .rating button {padding:10px 0;justify-content:center;min-width:0}
      .journey main .rating button::after {display:none}
      .journey main .rating button[aria-pressed=true] {background:#16463c;color:white}
      .tools article {padding-top:12px}
    `);
    const box=add("div","");box.className="tools";
    const search=node(box,"input");
    search.type="search";search.placeholder="Zoek een instrument of categorie";
    search.setAttribute("aria-label",search.placeholder);
    node(box,"div","1 Helemaal niet graag · 2 Niet graag · 3 Neutraal · 4 Graag · 5 Heel graag · ? Weet ik nog niet").className="legend";
    const results=node(box,"div");
    const opened=new Set();
    function draw(){
      const term=search.value.trim().toLowerCase();
      results.replaceChildren();
      for(const [category,items] of Object.entries(catalog)){
        const matches=items.filter(name=>(category+" "+name).toLowerCase().includes(term));
        if(!matches.length) continue;
        const block=node(results,"details");
        block.open=!!term || opened.has(category);
        block.ontoggle=()=>{if(!term) block.open?opened.add(category):opened.delete(category)};
        const head=node(block,"summary");
        const count=()=>head.textContent=category+" · "+items.filter(i=>scores.has(i)).length+"/"+items.length;
        count();
        for(const name of matches){
          const row=node(block,"article");
          node(row,"strong",name);
          if(name==="Curaten") node(row,"p","Mensen samenbrengen en ruimte maken voor ontmoeting, zonder vooraf bepaald doel of verwacht resultaat.");
          const bar=node(row,"div");bar.className="rating";
          bar.setAttribute("role","group");bar.setAttribute("aria-label",name);
          const buttons=[1,2,3,4,5,0].map(n=>{
            const b=node(bar,"button",String(n||"?"));
            b.title=scale[n];b.setAttribute("aria-label",name+" · "+scale[n]);
            b.setAttribute("aria-pressed",scores.get(name)===n);
            b.onclick=()=>{
              if(scores.get(name)===n){
                scores.delete(name);
                for(const key of links.keys()) if(JSON.parse(key)[0]===name) links.delete(key);
              } else scores.set(name,n);
              for(const btn of buttons) btn.setAttribute("aria-pressed",btn===b && scores.has(name));
              count();refresh();
            };
            return b;
          });
        }
      }
      if(!results.childElementCount) node(results,"p","Geen resultaten. Probeer een andere zoekterm.");
    }
    search.oninput=draw;draw();
  }
  function prune(questions){
    for(const key of links.keys()) if(!questions.has(JSON.parse(key)[1])) links.delete(key);
  }
  function apply(add,questions,refresh){
    if(!scores.size || !questions.size){
      add("p","Je kunt dit openlaten. Om een koppeling te maken kies je eerder een vraagstuk en beoordeel je minstens één instrument.");
      return;
    }
    const selected=new Set();
    const rows=[];
    add("strong","1 · Kies één of meer instrumenten");
    add("p","Je selectie blijft actief terwijl je vraagstukken koppelt.");
    const choices=add("div","");
    choices.style.cssText="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0";
    for(const [name] of sorted()){
      const btn=node(choices,"button",name);
      btn.style.cssText="width:auto;margin:0;padding:8px 10px;font-size:14px";
      btn.setAttribute("aria-pressed",false);
      btn.onclick=()=>{
        if(selected.has(name)) selected.delete(name); else selected.add(name);
        btn.setAttribute("aria-pressed",selected.has(name));
        paint();
      };
    }
    const clear=add("button","Selectie wissen",()=>{
      selected.clear();
      for(const b of choices.children) b.setAttribute("aria-pressed",false);
      paint();
    });
    add("strong","2 · Koppel je selectie aan vraagstukken");
    add("p","Klik op een vraagstuk om je selectie toe te voegen. Verwijder een losse koppeling met ×.");
    const all=add("button","",()=>connect(rows));
    function connect(targets){
      for(const {id,title} of targets) for(const name of selected)
        links.set(JSON.stringify([name,id]),name+" → "+title);
      paint();
      refresh();
    }
    for(const [id,title] of questions){
      const button=add("button",title,()=>connect([row]));
      const list=add("div","");
      list.style.cssText="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:16px";
      const row={id,title,button,list};
      rows.push(row);
    }
    function paint(){
      clear.disabled=!selected.size;
      clear.textContent="Instrumentselectie wissen ("+selected.size+")";
      let missing=0;
      for(const {id,title,button,list} of rows){
        list.replaceChildren();
        const pending=[...selected].filter(name=>!links.has(JSON.stringify([name,id]))).length;
        missing+=pending;
        button.disabled=!pending;
        button.textContent=title+(pending?" · +"+pending:selected.size?" · ✓":"");
        for(const [name] of sorted()){
          const key=JSON.stringify([name,id]);
          if(!links.has(key)) continue;
          const remove=node(list,"button",name+" ×");
          remove.setAttribute("aria-label","Verwijder "+name+" bij "+title);
          remove.style.cssText="background:#d9f2cc;width:auto;font-size:13px;margin:0;padding:7px";
          remove.onclick=()=>{links.delete(key);paint();refresh()};
        }
      }
      all.textContent="Aan alle vraagstukken toevoegen ("+missing+" nieuwe koppelingen)";
      all.disabled=!missing;
    }
    paint();
  }
  function grouped(){
    const groups=new Map();
    for(const [key,value] of links){
      const [name]=JSON.parse(key);
      const title=value.slice(name.length+3);
      if(!groups.has(title)) groups.set(title,[]);
      groups.get(title).push(name);
    }
    return [...groups].map(([title,names])=>title+" — "+names.join(", "));
  }
  return {fields,instruments,apply,prune,links,grouped};
}
