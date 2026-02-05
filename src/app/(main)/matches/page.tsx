'use client'

import Link from 'next/link'
import { useMatches } from '@/hooks/useMatches'
import { Card, CardContent } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { LoadingCard } from '@/components/ui/Loading'
import { formatRelativeTime } from '@/lib/utils'
import { MessageCircle, Heart } from 'lucide-react'

export default function MatchesPage() {
  const { matches, loading } = useMatches()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tus Matches</h1>
        <p className="text-gray-500">
          {matches.length} {matches.length === 1 ? 'conexión' : 'conexiones'}
        </p>
      </div>

      {/* Matches List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <LoadingCard key={i} />
          ))}
        </div>
      ) : matches.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-5xl mb-4">💫</div>
            <h3 className="text-lg font-semibold text-gray-900">
              Aún no tienes matches
            </h3>
            <p className="text-gray-500 mt-2">
              Envía waves para conectar con otros estudiantes
            </p>
            <Link
              href="/discover"
              className="inline-flex items-center gap-2 mt-4 text-unmsm-blue font-medium hover:underline"
            >
              <Heart size={18} />
              Ir a descubrir
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {matches.map((match) => (
            <Link key={match.id} href={`/chat/${match.id}`}>
              <Card 
                variant="elevated" 
                className="cursor-pointer transition-all hover:shadow-xl hover:scale-[1.01]"
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="relative">
                      <Avatar
                        src={match.otherUser.foto_url}
                        fallback={match.otherUser.nombre}
                        size="lg"
                      />
                      {/* Online indicator (placeholder) */}
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-gray-900 truncate">
                          {match.otherUser.nombre}
                        </h3>
                        {match.otherUser.facultades && (
                          <Badge variant="primary" className="text-xs flex-shrink-0">
                            {match.otherUser.facultades.abreviatura}
                          </Badge>
                        )}
                      </div>
                      
                      {match.otherUser.ciclo && (
                        <p className="text-sm text-gray-500">
                          Ciclo {match.otherUser.ciclo}
                        </p>
                      )}
                      
                      <p className="text-xs text-gray-400 mt-1">
                        Match {formatRelativeTime(match.created_at)}
                      </p>
                    </div>

                    {/* Action */}
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-unmsm-blue/10 rounded-full flex items-center justify-center text-unmsm-blue">
                        <MessageCircle size={20} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
