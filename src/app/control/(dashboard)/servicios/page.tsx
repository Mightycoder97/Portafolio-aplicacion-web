import { getServicios, getSedes, getRutas } from '@/app/control/actions'
import { ServiciosClient } from './ServiciosClient'
import { ClipboardList } from 'lucide-react'

export const metadata = { title: 'Servicios | Control IO Group' }

export default async function ServiciosPage() {
    const [servicios, sedes, rutas] = await Promise.all([
        getServicios(),
        getSedes(),
        getRutas(),
    ])

    const pendientes = servicios.filter(s => s.estado_pago === 'pendiente').length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-teal-50 rounded-lg">
                    <ClipboardList className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Servicios</h1>
                    <p className="text-sm text-gray-500">
                        {servicios.length} servicios · {' '}
                        {pendientes > 0 && <span className="text-yellow-600 font-medium">{pendientes} con pago pendiente</span>}
                        {pendientes === 0 && <span className="text-emerald-600">Todos los pagos al día</span>}
                    </p>
                </div>
            </div>
            <ServiciosClient servicios={servicios} sedes={sedes} rutas={rutas} />
        </div>
    )
}
