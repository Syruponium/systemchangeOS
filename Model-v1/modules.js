// Iedere beschikbare module exporteert mount(root, context) en beheert haar eigen schermen.
export default [
  { id: "betrokkenheid", name: "Maatschappelijke betrokkenheid",
    intro: "Wat raakt je, waarom wil je bijdragen en wat doe je van nature?",
    load: () => import("./module1.js") },
  { id: "capaciteiten", name: "Persoonlijke capaciteiten",
    intro: "Wat kun je goed, wat doe je graag en wat wil je ontwikkelen?" },
  { id: "omstandigheden", name: "Persoonlijke omstandigheden",
    intro: "Welke tijd, middelen en ruimte heb je om bij te dragen?" },
  { id: "synthese", name: "Synthese",
    intro: "Welke manieren van bijdragen passen bij wat je over jezelf hebt ontdekt?" }
];
