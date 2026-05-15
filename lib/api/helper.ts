import { supabase } from '../supabase'

/**
 * Generic API wrapper for common Supabase operations
 * Provides a clean interface for data fetching with error handling
 */

export const api = {
  // GET single record by ID
  async getById<T>(table: string, id: string | number) {
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as T
  },

  // GET all records from a table
  async getAll<T>(table: string, query?: any) {
    let baseQuery = supabase.from(table).select('*')
    
    if (query) {
      // Example of applying basic filters if needed
      Object.keys(query).forEach(key => {
        baseQuery = baseQuery.eq(key, query[key])
      })
    }

    const { data, error } = await baseQuery
    if (error) throw error
    return data as T[]
  },

  // CREATE a new record
  async create<T>(table: string, payload: any) {
    const { data, error } = await supabase
      .from(table)
      .insert([payload])
      .select()
      .single()
    
    if (error) throw error
    return data as T
  },

  // UPDATE an existing record
  async update<T>(table: string, id: string | number, payload: any) {
    const { data, error } = await supabase
      .from(table)
      .update(payload)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as T
  },

  // DELETE a record
  async delete(table: string, id: string | number) {
    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id)
    
    if (error) throw error
    return true
  }
}
