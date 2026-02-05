'use client'

import { useState, useEffect } from 'react'
import { useProfiles } from '@/hooks/useProfile'
import { useWaves } from '@/hooks/useWaves'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Select'
import { LoadingCard } from '@/components/ui/Loading'
import { useToast } from '@/components/ui/Toast'
import { FACULTADES, BUSCANDO_OPTIONS } from '@/lib/utils'
import { ProfileWithFacultad } from '@/types/database'
import { Hand, Filter, X } from 'lucide-react'

export default function DiscoverPage() {
  const { profiles, loading, fetchProfiles } = useProfiles()
  const { sendWave, wavesRemaining, loading: waveLoading } = useWaves()
  const { addToast } = useToast()
  
  const [showFilters, setShowFilters] = useState(false)
  const [facultadFilter, setFacultadFilter] = useState<string>('')
  const [wavedTo, setWavedTo] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchProfiles({
      facultadId: facultadFilter ? parseInt(facultadFilter) : undefined,
    })
  }, [facultadFilter, fetchProfiles])

  const handleWave = async (userId: string, userName: string) => {
    if (wavedTo.has(userId)) {
      addToast('Ya enviaste un wave a este usuario', 'warning')
      return
    }

    const result = await sendWave(userId)

    if (result.success) {
      setWavedTo((prev) => new Set(prev).add(userId))
      
      if (result.isMatch) {
        addToast(`¡Match con ${userName}! 🎉`, 'success')
      } else {
        addToast(`Wave enviado a ${userName} 👋`, 'success')
      }
    } else {
      addToast(result.error || 'Error al enviar wave', 'error')
    }
  }

  const clearFilters = () => {
    setFacultadFilter('')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Descubrir</h1>
          <p className="text-gray-500">
            {wavesRemaining} waves restantes hoy
          </p>
        </div>
        <Button
          variant={showFilters ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setShowFilters(!showFilters)}
          className="gap-2"
        >
          <Filter size={18} />
          Filtros
        </Button>
      </div>

      {/* Filters */}
      {showFilters && (
        <Card className="animate-fade-in">
          <CardContent className="py-4">
            <div className="flex flex-wrap gap-4 items-end">
              <div className="flex-1 min-w-[200px]">
                <Select
                  label="Facultad"
                  placeholder="Todas las facultades"
                  value={facultadFilter}
                  onChange={(e) => setFacultadFilter(e.target.value)}
                  options={[
                    { value: '', label: 'Todas las facultades' },
                    ...FACULTADES.map((f) => ({
                      value: f.id,
                      label: f.abreviatura,
                    })),
                  ]}
                />
              </div>
              {facultadFilter && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="gap-1"
                >
                  <X size={16} />
                  Limpiar
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Profile Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <LoadingCard key={i} />
          ))}
        </div>
      ) : profiles.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900">
              No hay perfiles disponibles
            </h3>
            <p className="text-gray-500 mt-2">
              Intenta cambiar los filtros o vuelve más tarde
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {profiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onWave={handleWave}
              waved={wavedTo.has(profile.id)}
              loading={waveLoading}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface ProfileCardProps {
  profile: ProfileWithFacultad
  onWave: (userId: string, userName: string) => void
  waved: boolean
  loading: boolean
}

function ProfileCard({ profile, onWave, waved, loading }: ProfileCardProps) {
  return (
    <Card variant="elevated" className="overflow-hidden transition-transform hover:scale-[1.02]">
      {/* Photo section */}
      <div className="relative h-48 bg-gradient-to-br from-unmsm-blue to-blue-600">
        {profile.foto_url ? (
          <img
            src={profile.foto_url}
            alt={profile.nombre}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Avatar fallback={profile.nombre} size="xl" />
          </div>
        )}
        
        {/* Facultad badge */}
        {profile.facultades && (
          <Badge className="absolute top-3 left-3 bg-white/90 text-unmsm-blue">
            {profile.facultades.abreviatura}
          </Badge>
        )}
      </div>

      <CardContent className="space-y-3">
        {/* Name and ciclo */}
        <div>
          <h3 className="font-bold text-lg text-gray-900">{profile.nombre}</h3>
          {profile.ciclo && (
            <p className="text-sm text-gray-500">Ciclo {profile.ciclo}</p>
          )}
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="text-sm text-gray-600 line-clamp-2">{profile.bio}</p>
        )}

        {/* Buscando badges */}
        {profile.buscando && profile.buscando.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {profile.buscando.map((b) => {
              const option = BUSCANDO_OPTIONS.find((o) => o.value === b)
              return (
                <Badge key={b} variant="primary" className="text-xs">
                  {option?.label || b}
                </Badge>
              )
            })}
          </div>
        )}

        {/* Wave button */}
        <Button
          className="w-full gap-2"
          variant={waved ? 'secondary' : 'primary'}
          onClick={() => onWave(profile.id, profile.nombre)}
          disabled={waved || loading}
        >
          {waved ? (
            <>Wave enviado ✓</>
          ) : (
            <>
              <Hand size={18} />
              Saludar 👋
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
