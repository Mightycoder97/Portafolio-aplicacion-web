import { getClientes } from '@/app/control/actions'
import { ClientesClient } from './ClientesClient'
import { Users } from 'lucide-react'

export const metadata = { title: 'Clientes | Control IO Group' }

export default async function ClientesPage() {
    const clientes = await getClientes()

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                    <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Clientes</h1>
                    <p className="text-sm text-gray-500">{clientes.length} clientes registrados</p>
                </div>
            </div>
            <ClientesClient clientes={clientes} />
        </div>
    )
}
