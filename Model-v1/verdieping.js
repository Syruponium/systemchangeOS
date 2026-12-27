// Twee concrete gedragingen per algemene reactie.
const examples = {
  onderzoek: [["Bronnen vergelijken","Ik controleer of verschillende bronnen hetzelfde zeggen."], ["Ervaringen verzamelen","Ik zoek mensen op die het zelf meemaken."]],
  analyse: [["Patronen herkennen","Ik zoek wat in verschillende situaties terugkomt."], ["Oorzaken achterhalen","Ik ga na welke beslissingen of omstandigheden tot het probleem leiden."]],
  ontwerp: [["Regels herdenken","Ik bedenk hoe andere afspraken het gedrag kunnen veranderen."], ["Een alternatief uittekenen","Ik schets hoe een ander systeem zou werken."]],
  maken: [["Een prototype bouwen","Ik maak een eerste versie om een idee te testen."], ["Een hulpmiddel maken","Ik maak iets waarmee anderen direct aan de slag kunnen."]],
  kunst: [["Gevoel uitdrukken","Ik geef vorm aan wat het met mij doet."], ["Anders laten kijken","Ik gebruik kunst om een vertrouwd beeld te doorbreken."]],
  verhalen: [["Een persoonlijk verhaal vertellen","Ik laat zien wat iemand meemaakt."], ["Een complex verhaal uitleggen","Ik maak een ingewikkeld verband begrijpelijk met een voorbeeld."]],
  verbinden: [["Gelijkgestemden samenbrengen","Ik zoek mensen die hetzelfde willen veranderen."], ["Verschillen overbruggen","Ik breng mensen met verschillende belangen bij elkaar."]],
  gesprek: [["Luisteren en doorvragen","Ik probeer te begrijpen hoe de ander het ziet."], ["Ideeën toetsen","Ik vraag anderen waar mijn redenering tekortschiet."]],
  onderwijs: [["Kennis delen","Ik leg uit wat ik heb geleerd."], ["Samen oefenen","Ik begeleid iemand bij het uitproberen van iets nieuws."]],
  organiseren: [["Een bijeenkomst regelen","Ik zorg dat mensen elkaar kunnen ontmoeten."], ["Een plan uitvoeren","Ik verdeel taken en bewaak de voortgang."]],
  invloed: [["Beslissers aanspreken","Ik leg een voorstel voor aan iemand die erover gaat."], ["Publieke aandacht vragen","Ik probeer een breder publiek te bereiken."]],
  weerstand: [["Een grens trekken","Ik weiger ergens aan mee te werken."], ["Samen protesteren","Ik laat samen met anderen zien waar we tegen zijn."]],
  steun: [["Praktisch helpen","Ik neem iemand een concrete taak uit handen."], ["Er voor iemand zijn","Ik maak tijd om te luisteren en steun te bieden."]],
  gedrag: [["Een gewoonte aanpassen","Ik verander iets wat ik regelmatig doe."], ["Een alternatief uitproberen","Ik test een andere manier van wonen, werken of consumeren."]],
  terug: [["Afstand nemen","Ik beperk hoeveel informatie ik binnenlaat."], ["Stilvallen","Ik wil wel iets doen, maar zie geen haalbare stap."]],
  onbekend: [["Rondkijken","Ik kijk eerst wat anderen doen."], ["Nog geen beeld","Ik herken nog geen vaste reactie bij mezelf."]]
};

export function verdieping(reactions) {
  const options = {};
  for (const id of reactions.ids) {
    examples[id]?.forEach((pair,i)=>{ options[id+"-"+i]=pair; });
  }
  options.wisselt=["Dat verschilt per situatie","Ik herken me niet in een vast patroon."];
  return {title:"Hoe ziet dat er bij jou in de praktijk uit?", options};
}
