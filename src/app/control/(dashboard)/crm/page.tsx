import { getProspectos } from '@/app/control/actions'
import { CRMClient } from './CRMClient'
import { Target, AlertTriangle } from 'lucide-react'

export const metadata = { title: 'CRM | Control IO Group' }

export default async function CRMPage() {
    let prospectos: Awaited<ReturnType<typeof getProspectos>> = []
    let errorMsg: string | null = null

    try {
        prospectos = await getProspectos()
    } catch (e: unknown) {
        const err = e as { code?: string; message?: string }
        errorMsg = `[${err.code ?? '?'}] ${err.message ?? String(e)}`
    }

    const activos = prospectos.filter(p => !['ganado', 'perdido'].includes(p.estado)).length
    const vencidos = prospectos.filter(p => {
        if (!p.fecha_proximo_contacto) return false
        return p.fecha_proximo_contacto <= new Date().toISOString().split('T')[0]
    }).length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-50 rounded-lg">
                    <Target className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">CRM — Prospectos</h1>
                    <p className="text-sm text-gray-500">
                        {activos} prospectos activos
                        {vencidos > 0 && <span className="text-red-600 font-medium"> · {vencidos} contactos vencidos</span>}
                    </p>
                </div>
            </div>
            {errorMsg && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-red-700 text-sm">Error al cargar prospectos</p>
                        <code className="text-xs text-red-600 mt-1 block">{errorMsg}</code>
                    </div>
                </div>
            )}
            <CRMClient prospectos={prospectos} />
        </div>
    )
}
