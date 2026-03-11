import { getFacturas, getServicios } from '@/app/control/actions'
import { FacturasClient } from './FacturasClient'
import { Receipt } from 'lucide-react'

export const metadata = { title: 'Facturas | Control IO Group' }

export default async function FacturasPage() {
    const [facturas, servicios] = await Promise.all([getFacturas(), getServicios()])

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                    <Receipt className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Facturas</h1>
                    <p className="text-sm text-gray-500">{facturas.length} facturas emitidas</p>
                </div>
            </div>
            <FacturasClient facturas={facturas} servicios={servicios} />
        </div>
    )
}
