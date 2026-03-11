import { getSuscriptores } from '@/app/control/actions'
import { MailingClient } from './MailingClient'
import { Mail } from 'lucide-react'

export const metadata = { title: 'Mailing | Control IO Group' }

export default async function MailingPage() {
    const suscriptores = await getSuscriptores()
    const activos = suscriptores.filter(s => s.activo).length

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-sky-50 rounded-lg">
                    <Mail className="h-5 w-5 text-sky-600" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Mailing Masivo</h1>
                    <p className="text-sm text-gray-500">{activos} suscriptores activos de {suscriptores.length} totales</p>
                </div>
            </div>
            <MailingClient suscriptores={suscriptores} />
        </div>
    )
}
