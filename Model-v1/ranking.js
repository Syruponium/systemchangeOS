export function group() {
  return {
    ids: [], ranked: false,
    toggle(id) {
      if (this.ids.includes(id)) this.ids = this.ids.filter(x => x !== id);
      else this.ids.push(id);
      this.ranked = false;
    },
    points(id) {
      const i = this.ids.indexOf(id);
      return i < 0 ? 0 : this.ranked ? this.ids.length - i : 1;
    }
  };
}

export function ranking(state, labels, onChange=()=>{}) {
  const box = document.createElement("section");
  function paint() {
    box.replaceChildren();
    const ids = state.ids;
    const multi = ids.length > 1;
    function node(parent, tag, text) {
      const el = document.createElement(tag);
      el.textContent = text;
      parent.append(el);
      return el;
    }
    function move(from,to) {
      if (from === to || to < 0 || to >= ids.length) return;
      ids.splice(to,0,ids.splice(from,1)[0]);
      state.ranked = true;
      paint();
      onChange();
      box.querySelectorAll("article")[to].focus({preventScroll:true});
    }
    if (multi) node(box,"p",state.ranked ? "Op volgorde van prioriteit" : "Gelijkwaardig · sleep om te rangschikken");
    ids.forEach((id,i) => {
      const row = node(box,"article","");
      row.tabIndex = -1;
      if (multi) {
        const grip = node(row,"span","⠿");
        grip.className = "grip";
        grip.onpointerdown = e => {
          if (e.button !== 0) return;
          grip.setPointerCapture(e.pointerId);
          const rows = [...box.querySelectorAll("article")];
          function target(y) {
            return rows.findIndex(el => {
              const rect = el.getBoundingClientRect();
              return y >= rect.top-3 && y <= rect.bottom+3;
            });
          }
          function clear() { rows.forEach(el=>el.classList.remove("target")); }
          grip.onpointermove = ev => {
            if (!grip.hasPointerCapture(ev.pointerId)) return;
            clear();
            rows[target(ev.clientY)]?.classList.add("target");
          };
          grip.onlostpointercapture = clear;
          grip.onpointerup = ev => { clear(); move(i,target(ev.clientY)); };
        };
      }
      node(row,"span",(state.ranked ? (i+1)+". " : "") + labels[id]).className="choice";
      if (multi) for (const d of [-1,1]) {
        const b = node(row,"button",d<0?"↑":"↓");
        b.disabled = !ids[i+d];
        b.setAttribute("aria-label", labels[id]+(d<0?" omhoog":" omlaag"));
        b.onclick = () => move(i,i+d);
      }
    });
    if (multi) {
      const toggle = node(box,"button",state.ranked?"Maak gelijkwaardig":"Bevestig deze volgorde");
      toggle.className="rankToggle";
      toggle.onclick=()=>{state.ranked=!state.ranked;paint();onChange()};
    }
  }
  paint();
  return box;
}
