'use client'

import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-unmsm-blue via-blue-700 to-blue-900 flex flex-col">
      {/* Header */}
      <header className="p-4">
        <Link href="/" className="inline-flex items-center gap-2 text-white hover:text-unmsm-gold transition-colors">
          <span className="text-2xl">🎓</span>
          <span className="font-bold text-xl">SanMarcos Connect</span>
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-white/60 text-sm">
        <p>© 2026 SanMarcos Connect - Solo para estudiantes UNMSM</p>
      </footer>
    </div>
  )
}
