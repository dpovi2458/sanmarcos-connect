'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Checkbox } from '@/components/ui/Checkbox'
import { useToast } from '@/components/ui/Toast'
import { FACULTADES, CICLOS, BUSCANDO_OPTIONS } from '@/lib/utils'
import { BuscandoType } from '@/types/database'

const COOLDOWN_KEY = 'register_cooldown_until'
const COOLDOWN_SECONDS = 60

interface FormData {
  email: string
  nombre: string
  facultadId: string
  ciclo: string
  buscando: BuscandoType[]
}

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const [formData, setFormData] = useState<FormData>({
    email: '',
    nombre: '',
    facultadId: '',
    ciclo: '',
    buscando: [],
  })
  const { signInWithMagicLink } = useAuth()
  const { addToast } = useToast()
  const supabase = createClient()

  // Check for existing cooldown on mount
  useEffect(() => {
    const savedCooldown = localStorage.getItem(COOLDOWN_KEY)
    if (savedCooldown) {
      const remainingTime = Math.ceil((parseInt(savedCooldown) - Date.now()) / 1000)
      if (remainingTime > 0) {
        setCooldown(remainingTime)
      } else {
        localStorage.removeItem(COOLDOWN_KEY)
      }
    }
  }, [])

  // Countdown timer
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (cooldown === 0) {
      localStorage.removeItem(COOLDOWN_KEY)
    }
  }, [cooldown])

  const startCooldown = () => {
    const cooldownUntil = Date.now() + COOLDOWN_SECONDS * 1000
    localStorage.setItem(COOLDOWN_KEY, cooldownUntil.toString())
    setCooldown(COOLDOWN_SECONDS)
  }

  const validateEmail = (email: string) => {
    return email.endsWith('@unmsm.edu.pe')
  }

  const handleBuscandoChange = (value: BuscandoType, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      buscando: checked
        ? [...prev.buscando, value]
        : prev.buscando.filter((b) => b !== value),
    }))
  }

  const handleNext = () => {
    if (step === 1) {
      if (!validateEmail(formData.email)) {
        addToast('Debes usar tu correo institucional @unmsm.edu.pe', 'error')
        return
      }
      if (!formData.nombre.trim()) {
        addToast('Ingresa tu nombre', 'error')
        return
      }
    }

    if (step === 2) {
      if (!formData.facultadId) {
        addToast('Selecciona tu facultad', 'error')
        return
      }
      if (!formData.ciclo) {
        addToast('Selecciona tu ciclo', 'error')
        return
      }
    }

    setStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setStep((prev) => prev - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (cooldown > 0) {
      addToast(`Espera ${cooldown} segundos antes de intentar de nuevo`, 'error')
      return
    }

    if (formData.buscando.length === 0) {
      addToast('Selecciona al menos una opción de qué buscas', 'error')
      return
    }

    setLoading(true)

    try {
      // Store registration data in localStorage for after auth
      localStorage.setItem(
        'pendingProfile',
        JSON.stringify({
          email_unmsm: formData.email,
          nombre: formData.nombre,
          facultad_id: parseInt(formData.facultadId),
          ciclo: parseInt(formData.ciclo),
          buscando: formData.buscando,
        })
      )

      // Send magic link
      const { error } = await signInWithMagicLink(formData.email)

      if (error) {
        if (error.status === 429) {
          startCooldown()
          addToast('Demasiados intentos. Espera 1 minuto antes de intentar de nuevo.', 'error')
        } else {
          addToast(error.message, 'error')
        }
        localStorage.removeItem('pendingProfile')
      } else {
        setSent(true)
        addToast('¡Revisa tu correo para completar el registro!', 'success')
      }
    } catch {
      addToast('Error de conexión', 'error')
      localStorage.removeItem('pendingProfile')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <Card variant="elevated" className="animate-fade-in">
        <CardHeader className="text-center border-none pb-2">
          <div className="text-6xl mb-4">🎉</div>
          <CardTitle className="text-2xl">¡Ya casi!</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Te enviamos un link mágico a <strong>{formData.email}</strong>
          </p>
          <p className="text-sm text-gray-500">
            Haz clic en el enlace del correo para completar tu registro
          </p>
          <div className="pt-4">
            <Link href="/login">
              <Button variant="ghost">Volver al inicio</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card variant="elevated" className="animate-fade-in">
      <CardHeader className="text-center border-none pb-2">
        <div className="text-5xl mb-2">🎓</div>
        <CardTitle className="text-2xl">Crea tu cuenta</CardTitle>
        <p className="text-gray-500 mt-2">Paso {step} de 3</p>
        {/* Progress bar */}
        <div className="flex gap-2 mt-4 px-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-1.5 rounded-full transition-colors ${
                s <= step ? 'bg-unmsm-blue' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Email y nombre */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <Input
                type="email"
                label="Correo institucional"
                placeholder="tu.codigo@unmsm.edu.pe"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                required
                helperText="Solo correos @unmsm.edu.pe"
              />

              <Input
                type="text"
                label="Nombre completo"
                placeholder="¿Cómo te llamas?"
                value={formData.nombre}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                }
                required
              />
            </div>
          )}

          {/* Step 2: Facultad y ciclo */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <Select
                label="Facultad"
                placeholder="Selecciona tu facultad"
                value={formData.facultadId}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, facultadId: e.target.value }))
                }
                options={FACULTADES.map((f) => ({
                  value: f.id,
                  label: f.abreviatura + ' - ' + f.nombre,
                }))}
                required
              />

              <Select
                label="Ciclo actual"
                placeholder="Selecciona tu ciclo"
                value={formData.ciclo}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, ciclo: e.target.value }))
                }
                options={CICLOS.map((c) => ({
                  value: c,
                  label: `Ciclo ${c}`,
                }))}
                required
              />
            </div>
          )}

          {/* Step 3: Buscando */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <p className="text-sm font-medium text-gray-700 mb-3">
                ¿Qué estás buscando? (puedes elegir varios)
              </p>

              <div className="space-y-3">
                {BUSCANDO_OPTIONS.map((option) => (
                  <div
                    key={option.value}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      formData.buscando.includes(option.value)
                        ? 'border-unmsm-blue bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() =>
                      handleBuscandoChange(
                        option.value,
                        !formData.buscando.includes(option.value)
                      )
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{option.label}</p>
                        <p className="text-sm text-gray-500">{option.description}</p>
                      </div>
                      <Checkbox
                        checked={formData.buscando.includes(option.value)}
                        onChange={() => {}}
                        className="pointer-events-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Cooldown warning */}
              {cooldown > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-center">
                  <p className="text-amber-800 text-sm font-medium">
                    ⏳ Espera {cooldown} segundos antes de intentar de nuevo
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex gap-3">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                className="flex-1"
              >
                Atrás
              </Button>
            )}

            {step < 3 ? (
              <Button
                type="button"
                onClick={handleNext}
                className="flex-1"
              >
                Siguiente
              </Button>
            ) : (
              <Button
                type="submit"
                className="flex-1"
                loading={loading}
                disabled={cooldown > 0}
              >
                {cooldown > 0 ? `Espera ${cooldown}s...` : 'Crear cuenta 🚀'}
              </Button>
            )}
          </div>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link
              href="/login"
              className="text-unmsm-blue font-semibold hover:underline"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
