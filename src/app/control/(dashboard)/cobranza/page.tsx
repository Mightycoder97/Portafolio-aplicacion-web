import { getCobranzas, getSedes, getServicios } from '@/app/control/actions'
import { CobranzaClient } from './CobranzaClient'
import { PhoneCall } from 'lucide-react'

export const metadata = { title: 'Cobranza | Control IO Group' }

export default async function CobranzaPage() {
    const [cobranzas, sedes, servicios] = await Promise.all([
        getCobranzas(),
        getSedes(),
        getServicios(),
    ])

    const proximasHoy = cobranzas.filter(c => {
        if (!c.fecha_proxima_gestion) return false
        const hoy = new Date().toISOString().split('T')[0]
        return c.fecha_proxima_gestion <= hoy
    }).length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-50 rounded-lg">
                    <PhoneCall className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Gestión de Cobranza</h1>
                    <p className="text-sm text-gray-500">
                        {cobranzas.length} gestiones · {' '}
                        {proximasHoy > 0 && <span className="text-amber-600 font-medium">{proximasHoy} gestiones pendientes hoy</span>}
                        {proximasHoy === 0 && <span className="text-emerald-600">Sin gestiones pendientes hoy</span>}
                    </p>
                </div>
            </div>
            <CobranzaClient cobranzas={cobranzas} sedes={sedes} servicios={servicios} />
        </div>
    )
}
