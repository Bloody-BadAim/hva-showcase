-- Create faculteiten table
CREATE TABLE IF NOT EXISTS faculteiten (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  naam text UNIQUE NOT NULL,
  "accentKleur" text NOT NULL,
  emoji text NOT NULL,
  volgorde integer NOT NULL
);

-- Create studieverenigingen table
CREATE TABLE IF NOT EXISTS studieverenigingen (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  naam text NOT NULL,
  beschrijving text NOT NULL,
  "faculteitId" uuid NOT NULL REFERENCES faculteiten(id) ON DELETE CASCADE,
  opleidingen text NOT NULL,
  oprichtingsjaar integer,
  "aantalLeden" integer,
  "websiteUrl" text,
  "logoUrl" text,
  email text,
  "instagramUrl" text,
  "linkedinUrl" text,
  "isActief" boolean DEFAULT true,
  "createdAt" timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE faculteiten ENABLE ROW LEVEL SECURITY;
ALTER TABLE studieverenigingen ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public read faculteiten" ON faculteiten FOR SELECT USING (true);
CREATE POLICY "Public read studieverenigingen" ON studieverenigingen FOR SELECT USING (true);

-- Seed faculteiten
INSERT INTO faculteiten (naam, "accentKleur", emoji, volgorde) VALUES
  ('Faculteit Gezondheid, Sport en Bewegen', '#10b981', '💪', 1),
  ('Faculteit Business en Economie', '#3b82f6', '💼', 2),
  ('Faculteit Digitale Media en Creatieve Industrie', '#8b5cf6', '🎨', 3),
  ('Faculteit Maatschappij en Recht', '#f59e0b', '⚖️', 4),
  ('Faculteit Onderwijs en Opvoeding', '#ec4899', '📚', 5),
  ('Faculteit Techniek', '#ef4444', '⚙️', 6);

-- Seed studieverenigingen
-- Gezondheid, Sport en Bewegen
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('SV Venae',
   'Ben je bezig met fysiotherapie, verpleegkunde of ergotherapie? Bij Venae vind je studiegenoten die net zo gedreven zijn als jij. Van borrels tot inhoudelijke workshops — wij maken je studietijd compleet!',
   (SELECT id FROM faculteiten WHERE volgorde = 1),
   'Ergotherapie, European School of Physiotherapy, Fysiotherapie, HBO-Verpleegkunde, Oefentherapie Mensendieck',
   'info@svvenae.nl'),

  ('SV Aorta',
   'Sport zit in ons DNA! Bij Aorta draait alles om bewegen, feesten en samen groeien. Of je nu ALO of Sportkunde studeert, hier voel je je meteen thuis. Kom een keer langs!',
   (SELECT id FROM faculteiten WHERE volgorde = 1),
   'ALO, Sportkunde (SM&O), Sport Studies (ISMB)',
   'studieverenigingaorta@gmail.com');

-- Business en Economie
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('HaReM',
   'HRM studeren en op zoek naar een leuke groep? HaReM organiseert de vetste events, van bedrijfsbezoeken tot legendarische feestjes. De perfecte mix van leren en lol!',
   (SELECT id FROM faculteiten WHERE volgorde = 2),
   'Human Resource Management',
   'info@svharem.nl'),

  ('Imperia',
   'Cijfers zijn jouw ding? Bij Imperia breng je finance en accounting tot leven. Denk aan netwerkborrels met de Big Four, studiereizen en een hechte vriendengroep die snapt wat debit en credit is.',
   (SELECT id FROM faculteiten WHERE volgorde = 2),
   'Finance & Control, Accountancy, Finance, Tax & Advice',
   'bestuur.svimperia@gmail.com'),

  ('MarCo',
   'Marketing en commercie is meer dan theorie — bij MarCo ervaar je het! Van gastsprekers tot creatieve challenges, wij maken Commerciële Economie een stuk leuker.',
   (SELECT id FROM faculteiten WHERE volgorde = 2),
   'Commerciële Economie',
   'studieverenigingmarco@gmail.com'),

  ('Nostro',
   'Bedrijfskunde is breed en dat zijn wij ook. Bij Nostro vind je ambitieuze studenten die samen studeren, netwerken en feesten. Jouw businessnetwerk begint hier!',
   (SELECT id FROM faculteiten WHERE volgorde = 2),
   'Bedrijfskunde',
   'info@svnostro.nl'),

  ('ACE Society',
   'International business is jouw wereld? ACE Society is de plek waar AMSIB-studenten samenkomen. Multicultureel, ambitieus en altijd gezellig. Join the vibe!',
   (SELECT id FROM faculteiten WHERE volgorde = 2),
   'AMSIB (Amsterdam School of International Business)',
   'info@acesociety.nl');

-- Digitale Media en Creatieve Industrie
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('IAM Core',
   'Design meets tech! Bij IAM Core draait het om CMD-studenten die samen coole projecten maken, workshops volgen en de creatieve industrie verkennen. Creatief en digitaal? Dit is jouw club.',
   (SELECT id FROM faculteiten WHERE volgorde = 3),
   'Communication and Multimedia Design',
   'bestuur@iamcore.nl'),

  ('Mimagine',
   'Creative Business of Communicatie? Bij Mimagine combineer je creativiteit met strategie. Van brainstormsessies tot festivals — wij maken jouw studietijd onvergetelijk!',
   (SELECT id FROM faculteiten WHERE volgorde = 3),
   'Creative Business, Communicatie',
   'studievereniging-mimagine@hva.nl'),

  ('SIT',
   'De grootste ICT-vereniging van de HvA! Bij SIT vind je alles: hackathons, LAN-parties, bedrijfsbezoeken en een community van tech-enthousiastelingen. Of je nu codeert of cybersecurity doet, je bent welkom.',
   (SELECT id FROM faculteiten WHERE volgorde = 3),
   'HBO-ICT (Business IT & Management, Game Development, Software Engineering, Cyber Security, Technische Informatica)',
   'bestuur@svsit.nl'),

  ('The New Mode Collective',
   'Mode is meer dan kleding — het is een lifestyle. Bij The New Mode Collective leef je fashion, van runway shows tot styling workshops. AMFI-studenten, this is your crew!',
   (SELECT id FROM faculteiten WHERE volgorde = 3),
   'AMFI (Amsterdam Fashion Institute)',
   'thenewmodecollective@hva.nl');

-- Maatschappij en Recht
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('BSKA',
   'Bestuurskunde studeren en impact maken? Bij BSKA leer je niet alleen uit boeken maar ook van echte bestuurders. Plus: onze borrels zijn legendarisch!',
   (SELECT id FROM faculteiten WHERE volgorde = 4),
   'Bestuurskunde',
   'studieverenigingbska@gmail.com'),

  ('Cortex',
   'Psychologie fascineert je? Bij Cortex duiken we samen in het menselijk gedrag, organiseren we lezingen en ja — er zijn ook genoeg feestjes. Je brein én je sociale leven worden blij!',
   (SELECT id FROM faculteiten WHERE volgorde = 4),
   'Toegepaste Psychologie',
   'cortextp@gmail.com'),

  ('JuristA',
   'Recht en rechtvaardigheid zijn jouw passie? Bij JuristA verbind je theorie met praktijk door moot courts, excursies naar rechtbanken en netwerkevenementen. Hier word je een echte jurist!',
   (SELECT id FROM faculteiten WHERE volgorde = 4),
   'HBO-Rechten, Sociaal Juridische Dienstverlening',
   'info@svjurista.nl'),

  ('Octavia',
   'Social Work in de breedste zin! Bij Octavia kom je in contact met medestudenten uit CMV, MWD en SPH. Samen zetten we ons in voor de maatschappij, en hebben we een hoop lol onderweg.',
   (SELECT id FROM faculteiten WHERE volgorde = 4),
   'Culturele en Maatschappelijke Vorming, Maatschappelijk Werk en Dienstverlening, Sociaal Pedagogische Hulpverlening, Social Work',
   'svoctavia@gmail.com');

-- Onderwijs en Opvoeding
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('AlexA',
   'Pedagogiek is jouw roeping? Bij AlexA vinden pedagogiekstudenten elkaar. Van studiesessies tot uitjes — wij zorgen dat je studietijd meer is dan alleen colleges.',
   (SELECT id FROM faculteiten WHERE volgorde = 5),
   'Pedagogiek',
   'asvalexa@outlook.com'),

  ('Exact',
   'Bèta-leraar in de dop? Bij Exact delen we de liefde voor biologie, natuurkunde, scheikunde en wiskunde. Samen experimenten doen, lessen voorbereiden en natuurlijk ook gezellig chillen.',
   (SELECT id FROM faculteiten WHERE volgorde = 5),
   'Lerarenopleiding Biologie, Natuurkunde, Scheikunde, Wiskunde',
   'sv.exact@gmail.com'),

  ('MEGA',
   'Maatschappijleer, economie, geschiedenis of aardrijkskunde? Bij MEGA ben je op de juiste plek. Wij organiseren excursies, gastlessen en gezellige activiteiten voor toekomstige docenten.',
   (SELECT id FROM faculteiten WHERE volgorde = 5),
   'Lerarenopleiding Maatschappijleer, Economie, Geschiedenis, Aardrijkskunde',
   'megastudievereniging@gmail.com'),

  ('Pablo',
   'Pabo-student en trots! Bij Pablo maken we het leukste van de lerarenopleiding. Workshops, schoolbezoeken en heel veel gezelligheid. Jouw klas begint hier!',
   (SELECT id FROM faculteiten WHERE volgorde = 5),
   'Pabo',
   'info@svpablo.nl'),

  ('S.A.M',
   'Talen zijn jouw superkracht! Bij S.A.M komen leraren-in-opleiding Engels, Duits, Frans en Nederlands samen. Van taaluitdagingen tot internationale uitjes — multilingual fun!',
   (SELECT id FROM faculteiten WHERE volgorde = 5),
   'Lerarenopleiding Engels, Duits, Frans en Nederlands',
   'studieverenigingsam@gmail.com');

-- Techniek
INSERT INTO studieverenigingen (naam, beschrijving, "faculteitId", opleidingen, email) VALUES
  ('A.S.V. Nautis',
   'Ahoy! Bij Nautis varen we samen door de studietijd. Maritiem Officier is een unieke opleiding en wij maken het nog unieker met zeilevenementen, havensbezoeken en natuurlijk een goed feest.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Maritiem Officier',
   'bestuur@asvnautis.nl'),

  ('A-Tech',
   'Engineering is bouwen aan de toekomst. Bij A-Tech komen elektrotechniek, werktuigbouwkunde en product design samen. Van prototypes tot bedrijfsbezoeken — hier wordt het echt!',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Engineering (Elektrotechniek, Product Ontwerpen, Technische Bedrijfskunde, Werktuigbouwkunde)',
   'bestuur@a-technology.nl'),

  ('BioTech',
   'Biomedische technologie is de toekomst van de gezondheidszorg. Bij BioTech ontdek je samen met medestudenten de nieuwste innovaties, van labdagen tot congressen.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Biomedische Technologie',
   'bestuur@svbiotech.nl'),

  ('BUILD',
   'Bouwen aan de wereld van morgen? Bij BUILD draait het om de gebouwde omgeving. Bouwplaatsbezoeken, duurzaamheidslezingen en een team dat net zo hands-on is als jij.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Built Environment',
   'info@asvbuild.nl'),

  ('Fermi',
   'Natuurkunde nerds unite! Bij Fermi delen we de fascinatie voor fysica. Van experimentele challenges tot filmavonden met sciencefiction — hier is het altijd een reactie waard.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Technische Natuurkunde',
   'svfermitn@gmail.com'),

  ('ForensX',
   'CSI maar dan in het echt! Bij ForensX duiken we in de wereld van forensisch onderzoek. Lab-excursies, gastcolleges van rechercheurs en ja, ook gewoon gezellige borrels.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Forensisch Onderzoek',
   'bestuur@forensx.nl'),

  ('Logos',
   'Logistiek is de motor van de economie. Bij Logos ontdek je hoe supply chains werken, bezoek je distributiecentra en bouw je een netwerk met toekomstige logistiek-professionals.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Logistics Engineering, Logistiek en Economie',
   'bestuur@svlogos.nl'),

  ('Modus',
   'Wiskunde is de taal van het universum en bij Modus spreken we die vloeiend. Puzzelavonden, wiskundige uitdagingen en een community die bewijst dat wiskunde cool is.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Toegepaste Wiskunde',
   'svmodus.algemeen@gmail.com'),

  ('SVAAA',
   'Klaar voor takeoff? Bij SVAAA leven we voor de luchtvaart. Van cockpitbezoeken tot airline-events — als Aviation-student is dit je thuisbasis op de grond.',
   (SELECT id FROM faculteiten WHERE volgorde = 6),
   'Aviation',
   'bestuur@svaaa.nl');
