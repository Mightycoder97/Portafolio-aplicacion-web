import { getVehiculos } from '@/app/control/actions'
import { VehiculosClient } from './VehiculosClient'
import { Truck } from 'lucide-react'

export const metadata = { title: 'Vehículos | Control IO Group' }

export default async function VehiculosPage() {
    const vehiculos = await getVehiculos()
    const vencidos = vehiculos.filter(v => {
        const hoy = new Date()
        return [v.fecha_venc_soat, v.fecha_venc_revision, v.fecha_venc_mtc]
            .some(f => f && new Date(f) < hoy)
    }).length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-50 rounded-lg">
                    <Truck className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Vehículos</h1>
                    <p className="text-sm text-gray-500">
                        {vehiculos.length} vehículos · {' '}
                        {vencidos > 0 && <span className="text-red-600 font-medium">{vencidos} con documentos vencidos</span>}
                        {vencidos === 0 && <span className="text-emerald-600">Todos los documentos al día</span>}
                    </p>
                </div>
            </div>
            <VehiculosClient vehiculos={vehiculos} />
        </div>
    )
}
