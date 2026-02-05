'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useProfile } from '@/hooks/useProfile'
import { Avatar } from '@/components/ui/Avatar'
import { LoadingScreen } from '@/components/ui/Loading'
import { ToastProvider } from '@/components/ui/Toast'
import { Compass, Heart, MessageCircle, User, LogOut } from 'lucide-react'

const navItems = [
  { href: '/discover', label: 'Descubrir', icon: Compass },
  { href: '/matches', label: 'Matches', icon: Heart },
  { href: '/profile', label: 'Perfil', icon: User },
]

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, loading: authLoading, signOut } = useAuth()
  const { profile, loading: profileLoading } = useProfile()
  const pathname = usePathname()

  if (authLoading || profileLoading) {
    return <LoadingScreen message="Cargando..." />
  }

  if (!user) {
    return <LoadingScreen message="Redirigiendo..." />
  }

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <ToastProvider>
      <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
        {/* Desktop Header */}
        <header className="hidden md:block bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link href="/discover" className="flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <span className="font-bold text-xl text-unmsm-blue">SanMarcos Connect</span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const isActive = pathname.startsWith(item.href)
                  
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                        isActive
                          ? 'bg-unmsm-blue text-white'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  )
                })}
              </nav>

              {/* User menu */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <Avatar
                    src={profile?.foto_url}
                    fallback={profile?.nombre}
                    size="sm"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    {profile?.nombre?.split(' ')[0]}
                  </span>
                </div>
                <button
                  onClick={handleSignOut}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  title="Cerrar sesión"
                >
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="flex items-center justify-between h-14 px-4">
            <Link href="/discover" className="flex items-center gap-2">
              <span className="text-xl">🎓</span>
              <span className="font-bold text-lg text-unmsm-blue">SanMarcos</span>
            </Link>
            
            <div className="flex items-center gap-2">
              <Link href="/profile">
                <Avatar
                  src={profile?.foto_url}
                  fallback={profile?.nombre}
                  size="sm"
                />
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
          <div className="flex items-center justify-around h-16">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname.startsWith(item.href)
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-1 px-4 py-2 ${
                    isActive ? 'text-unmsm-blue' : 'text-gray-500'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </ToastProvider>
  )
}
