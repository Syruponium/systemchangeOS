// Alleen expliciete keuzes. Geen opslag of afgeleide kenmerken.
export function createProfile() {
  const box = document.createElement("aside");
  box.setAttribute("aria-label", "Jouw profiel");
  box.setAttribute("aria-live", "polite");
  const style = document.createElement("style");
  style.textContent = `
    .journey {display:grid;grid-template-columns:clamp(228px,41%,350px) minmax(0,1fr);
      align-items:start;gap:clamp(16px,4vw,36px);max-width:810px;margin:auto;padding:clamp(14px,4vw,36px)}
    .journey main {margin:0;padding:0;max-width:none;min-width:0}
    .journey h1:focus {outline:none}
    .journey aside {background:#16463c;color:#fff;border-radius:16px;padding:18px;overflow-wrap:anywhere}
    .journey h2 {margin:0 0 15px;font-size:19px;letter-spacing:-.4px}
    .journey aside details {border-top:1px solid #ffffff38}
    .journey aside summary {padding:12px 0;cursor:pointer;font-size:14px;color:#bfe8c5;font-weight:600}
    .journey aside summary:hover {color:white}
    .journey aside summary:focus-visible {outline:2px solid #c7ef93;outline-offset:2px}
    .journey aside summary span {float:right;font-size:12px;color:#fff;padding:1px 7px;background:#ffffff20;border-radius:12px}
    .journey .answers {padding-bottom:10px;font-size:14px;line-height:1.4}
    .journey .answers.empty {color:#b6cdc6;font-style:italic}
    aside article {display:flex;align-items:center;background:#ffffff12;border-radius:8px;margin:6px 0;padding:5px}
    aside article.target {outline:2px solid #c7ef93}
    aside .choice {flex:1;min-width:0;padding:3px}
    aside .grip {touch-action:none;cursor:grab;user-select:none;padding:9px 5px;font-size:19px;color:#c7ef93}
    aside button {display:block;width:auto;border:0;background:transparent;margin:0;padding:4px;min-width:28px;min-height:32px;text-align:center;font-size:17px}
    aside button:disabled {opacity:.25;cursor:default}
    aside button:hover,aside button:focus-visible {color:#143f36}
    aside .rankToggle {font-size:13px;text-decoration:underline}
    aside section p {margin:5px 0;font-size:12px}
    @media(max-width:480px){
      .journey {grid-template-columns:1fr}
      .journey aside {padding:14px}
      .journey h2 {margin-bottom:8px;font-size:16px}
    }
  `;
  const title = document.createElement("h2");
  title.textContent = "Jouw profiel";
  const list = document.createElement("div");
  box.append(style,title,list);
  const preferences = new Map();
  function update(fields) {
    if (fields.length === 1 && !fields[0][1]) preferences.clear();
    list.replaceChildren(...fields.map(([label,value],index) => {
      const row = document.createElement("details");
      const key = document.createElement("summary");
      const answer = document.createElement("div");
      answer.className = "answers";
      row.open = preferences.get(label) ?? (index === fields.length-1);
      key.addEventListener("click", () => preferences.set(label, !row.open));
      key.textContent = label;
      const count = document.createElement("span");
      count.textContent = String(value?.querySelectorAll("article").length ?? 0);
      key.append(count);
      answer.append(value || "Nog open");
      answer.classList.toggle("empty", !value);
      row.append(key,answer);
      return row;
    }));
  }
  return {box,update};
}
