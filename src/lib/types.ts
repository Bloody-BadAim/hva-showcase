export interface Faculteit {
  id: string
  naam: string
  accentKleur: string
  emoji: string
  volgorde: number
}

export interface Studievereniging {
  id: string
  naam: string
  beschrijving: string
  faculteitId: string
  opleidingen: string
  oprichtingsjaar: number | null
  aantalLeden: number | null
  websiteUrl: string | null
  logoUrl: string | null
  email: string | null
  instagramUrl: string | null
  linkedinUrl: string | null
  isActief: boolean
}
