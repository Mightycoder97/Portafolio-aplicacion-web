import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import ReportesClient from './ReportesClient'
import { FileSpreadsheet } from 'lucide-react'

export const metadata = {
    title: 'Reportes y Exportación | Control IO Group',
}

export default async function ReportesPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    // Inicialmente cargamos los ultimos 100 servicios como data default
    const { data: serviciosData } = await supabase
        .from('Servicio')
        .select(`
            id_servicio,
            mes_servicio,
            fecha_ejecucion,
            estado,
            estado_pago,
            residuo,
            Sede(nombre_comercial, Empresa(razon_social)),
            Planta(razon_social)
        `)
        .order('fecha_creacion', { ascending: false })
        .limit(100)

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FileSpreadsheet className="h-6 w-6 text-[#1B5E20]" />
                        Reportes Consolidados
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Genere reportes detallados y consolidados de servicios ejecutados y expórtelos a Excel/CSV.
                    </p>
                </div>
            </div>

            <ReportesClient initialData={serviciosData || []} />
        </div>
    )
}
