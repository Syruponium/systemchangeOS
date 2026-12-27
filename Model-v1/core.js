import modules from "./modules.js";

const css = `
  body {margin:0;background:#f6f7ef;color:#143f36;font:16px system-ui}
  .tc-home {max-width:760px;margin:auto;padding:clamp(20px,5vw,48px)}
  .tc-home h1 {font-size:clamp(32px,6vw,48px);letter-spacing:-.055em;margin:0}
  .tc-home p {margin:8px 0 24px;color:#356454}
  .tc-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:14px}
  .tc-grid button {display:flex;flex-direction:column;align-items:start;text-align:left;
    border-radius:18px;border:1px solid #c9d8cd;background:white;color:inherit;
    padding:20px;gap:12px;font:inherit;line-height:1.45;overflow-wrap:anywhere;min-width:0}
  .tc-grid small {font-weight:650;letter-spacing:.04em}
  .tc-grid strong {font-size:21px;line-height:1.2;letter-spacing:-.025em}
  .tc-grid button:enabled {background:#16463c;color:white;cursor:pointer}
  .tc-grid button:enabled:hover {background:#20584b}
  .tc-grid em {font:600 14px system-ui;margin-top:auto;padding-top:8px;color:#516c60}
  .tc-grid button:enabled em {color:#c7ef93}
  .tc-back {display:block;width:auto;border:0;background:none;color:#16463c;cursor:pointer;
    margin:0 auto;padding:16px;font:600 15px system-ui}
  .tc-grid button:focus-visible,.tc-back:focus-visible {outline:3px solid #398167;outline-offset:3px}
`;

export function mount(root) {
  const views=new Map();
  const session=new Map(); // Vrijwillig gedeelde resultaten, alleen binnen deze sessie.
  const completed=new Set();
  const locked=mod=>mod.requires?.some(id=>!completed.has(id));
  const style=document.createElement("style");
  style.textContent=css;
  const screen=document.createElement("div");
  root.replaceChildren(style,screen);

  function home(returnTo) {
    const page=document.createElement("main");
    page.className="tc-home";
    page.innerHTML='<h1>Theory Change OS</h1><p>Kies een module om te beginnen.</p><div class="tc-grid"></div>';
    const grid=page.querySelector(".tc-grid");
    screen.replaceChildren(page);
    window.scrollTo(0,0);
    modules.forEach((mod,i)=>{
      const card=document.createElement("button");
      card.type="button";
      card.disabled=!mod.load || Boolean(locked(mod));
      const active=views.has(mod.id);
      for(const [tag,text] of [["small","Module "+(i+1)],["strong",mod.name],["span",mod.intro],
        ["em",locked(mod) ? "Na module 1, 2 en 3" : !mod.load ? "In ontwikkeling" : active ? "Verdergaan →" : "Start module →"]]) {
        const part=document.createElement(tag);
        part.textContent=text;
        card.append(part);
      }
      card.onclick=()=>openModule(mod);
      grid.append(card);
      if(returnTo===mod.id) card.focus({preventScroll:true});
    });
  }

  async function openModule(mod) {
    if(!mod?.load || locked(mod)) return;
    const back=document.createElement("button");
    back.type="button";
    back.className="tc-back";
    back.textContent="← Alle modules";
    back.onclick=()=>home(mod.id);
    const view=views.get(mod.id) || document.createElement("div");
    view.dataset.module=mod.id;
    screen.replaceChildren(back,view);
    window.scrollTo(0,0);
    back.focus({preventScroll:true});
    if(views.has(mod.id)) return;
    view.textContent="Module laden…";
    try {
      const module=await mod.load();
      if(!screen.contains(view)) return;
      await module.mount(view,{
        session, home:back.onclick,
        complete:done=>done ? completed.add(mod.id) : completed.delete(mod.id),
        available:id=>modules.some(m=>m.id===id && m.load && !locked(m)),
        open:id=>openModule(modules.find(m=>m.id===id))
      });
      views.set(mod.id,view);
    } catch(error) {
      console.error(error);
      view.textContent="Laden mislukt. Ga terug naar alle modules en probeer het opnieuw.";
    }
  }
  home();
}
