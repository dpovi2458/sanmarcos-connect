'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'

// Cooldowns separados para cada método de login
const MAGICLINK_COOLDOWN_KEY = 'sanmarcos_magiclink_cooldown'
const PASSWORD_COOLDOWN_KEY = 'sanmarcos_password_cooldown'
const COOLDOWN_SECONDS = 60

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [usePassword, setUsePassword] = useState(false)
  const [magicLinkCooldown, setMagicLinkCooldown] = useState(0)
  const [passwordCooldown, setPasswordCooldown] = useState(0)
  const { signInWithMagicLink, signInWithEmail } = useAuth()
  const { addToast } = useToast()
  const router = useRouter()

  // Check for existing cooldowns on mount
  useEffect(() => {
    const savedMagicLinkCooldown = localStorage.getItem(MAGICLINK_COOLDOWN_KEY)
    if (savedMagicLinkCooldown) {
      const remainingTime = Math.ceil((parseInt(savedMagicLinkCooldown) - Date.now()) / 1000)
      if (remainingTime > 0) {
        setMagicLinkCooldown(remainingTime)
      } else {
        localStorage.removeItem(MAGICLINK_COOLDOWN_KEY)
      }
    }

    const savedPasswordCooldown = localStorage.getItem(PASSWORD_COOLDOWN_KEY)
    if (savedPasswordCooldown) {
      const remainingTime = Math.ceil((parseInt(savedPasswordCooldown) - Date.now()) / 1000)
      if (remainingTime > 0) {
        setPasswordCooldown(remainingTime)
      } else {
        localStorage.removeItem(PASSWORD_COOLDOWN_KEY)
      }
    }
  }, [])

  // Countdown timer for magic link
  useEffect(() => {
    if (magicLinkCooldown > 0) {
      const timer = setTimeout(() => setMagicLinkCooldown(magicLinkCooldown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (magicLinkCooldown === 0) {
      localStorage.removeItem(MAGICLINK_COOLDOWN_KEY)
    }
  }, [magicLinkCooldown])

  // Countdown timer for password
  useEffect(() => {
    if (passwordCooldown > 0) {
      const timer = setTimeout(() => setPasswordCooldown(passwordCooldown - 1), 1000)
      return () => clearTimeout(timer)
    } else if (passwordCooldown === 0) {
      localStorage.removeItem(PASSWORD_COOLDOWN_KEY)
    }
  }, [passwordCooldown])

  const startMagicLinkCooldown = () => {
    const cooldownUntil = Date.now() + COOLDOWN_SECONDS * 1000
    localStorage.setItem(MAGICLINK_COOLDOWN_KEY, cooldownUntil.toString())
    setMagicLinkCooldown(COOLDOWN_SECONDS)
  }

  const startPasswordCooldown = () => {
    const cooldownUntil = Date.now() + COOLDOWN_SECONDS * 1000
    localStorage.setItem(PASSWORD_COOLDOWN_KEY, cooldownUntil.toString())
    setPasswordCooldown(COOLDOWN_SECONDS)
  }

  const validateEmail = (email: string) => {
    return email.endsWith('@unmsm.edu.pe')
  }

  // Cooldown activo según el modo actual
  const currentCooldown = usePassword ? passwordCooldown : magicLinkCooldown

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (currentCooldown > 0) {
      addToast(`Espera ${currentCooldown} segundos antes de intentar de nuevo`, 'error')
      return
    }

    if (!validateEmail(email)) {
      addToast('Debes usar tu correo institucional @unmsm.edu.pe', 'error')
      return
    }

    setLoading(true)

    try {
      if (usePassword) {
        // Login with password
        const { error } = await signInWithEmail(email, password)
        if (error) {
          if (error.status === 429) {
            startPasswordCooldown()
            addToast('Demasiados intentos. Espera 1 minuto antes de intentar de nuevo.', 'error')
          } else {
            addToast(error.message, 'error')
          }
        } else {
          addToast('¡Bienvenido de vuelta!', 'success')
          router.push('/discover')
        }
      } else {
        // Magic link
        const { error } = await signInWithMagicLink(email)
        if (error) {
          if (error.status === 429) {
            startMagicLinkCooldown()
            addToast('Demasiados intentos. Espera 1 minuto antes de intentar de nuevo.', 'error')
          } else {
            addToast(error.message, 'error')
          }
        } else {
          setSent(true)
          addToast('¡Revisa tu correo! Te enviamos un link mágico', 'success')
        }
      }
    } catch {
      addToast('Error de conexión', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <Card variant="elevated" className="animate-fade-in">
        <CardHeader className="text-center border-none pb-2">
          <div className="text-6xl mb-4">📧</div>
          <CardTitle className="text-2xl">¡Revisa tu correo!</CardTitle>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <p className="text-gray-600">
            Te enviamos un link mágico a <strong>{email}</strong>
          </p>
          <p className="text-sm text-gray-500">
            Haz clic en el enlace del correo para iniciar sesión
          </p>
          <Button
            variant="ghost"
            onClick={() => setSent(false)}
            className="mt-4"
          >
            Usar otro correo
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card variant="elevated" className="animate-fade-in">
      <CardHeader className="text-center border-none pb-2">
        <div className="text-5xl mb-2">👋</div>
        <CardTitle className="text-2xl">Bienvenido de vuelta</CardTitle>
        <p className="text-gray-500 mt-2">Inicia sesión con tu correo UNMSM</p>
      </CardHeader>

      <CardContent>
        {/* Toggle between magic link and password */}
        <div className="flex gap-2 mb-6 p-1 bg-gray-100 rounded-lg">
          <button
            type="button"
            onClick={() => setUsePassword(false)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              !usePassword
                ? 'bg-white text-unmsm-blue shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            ✨ Magic Link
          </button>
          <button
            type="button"
            onClick={() => setUsePassword(true)}
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              usePassword
                ? 'bg-white text-unmsm-blue shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🔒 Contraseña
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            type="email"
            label="Correo institucional"
            placeholder="tu.codigo@unmsm.edu.pe"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            helperText={usePassword ? undefined : 'Usaremos magic link para un acceso seguro'}
          />

          {usePassword && (
            <Input
              type="password"
              label="Contraseña"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          )}

          {/* Cooldown warning */}
          {currentCooldown > 0 && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-center">
              <p className="text-amber-800 text-sm font-medium">
                ⏳ Espera {currentCooldown} segundos antes de intentar de nuevo
              </p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            size="lg"
            loading={loading}
            disabled={currentCooldown > 0}
          >
            {currentCooldown > 0
              ? `Espera ${currentCooldown}s...`
              : usePassword
              ? 'Iniciar sesión 🔐'
              : 'Enviar link mágico ✨'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            ¿Primera vez aquí?{' '}
            <Link
              href="/register"
              className="text-unmsm-blue font-semibold hover:underline"
            >
              Crea tu cuenta
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
