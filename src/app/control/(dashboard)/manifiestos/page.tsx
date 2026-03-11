import { getManifiestos, getServicios } from '@/app/control/actions'
import { ManifiestosClient } from './ManifiestosClient'
import { ScrollText } from 'lucide-react'

export const metadata = { title: 'Manifiestos | Control IO Group' }

export default async function ManifiestosPage() {
    const [manifiestos, servicios] = await Promise.all([getManifiestos(), getServicios()])

    const totalKg = manifiestos.reduce((acc, m) => acc + (m.peso_kg ?? 0), 0)

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-50 rounded-lg">
                    <ScrollText className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Manifiestos</h1>
                    <p className="text-sm text-gray-500">
                        {manifiestos.length} manifiestos · {totalKg.toLocaleString('es-PE')} kg totales tratados
                    </p>
                </div>
            </div>
            <ManifiestosClient manifiestos={manifiestos} servicios={servicios} />
        </div>
    )
}
