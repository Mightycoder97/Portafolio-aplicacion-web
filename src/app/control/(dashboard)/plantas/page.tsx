import { getPlantas } from '@/app/control/actions'
import { PlantasClient } from './PlantasClient'
import { Factory } from 'lucide-react'

export const metadata = { title: 'Plantas | Control IO Group' }

export default async function PlantasPage() {
    const plantas = await getPlantas()
    const activas = plantas.filter(p => p.activo).length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 rounded-lg">
                    <Factory className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Plantas de Tratamiento</h1>
                    <p className="text-sm text-gray-500">{activas} activas de {plantas.length} plantas registradas</p>
                </div>
            </div>
            <PlantasClient plantas={plantas} />
        </div>
    )
}
