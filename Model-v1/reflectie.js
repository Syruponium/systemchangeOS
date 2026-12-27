// Alleen expliciet gerangschikte antwoorden krijgen voorrang.
function focus(group) {
  return group.ranked ? group.ids.slice(0,1) : group.ids;
}

export function reflect({domains,answers,topics,issues,motives,motivation,reactions,behavior,actions,detail}) {
  const list = values => new Intl.ListFormat("nl").format(values);
  const names = (g,options) => list(focus(g).map(id=>options[id][0]));
  const lines = [];
  for (const id of focus(domains)) {
    if (!answers.has(id)) continue;
    const subjects=focus(answers.get(id)).map(key=>issues.byTopic[id][key].split(/[.:]\s/)[0].replace(/\.$/,""));
    lines.push([topics.options[id],list(subjects)]);
  }
  if (!lines.length) lines.push(["Je richting","Je laat het onderwerp nog open."]);
  lines.push(["Wat je motiveert",names(motives,motivation.options)]);
  lines.push(["Hoe je doorgaans reageert",names(reactions,behavior.options)]);
  const selected=focus(actions);
  const practical=selected.filter(k=>!["wisselt","terug-1","onbekend-1"].includes(k));
  lines.push(["In de praktijk",names(actions,detail.options)]);
  const subject=lines[0][0]==="Je richting" ? "een onderwerp dat je raakt" :
    lines.length===4 ? "het thema ‘"+lines[0][0]+"’" : "deze thema’s";
  if(practical.length===1 && lines.length===4) {
    const prompts={
      onderzoek:"Welke informatie ontbreekt nog om dit vraagstuk te begrijpen?",
      analyse:"Komt dezelfde oorzaak ook bij andere problemen terug?",
      ontwerp:"Welke regel zou je veranderen en wie merkt daar iets van?",
      maken:"Wat is het kleinste hulpmiddel waarmee je een idee kunt testen?",
      kunst:"Welk gevoel zou je zichtbaar willen maken?",
      verhalen:"Wiens verhaal zou dit vraagstuk tastbaar maken?",
      verbinden:"Welke mensen zouden elkaar hierover eens moeten spreken?",
      gesprek:"Wiens perspectief zou je eigen beeld kunnen veranderen?",
      onderwijs:"Wat zou je iemand hierover willen leren?",
      organiseren:"Wie zou je uitnodigen voor een eerste bijeenkomst?",
      invloed:"Wie kan hierover een besluit nemen?",
      weerstand:"Waar ligt voor jou de grens?",
      steun:"Aan wie zou je kunnen vragen welke hulp welkom is?",
      gedrag:"Welke kleine verandering zou je zelf willen uitproberen?",
      terug:"Welke afstand zou je helpen om betrokken te blijven?",
      onbekend:"Bij wie zou je vrijblijvend willen meekijken?"
    };
    const key=practical[0];
    lines.push(["Een mogelijke verbinding",
      "Als je ‘"+detail.options[key][0]+"’ toepast op ‘"+lines[0][1]+"’, welke rol speelt "+names(motives,motivation.options).toLowerCase()+" dan voor jou? "+prompts[key.split("-")[0]]]);
    return lines;
  }
  const question=practical.length
    ? "Je noemt "+names(motives,motivation.options)+". Zou je bij "+subject+" die motivatie kwijt kunnen in "+list(practical.map(k=>"‘"+detail.options[k][0]+"’"))+"? Wat zou je anders doen?"
    : "Wat zou je bij "+subject+" helpen om te ontdekken of je iets wilt doen, en wat dan?";
  lines.push(["Om over na te denken",question]);
  return lines;
}
