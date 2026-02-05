'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from './useAuth'

const MAX_WAVES_PER_DAY = 20

export function useWaves() {
  const { user } = useAuth()
  const [wavesCount, setWavesCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  // Get today's wave count
  const fetchWaveCount = useCallback(async () => {
    if (!user) return

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const { count } = await supabase
      .from('waves')
      .select('*', { count: 'exact', head: true })
      .eq('from_user_id', user.id)
      .gte('created_at', today.toISOString())

    setWavesCount(count || 0)
  }, [user, supabase])

  useEffect(() => {
    fetchWaveCount()
  }, [fetchWaveCount])

  const sendWave = useCallback(
    async (toUserId: string) => {
      if (!user) return { success: false, error: 'No autenticado', isMatch: false }

      if (wavesCount >= MAX_WAVES_PER_DAY) {
        return { success: false, error: 'Has alcanzado el límite de waves por hoy', isMatch: false }
      }

      try {
        setLoading(true)

        const response = await fetch('/api/waves', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ to_user_id: toUserId }),
        })

        let payload: { error?: string } = {}
        try {
          payload = await response.json()
        } catch {
          payload = {}
        }

        if (!response.ok) {
          let errorMsg = payload.error || 'Error al enviar wave'
          const normalized = errorMsg.toLowerCase()

          if (normalized.includes('unique_wave') || normalized.includes('duplicate key')) {
            errorMsg = 'Ya enviaste un wave a este usuario'
          }

          return { success: false, error: errorMsg, isMatch: false }
        }

        await fetchWaveCount()

        // Check if there's a mutual wave (match)
        const { data: mutualWave } = await supabase
          .from('waves')
          .select('id')
          .eq('from_user_id', toUserId)
          .eq('to_user_id', user.id)
          .single()

        if (mutualWave) {
          return { success: true, error: null, isMatch: true }
        }

        return { success: true, error: null, isMatch: false }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Error al enviar wave'
        return { success: false, error: errorMsg, isMatch: false }
      } finally {
        setLoading(false)
      }
    },
    [user, wavesCount, supabase, fetchWaveCount]
  )

  const hasWaved = useCallback(
    async (toUserId: string) => {
      if (!user) return false

      const { data } = await supabase
        .from('waves')
        .select('id')
        .eq('from_user_id', user.id)
        .eq('to_user_id', toUserId)
        .single()

      return !!data
    },
    [user, supabase]
  )

  return {
    wavesCount,
    wavesRemaining: MAX_WAVES_PER_DAY - wavesCount,
    loading,
    sendWave,
    hasWaved,
    fetchWaveCount,
  }
}
