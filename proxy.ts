import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

export async function proxy(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("PROXY ERROR: Missing Supabase Environment Variables")
    return NextResponse.next()
  }

  let supabaseResponse = NextResponse.next({
    request,
  })

  try {
    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            )
          },
        },
      }
    )

    const {
      data: { user },
      error: authError
    } = await supabase.auth.getUser()

    // It is normal for unauthenticated users to have an authError ("Auth session missing!"), so we do not log it.

    const url = new URL(request.url)

    if (url.pathname.startsWith('/student') && !user) {
      return NextResponse.redirect(new URL('/login', request.url))
    }

    if (url.pathname.startsWith('/admin')) {
      if (!user) {
        return NextResponse.redirect(new URL('/login', request.url))
      }
      
      const role = user.user_metadata?.role
      if (role !== 'admin') {
        return NextResponse.redirect(new URL('/student', request.url))
      }
    }

    // Removed automatic redirect from /login for security reasons.
    // If a user navigates to /login, they should be forced to see the login screen.

    return supabaseResponse
  } catch (err) {
    console.error("CRITICAL PROXY ERROR:", err)
    return NextResponse.next()
  }
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
