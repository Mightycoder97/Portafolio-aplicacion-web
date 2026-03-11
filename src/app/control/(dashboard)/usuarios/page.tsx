import { getUsuarios } from '@/app/control/actions'
import { UsuariosClient } from './UsuariosClient'
import { ShieldCheck, AlertTriangle } from 'lucide-react'

export const metadata = { title: 'Usuarios | Control IO Group' }

export default async function UsuariosPage() {
    let usuarios: Awaited<ReturnType<typeof getUsuarios>> = []
    let errorMsg: string | null = null

    try {
        usuarios = await getUsuarios()
    } catch (e: unknown) {
        errorMsg = e instanceof Error ? e.message : 'Error desconocido'
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-lg">
                    <ShieldCheck className="h-5 w-5 text-red-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Usuarios del Sistema</h1>
                    <p className="text-sm text-gray-500">{usuarios.length} usuarios registrados</p>
                </div>
            </div>

            {errorMsg && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                    <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                        <p className="font-semibold text-amber-800 text-sm">Error de configuración</p>
                        <pre className="text-xs text-amber-700 mt-1 whitespace-pre-wrap font-mono">{errorMsg}</pre>
                    </div>
                </div>
            )}

            <UsuariosClient usuarios={usuarios} />
        </div>
    )
}
