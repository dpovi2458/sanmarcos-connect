import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('es-PE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatTime(date: string | Date) {
  return new Intl.DateTimeFormat('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function formatRelativeTime(date: string | Date) {
  const now = new Date()
  const then = new Date(date)
  const diffMs = now.getTime() - then.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'ahora'
  if (diffMins < 60) return `hace ${diffMins}m`
  if (diffHours < 24) return `hace ${diffHours}h`
  if (diffDays < 7) return `hace ${diffDays}d`
  return formatDate(date)
}

export const FACULTADES = [
  { id: 1, nombre: 'Facultad de Letras y Ciencias Humanas', abreviatura: 'FLCH' },
  { id: 2, nombre: 'Facultad de Derecho y Ciencia Política', abreviatura: 'FDCP' },
  { id: 3, nombre: 'Facultad de Medicina', abreviatura: 'FM' },
  { id: 4, nombre: 'Facultad de Farmacia y Bioquímica', abreviatura: 'FFB' },
  { id: 5, nombre: 'Facultad de Odontología', abreviatura: 'FO' },
  { id: 6, nombre: 'Facultad de Educación', abreviatura: 'FE' },
  { id: 7, nombre: 'Facultad de Química e Ingeniería Química', abreviatura: 'FQIQ' },
  { id: 8, nombre: 'Facultad de Medicina Veterinaria', abreviatura: 'FMV' },
  { id: 9, nombre: 'Facultad de Ciencias Administrativas', abreviatura: 'FCA' },
  { id: 10, nombre: 'Facultad de Ciencias Biológicas', abreviatura: 'FCB' },
  { id: 11, nombre: 'Facultad de Ciencias Contables', abreviatura: 'FCC' },
  { id: 12, nombre: 'Facultad de Ciencias Económicas', abreviatura: 'FCE' },
  { id: 13, nombre: 'Facultad de Ciencias Físicas', abreviatura: 'FCF' },
  { id: 14, nombre: 'Facultad de Ciencias Matemáticas', abreviatura: 'FCM' },
  { id: 15, nombre: 'Facultad de Ciencias Sociales', abreviatura: 'FCS' },
  { id: 16, nombre: 'Facultad de Ingeniería Geológica, Minera, Metalúrgica y Geográfica', abreviatura: 'FIGMMG' },
  { id: 17, nombre: 'Facultad de Ingeniería Industrial', abreviatura: 'FII' },
  { id: 18, nombre: 'Facultad de Psicología', abreviatura: 'FP' },
  { id: 19, nombre: 'Facultad de Ingeniería Electrónica y Eléctrica', abreviatura: 'FIEE' },
  { id: 20, nombre: 'Facultad de Ingeniería de Sistemas e Informática', abreviatura: 'FISI' },
]

export const BUSCANDO_OPTIONS = [
  { value: 'Amigos', label: '👋 Amigos', description: 'Conocer gente nueva' },
  { value: 'Pareja', label: '❤️ Pareja', description: 'Encontrar a alguien especial' },
  { value: 'Grupo de estudio', label: '📚 Grupo de estudio', description: 'Estudiar juntos' },
] as const

export const CICLOS = Array.from({ length: 12 }, (_, i) => i + 1)
