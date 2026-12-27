// Basisfilter uit Notion. Per domein staan de vraagstukken onder uitklapbare koppen.
const sections = {
  "oorlog": {
    "Burgers in oorlog": [
      "Burgerdoden. Aanvallen treffen mensen die niet meevechten.",
      "Uithongering. Strijdende partijen blokkeren voedselhulp.",
      "Verwoesting. Huizen, scholen en ziekenhuizen vallen weg."
    ],
    "Vluchten en terugkeren": [
      "Ontheemding. Mensen moeten hun woonplaats verlaten.",
      "Gezinsscheiding. Familieleden raken elkaar onderweg kwijt.",
      "Terugkeer. Mijnen maken dorpen jarenlang onveilig."
    ],
    "Geweld in het dagelijks leven": [
      "Huiselijk geweld. Thuis is geen veilige plek.",
      "Seksueel geweld. Iemands lichamelijke grenzen worden geschonden.",
      "Straatgeweld. Dreiging beperkt waar mensen durven komen."
    ],
    "Escalatie en straffeloosheid": [
      "Wapenhandel. Wapens belanden bij partijen die burgers aanvallen.",
      "Ontmenselijking. Propaganda maakt geweld tegen groepen acceptabel.",
      "Straffeloosheid. Opdrachtgevers van geweld ontlopen vervolging."
    ]
  },
  "activisme": {
    "Gehoord worden": [
      "Schijninspraak. Mensen mogen meepraten terwijl de uitkomst al vaststaat.",
      "Ongelijke toegang. Wie weinig tijd of geld heeft, kan moeilijk meedoen aan acties en overleg.",
      "Vertegenwoordiging. Actiegroepen spreken soms namens mensen die zelf nauwelijks aan het woord komen."
    ],
    "Ruimte voor protest": [
      "Beperkingen. Demonstranten mogen hun boodschap niet laten horen waar de beslissingen vallen.",
      "Intimidatie. Bedreigingen en online aanvallen maken het riskant om je uit te spreken.",
      "Juridische druk. Kostbare rechtszaken kunnen kleine actiegroepen het zwijgen opleggen."
    ],
    "Samen in actie komen": [
      "Versnippering. Groepen werken aan hetzelfde probleem zonder van elkaar te weten.",
      "Machteloosheid. Mensen willen bijdragen maar zien geen manier om invloed uit te oefenen.",
      "Overbelasting. Het meeste werk blijft bij een kleine groep vrijwilligers liggen."
    ],
    "Van aandacht naar verandering": [
      "Beeldvorming. De discussie over de actievorm verdringt het probleem waar de actie om draait.",
      "Loze toezeggingen. Bestuurders beloven verandering zonder geld of mensen vrij te maken.",
      "Blijvend resultaat. Wie controleert of afspraken worden nagekomen zodra de aandacht verdwijnt?"
    ],
    "Strategie & systeemverandering": [
      "Gebrek aan overkoepelende strategie. Maatschappelijke initiatieven ondernemen afzonderlijke acties zonder een gezamenlijk langetermijnplan waarin duidelijk wordt hoe die acties bijdragen aan grotere systeemverandering.",
      "Symptoombestrijding. We bestrijden de gevolgen van problemen zonder de onderliggende systemen te veranderen.",
      "Gebrek aan veranderstrategie. Er worden acties georganiseerd zonder een duidelijk plan voor hoe die tot structurele verandering leiden.",
      "Onbenutte hefboompunten. Maatschappelijke energie wordt ingezet zonder voldoende inzicht in waar daadwerkelijk invloed kan worden uitgeoefend.",
      "Onbenut menselijk potentieel. Mensen willen bijdragen, maar weten niet hoe ze hun kwaliteiten betekenisvol kunnen inzetten.",
      "Gebrek aan alternatieven. Er wordt veel weerstand geboden tegen bestaande systemen, maar onvoldoende gebouwd aan betere systemen.",
      "Gebrek aan evaluatie. Actiemethoden worden herhaald zonder te onderzoeken welke daadwerkelijk resultaat opleveren."
    ]
  },
  "armoede": {
    "Rondkomen": [
      "Voedselarmoede. Gezinnen slaan maaltijden over.",
      "Energiearmoede. Mensen kunnen hun huis niet verwarmen.",
      "Vervoersarmoede. De reis naar werk of zorg is te duur."
    ],
    "Verdeling van welvaart": [
      "Loonverschillen. De beloning voor werk loopt sterk uiteen.",
      "Vermogensongelijkheid. Bezit groeit vooral bij wie al veel heeft.",
      "Erfenissen. Familievermogen bepaalt mede wie een huis kan kopen."
    ],
    "Schulden en hulp": [
      "Oplopende kosten. Boetes vergroten kleine schulden.",
      "Onbereikbare hulp. Ingewikkelde aanvragen houden mensen buiten regelingen.",
      "Schaamte. Mensen stellen hulp vragen uit."
    ],
    "Armoede door de generaties heen": [
      "Kinderarmoede. Kinderen missen sport en schooluitjes.",
      "Geen vangnet. Jongeren zonder financiële steun kunnen minder risico nemen.",
      "Kansen per buurt. De plek waar je opgroeit bepaalt welke voorzieningen dichtbij zijn."
    ]
  },
  "klimaat": {
    "Uitstoot en klimaatverandering": [
      "Fossiele energie. Kolen, olie en gas houden de uitstoot hoog.",
      "Vervoer. Schoner reizen is niet voor iedereen bereikbaar.",
      "Industrie. Grote uitstoters stellen verduurzaming uit."
    ],
    "Verdwijnende natuur": [
      "Leefgebieden. Wegen en bebouwing versnipperen natuur.",
      "Soortenverlies. Planten en dieren verdwijnen uit een gebied.",
      "Ontbossing. Bossen maken plaats voor landbouw en mijnbouw."
    ],
    "Vervuiling en grondstoffen": [
      "Water. Lozingen tasten rivieren en drinkwaterbronnen aan.",
      "Bodem. Schadelijke stoffen blijven in de grond achter.",
      "Afval. Wegwerpproducten verspillen schaarse grondstoffen."
    ],
    "Klimaatschade en verdeling": [
      "Hitte. Buurten met weinig groen warmen sterker op.",
      "Overstromingen. Bewoners verliezen hun huis of inkomen.",
      "Ongelijke lasten. Mensen met weinig geld kunnen zich moeilijker beschermen."
    ],
    "Systematische oorzaken en verandering": [
      "Economische ongelijkheid. Wie het minst bijdraagt aan de uitstoot heeft vaak weinig geld om zich tegen klimaatschade te beschermen.",
      "Basisrechten. Hoe beschermen we de toegang tot schoon water, voedsel en veilige huisvesting bij droogte en overstromingen?",
      "Vrouwenrechten. Waar vrouwen minder landrechten hebben, kunnen ze moeilijker zelf beslissen hoe ze hun landbouw aanpassen aan droogte.",
      "Technologische ontwikkelingen. Schonere technologie kan uitstoot verminderen, maar de winning van grondstoffen kan elders natuur schaden.",
      "Basisinkomen of basisbaan. Kan inkomenszekerheid de overstap uit vervuilende sectoren makkelijker maken? Een basisbaan kan bijvoorbeeld werk bieden in natuurherstel.",
      "Herverdelen van rijkdom en middelen. Hoe kunnen grote uitstoters meebetalen aan klimaatmaatregelen in gebieden die zelf weinig middelen hebben?"
    ]
  },
  "macht": {
    "Invloed op besluiten": [
      "Lobby. Goed gefinancierde organisaties krijgen vaker toegang tot bestuurders.",
      "Partijfinanciering. Grote donoren kunnen politieke invloed kopen.",
      "Inspraak. Bewoners mogen pas meepraten als de plannen al vastliggen."
    ],
    "Integriteit van bestuur": [
      "Zelfverrijking. Bestuurders gebruiken hun positie voor eigen gewin.",
      "Vriendjespolitiek. Opdrachten gaan naar bekenden.",
      "Belangenverstrengeling. Privébelangen sturen publieke besluiten."
    ],
    "Controle op de macht": [
      "Geheimhouding. Belangrijke stukken blijven buiten beeld.",
      "Tegenmacht. Toezichthouders komen onder politieke druk.",
      "Verantwoording. Bestuurders schuiven verantwoordelijkheid voor fouten af."
    ],
    "Democratische vertegenwoordiging": [
      "Uitsluiting. Sommige groepen vinden nauwelijks gehoor.",
      "Verkiezingen. Kiezers worden gehinderd bij het stemmen.",
      "Intimidatie. Bedreigingen verdrijven mensen uit de politiek."
    ]
  },
  "economie": {
    "Werk en zeggenschap": [
      "Uitbuiting. Mensen werken onder onveilige omstandigheden.",
      "Onderhandelingsmacht. Werknemers hebben weinig invloed op arbeidsvoorwaarden.",
      "Onbetaald werk. Zorg thuis blijft economisch ondergewaardeerd."
    ],
    "Eigendom en marktmacht": [
      "Monopolies. Een paar bedrijven bepalen prijzen en voorwaarden.",
      "Overnames. Lokale aanbieders verdwijnen in grote ketens.",
      "Winstverdeling. Wie het werk doet deelt weinig in de opbrengst."
    ],
    "Prikkels voor bedrijven": [
      "Kortetermijndenken. Snelle winst verdringt investeringen voor later.",
      "Afwenteling. De samenleving betaalt voor vervuiling.",
      "Verspilling. Vervangen is goedkoper dan repareren."
    ],
    "Geld en belastingen": [
      "Belastingontwijking. Winsten verschuiven naar landen met lage tarieven.",
      "Krediet. Kleine initiatieven komen moeilijk aan kapitaal.",
      "Financiële risico’s. Publiek geld vangt private verliezen op."
    ]
  },
  "discriminatie": {
    "Ongelijke behandeling": [
      "Racisme. Afkomst of huidskleur bepaalt hoe mensen worden behandeld.",
      "Seksisme. Gender beperkt kansen of veiligheid.",
      "Vooroordelen. Mensen worden afgerekend op geloof, leeftijd of seksuele oriëntatie."
    ],
    "Toegang en toegankelijkheid": [
      "Fysieke drempels. Gebouwen sluiten mensen met een beperking buiten.",
      "Digitale drempels. Diensten werken niet met hulpmiddelen.",
      "Taal. Ingewikkelde brieven maken hulp onbereikbaar."
    ],
    "Uitsluiting door instituties": [
      "Selectie. Een naam verkleint de kans op een sollicitatiegesprek.",
      "Profilering. Groepen worden vaker gecontroleerd op basis van afkomst.",
      "Standaardregels. Procedures laten geen ruimte voor verschillende behoeften."
    ],
    "Sociale veiligheid": [
      "Pesten. Groepen sluiten iemand stelselmatig buiten.",
      "Haat. Bedreigingen richten zich op iemands identiteit.",
      "Meldingen. Slachtoffers worden niet serieus genomen."
    ]
  },
  "wonen": {
    "Een woning vinden": [
      "Schaarste. Woningzoekenden wachten jaren op een passende plek.",
      "Betaalbaarheid. Huur slokt een groot deel van het inkomen op.",
      "Toegankelijkheid. Aangepaste woningen zijn moeilijk te vinden."
    ],
    "Collectief wonen en eigenaanschap": [
      "Collectief wonen/woongroep: Wonen in een community tegen eenzaamheid en samenhorigheid",
      "Collectieve eigenaarschap - Wooncooperatie: Wonen in een community, duurzaamheid & anti-eenzaamheid en bureaucratisch beslissen"
    ],
    "Woonzekerheid en kwaliteit": [
      "Tijdelijkheid. Bewoners moeten steeds opnieuw verhuizen.",
      "Achterstallig onderhoud. Schimmel en kou schaden de gezondheid.",
      "Dakloosheid. Mensen hebben geen veilige plek om te slapen."
    ],
    "Grond en zeggenschap": [
      "Speculatie. Beleggers laten panden leegstaan in afwachting van waardestijging.",
      "Verdringing. Buurtbewoners kunnen na renovatie niet terugkeren.",
      "Collectief wonen. Bewonersinitiatieven komen moeilijk aan grond en financiering."
    ],
    "Zekerheid van inkomen": [
      "Flexwerk. Wisselende uren maken vaste lasten onzeker.",
      "Inkomensverlies. Ziekte brengt mensen direct in geldnood.",
      "Vangnet. Wie tussen regelingen valt blijft zonder inkomen."
    ]
  },
  "zorg": {
    "Toegang tot zorg": [
      "Wachtlijsten. Hulp komt pas als klachten verergeren.",
      "Kosten. Mensen mijden noodzakelijke zorg.",
      "Afstand. Voor specialistische hulp moeten patiënten ver reizen."
    ],
    "Menselijke zorg": [
      "Tijdsdruk. Er is weinig ruimte voor het verhaal van de patiënt.",
      "Eigen regie. Patiënten beslissen onvoldoende mee.",
      "Versnippering. Mensen moeten bij elk loket opnieuw beginnen."
    ],
    "Mentale gezondheid": [
      "Prestatiedruk. Voortdurend moeten presteren put mensen uit.",
      "Stigma. Schaamte maakt psychische klachten moeilijk bespreekbaar.",
      "Crisishulp. Mensen in acute nood vinden geen opvang."
    ],
    "Zorg dragen en voorkomen": [
      "Mantelzorg. Naasten raken overbelast.",
      "Personeelstekort. Zorgverleners moeten te veel mensen tegelijk helpen.",
      "Preventie. Ongezonde leefomstandigheden blijven bestaan terwijl klachten worden behandeld."
    ]
  },
  "onderwijs": {
    "Gelijke onderwijskansen": [
      "Geld. Betaalde bijles vergroot verschillen.",
      "Schooladvies. Lage verwachtingen beperken de schoolkeuze.",
      "Thuissituatie. Leerlingen missen een rustige plek om te leren."
    ],
    "Wat en hoe we leren": [
      "Toetsdruk. Cijfers krijgen meer aandacht dan begrip.",
      "Kritisch denken. Leerlingen krijgen weinig ruimte om aannames te onderzoeken.",
      "Talent. Praktische en creatieve talenten krijgen weinig waardering."
    ],
    "De dagelijkse schoolomgeving": [
      "Lerarentekort. Lessen vallen uit.",
      "Passend onderwijs. Leerlingen krijgen onvoldoende begeleiding.",
      "Veiligheid. Pesten maakt leren moeilijk."
    ],
    "Verder leren en werken": [
      "Studiekosten. Financiële risico’s beperken de studiekeuze.",
      "Stages. Onbetaalde stages zijn voor veel studenten onhaalbaar.",
      "Omscholing. Werkenden missen tijd of geld om van vak te veranderen."
    ]
  },
  "ai": {
    "Macht en invloed van technologie": [
      "De macht van grote technologiebedrijven.",
      "Het verlies van menselijke autonomie.",
      "De invloed op werk en inkomen.",
      "Privacy en surveillance.",
      "Manipulatie en desinformatie.",
      "Het gebrek aan democratische inspraak."
    ],
    "De datacenters & duurzaamheid": [
      "Vervuiling. Vervuiling van de natuur van de plekken waar datacenters komen",
      "Geluidsoverlast. Dit raakt dieren en omwonenden",
      "Elektriciteitsverbruik. Het gigantische verbruik van datacenters"
    ],
    "Waarheid en informatie": [
      "Desinformatie. Het op industriële schaal produceren van overtuigende onwaarheden.",
      "Verlies van bewijskracht. Foto's, video's en geluidsopnamen verliezen hun vanzelfsprekende geloofwaardigheid.",
      "Ontkenning van de werkelijkheid. Mensen kunnen authentiek bewijsmateriaal afdoen als AI-gegenereerd.",
      "Epistemische afhankelijkheid. Mensen worden afhankelijk van AI om te bepalen welke informatie betrouwbaar is.",
      "Informatievervuiling. De hoeveelheid synthetische informatie kan menselijke kennisproductie overschaduwen.",
      "Intellectuele homogenisering. Miljoenen mensen kunnen dezelfde denkfouten en vooroordelen van modellen overnemen."
    ],
    "Democratie en politieke macht": [
      "Gepersonaliseerde propaganda. Politieke boodschappen kunnen individueel worden afgestemd op psychologische kwetsbaarheden.",
      "Kunstmatige publieke opinie. Geautomatiseerde accounts kunnen de indruk wekken dat bepaalde maatschappelijke opvattingen breed gedragen worden.",
      "Verkiezingsmanipulatie. Democratische besluitvorming kan worden beïnvloed zonder dat burgers doorhebben wie hen beïnvloedt.",
      "Massasurveillance. Overheden kunnen menselijke gedragingen op ongekende schaal analyseren.",
      "Preventieve repressie. Burgers kunnen worden beoordeeld op voorspeld gedrag voordat zij daadwerkelijk iets hebben gedaan.",
      "Autoritaire machtsversterking. Een relatief kleine groep kan met steeds minder menselijke medewerking een grote bevolking controleren."
    ],
    "Economische en maatschappelijke structuren": [
      "Economische verdringing. Mensen kunnen sneller hun inkomsten verliezen dan maatschappelijke instituties zich kunnen aanpassen.",
      "Vermogensconcentratie. Productiviteitswinsten kunnen disproportioneel terechtkomen bij eigenaren van kapitaal.",
      "Verlies van onderhandelingsmacht. Wanneer menselijke arbeid minder noodzakelijk wordt, kan de economische en politieke invloed van werknemers afnemen.",
      "Gedwongen adoptie. Mensen moeten AI gebruiken om economisch concurrerend te blijven, ongeacht hun ethische bezwaren.",
      "Verdwijning van instapfuncties. Beginnende professionals krijgen minder mogelijkheden om ervaring en expertise op te bouwen.",
      "Versnelling van consumptie. Goedkopere productie en overtuigendere marketing kunnen alsnog de uitputting van natuurlijke hulpbronnen versnellen."
    ],
    "Menselijke intelligentie en autonomie": [
      "Cognitieve afhankelijkheid. Mensen kunnen het vermogen verliezen om zelfstandig complexe problemen op te lossen.",
      "Uitbesteding van oordeelsvermogen. AI kan steeds vaker bepalen welke beslissing iemand neemt.",
      "Verlies van kritisch denkvermogen. Mensen kunnen antwoorden accepteren zonder de redenering daarachter te begrijpen.",
      "Automatiseringsbias. Een computergegenereerd oordeel krijgt ten onrechte meer autoriteit dan menselijke expertise.",
      "Verlies van institutionele kennis. Organisaties kunnen afhankelijk worden van systemen die niemand binnen de organisatie nog volledig begrijpt.",
      "Zelfversterkende afhankelijkheid. Naarmate menselijke competenties verdwijnen, wordt het steeds moeilijker om zonder AI verder te functioneren."
    ],
    "Ethiek en verantwoordelijkheid": [
      "Morele verantwoordelijkheidsverschuiving. Mensen kunnen schadelijke beslissingen rechtvaardigen met het argument dat AI die beslissing heeft genomen.",
      "Versnippering van aansprakelijkheid. Ontwikkelaars, leveranciers, gebruikers en opdrachtgevers kunnen naar elkaar wijzen.",
      "Normalisering van onethisch handelen. Geautomatiseerde processen kunnen schadelijke praktijken routinematig en psychologisch afstandelijk maken.",
      "Discriminatie op schaal. Bestaande maatschappelijke vooroordelen kunnen geautomatiseerd en vermenigvuldigd worden.",
      "Verlies van menselijke uitzonderingsruimte. Individuele omstandigheden kunnen verdwijnen achter statistische beoordelingen.",
      "Ondoorzichtige besluitvorming. Mensen kunnen worden geconfronteerd met beslissingen die ze nauwelijks kunnen begrijpen, controleren of aanvechten."
    ],
    "Oorlog, criminaliteit en veiligheid": [
      "Autonome wapensystemen. Beslissingen over leven en dood kunnen steeds verder worden geautomatiseerd.",
      "Verlaging van de oorlogsdrempel. Wanneer een overheid minder eigen mensenlevens riskeert, kan militaire interventie politiek aantrekkelijker worden.",
      "Automatisering van criminaliteit. Fraude, afpersing en digitale criminaliteit kunnen goedkoper en schaalbaarder worden.",
      "Versnelling van wapenwedlopen. Landen kunnen uit angst voor concurrenten veiligheidsmaatregelen overslaan.",
      "Escalatie door snelheid. Geautomatiseerde militaire systemen kunnen sneller reageren dan mensen diplomatiek kunnen interveniëren.",
      "Verspreiding van gevaarlijke capaciteiten. Kleine groepen kunnen toegang krijgen tot mogelijkheden waarvoor voorheen grote organisaties noodzakelijk waren."
    ],
    "Psychologie en menselijke relaties": [
      "Emotionele afhankelijkheid. Mensen kunnen gehecht raken aan systemen die ontworpen zijn om voortdurend beschikbaar en aantrekkelijk te zijn.",
      "Commerciële exploitatie van intimiteit. Persoonlijke angsten, verlangens en onzekerheden kunnen worden gebruikt om gedrag te beïnvloeden.",
      "Sociale isolatie. Kunstmatige relaties kunnen menselijke interacties gedeeltelijk verdringen.",
      "Bevestigingsbias. AI kan bestaande overtuigingen versterken, inclusief schadelijke of onrealistische overtuigingen.",
      "Identiteitsmanipulatie. Mensen kunnen worden geconfronteerd met overtuigende digitale representaties van zichzelf waarvoor zij nooit toestemming hebben gegeven."
    ],
    "Wetenschap, cultuur en menselijke ontwikkeling": [
      "Wetenschappelijke vervuiling. Grote hoeveelheden automatisch geproduceerde onderzoeken kunnen kwaliteitscontrole overbelasten.",
      "Schijnexpertise. Mensen kunnen deskundig overkomen zonder de onderliggende materie te beheersen.",
      "Culturele verschraling. Dominante modellen kunnen culturele diversiteit en afwijkende perspectieven verdringen.",
      "Toe-eigening van menselijke creativiteit. Creatieve arbeid kan economisch worden geëxploiteerd zonder betekenisvolle toestemming of compensatie.",
      "Verlies van leerprocessen. Het automatiseren van resultaten kan de menselijke ontwikkeling ondermijnen die normaal tijdens het maakproces plaatsvindt."
    ],
    "Systemische en existentiële risico's": [
      "Collectief controleverlies. Niemand hoeft bewust een bepaalde toekomst te willen, terwijl alle individuele beslissingen gezamenlijk die toekomst veroorzaken.",
      "Afhankelijkheid van complexe systemen. Het uitvallen van AI kan maatschappelijke functies ontregelen wanneer menselijke alternatieven verdwenen zijn.",
      "Gecorreleerde fouten. Wanneer veel organisaties vergelijkbare modellen gebruiken, kunnen ze tegelijkertijd dezelfde verkeerde beslissing nemen.",
      "Onomkeerbaarheid. Technologie kan zo diep geïntegreerd raken dat democratische besluitvorming haar praktisch niet meer kan terugdraaien.",
      "Verlies van collectieve zelfsturing. De snelheid van technologische ontwikkeling kan structureel hoger liggen dan ons vermogen om de consequenties te begrijpen en te reguleren.",
      "Optimalisatie van verkeerde doelstellingen. AI kan buitengewoon effectief worden in het nastreven van economische of politieke doelen die maatschappelijk destructief zijn."
    ]
  },
  "media": {
    "Betrouwbaarheid van informatie": [
      "Misleiding. Verzonnen berichten worden als nieuws verspreid.",
      "Contextverlies. Een kort fragment verandert de betekenis van een uitspraak.",
      "Correcties. Een rectificatie bereikt minder mensen dan de oorspronkelijke fout."
    ],
    "Wie bepaalt wat zichtbaar is?": [
      "Mediabezit. Een klein aantal eigenaren beheert veel nieuwsmerken.",
      "Selectie. Sommige perspectieven ontbreken structureel.",
      "Lokaal nieuws. Besluiten dichtbij huis krijgen nauwelijks journalistieke aandacht."
    ],
    "Verdienen aan aandacht": [
      "Ophef. Verontwaardiging levert meer kliks op dan nuance.",
      "Aanbevelingen. Platforms tonen steeds dezelfde standpunten.",
      "Verborgen reclame. Betaalde beïnvloeding lijkt onafhankelijk advies."
    ],
    "Onafhankelijke journalistiek": [
      "Bedreiging. Journalisten worden geïntimideerd.",
      "Financiële druk. Redacties hebben weinig tijd voor diepgravend onderzoek.",
      "Bronbescherming. Klokkenluiders riskeren herkenning en represailles."
    ]
  },
  "dieren": {
    "Dieren in de voedselketen": [
      "Huisvesting. Dieren hebben te weinig ruimte voor natuurlijk gedrag.",
      "Transport. Lange ritten veroorzaken stress en uitputting.",
      "Slacht. Gebrekkige verdoving veroorzaakt vermijdbaar lijden."
    ],
    "Fokken en houden van huisdieren": [
      "Doorfokken. Uiterlijke kenmerken gaan ten koste van gezondheid.",
      "Handel. Jonge dieren worden te vroeg gescheiden van hun moeder.",
      "Verwaarlozing. Dieren krijgen onvoldoende verzorging."
    ],
    "Dieren in het wild": [
      "Leefgebied. Dieren verliezen voedsel en schuilplaatsen.",
      "Bijvangst. Dieren sterven onbedoeld in visnetten.",
      "Stroperij. Dieren worden gedood voor illegale handel."
    ],
    "Dieren voor menselijk gebruik": [
      "Dierproeven. Onderzoek veroorzaakt pijn of stress bij dieren.",
      "Vermaak. Dieren worden gedwongen onnatuurlijk gedrag te vertonen.",
      "Toezicht. Mishandeling blijft onopgemerkt of onbestraft."
    ]
  },
  "sociaal": {
    "Eenzaamheid": [
      "Isolement. Mensen hebben dagenlang nauwelijks contact.",
      "Oppervlakkig contact. Er is niemand bij wie je echt terechtkunt.",
      "Levensveranderingen. Na verlies of verhuizing valt een sociaal netwerk weg."
    ],
    "Verdwijnende gemeenschappen": [
      "Ontmoetingsplekken. Buurthuizen en bibliotheken sluiten.",
      "Doorstroming. Veel verhuizingen maken duurzame buurtbanden lastig.",
      "Kosten. Meedoen aan verenigingen wordt te duur."
    ],
    "Druk om alles zelf te doen": [
      "Zelfredzaamheid. Mensen moeten problemen alleen oplossen.",
      "Tijdgebrek. Werk laat weinig ruimte voor elkaar.",
      "Competitie. Voortdurende vergelijking zet relaties onder druk."
    ],
    "Verwijdering tussen groepen": [
      "Bubbels. Mensen ontmoeten zelden iemand met een andere achtergrond.",
      "Polarisatie. Meningsverschillen maken persoonlijk contact moeilijk.",
      "Wantrouwen. Mensen durven elkaar minder snel om hulp te vragen."
    ]
  },
  "vrijheid": {
    "Vrijheid om jezelf te zijn": [
      "Lichamelijke autonomie. Anderen beslissen over iemands lichaam.",
      "Levensbeschouwing. Mensen worden gedwongen een overtuiging te volgen.",
      "Privéleven. Overheden of bedrijven volgen mensen zonder hun medeweten."
    ],
    "Vrijheid om je uit te spreken": [
      "Censuur. Kritische stemmen worden het zwijgen opgelegd.",
      "Demonstratierecht. Vreedzaam protest wordt belemmerd.",
      "Verenigingsvrijheid. Mensen kunnen zich niet veilig organiseren."
    ],
    "Bescherming tegen willekeur": [
      "Rechtsbijstand. Een advocaat is financieel onbereikbaar.",
      "Detentie. Mensen worden zonder eerlijk proces vastgehouden.",
      "Rechtsherstel. Slachtoffers kunnen onrecht moeilijk laten herstellen."
    ],
    "Veiligheid over grenzen heen": [
      "Vervolging. Mensen moeten vluchten vanwege hun identiteit of overtuiging.",
      "Asiel. Wie bescherming zoekt krijgt geen eerlijke beoordeling.",
      "Mensenhandel. Mensen worden onder dwang uitgebuit."
    ]
  },
  "samenleving": {
    "Regels en bureaucratie": [
      "Loketten. Instanties verwijzen mensen naar elkaar door.",
      "Bewijslast. Burgers moeten dezelfde gegevens steeds opnieuw aanleveren.",
      "Maatwerk. Strikte regels leiden tot onredelijke uitkomsten."
    ],
    "Wie beslist en wie draagt de gevolgen?": [
      "Afstand. Besluiten worden ver van de dagelijkse praktijk genomen.",
      "Verantwoordelijkheid. Onduidelijk blijft wie fouten moet herstellen.",
      "Bewonersinitiatieven. Lokale groepen krijgen weinig ruimte om zelf voorzieningen te beheren."
    ],
    "Hoe we vooruitgang beoordelen": [
      "Meetbaarheid. Wat moeilijk te meten is telt minder mee.",
      "Korte termijn. Snelle resultaten krijgen voorrang op voorkomen van problemen.",
      "Toekomstige generaties. De gevolgen voor mensen die later leven wegen weinig mee."
    ],
    "Samenwerking en verandering": [
      "Verkokering. Organisaties lossen ieder een klein deel van hetzelfde probleem op.",
      "Vaste routines. Verouderde werkwijzen blijven bestaan ondanks betere opties.",
      "Leren van fouten. Ervaringen van burgers leiden zelden tot aanpassing van beleid."
    ]
  }
};

// Unieke sleutels houden gelijknamige keuzes in verschillende domeinen gescheiden.
const byTopic = {};
const headings = {};
for (const [topic, blocks] of Object.entries(sections)) {
  byTopic[topic] = {};
  headings[topic] = {};
  for (const [heading, choices] of Object.entries(blocks)) {
    const ids = [];
    for (const choice of choices) {
      const id = topic + "/" + heading + "/" + choice;
      byTopic[topic][id] = choice;
      ids.push(id);
    }
    headings[topic][heading] = ids;
  }
}
export default { title: "Welk vraagstuk binnen dit domein vind ik interessant?", byTopic, headings };
