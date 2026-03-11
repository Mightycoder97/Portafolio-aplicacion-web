import { getSedes, getEmpresas } from '@/app/control/actions'
import { SedesClient } from './SedesClient'
import { MapPin } from 'lucide-react'

export const metadata = { title: 'Sedes | Control IO Group' }

export default async function SedesPage() {
    const [sedes, empresas] = await Promise.all([getSedes(), getEmpresas()])

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 rounded-lg">
                    <MapPin className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Sedes</h1>
                    <p className="text-sm text-gray-500">{sedes.length} sedes registradas</p>
                </div>
            </div>
            <SedesClient sedes={sedes} empresas={empresas} />
        </div>
    )
}
