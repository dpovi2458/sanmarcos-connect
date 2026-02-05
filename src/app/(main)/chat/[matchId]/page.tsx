'use client'

import { useState, useRef, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { useMatches } from '@/hooks/useMatches'
import { useMessages } from '@/hooks/useMessages'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { LoadingScreen, Spinner } from '@/components/ui/Loading'
import { useToast } from '@/components/ui/Toast'
import { formatTime, formatRelativeTime } from '@/lib/utils'
import { ArrowLeft, Send, MoreVertical } from 'lucide-react'

export default function ChatPage() {
  const params = useParams()
  const router = useRouter()
  const matchId = params.matchId as string
  
  const { user } = useAuth()
  const { matches, loading: matchesLoading } = useMatches()
  const { messages, loading: messagesLoading, sendMessage } = useMessages(matchId)
  const { addToast } = useToast()
  
  const [newMessage, setNewMessage] = useState('')
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Find the current match
  const currentMatch = matches.find((m) => m.id === matchId)

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newMessage.trim()) return
    
    setSending(true)
    const result = await sendMessage(newMessage)
    setSending(false)
    
    if (result.success) {
      setNewMessage('')
    } else {
      addToast(result.error || 'Error al enviar mensaje', 'error')
    }
  }

  if (matchesLoading) {
    return <LoadingScreen message="Cargando chat..." />
  }

  if (!currentMatch) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <div className="text-5xl mb-4">🤔</div>
        <h2 className="text-xl font-bold text-gray-900">Chat no encontrado</h2>
        <p className="text-gray-500 mt-2">Este match no existe o fue eliminado</p>
        <Link href="/matches">
          <Button variant="outline" className="mt-4">
            Volver a matches
          </Button>
        </Link>
      </div>
    )
  }

  const otherUser = currentMatch.otherUser

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] md:h-[calc(100vh-6rem)] -mx-4 sm:-mx-6 lg:-mx-8 -my-6">
      {/* Chat Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <button
          onClick={() => router.back()}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        
        <Link href="/profile" className="flex items-center gap-3 flex-1 min-w-0">
          <Avatar
            src={otherUser.foto_url}
            fallback={otherUser.nombre}
            size="md"
          />
          <div className="min-w-0">
            <h2 className="font-bold text-gray-900 truncate">{otherUser.nombre}</h2>
            <div className="flex items-center gap-2">
              {otherUser.facultades && (
                <Badge variant="primary" className="text-xs">
                  {otherUser.facultades.abreviatura}
                </Badge>
              )}
              <span className="text-xs text-gray-500">
                Ciclo {otherUser.ciclo}
              </span>
            </div>
          </div>
        </Link>

        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MoreVertical size={20} />
        </button>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
        {messagesLoading ? (
          <div className="flex justify-center py-8">
            <Spinner size="lg" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-5xl mb-3">👋</div>
            <p className="text-gray-500">
              ¡Comienza la conversación! Di hola a {otherUser.nombre.split(' ')[0]}
            </p>
          </div>
        ) : (
          <>
            {/* Match notification */}
            <div className="text-center py-4">
              <div className="inline-flex items-center gap-2 bg-unmsm-gold/20 text-amber-700 px-4 py-2 rounded-full text-sm">
                <span>🎉</span>
                <span>Hicieron match {formatRelativeTime(currentMatch.created_at)}</span>
              </div>
            </div>

            {/* Messages */}
            {messages.map((message, index) => {
              const isOwn = message.sender_id === user?.id
              const showDate = index === 0 || 
                new Date(message.created_at).toDateString() !== 
                new Date(messages[index - 1].created_at).toDateString()

              return (
                <div key={message.id}>
                  {showDate && (
                    <div className="text-center py-2">
                      <span className="text-xs text-gray-400 bg-white px-3 py-1 rounded-full">
                        {new Date(message.created_at).toLocaleDateString('es-PE', {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                        })}
                      </span>
                    </div>
                  )}
                  
                  <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                        isOwn
                          ? 'bg-unmsm-blue text-white rounded-br-md'
                          : 'bg-white text-gray-900 rounded-bl-md shadow-sm'
                      }`}
                    >
                      <p className="break-words">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          isOwn ? 'text-blue-200' : 'text-gray-400'
                        }`}
                      >
                        {formatTime(message.created_at)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <form
        onSubmit={handleSend}
        className="bg-white border-t border-gray-200 px-4 py-3 flex gap-3 flex-shrink-0"
      >
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-unmsm-blue/20 focus:bg-white transition-colors"
          disabled={sending}
        />
        <Button
          type="submit"
          size="md"
          disabled={!newMessage.trim() || sending}
          className="rounded-full w-12 h-12 p-0"
        >
          {sending ? <Spinner size="sm" /> : <Send size={20} />}
        </Button>
      </form>
    </div>
  )
}
