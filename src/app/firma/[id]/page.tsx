import { createClient } from '@/utils/supabase/server'
import { notFound } from 'next/navigation'
import FirmaClient from './FirmaClient'
import Image from 'next/image'

export const metadata = {
    title: 'Firma de Contrato | IO Group',
}

export default async function FirmaDigitalPage({ params }: { params: { id: string } }) {
    // ID es idealmente un identificador UUID o un hash
    const { id } = await params
    const supabase = await createClient()

    // 1. Validar el enlace de firma
    // En este caso lo asociaremos temporalmente a una vista en la tabla Empresa/Contrato original
    // Se utilizará la tabla temporal 'Sede' si es un ContratoServicio
    // Nota: Deberías usar una tabla real o columna de 'enlace_firma_uuid'
    const { data: contrato, error } = await supabase
        .from('ContratoServicio')
        .select(`
            id_contrato,
            fecha_inicio,
            fecha_fin,
            Sede ( nombre_comercial, Empresa ( razon_social, ruc ) )
        `)
        .eq('id_contrato', parseInt(id) || 0) // Sustituir por Hash UUID en Producción
        .single()

    if (error || !contrato) {
        return notFound()
    }

    const data = contrato as any
    const sede = data.Sede
    const empresa = Array.isArray(sede?.Empresa) ? sede.Empresa[0] : sede?.Empresa

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-[#1B5E20] p-4 rounded-xl inline-block mx-auto mb-6 shadow-md shadow-[#1B5E20]/20">
                    <Image
                        src="/img/logos/logo-principal.png"
                        alt="IO Group"
                        width={120}
                        height={40}
                        priority
                        className="brightness-0 invert mx-auto"
                    />
                </div>
                <h2 className="text-center text-3xl font-extrabold text-gray-900">
                    Firma de Contrato
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Por favor, ingrese su firma digital en el recuadro inferior para dar conformidad al contrato de servicios.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
                <div className="bg-white py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-gray-100">
                    <div className="mb-6 pb-6 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Detalles del Cliente</h3>
                        <p className="text-gray-900 font-bold">{empresa?.razon_social || 'Cliente'}</p>
                        <p className="text-gray-500 text-sm">RUC: {empresa?.ruc || 'S/N'}</p>
                        <p className="text-gray-500 text-sm">Sede: {sede?.nombre_comercial}</p>
                        <div className="mt-3 bg-blue-50 text-blue-700 text-xs px-3 py-2 rounded-lg font-medium border border-blue-100 flex gap-2 items-center">
                            <span className="bg-blue-600 text-white rounded-full w-4 h-4 inline-flex items-center justify-center font-bold">i</span>
                            Al firmar, usted acepta los T&C para dar inicio al recojo de residuos sólidos.
                        </div>
                    </div>

                    <FirmaClient contratoId={contrato.id_contrato} />
                </div>
            </div>
            
            <div className="mt-8 text-center text-xs text-gray-400">
                <p>&copy; {new Date().getFullYear()} IO Group SAC. Todos los derechos reservados.</p>
                <p>Generado con Sistema de Gestión v2.0</p>
            </div>
        </div>
    )
}
