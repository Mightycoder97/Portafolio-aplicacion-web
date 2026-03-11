import { getEmpleados } from '@/app/control/actions'
import { EmpleadosClient } from './EmpleadosClient'
import { HardHat } from 'lucide-react'

export const metadata = { title: 'Empleados | Control IO Group' }

export default async function EmpleadosPage() {
    const empleados = await getEmpleados()

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-50 rounded-lg">
                    <HardHat className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Empleados</h1>
                    <p className="text-sm text-gray-500">{empleados.length} empleados registrados</p>
                </div>
            </div>
            <EmpleadosClient empleados={empleados} />
        </div>
    )
}
