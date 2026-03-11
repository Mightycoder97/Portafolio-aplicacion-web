import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import AltaClient from './AltaClient'
import { UserPlus } from 'lucide-react'

export const metadata = {
    title: 'Procesos de Alta | Control IO Group',
}

export default async function AltaPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <UserPlus className="h-6 w-6 text-[#1B5E20]" />
                        Proceso de Alta (Onboarding)
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Registre a un nuevo cliente corporativo paso a paso, desde sus datos base hasta la generación del contrato.
                    </p>
                </div>
            </div>

            <AltaClient />
        </div>
    )
}
