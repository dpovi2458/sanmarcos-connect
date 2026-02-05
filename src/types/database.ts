export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type BuscandoType = 'Amigos' | 'Pareja' | 'Grupo de estudio'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email_unmsm: string
          nombre: string
          foto_url: string | null
          facultad_id: number | null
          ciclo: number | null
          buscando: BuscandoType[]
          bio: string | null
          verificado: boolean
          activo: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email_unmsm: string
          nombre: string
          foto_url?: string | null
          facultad_id?: number | null
          ciclo?: number | null
          buscando?: BuscandoType[]
          bio?: string | null
          verificado?: boolean
          activo?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email_unmsm?: string
          nombre?: string
          foto_url?: string | null
          facultad_id?: number | null
          ciclo?: number | null
          buscando?: BuscandoType[]
          bio?: string | null
          verificado?: boolean
          activo?: boolean
          updated_at?: string
        }
      }
      facultades: {
        Row: {
          id: number
          nombre: string
          abreviatura: string
        }
        Insert: {
          id?: number
          nombre: string
          abreviatura: string
        }
        Update: {
          nombre?: string
          abreviatura?: string
        }
      }
      waves: {
        Row: {
          id: string
          from_user_id: string
          to_user_id: string
          created_at: string
        }
        Insert: {
          id?: string
          from_user_id: string
          to_user_id: string
          created_at?: string
        }
        Update: {
          from_user_id?: string
          to_user_id?: string
        }
      }
      matches: {
        Row: {
          id: string
          user1_id: string
          user2_id: string
          created_at: string
        }
        Insert: {
          id?: string
          user1_id: string
          user2_id: string
          created_at?: string
        }
        Update: {
          user1_id?: string
          user2_id?: string
        }
      }
      messages: {
        Row: {
          id: string
          match_id: string
          sender_id: string
          content: string
          read_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          match_id: string
          sender_id: string
          content: string
          read_at?: string | null
          created_at?: string
        }
        Update: {
          content?: string
          read_at?: string | null
        }
      }
      reports: {
        Row: {
          id: string
          reporter_id: string
          reported_id: string
          motivo: string
          descripcion: string | null
          resuelto: boolean
          created_at: string
        }
        Insert: {
          id?: string
          reporter_id: string
          reported_id: string
          motivo: string
          descripcion?: string | null
          resuelto?: boolean
          created_at?: string
        }
        Update: {
          motivo?: string
          descripcion?: string | null
          resuelto?: boolean
        }
      }
      blocks: {
        Row: {
          id: string
          blocker_id: string
          blocked_id: string
          created_at: string
        }
        Insert: {
          id?: string
          blocker_id: string
          blocked_id: string
          created_at?: string
        }
        Update: {
          blocker_id?: string
          blocked_id?: string
        }
      }
    }
  }
}

// Helper types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export type Facultad = Database['public']['Tables']['facultades']['Row']
export type Wave = Database['public']['Tables']['waves']['Row']
export type Match = Database['public']['Tables']['matches']['Row']
export type Message = Database['public']['Tables']['messages']['Row']
export type Report = Database['public']['Tables']['reports']['Row']
export type Block = Database['public']['Tables']['blocks']['Row']

// Extended types for UI
export interface ProfileWithFacultad extends Profile {
  facultades: Facultad | null
}

export interface MatchWithProfile extends Match {
  otherUser: ProfileWithFacultad
}

export interface MessageWithSender extends Message {
  sender: Profile
}
