import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import ContratosClient from './ContratosClient'
import { FileText } from 'lucide-react'

export const metadata = {
    title: 'Contratos de Servicio | Control IO Group',
}

export default async function ContratosPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    // Extraer Contratos con sus validaciones y relaciones base
    const { data: contratos } = await supabase
        .from('ContratoServicio')
        .select(`
            *,
            Sede:id_sede (
                nombre_comercial,
                Empresa:id_empresa ( razon_social, ruc )
            )
        `)
        .order('fecha_creacion', { ascending: false })

    // Extraer sedes activas para el modal de nuevo contrato
    const { data: sedesActivas } = await supabase
        .from('Sede')
        .select('id_sede, nombre_comercial, Empresa(razon_social)')
        .eq('activo', true)

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <FileText className="h-6 w-6 text-[#1B5E20]" />
                        Contratos de Servicio
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Gestione tarifas, frecuencias, documentos y firmas digitales asociadas a sus clientes.
                    </p>
                </div>
            </div>

            <ContratosClient 
                initialContratos={contratos || []} 
                sedesDisponibles={sedesActivas || []}
            />
        </div>
    )
}
