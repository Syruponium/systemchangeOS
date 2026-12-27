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
    button[data-next]::after {content:"→";padding-left:12px}
  `;
  const profile = createProfile();
  const layout = document.createElement("div");
  layout.className = "journey";
  layout.append(profile.box,panel);
  root.replaceChildren(style,layout);
  function show(reason, topic) {
    profile.update([
      ["Startvraag", start.options[reason]],
      ["Interessegebied", topics.options[topic]]
    ]);
    panel.replaceChildren();
    function add(tag, text) {
      const el = document.createElement(tag);
      el.textContent = text;
      panel.append(el);
      return el;
    }
    function choices(options, select) {
      for (const [id,label] of Object.entries(options)) {
        const button = add("button",label);
        button.dataset.next = "";
        button.onclick = () => select(id);
      }
    }
    add("small", "systemchangeOS  /  " + (topic ? "Jouw keuzes" : reason ? "Interessegebied" : "Drijfveren"));
    const heading = add("h1",topic ? topics.options[topic] : reason ? topics.titles[reason] : start.title);
    if (!reason) choices(start.options, id => show(id));
    else {
      if (topic) {
        add("p", start.options[reason]);
        add("p","Hier eindigt de eerste testversie.");
      } else choices(topics.options, id => show(reason,id));
      add("button","← Terug").onclick = () => topic ? show(reason) : show();
      if (topic) add("button","Opnieuw beginnen").onclick = () => show();
    }
    heading.tabIndex = -1;
    heading.focus();
  }
  show();
}
