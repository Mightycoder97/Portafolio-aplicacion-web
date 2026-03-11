import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import AlertasClient from './AlertasClient'
import { BellRing } from 'lucide-react'

export const metadata = {
    title: 'Alertas y Vencimientos | Control IO Group',
}

export default async function AlertasPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    // Consultar Empleados (Licencias)
    const { data: empleados } = await supabase
        .from('Empleado')
        .select('id_empleado, nombres, apellidos, licencia_conducir, fecha_venc_licencia')
        .not('fecha_venc_licencia', 'is', null)
        .eq('activo', true)

    // Consultar Vehículos (SOAT, Rev Técnica, MTC)
    const { data: vehiculos } = await supabase
        .from('Vehiculo')
        .select('id_vehiculo, placa, fecha_venc_soat, fecha_venc_revision, fecha_venc_mtc')
        .eq('activo', true)

    // Consultar Contratos Próximos a Vencer
    const { data: contratos } = await supabase
        .from('ContratoServicio')
        .select(`
            id_contrato, 
            fecha_fin,
            Sede(nombre_comercial, Empresa(razon_social))
        `)
        .not('fecha_fin', 'is', null)
        .eq('activo', true)

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <BellRing className="h-6 w-6 text-rose-600" />
                        Centro de Alertas
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Monitorea vencimientos críticos de contratos, vehículos y personal de forma anticipada.
                    </p>
                </div>
            </div>

            <AlertasClient 
                empleados={empleados || []} 
                vehiculos={vehiculos || []} 
                contratos={contratos || []} 
            />
        </div>
    )
}
