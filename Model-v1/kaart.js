// Alle keuzelagen delen deze kaart. Nieuwe inhoud kan [kop, toelichting] gebruiken.
export function renderCard(button, label, description, splitIssue) {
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

export const cardCSS = `
    .choice-card {align-items:flex-start;line-height:1.4}
    .choice-card > span {min-width:0;overflow-wrap:anywhere}
    .choice-card strong {display:block;font-weight:700}
    .choice-card small {display:block;font-size:.875em;font-weight:400;line-height:1.5;margin-top:4px;color:#356454}
`;
