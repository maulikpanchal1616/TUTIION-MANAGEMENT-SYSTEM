import { supabase } from '../supabase'
import { api } from './helper'

/**
 * Specialized hooks/functions for Student-related data
 */

export const studentApi = {
  // Fetch active enrollment for a student
  async getEnrollment(studentId: string) {
    return api.getAll('enrollments', { student_id: studentId })
  },

  // Fetch test results for a specific student
  async getTestResults(studentId: string) {
    return api.getAll('test_results', { student_id: studentId })
  },

  // Fetch attendance records
  async getAttendance(studentId: string) {
    return api.getAll('attendance', { student_id: studentId })
  },

  // Fetch homework assigned to courses the student is in
  // (Simplified for now: fetching all homework and linking to submissions)
  async getHomework(studentId: string) {
    // In a real app, you'd join with enrollments
    const { data: homework, error } = await supabase
      .from('homework')
      .select(`
        *,
        homework_submissions (
          status,
          grade
        )
      `)
      .eq('homework_submissions.student_id', studentId)
    
    if (error) throw error
    return homework
  },

  // Update profile
  async updateProfile(studentId: string, data: any) {
    return api.update('students', studentId, data)
  }
}
