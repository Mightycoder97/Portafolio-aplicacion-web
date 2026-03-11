import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { DashboardLayoutWrapper } from '@/components/control/DashboardLayoutWrapper'

export default async function ControlLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/control/login')
    }

    return (
        <DashboardLayoutWrapper userEmail={user.email}>
            {children}
        </DashboardLayoutWrapper>
    )
}
