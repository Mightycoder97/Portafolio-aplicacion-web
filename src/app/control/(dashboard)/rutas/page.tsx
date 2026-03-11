import { getRutas, getVehiculos, getEmpleados } from '@/app/control/actions'
import { RutasClient } from './RutasClient'
import { Route } from 'lucide-react'

export const metadata = { title: 'Rutas | Control IO Group' }

export default async function RutasPage() {
    const [rutas, vehiculos, empleados] = await Promise.all([
        getRutas(),
        getVehiculos(),
        getEmpleados(),
    ])

    const hoy = new Date().toISOString().split('T')[0]
    const enCurso = rutas.filter(r => r.estado === 'en_curso').length
    const programadasHoy = rutas.filter(r => r.fecha === hoy && r.estado === 'programada').length

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 rounded-lg">
                        <Route className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">Rutas</h1>
                        <p className="text-sm text-gray-500">
                            {rutas.length} rutas · {enCurso > 0 && <span className="text-amber-600 font-medium">{enCurso} en curso · </span>}
                            <span className="text-blue-600">{programadasHoy} programadas hoy</span>
                        </p>
                    </div>
                </div>
            </div>
            <RutasClient rutas={rutas} vehiculos={vehiculos} empleados={empleados} />
        </div>
    )
}
