// Een route kan al een reflectievraag bieden voordat de module beschikbaar is.
const routes = [
  ["initiatieven", "Concrete initiatieven ontdekken", "Waar kan ik met dit profiel aan bijdragen?",
    "De initiatievenbank is in ontwikkeling. Welke organisatie werkt al aan jouw vraagstuk en wat zou je haar willen vragen?"],
  ["capaciteiten", "Module 2 · Persoonlijke capaciteiten", "Wat kan ik, wat doe ik graag en wat wil ik leren?",
    "Welke activiteit uit je profiel zou je ook willen doen als je er nog niet goed in bent?"],
  ["omstandigheden", "Module 3 · Persoonlijke omstandigheden", "Wat heb ik nodig om te kunnen bijdragen?",
    "Denk aan tijd, geld, energie en steun. Welke voorwaarde zou voor jou het grootste verschil maken?"],
  ["synthese", "Module 4 · Synthese", "Hoe komen mijn interesses, capaciteiten en omstandigheden samen?",
    "Beschikbaar na afronding van module 1, 2 en 3."],
  ["collectief", "Module 5 · Collectieve intelligentie", "Met wie kan ik samenwerken?",
    "Straks kies je zelf welke profielonderdelen je deelt, of je LinkedIn toevoegt en hoe je anderen zoekt. Welke kwaliteit zou jouw aanpak aanvullen?"]
];

export function nextSteps(panel, context) {
  const section=document.createElement("section");
  section.className="next-steps";
  const style=document.createElement("style");
  style.textContent=`
    .next-steps {margin:28px 0;padding-top:12px;border-top:1px solid #aac5b5}
    .next-steps details {background:white;border:1px solid #c9d8cd;border-radius:12px;margin:9px 0}
    .next-steps summary {cursor:pointer;padding:14px}
    .next-steps summary:hover {color:#287357}
    .next-steps small {display:block;margin:5px 0 0;font-weight:400;line-height:1.45}
    .next-steps p {margin:0;padding:0 14px 14px;line-height:1.5;font-size:14px}
  `;
  const heading=document.createElement("h2");
  heading.textContent="Wat wil je nu verkennen?";
  section.append(style,heading);
  const note=document.createElement("p");
  note.textContent="Vooruitblik · Je kunt de opties openklappen. Je antwoorden blijven in deze sessie en er wordt geen openbaar profiel aangemaakt.";
  section.append(note);
  for(const [id,title,question,preview] of routes) {
    const ready=context.available?.(id);
    const card=document.createElement(ready?"button":"details");
    const header=ready ? document.createElement("span") : document.createElement("summary");
    const name=document.createElement("strong");
    name.textContent=title;
    const line=document.createElement("small");
    line.textContent=question;
    header.append(name,line);
    card.append(header);
    if(ready) {
      card.className="choice-card";
      card.onclick=()=>context.open(id);
    } else {
      const body=document.createElement("p");
      body.textContent=preview;
      card.append(body);
    }
    section.append(card);
  }
  if(context.home) {
    const home=document.createElement("button");
    home.className="next";
    home.textContent="Terug naar alle modules";
    home.onclick=context.home;
    section.append(home);
  }
  panel.append(section);
}
