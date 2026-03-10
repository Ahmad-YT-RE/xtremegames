import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Fetch all games with optional category filter and search query
export async function fetchGames({ category = null, search = '', limit = 50 } = {}) {
  let query = supabase
    .from('games')
    .select('*')
    .order('play_count', { ascending: false })
    .limit(limit)

  if (category && category !== 'All') {
    query = query.eq('category', category)
  }
  if (search) {
    query = query.ilike('title', `%${search}%`)
  }

  const { data, error } = await query
  if (error) throw error
  return data
}

// Fetch featured games
export async function fetchFeaturedGames() {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('featured', true)
    .order('play_count', { ascending: false })
    .limit(6)

  if (error) throw error
  return data
}

// Fetch single game by id
export async function fetchGame(id) {
  const { data, error } = await supabase
    .from('games')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

// Increment play count
export async function incrementPlayCount(id) {
  await supabase.rpc('increment_play_count', { game_id: id })
}

// Fetch distinct categories
export async function fetchCategories() {
  const { data, error } = await supabase
    .from('games')
    .select('category')

  if (error) throw error
  const cats = [...new Set(data.map(d => d.category))].sort()
  return ['All', ...cats]
}
