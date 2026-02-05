'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { MatchWithProfile, ProfileWithFacultad } from '@/types/database'
import { useAuth } from './useAuth'

export function useMatches() {
  const { user } = useAuth()
  const [matches, setMatches] = useState<MatchWithProfile[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchMatches = useCallback(async () => {
    if (!user) return

    try {
      setLoading(true)

      // Get matches where current user is user1 or user2
      const { data: matchesData, error } = await supabase
        .from('matches')
        .select('*')
        .or(`user1_id.eq.${user.id},user2_id.eq.${user.id}`)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Get the other user's profile for each match
      const matchesWithProfiles: MatchWithProfile[] = []

      for (const match of matchesData || []) {
        const otherUserId = match.user1_id === user.id ? match.user2_id : match.user1_id

        const { data: profileData } = await supabase
          .from('profiles')
          .select('*, facultades(*)')
          .eq('id', otherUserId)
          .single()

        if (profileData) {
          matchesWithProfiles.push({
            ...match,
            otherUser: profileData as ProfileWithFacultad,
          })
        }
      }

      setMatches(matchesWithProfiles)
    } catch (err) {
      console.error('Error fetching matches:', err)
    } finally {
      setLoading(false)
    }
  }, [user, supabase])

  useEffect(() => {
    fetchMatches()
  }, [fetchMatches])

  // Subscribe to new matches
  useEffect(() => {
    if (!user) return

    const channel = supabase
      .channel('matches')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'matches',
          filter: `user1_id=eq.${user.id}`,
        },
        () => {
          fetchMatches()
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'matches',
          filter: `user2_id=eq.${user.id}`,
        },
        () => {
          fetchMatches()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, supabase, fetchMatches])

  return {
    matches,
    loading,
    fetchMatches,
  }
}
