'use client'

import { useState, useRef } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useProfile } from '@/hooks/useProfile'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Loading'
import { useToast } from '@/components/ui/Toast'
import { FACULTADES, CICLOS, BUSCANDO_OPTIONS } from '@/lib/utils'
import { BuscandoType, ProfileUpdate } from '@/types/database'
import { Camera, Save, LogOut, Check } from 'lucide-react'

export default function ProfilePage() {
  const { signOut } = useAuth()
  const { profile, loading, updateProfile, uploadPhoto } = useProfile()
  const { addToast } = useToast()
  
  const [isEditing, setIsEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState<{
    nombre: string
    bio: string
    facultad_id: string
    ciclo: string
    buscando: BuscandoType[]
  }>({
    nombre: '',
    bio: '',
    facultad_id: '',
    ciclo: '',
    buscando: [],
  })

  // Initialize form data when profile loads
  const initForm = () => {
    if (profile) {
      setFormData({
        nombre: profile.nombre || '',
        bio: profile.bio || '',
        facultad_id: profile.facultad_id?.toString() || '',
        ciclo: profile.ciclo?.toString() || '',
        buscando: profile.buscando || [],
      })
    }
  }

  const handleEdit = () => {
    initForm()
    setIsEditing(true)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      addToast('Por favor selecciona una imagen', 'error')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      addToast('La imagen debe ser menor a 5MB', 'error')
      return
    }

    setUploading(true)
    const result = await uploadPhoto(file)
    setUploading(false)

    if (result.error) {
      addToast(result.error, 'error')
    } else {
      addToast('Foto actualizada', 'success')
    }
  }

  const handleBuscandoToggle = (value: BuscandoType) => {
    setFormData((prev) => ({
      ...prev,
      buscando: prev.buscando.includes(value)
        ? prev.buscando.filter((b) => b !== value)
        : [...prev.buscando, value],
    }))
  }

  const handleSave = async () => {
    if (!formData.nombre.trim()) {
      addToast('El nombre es requerido', 'error')
      return
    }

    setSaving(true)
    
    const updates: ProfileUpdate = {
      nombre: formData.nombre,
      bio: formData.bio || null,
      facultad_id: formData.facultad_id ? parseInt(formData.facultad_id) : null,
      ciclo: formData.ciclo ? parseInt(formData.ciclo) : null,
      buscando: formData.buscando,
    }

    const result = await updateProfile(updates)
    setSaving(false)

    if (result.error) {
      addToast(result.error, 'error')
    } else {
      addToast('Perfil actualizado', 'success')
      setIsEditing(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Error al cargar el perfil</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Profile Header */}
      <Card variant="elevated">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            {/* Avatar with upload */}
            <div className="relative mb-4">
              <Avatar
                src={profile.foto_url}
                fallback={profile.nombre}
                size="xl"
                className="w-28 h-28"
              />
              <button
                onClick={handlePhotoClick}
                disabled={uploading}
                className="absolute bottom-0 right-0 w-9 h-9 bg-unmsm-blue text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {uploading ? <Spinner size="sm" /> : <Camera size={18} />}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </div>

            {/* Name and email */}
            <h1 className="text-2xl font-bold text-gray-900">{profile.nombre}</h1>
            <p className="text-gray-500">{profile.email_unmsm}</p>

            {/* Verified badge */}
            {profile.verificado && (
              <Badge variant="success" className="mt-2 gap-1">
                <Check size={14} />
                Verificado
              </Badge>
            )}

            {/* Facultad and ciclo */}
            <div className="flex items-center gap-2 mt-3">
              {profile.facultades && (
                <Badge variant="primary">{profile.facultades.nombre}</Badge>
              )}
              {profile.ciclo && (
                <Badge>Ciclo {profile.ciclo}</Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Details / Edit Form */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Información del perfil</CardTitle>
          {!isEditing && (
            <Button variant="outline" size="sm" onClick={handleEdit}>
              Editar
            </Button>
          )}
        </CardHeader>

        <CardContent className="space-y-6">
          {isEditing ? (
            <>
              {/* Edit form */}
              <Input
                label="Nombre completo"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                }
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Bio
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, bio: e.target.value }))
                  }
                  placeholder="Cuéntanos sobre ti..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-unmsm-blue focus:ring-2 focus:ring-blue-100 focus:outline-none transition-all resize-none"
                  maxLength={200}
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.bio.length}/200 caracteres
                </p>
              </div>

              <Select
                label="Facultad"
                value={formData.facultad_id}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, facultad_id: e.target.value }))
                }
                options={FACULTADES.map((f) => ({
                  value: f.id,
                  label: f.abreviatura + ' - ' + f.nombre,
                }))}
                placeholder="Selecciona tu facultad"
              />

              <Select
                label="Ciclo actual"
                value={formData.ciclo}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, ciclo: e.target.value }))
                }
                options={CICLOS.map((c) => ({
                  value: c,
                  label: `Ciclo ${c}`,
                }))}
                placeholder="Selecciona tu ciclo"
              />

              {/* Buscando */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  ¿Qué buscas?
                </label>
                <div className="space-y-2">
                  {BUSCANDO_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleBuscandoToggle(option.value)}
                      className={`w-full p-3 rounded-xl border-2 text-left transition-all ${
                        formData.buscando.includes(option.value)
                          ? 'border-unmsm-blue bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span className="font-medium">{option.label}</span>
                      <span className="text-sm text-gray-500 ml-2">
                        {option.description}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 pt-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={handleCancel}
                >
                  Cancelar
                </Button>
                <Button
                  className="flex-1 gap-2"
                  onClick={handleSave}
                  loading={saving}
                >
                  <Save size={18} />
                  Guardar
                </Button>
              </div>
            </>
          ) : (
            <>
              {/* View mode */}
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-1">Bio</h4>
                <p className="text-gray-900">
                  {profile.bio || 'Sin bio todavía'}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-2">
                  Buscando
                </h4>
                {profile.buscando && profile.buscando.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {profile.buscando.map((b) => {
                      const option = BUSCANDO_OPTIONS.find((o) => o.value === b)
                      return (
                        <Badge key={b} variant="primary">
                          {option?.label || b}
                        </Badge>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500">No especificado</p>
                )}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Sign out */}
      <Card className="border-red-100">
        <CardContent className="py-4">
          <Button
            variant="ghost"
            className="w-full text-red-500 hover:bg-red-50 hover:text-red-600 gap-2"
            onClick={handleSignOut}
          >
            <LogOut size={18} />
            Cerrar sesión
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
