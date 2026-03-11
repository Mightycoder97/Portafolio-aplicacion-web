import { getGuias, getServicios } from '@/app/control/actions'
import { GuiasClient } from './GuiasClient'
import { FileText } from 'lucide-react'

export const metadata = { title: 'Guías | Control IO Group' }

export default async function GuiasPage() {
    const [guias, servicios] = await Promise.all([getGuias(), getServicios()])

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg">
                    <FileText className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Guías de Remisión</h1>
                    <p className="text-sm text-gray-500">{guias.length} guías registradas</p>
                </div>
            </div>
            <GuiasClient guias={guias} servicios={servicios} />
        </div>
    )
}
