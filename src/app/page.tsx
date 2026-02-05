import Link from "next/link";
import { Heart, Users, BookOpen, Shield, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-unmsm-blue via-blue-700 to-blue-900">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              <span className="font-bold text-xl text-white">SanMarcos Connect</span>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="text-white/80 hover:text-white font-medium transition-colors px-4 py-2"
              >
                Iniciar sesión
              </Link>
              <Link
                href="/register"
                className="bg-unmsm-gold text-gray-900 font-semibold px-5 py-2 rounded-full hover:bg-amber-400 transition-colors"
              >
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 px-4 py-2 rounded-full text-sm mb-6">
            <span>🎉</span>
            <span>Solo para estudiantes UNMSM</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Conecta con otros
            <span className="block text-unmsm-gold">Sanmarquinos</span>
          </h1>
          
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Encuentra amigos, compañeros de estudio o algo más. 
            La comunidad exclusiva para estudiantes de la Universidad Nacional Mayor de San Marcos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="flex items-center gap-2 bg-unmsm-gold text-gray-900 font-bold px-8 py-4 rounded-full text-lg hover:bg-amber-400 transition-all hover:scale-105 shadow-xl"
            >
              Comenzar gratis
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-2 text-white font-medium px-8 py-4 rounded-full border-2 border-white/30 hover:bg-white/10 transition-colors"
            >
              Ya tengo cuenta
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            ¿Por qué SanMarcos Connect?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="100% Verificado"
              description="Solo estudiantes con correo @unmsm.edu.pe pueden registrarse"
            />
            <FeatureCard
              icon={<Heart className="w-8 h-8" />}
              title="Encuentra tu match"
              description="Envía waves y conecta cuando hay interés mutuo"
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Comunidad real"
              description="Conoce personas de todas las facultades"
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Grupos de estudio"
              description="Encuentra compañeros para estudiar juntos"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            ¿Cómo funciona?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Step number={1} title="Regístrate" description="Usa tu correo institucional @unmsm.edu.pe" />
            <Step number={2} title="Explora" description="Mira perfiles de otros estudiantes" />
            <Step number={3} title="Conecta" description="Envía waves y chatea con tus matches" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-6">👋</div>
          <h2 className="text-3xl font-bold text-white mb-4">
            ¿Listo para conectar?
          </h2>
          <p className="text-white/70 mb-8">
            Únete a la comunidad de estudiantes sanmarquinos
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-unmsm-gold text-gray-900 font-bold px-8 py-4 rounded-full text-lg hover:bg-amber-400 transition-all hover:scale-105"
          >
            Crear mi cuenta
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎓</span>
            <span className="font-bold text-white">SanMarcos Connect</span>
          </div>
          <p className="text-white/50 text-sm">
            © 2026 - Solo para estudiantes UNMSM
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center hover:bg-white/15 transition-colors">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-unmsm-gold/20 text-unmsm-gold rounded-2xl mb-4">
        {icon}
      </div>
      <h3 className="font-bold text-white text-lg mb-2">{title}</h3>
      <p className="text-white/70 text-sm">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: number; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 bg-unmsm-gold text-gray-900 font-bold text-2xl rounded-full mb-4">
        {number}
      </div>
      <h3 className="font-bold text-white text-xl mb-2">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  );
}
