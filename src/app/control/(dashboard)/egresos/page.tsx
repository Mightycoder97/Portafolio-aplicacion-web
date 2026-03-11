import { getEgresos, getVehiculos, getRutas } from '@/app/control/actions'
import { EgresosClient } from './EgresosClient'
import { TrendingDown } from 'lucide-react'

export const metadata = { title: 'Egresos | Control IO Group' }

export default async function EgresosPage() {
    const [egresos, vehiculos, rutas] = await Promise.all([
        getEgresos(),
        getVehiculos(),
        getRutas(),
    ])

    const totalMes = egresos
        .filter(e => {
            const d = new Date(e.fecha)
            const hoy = new Date()
            return d.getMonth() === hoy.getMonth() && d.getFullYear() === hoy.getFullYear()
        })
        .reduce((acc, e) => acc + e.monto, 0)

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-lg">
                    <TrendingDown className="h-5 w-5 text-red-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Egresos</h1>
                    <p className="text-sm text-gray-500">
                        {egresos.length} registros · Mes actual: <span className="font-semibold text-red-600">
                            S/ {totalMes.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                        </span>
                    </p>
                </div>
            </div>
            <EgresosClient egresos={egresos} vehiculos={vehiculos} rutas={rutas} />
        </div>
    )
}
