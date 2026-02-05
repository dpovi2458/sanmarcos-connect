'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Message } from '@/types/database'
import { useAuth } from './useAuth'

export function useMessages(matchId: string) {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  const fetchMessages = useCallback(async () => {
    if (!matchId) return

    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('match_id', matchId)
        .order('created_at', { ascending: true })

      if (error) throw error
      setMessages(data || [])

      // Mark messages as read
      if (user) {
        await supabase
          .from('messages')
          .update({ read_at: new Date().toISOString() })
          .eq('match_id', matchId)
          .neq('sender_id', user.id)
          .is('read_at', null)
      }
    } catch (err) {
      console.error('Error fetching messages:', err)
    } finally {
      setLoading(false)
    }
  }, [matchId, user, supabase])

  useEffect(() => {
    fetchMessages()
  }, [fetchMessages])

  // Subscribe to new messages in real-time
  useEffect(() => {
    if (!matchId) return

    const channel = supabase
      .channel(`messages:${matchId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `match_id=eq.${matchId}`,
        },
        (payload) => {
          const newMessage = payload.new as Message
          setMessages((prev) => [...prev, newMessage])

          // Mark as read if not from current user
          if (user && newMessage.sender_id !== user.id) {
            supabase
              .from('messages')
              .update({ read_at: new Date().toISOString() })
              .eq('id', newMessage.id)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [matchId, user, supabase])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!user || !matchId || !content.trim()) {
        return { success: false, error: 'Mensaje inválido' }
      }

      try {
        const { error } = await supabase.from('messages').insert({
          match_id: matchId,
          sender_id: user.id,
          content: content.trim(),
        })

        if (error) throw error
        return { success: true, error: null }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Error al enviar mensaje'
        return { success: false, error: errorMsg }
      }
    },
    [user, matchId, supabase]
  )

  return {
    messages,
    loading,
    sendMessage,
    fetchMessages,
  }
}
