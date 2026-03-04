import type { Faculteit, Studievereniging } from '../lib/types'

export const faculteiten: Faculteit[] = [
  { id: 'f1', naam: 'Faculteit Gezondheid, Sport en Bewegen', accentKleur: '#10b981', emoji: '💪', volgorde: 1 },
  { id: 'f2', naam: 'Faculteit Business en Economie', accentKleur: '#3b82f6', emoji: '💼', volgorde: 2 },
  { id: 'f3', naam: 'Faculteit Digitale Media en Creatieve Industrie', accentKleur: '#8b5cf6', emoji: '🎨', volgorde: 3 },
  { id: 'f4', naam: 'Faculteit Maatschappij en Recht', accentKleur: '#f59e0b', emoji: '⚖️', volgorde: 4 },
  { id: 'f5', naam: 'Faculteit Onderwijs en Opvoeding', accentKleur: '#ec4899', emoji: '📚', volgorde: 5 },
  { id: 'f6', naam: 'Faculteit Techniek', accentKleur: '#ef4444', emoji: '⚙️', volgorde: 6 },
]

export const studieverenigingen: Studievereniging[] = [
  // Faculteit Gezondheid, Sport en Bewegen
  {
    id: 'sv1', naam: 'SV Venae', faculteitId: 'f1',
    beschrijving: 'Ben je bezig met fysiotherapie, verpleegkunde of ergotherapie? Bij Venae vind je studiegenoten die net zo gedreven zijn als jij. Van borrels tot inhoudelijke workshops — wij maken je studietijd compleet!',
    opleidingen: 'Ergotherapie, European School of Physiotherapy, Fysiotherapie, HBO-Verpleegkunde, Oefentherapie Mensendieck',
    email: 'info@svvenae.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv2', naam: 'SV Aorta', faculteitId: 'f1',
    beschrijving: 'Sport zit in ons DNA! Bij Aorta draait alles om bewegen, feesten en samen groeien. Of je nu ALO of Sportkunde studeert, hier voel je je meteen thuis. Kom een keer langs!',
    opleidingen: 'ALO, Sportkunde (SM&O), Sport Studies (ISMB)',
    email: 'studieverenigingaorta@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  // Faculteit Business en Economie
  {
    id: 'sv3', naam: 'HaReM', faculteitId: 'f2',
    beschrijving: 'HRM studeren en op zoek naar een leuke groep? HaReM organiseert de vetste events, van bedrijfsbezoeken tot legendarische feestjes. De perfecte mix van leren en lol!',
    opleidingen: 'Human Resource Management',
    email: 'info@svharem.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv4', naam: 'Imperia', faculteitId: 'f2',
    beschrijving: 'Cijfers zijn jouw ding? Bij Imperia breng je finance en accounting tot leven. Denk aan netwerkborrels met de Big Four, studiereizen en een hechte vriendengroep die snapt wat debit en credit is.',
    opleidingen: 'Finance & Control, Accountancy, Finance, Tax & Advice',
    email: 'bestuur.svimperia@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv5', naam: 'MarCo', faculteitId: 'f2',
    beschrijving: 'Marketing en commercie is meer dan theorie — bij MarCo ervaar je het! Van gastsprekers tot creatieve challenges, wij maken Commerciële Economie een stuk leuker.',
    opleidingen: 'Commerciële Economie',
    email: 'studieverenigingmarco@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv6', naam: 'Nostro', faculteitId: 'f2',
    beschrijving: 'Bedrijfskunde is breed en dat zijn wij ook. Bij Nostro vind je ambitieuze studenten die samen studeren, netwerken en feesten. Jouw businessnetwerk begint hier!',
    opleidingen: 'Bedrijfskunde',
    email: 'info@svnostro.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv7', naam: 'ACE Society', faculteitId: 'f2',
    beschrijving: 'International business is jouw wereld? ACE Society is de plek waar AMSIB-studenten samenkomen. Multicultureel, ambitieus en altijd gezellig. Join the vibe!',
    opleidingen: 'AMSIB (Amsterdam School of International Business)',
    email: 'info@acesociety.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  // Faculteit Digitale Media en Creatieve Industrie
  {
    id: 'sv8', naam: 'IAM Core', faculteitId: 'f3',
    beschrijving: 'Design meets tech! Bij IAM Core draait het om CMD-studenten die samen coole projecten maken, workshops volgen en de creatieve industrie verkennen. Creatief en digitaal? Dit is jouw club.',
    opleidingen: 'Communication and Multimedia Design',
    email: 'bestuur@iamcore.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv9', naam: 'Mimagine', faculteitId: 'f3',
    beschrijving: 'Creative Business of Communicatie? Bij Mimagine combineer je creativiteit met strategie. Van brainstormsessies tot festivals — wij maken jouw studietijd onvergetelijk!',
    opleidingen: 'Creative Business, Communicatie',
    email: 'studievereniging-mimagine@hva.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv10', naam: 'SIT', faculteitId: 'f3',
    beschrijving: 'De grootste ICT-vereniging van de HvA! Bij SIT vind je alles: hackathons, LAN-parties, bedrijfsbezoeken en een community van tech-enthousiastelingen. Of je nu codeert of cybersecurity doet, je bent welkom.',
    opleidingen: 'HBO-ICT (Business IT & Management, Game Development, Software Engineering, Cyber Security, Technische Informatica)',
    email: 'bestuur@svsit.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv11', naam: 'The New Mode Collective', faculteitId: 'f3',
    beschrijving: 'Mode is meer dan kleding — het is een lifestyle. Bij The New Mode Collective leef je fashion, van runway shows tot styling workshops. AMFI-studenten, this is your crew!',
    opleidingen: 'AMFI (Amsterdam Fashion Institute)',
    email: 'thenewmodecollective@hva.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  // Faculteit Maatschappij en Recht
  {
    id: 'sv12', naam: 'BSKA', faculteitId: 'f4',
    beschrijving: 'Bestuurskunde studeren en impact maken? Bij BSKA leer je niet alleen uit boeken maar ook van echte bestuurders. Plus: onze borrels zijn legendarisch!',
    opleidingen: 'Bestuurskunde',
    email: 'studieverenigingbska@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv13', naam: 'Cortex', faculteitId: 'f4',
    beschrijving: 'Psychologie fascineert je? Bij Cortex duiken we samen in het menselijk gedrag, organiseren we lezingen en ja — er zijn ook genoeg feestjes. Je brein én je sociale leven worden blij!',
    opleidingen: 'Toegepaste Psychologie',
    email: 'cortextp@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv14', naam: 'JuristA', faculteitId: 'f4',
    beschrijving: 'Recht en rechtvaardigheid zijn jouw passie? Bij JuristA verbind je theorie met praktijk door moot courts, excursies naar rechtbanken en netwerkevenementen. Hier word je een echte jurist!',
    opleidingen: 'HBO-Rechten, Sociaal Juridische Dienstverlening',
    email: 'info@svjurista.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv15', naam: 'Octavia', faculteitId: 'f4',
    beschrijving: 'Social Work in de breedste zin! Bij Octavia kom je in contact met medestudenten uit CMV, MWD en SPH. Samen zetten we ons in voor de maatschappij, en hebben we een hoop lol onderweg.',
    opleidingen: 'Culturele en Maatschappelijke Vorming, Maatschappelijk Werk en Dienstverlening, Sociaal Pedagogische Hulpverlening, Social Work',
    email: 'svoctavia@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  // Faculteit Onderwijs en Opvoeding
  {
    id: 'sv16', naam: 'AlexA', faculteitId: 'f5',
    beschrijving: 'Pedagogiek is jouw roeping? Bij AlexA vinden pedagogiekstudenten elkaar. Van studiesessies tot uitjes — wij zorgen dat je studietijd meer is dan alleen colleges.',
    opleidingen: 'Pedagogiek',
    email: 'asvalexa@outlook.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv17', naam: 'Exact', faculteitId: 'f5',
    beschrijving: 'Bèta-leraar in de dop? Bij Exact delen we de liefde voor biologie, natuurkunde, scheikunde en wiskunde. Samen experimenten doen, lessen voorbereiden en natuurlijk ook gezellig chillen.',
    opleidingen: 'Lerarenopleiding Biologie, Natuurkunde, Scheikunde, Wiskunde',
    email: 'sv.exact@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv18', naam: 'MEGA', faculteitId: 'f5',
    beschrijving: 'Maatschappijleer, economie, geschiedenis of aardrijkskunde? Bij MEGA ben je op de juiste plek. Wij organiseren excursies, gastlessen en gezellige activiteiten voor toekomstige docenten.',
    opleidingen: 'Lerarenopleiding Maatschappijleer, Economie, Geschiedenis, Aardrijkskunde',
    email: 'megastudievereniging@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv19', naam: 'Pablo', faculteitId: 'f5',
    beschrijving: 'Pabo-student en trots! Bij Pablo maken we het leukste van de lerarenopleiding. Workshops, schoolbezoeken en heel veel gezelligheid. Jouw klas begint hier!',
    opleidingen: 'Pabo',
    email: 'info@svpablo.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv20', naam: 'S.A.M', faculteitId: 'f5',
    beschrijving: 'Talen zijn jouw superkracht! Bij S.A.M komen leraren-in-opleiding Engels, Duits, Frans en Nederlands samen. Van taaluitdagingen tot internationale uitjes — multilingual fun!',
    opleidingen: 'Lerarenopleiding Engels, Duits, Frans en Nederlands',
    email: 'studieverenigingsam@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  // Faculteit Techniek
  {
    id: 'sv21', naam: 'A.S.V. Nautis', faculteitId: 'f6',
    beschrijving: 'Ahoy! Bij Nautis varen we samen door de studietijd. Maritiem Officier is een unieke opleiding en wij maken het nog unieker met zeilevenementen, havensbezoeken en natuurlijk een goed feest.',
    opleidingen: 'Maritiem Officier',
    email: 'bestuur@asvnautis.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv22', naam: 'A-Tech', faculteitId: 'f6',
    beschrijving: 'Engineering is bouwen aan de toekomst. Bij A-Tech komen elektrotechniek, werktuigbouwkunde en product design samen. Van prototypes tot bedrijfsbezoeken — hier wordt het echt!',
    opleidingen: 'Engineering (Elektrotechniek, Product Ontwerpen, Technische Bedrijfskunde, Werktuigbouwkunde)',
    email: 'bestuur@a-technology.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv23', naam: 'BioTech', faculteitId: 'f6',
    beschrijving: 'Biomedische technologie is de toekomst van de gezondheidszorg. Bij BioTech ontdek je samen met medestudenten de nieuwste innovaties, van labdagen tot congressen.',
    opleidingen: 'Biomedische Technologie',
    email: 'bestuur@svbiotech.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv24', naam: 'BUILD', faculteitId: 'f6',
    beschrijving: 'Bouwen aan de wereld van morgen? Bij BUILD draait het om de gebouwde omgeving. Bouwplaatsbezoeken, duurzaamheidslezingen en een team dat net zo hands-on is als jij.',
    opleidingen: 'Built Environment',
    email: 'info@asvbuild.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv25', naam: 'Fermi', faculteitId: 'f6',
    beschrijving: 'Natuurkunde nerds unite! Bij Fermi delen we de fascinatie voor fysica. Van experimentele challenges tot filmavonden met sciencefiction — hier is het altijd een reactie waard.',
    opleidingen: 'Technische Natuurkunde',
    email: 'svfermitn@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv26', naam: 'ForensX', faculteitId: 'f6',
    beschrijving: 'CSI maar dan in het echt! Bij ForensX duiken we in de wereld van forensisch onderzoek. Lab-excursies, gastcolleges van rechercheurs en ja, ook gewoon gezellige borrels.',
    opleidingen: 'Forensisch Onderzoek',
    email: 'bestuur@forensx.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv27', naam: 'Logos', faculteitId: 'f6',
    beschrijving: 'Logistiek is de motor van de economie. Bij Logos ontdek je hoe supply chains werken, bezoek je distributiecentra en bouw je een netwerk met toekomstige logistiek-professionals.',
    opleidingen: 'Logistics Engineering, Logistiek en Economie',
    email: 'bestuur@svlogos.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv28', naam: 'Modus', faculteitId: 'f6',
    beschrijving: 'Wiskunde is de taal van het universum en bij Modus spreken we die vloeiend. Puzzelavonden, wiskundige uitdagingen en een community die bewijst dat wiskunde cool is.',
    opleidingen: 'Toegepaste Wiskunde',
    email: 'svmodus.algemeen@gmail.com', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
  {
    id: 'sv29', naam: 'SVAAA', faculteitId: 'f6',
    beschrijving: 'Klaar voor takeoff? Bij SVAAA leven we voor de luchtvaart. Van cockpitbezoeken tot airline-events — als Aviation-student is dit je thuisbasis op de grond.',
    opleidingen: 'Aviation',
    email: 'bestuur@svaaa.nl', oprichtingsjaar: null, aantalLeden: null, websiteUrl: null, logoUrl: null, instagramUrl: null, linkedinUrl: null, isActief: true,
  },
]

export const funFacts: Record<string, string[]> = {
  f1: ['Wist je dat SV Venae studenten uit 5 verschillende opleidingen verbindt?'],
  f2: ['Wist je dat de faculteit Business en Economie maar liefst 5 studieverenigingen heeft?'],
  f3: ['Wist je dat SIT de grootste ICT-vereniging van de HvA is?', 'Wist je dat AMFI wereldwijd bekend staat als modeopleiding?'],
  f4: ['Wist je dat Octavia studenten uit 4 verschillende Social Work opleidingen verenigt?'],
  f5: ['Wist je dat de faculteit Onderwijs en Opvoeding 5 studieverenigingen heeft voor toekomstige docenten?'],
  f6: ['Wist je dat de faculteit Techniek de meeste studieverenigingen heeft? Maar liefst 9!', 'Wist je dat SVAAA-leden regelmatig cockpits bezoeken?'],
}
