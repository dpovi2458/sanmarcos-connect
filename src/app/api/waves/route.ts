import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const supabase = await createClient()
  const { to_user_id } = await request.json()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  if (!to_user_id || typeof to_user_id !== 'string') {
    return NextResponse.json({ error: 'to_user_id inválido' }, { status: 400 })
  }

  const today = new Date().toISOString().split('T')[0]
  const { count } = await supabase
    .from('waves')
    .select('*', { count: 'exact', head: true })
    .eq('from_user_id', user.id)
    .gte('created_at', `${today}T00:00:00`)

  if (count && count >= 20) {
    return NextResponse.json(
      { error: 'Límite diario alcanzado (20 waves)' },
      { status: 429 }
    )
  }

  const { data, error } = await supabase
    .from('waves')
    .insert({ from_user_id: user.id, to_user_id })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 })
  }

  return NextResponse.json(data)
}
