import { createClient as createSupabaseClient } from '@supabase/supabase-js'

// Client with service_role key — NEVER expose to the browser
// Only use in Server Components and Server Actions
export function createAdminClient() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

    if (!url || !serviceRoleKey) {
        throw new Error(
            `[Admin Client] Faltan variables de entorno.\n` +
            `NEXT_PUBLIC_SUPABASE_URL: ${url ? '✓' : '✗ FALTA'}\n` +
            `SUPABASE_SERVICE_ROLE_KEY: ${serviceRoleKey ? '✓' : '✗ FALTA en .env.local'}`
        )
    }

    return createSupabaseClient(url, serviceRoleKey, {
        auth: {
            autoRefreshToken: false,
            persistSession: false,
        },
    })
}
