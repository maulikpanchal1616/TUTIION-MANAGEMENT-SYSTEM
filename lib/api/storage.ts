import { supabase } from '../supabase'

/**
 * Supabase Storage API Helpers
 * Handles secure uploads and URL generation for tuition materials and homework.
 */

export const storageApi = {
  /**
   * Upload a file to a specific bucket with path sanitization
   */
  async uploadFile(bucket: 'homework' | 'materials', path: string, file: File) {
    // Sanitize filename to prevent path traversal
    const sanitizedPath = path.replace(/[^\w\s\.\-\/]/gi, '').replace(/\s+/g, '_')
    
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(sanitizedPath, file, {
        upsert: true,
        cacheControl: '3600'
      })

    if (error) throw error
    return data
  },

  /**
   * Get a public URL for materials (Study notes, PDF slides)
   */
  getPublicUrl(path: string) {
    const { data } = supabase.storage
      .from('materials')
      .getPublicUrl(path)
    return data.publicUrl
  },

  /**
   * Create a secure signed URL for private student homework
   * URLs expire after 1 hour for maximum security
   */
  async getSignedUrl(path: string) {
    const { data, error } = await supabase.storage
      .from('homework')
      .createSignedUrl(path, 3600)
    
    if (error) throw error
    return data.signedUrl
  },

  /**
   * Delete a file from storage
   */
  async deleteFile(bucket: 'homework' | 'materials', path: string) {
    const { error } = await supabase.storage
      .from(bucket)
      .remove([path])
    
    if (error) throw error
    return true
  }
}
