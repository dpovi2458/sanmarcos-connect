'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

function CallbackHandler() {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    const handleCallback = async () => {
      const supabase = createClient()
      const code = searchParams.get('code')

      // Exchange code for session (required for magic link)
      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (error) {
          console.error('Error exchanging code:', error.message)
          router.push('/login?error=auth_failed')
          return
        }
      }

      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', user.id)
        .single()

      if (existingProfile) {
        router.push('/discover')
        return
      }

      const pending = localStorage.getItem('pendingProfile')

      if (pending) {
        try {
          const profileData = JSON.parse(pending)
          const email = user.email || profileData?.email_unmsm || ''

          const { error } = await supabase.from('profiles').insert({
            id: user.id,
            email_unmsm: email,
            nombre: profileData.nombre,
            facultad_id: profileData.facultad_id,
            ciclo: profileData.ciclo,
            buscando: profileData.buscando,
            verificado: false,
            activo: true,
          })

          if (!error) {
            localStorage.removeItem('pendingProfile')
          }
        } catch {
          localStorage.removeItem('pendingProfile')
        }
      }

      router.push('/discover')
    }

    handleCallback()
  }, [router, searchParams])

  return (
    <div className="flex items-center justify-center h-screen">
      <p>Verificando tu cuenta...</p>
    </div>
  )
}

export default function AuthCallback() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-screen">
        <p>Cargando...</p>
      </div>
    }>
      <CallbackHandler />
    </Suspense>
  )
}
