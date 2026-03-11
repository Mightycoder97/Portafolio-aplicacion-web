import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import CalendarioClient from './CalendarioClient'

export const metadata = {
    title: 'Calendario de Recojos | Control IO Group',
}

export default async function CalendarioPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    // Extraer lista de todos los distritos ocupados basándonos en las Sedes reales
    const { data: sedes } = await supabase
        .from('Sede')
        .select('distrito')
        .not('distrito', 'is', null)

    const baseDistritos = Array.from(new Set(sedes?.map(s => s.distrito) || []))

    // Pre-cargar el calendario del mes actual
    const now = new Date()
    const { data: calendarioDB } = await supabase
        .from('CalendarioRecojo')
        .select('*')
        .eq('anio', now.getFullYear())
        .eq('mes', now.getMonth() + 1)
        .single()

    return (
        <div className="max-w-[1400px] mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Calendario Logístico</h1>
                <p className="text-sm text-gray-500 mt-1">Asigna distritos y rutas especiales a días específicos del mes.</p>
            </div>
            
            <CalendarioClient 
                initialData={calendarioDB?.dias_json || {}} 
                baseDistritos={baseDistritos as string[]} 
            />
        </div>
    )
}
