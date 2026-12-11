import { supabase, isSupabaseConfigured } from '../../lib/supabase'

const TABLE = 'adventures'

export async function getAdventures({ includeDrafts = true } = {}) {
  if (!isSupabaseConfigured || !supabase) throw new Error('Supabase is not configured.')
  let query = supabase.from(TABLE).select('*').order('start_date', { ascending: true, nullsFirst: false })
  if (!includeDrafts) query = query.eq('status', 'published')
  const { data, error } = await query
  if (error) throw error
  return data || []
}

export async function saveAdventure(adventure, imageFile) {
  if (!supabase) throw new Error('Supabase is not configured.')
  let image = adventure.image || ''
  if (imageFile) {
    const extension = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `${adventure.id}/${Date.now()}.${extension}`
    const { error: uploadError } = await supabase.storage.from('adventure-images').upload(path, imageFile, { upsert: true })
    if (uploadError) throw uploadError
    const { data } = supabase.storage.from('adventure-images').getPublicUrl(path)
    image = data.publicUrl
  }
  const payload = { ...adventure, image, updated_at: new Date().toISOString() }
  const { data, error } = await supabase.from(TABLE).upsert(payload, { onConflict: 'id' }).select().single()
  if (error) throw error
  return data
}

export async function deleteAdventure(id) {
  if (!supabase) throw new Error('Supabase is not configured.')
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) throw error
}
