import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { faculteiten as seedFaculteiten, studieverenigingen as seedSVs } from '../data/seed'
import type { Faculteit, Studievereniging } from '../lib/types'

/**
 * Maps a raw Supabase row to our Faculteit type,
 * handling both camelCase and snake_case column names.
 */
function mapFaculteit(row: Record<string, unknown>): Faculteit {
  return {
    id: (row.id as string),
    naam: (row.naam as string),
    accentKleur: (row.accentKleur ?? row.accentkleur ?? row.accent_kleur ?? '') as string,
    emoji: (row.emoji as string),
    volgorde: (row.volgorde as number),
  }
}

/**
 * Maps a raw Supabase row to our Studievereniging type,
 * handling both camelCase and snake_case column names.
 */
function mapSV(row: Record<string, unknown>): Studievereniging {
  return {
    id: (row.id as string),
    naam: (row.naam as string),
    beschrijving: (row.beschrijving as string),
    faculteitId: (row.faculteitId ?? row.faculteitid ?? row.faculteit_id ?? '') as string,
    opleidingen: (row.opleidingen as string),
    oprichtingsjaar: (row.oprichtingsjaar ?? row.oprichtings_jaar ?? null) as number | null,
    aantalLeden: (row.aantalLeden ?? row.aantalleden ?? row.aantal_leden ?? null) as number | null,
    websiteUrl: (row.websiteUrl ?? row.websiteurl ?? row.website_url ?? null) as string | null,
    logoUrl: (row.logoUrl ?? row.logourl ?? row.logo_url ?? null) as string | null,
    email: (row.email ?? null) as string | null,
    instagramUrl: (row.instagramUrl ?? row.instagramurl ?? row.instagram_url ?? null) as string | null,
    linkedinUrl: (row.linkedinUrl ?? row.linkedinurl ?? row.linkedin_url ?? null) as string | null,
    isActief: (row.isActief ?? row.isactief ?? row.is_actief ?? true) as boolean,
  }
}

export function useData() {
  const [faculteiten, setFaculteiten] = useState<Faculteit[]>(seedFaculteiten)
  const [studieverenigingen, setStudieverenigingen] = useState<Studievereniging[]>(seedSVs)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      if (!supabase) {
        console.info('[HvA] No Supabase credentials configured, using local seed data.')
        setLoading(false)
        return
      }

      try {
        const [facRes, svRes] = await Promise.all([
          supabase.from('faculteiten').select('*').order('volgorde'),
          supabase.from('studieverenigingen').select('*').eq('isActief', true),
        ])

        if (facRes.error) {
          console.error('[HvA] Error fetching faculteiten:', facRes.error.message, facRes.error)
        }
        if (svRes.error) {
          console.error('[HvA] Error fetching studieverenigingen:', svRes.error.message, svRes.error)
        }

        if (facRes.data && facRes.data.length > 0) {
          setFaculteiten(facRes.data.map(mapFaculteit))
        } else if (!facRes.error) {
          console.warn('[HvA] Faculteiten table is empty, using seed data.')
        }

        if (svRes.data && svRes.data.length > 0) {
          setStudieverenigingen(svRes.data.map(mapSV))
        } else if (!svRes.error) {
          // If the isActief filter returned nothing, try without the filter
          // (handles case where column name casing differs)
          const retryRes = await supabase.from('studieverenigingen').select('*')
          if (retryRes.error) {
            console.error('[HvA] Retry fetching studieverenigingen failed:', retryRes.error.message)
          } else if (retryRes.data && retryRes.data.length > 0) {
            console.info('[HvA] Loaded studieverenigingen without isActief filter.')
            setStudieverenigingen(retryRes.data.map(mapSV))
          } else {
            console.warn('[HvA] Studieverenigingen table is empty, using seed data.')
          }
        }
      } catch (err) {
        console.error('[HvA] Unexpected error fetching data:', err)
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  return { faculteiten, studieverenigingen, loading }
}
