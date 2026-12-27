// Alleen expliciete keuzes. Geen opslag of afgeleide kenmerken.
export function createProfile() {
  const box = document.createElement("aside");
  box.setAttribute("aria-label", "Jouw profiel");
  box.setAttribute("aria-live", "polite");
  const style = document.createElement("style");
  style.textContent = `
    .journey {display:grid;grid-template-columns:clamp(155px,30%,235px) minmax(0,1fr);
      align-items:start;gap:clamp(16px,4vw,36px);max-width:810px;margin:auto;padding:clamp(14px,4vw,36px)}
    .journey main {margin:0;padding:0;max-width:none;min-width:0}
    .journey h1:focus {outline:none}
    .journey aside {background:#16463c;color:#fff;border-radius:16px;padding:18px;overflow-wrap:anywhere}
    .journey h2 {margin:0 0 15px;font-size:19px;letter-spacing:-.4px}
    .journey dl {margin:0;display:grid;gap:14px}
    .journey dl div {border-top:1px solid #ffffff38;padding-top:10px}
    .journey dt {font-size:12px;color:#bfe8c5;font-weight:600}
    .journey dd {margin:5px 0 0;font-size:14px;line-height:1.4}
    .journey dd.empty {color:#b6cdc6;font-style:italic}
    @media(max-width:480px){
      .journey {grid-template-columns:1fr}
      .journey aside {padding:14px}
      .journey h2 {margin-bottom:8px;font-size:16px}
      .journey dl {grid-template-columns:repeat(2,minmax(0,1fr))}
    }
  `;
  const title = document.createElement("h2");
  title.textContent = "Jouw profiel";
  const list = document.createElement("dl");
  box.append(style,title,list);
  function update(fields) {
    list.replaceChildren(...fields.map(([label,value]) => {
      const row = document.createElement("div");
      const key = document.createElement("dt");
      const answer = document.createElement("dd");
      key.textContent = label;
      answer.textContent = value || "Nog open";
      answer.classList.toggle("empty", !value);
      row.append(key,answer);
      return row;
    }));
  }
  return {box,update};
}
