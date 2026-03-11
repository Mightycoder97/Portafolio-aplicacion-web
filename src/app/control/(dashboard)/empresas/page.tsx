import { getEmpresas, getClientes } from '@/app/control/actions'
import { EmpresasClient } from './EmpresasClient'
import { Building2 } from 'lucide-react'

export const metadata = { title: 'Empresas | Control IO Group' }

export default async function EmpresasPage() {
    const [empresas, clientes] = await Promise.all([getEmpresas(), getClientes()])

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-violet-50 rounded-lg">
                    <Building2 className="h-5 w-5 text-violet-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Empresas</h1>
                    <p className="text-sm text-gray-500">{empresas.length} empresas registradas</p>
                </div>
            </div>
            <EmpresasClient empresas={empresas} clientes={clientes} />
        </div>
    )
}
