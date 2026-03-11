import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import MapaSedesClient from './MapaClient'

export const metadata = {
    title: 'Mapa de Sedes | Control IO Group',
}

export default async function MapaSedesPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    // Extraer sedes reales con coordenadas válidas
    const { data: sedes } = await supabase
        .from('Sede')
        .select(`
            id_sede, 
            nombre_comercial, 
            direccion, 
            distrito, 
            coordenadas_gps
        `)
        .not('coordenadas_gps', 'is', null)

    // Agregamos un mock de frecuencia basándonos en datos seguros 
    // a falta del join complejo para no romper los props
    const sedesMapeadas = (sedes || []).map(s => ({
        ...s,
        frecuencia_servicio: 'No Asignada'
    }))

    return (
        <div className="h-[calc(100vh-theme(spacing.16))] w-full relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            <MapaSedesClient sedes={sedesMapeadas} />

        </div>
    )
}
