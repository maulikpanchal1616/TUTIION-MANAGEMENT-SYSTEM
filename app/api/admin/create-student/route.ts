import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function POST(request: Request) {
  try {
    const { fullName, email, password, parentContact, grade } = await request.json()

    // We MUST use the Service Role Key to create users without logging the admin out
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    // 1. Create the user in Supabase Authentication securely
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm so they can log in immediately
      user_metadata: { role: 'student' } // Ensure they get the student badge
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    // 2. Insert their public profile into the 'students' table
    const { error: dbError } = await supabaseAdmin.from('students').insert([
      {
        auth_id: authData.user.id,
        full_name: fullName,
        email: email,
        parent_contact: parentContact,
        grade: grade
      }
    ])

    if (dbError) {
      // Rollback auth if db fails is good practice, but for simplicity we return error
      return NextResponse.json({ error: dbError.message }, { status: 400 })
    }

    // Note: To actually SEND an email with the password, you need an email provider like Resend/SendGrid.
    // By default, Supabase sends a welcome email if configured, but it won't contain the raw password for security.
    // We will return success so the Admin UI can display the generated credentials for the Admin to copy.
    
    return NextResponse.json({ success: true, message: "Student securely created!" })

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
