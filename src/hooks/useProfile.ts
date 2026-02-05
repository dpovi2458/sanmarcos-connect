'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { ProfileUpdate, ProfileWithFacultad } from '@/types/database'
import { useAuth } from './useAuth'

export function useProfile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState<ProfileWithFacultad | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const supabase = createClient()

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null)
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('profiles')
        .select('*, facultades(nombre, abreviatura)')
        .eq('id', user.id)
        .single()

      if (error) throw error
      setProfile(data as ProfileWithFacultad)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar perfil')
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchProfile()
  }, [fetchProfile])

  const updateProfile = useCallback(
    async (updates: ProfileUpdate) => {
      if (!user) return { error: 'No autenticado' }

      try {
        const { data, error } = await supabase
          .from('profiles')
          .update({ ...updates, updated_at: new Date().toISOString() })
          .eq('id', user.id)
          .select('*, facultades(nombre, abreviatura)')
          .single()

        if (error) throw error
        setProfile(data as ProfileWithFacultad)
        return { data, error: null }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Error al actualizar'
        return { data: null, error: errorMsg }
      }
    },
    [user, supabase]
  )

  const uploadPhoto = useCallback(
    async (file: File) => {
      if (!user) return { url: null, error: 'No autenticado' }

      try {
        const fileExt = file.name.split('.').pop()
        const fileName = `${user.id}-${Date.now()}.${fileExt}`
        const filePath = `avatars/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(filePath, file, { upsert: true })

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from('avatars')
          .getPublicUrl(filePath)

        // Update profile with new photo URL
        await updateProfile({ foto_url: publicUrl })

        return { url: publicUrl, error: null }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Error al subir foto'
        return { url: null, error: errorMsg }
      }
    },
    [user, supabase, updateProfile]
  )

  return {
    profile,
    loading,
    error,
    fetchProfile,
    updateProfile,
    uploadPhoto,
  }
}

export function useProfiles() {
  const { user } = useAuth()
  const [profiles, setProfiles] = useState<ProfileWithFacultad[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchProfiles = useCallback(
    async (filters?: { facultadId?: number; buscando?: string }) => {
      if (!user) {
        setProfiles([])
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        let query = supabase
          .from('profiles')
          .select('*, facultades(nombre, abreviatura)')
          .neq('id', user.id)
          .eq('activo', true)

        if (filters?.facultadId) {
          query = query.eq('facultad_id', filters.facultadId)
        }

        if (filters?.buscando) {
          query = query.contains('buscando', [filters.buscando])
        }

        // Exclude blocked users and users who blocked me
        const { data: blockedUsers } = await supabase
          .from('blocks')
          .select('blocked_id, blocker_id')
          .or(`blocker_id.eq.${user.id},blocked_id.eq.${user.id}`)

        const blockedIds = blockedUsers?.flatMap((b) => [b.blocked_id, b.blocker_id]) || []
        const uniqueBlockedIds = [...new Set(blockedIds)].filter((id) => id !== user.id)

        if (uniqueBlockedIds.length > 0) {
          query = query.not('id', 'in', `(${uniqueBlockedIds.join(',')})`)
        }

        const { data, error } = await query.limit(20)

        if (error) throw error
        setProfiles((data as ProfileWithFacultad[]) || [])
      } catch (err) {
        console.error('Error fetching profiles:', err)
      } finally {
        setLoading(false)
      }
    },
    [user, supabase]
  )

  useEffect(() => {
    fetchProfiles()
  }, [fetchProfiles])

  return {
    profiles,
    loading,
    fetchProfiles,
  }
}
