'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { enviarCampanaMailing, toggleSuscriptorActivo } from '@/app/control/actions'
import { Send, Users, CheckCircle, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react'

type Suscriptor = {
    id_subscriber: number
    email: string
    nombre: string | null
    codigo_descuento: string
    descuento_usado: boolean
    activo: boolean
    pagina_origen: string | null
    fecha_suscripcion: string
}

export function MailingClient({ suscriptores }: { suscriptores: Suscriptor[] }) {
    const [isSending, startSend] = useTransition()
    const [isToggling, startToggle] = useTransition()
    const [resultado, setResultado] = useState<{ sent?: number; error?: string } | null>(null)
    const [showSubs, setShowSubs] = useState(false)
    const [search, setSearch] = useState('')

    const activos = suscriptores.filter(s => s.activo)
    const filtered = suscriptores.filter(s =>
        s.email.toLowerCase().includes(search.toLowerCase()) ||
        (s.nombre ?? '').toLowerCase().includes(search.toLowerCase())
    )

    async function handleEnviar(form: FormData) {
        setResultado(null)
        startSend(async () => {
            try {
                const r = await enviarCampanaMailing(form)
                setResultado({ sent: r.sent })
            } catch (e: unknown) {
                setResultado({ error: e instanceof Error ? e.message : 'Error al enviar' })
            }
        })
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Left — Campaign editor */}
            <div className="lg:col-span-3 space-y-4">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                    <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <Send className="h-4 w-4" /> Enviar Campaña de Email
                    </h2>

                    <form action={handleEnviar} className="space-y-4">
                        <div className="space-y-1.5">
                            <Label>Remitente</Label>
                            <Input name="remitente" placeholder="IO Group <noreply@io-group.com.pe>" />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Asunto *</Label>
                            <Input name="asunto" required placeholder="Ej: Nuevo servicio de gestión de residuos" />
                        </div>
                        <div className="space-y-1.5">
                            <Label>Contenido HTML *</Label>
                            <p className="text-xs text-gray-400 mb-1">Usa <code className="bg-gray-100 px-1 rounded">{`{{nombre}}`}</code> para personalizar el saludo</p>
                            <textarea
                                name="contenido"
                                required
                                rows={10}
                                placeholder={`<h2>Hola {{nombre}},</h2>\n<p>Mensaje de tu campaña aquí…</p>`}
                                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#166534]/30 resize-none"
                            />
                        </div>

                        {resultado && (
                            <div className={`flex items-center gap-2 p-3 rounded-lg text-sm ${resultado.sent !== undefined ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                                {resultado.sent !== undefined
                                    ? <><CheckCircle className="h-4 w-4" /> Enviado a <strong>{resultado.sent}</strong> suscriptores</>
                                    : <><AlertCircle className="h-4 w-4" /> {resultado.error}</>}
                            </div>
                        )}

                        <Button type="submit" disabled={isSending || activos.length === 0}
                            className="w-full bg-[#166534] hover:bg-[#14532D] text-white gap-2">
                            <Send className="h-4 w-4" />
                            {isSending ? 'Enviando…' : `Enviar a ${activos.length} suscriptores activos`}
                        </Button>
                    </form>
                </div>

                {/* Config note */}
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-xs text-amber-700 space-y-1">
                    <p className="font-semibold">Configuración requerida:</p>
                    <p>1. Agrega <code className="bg-amber-100 px-1 rounded">RESEND_API_KEY=tu_api_key</code> a <code className="bg-amber-100 px-1 rounded">.env.local</code></p>
                    <p>2. Obtén tu API key en <strong>resend.com/api-keys</strong></p>
                    <p>3. Verifica tu dominio en Resend para usar tu email personalizado</p>
                </div>
            </div>

            {/* Right — Subscribers */}
            <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                    <button
                        onClick={() => setShowSubs(!showSubs)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left">
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-gray-500" />
                            <span className="font-semibold text-gray-900">Suscriptores</span>
                            <span className="text-sm text-gray-400">({activos.length} activos / {suscriptores.length} total)</span>
                        </div>
                        {showSubs ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
                    </button>

                    {showSubs && (
                        <div className="border-t border-gray-100">
                            <div className="px-4 py-2">
                                <Input placeholder="Buscar suscriptor…" value={search}
                                    onChange={e => setSearch(e.target.value)} className="h-8 text-xs" />
                            </div>
                            <div className="max-h-96 overflow-y-auto divide-y divide-gray-50">
                                {filtered.map(s => (
                                    <div key={s.id_subscriber}
                                        className="px-4 py-3 flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-sm font-medium text-gray-900 truncate">{s.nombre ?? s.email}</p>
                                            <p className="text-xs text-gray-400 truncate">{s.email}</p>
                                            <p className="text-xs text-gray-300">{s.pagina_origen ?? ''}</p>
                                        </div>
                                        <button
                                            onClick={() => startToggle(() => toggleSuscriptorActivo(s.id_subscriber, s.activo))}
                                            disabled={isToggling}
                                            className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${s.activo ? 'bg-emerald-100 text-emerald-700 hover:bg-red-100 hover:text-red-600' : 'bg-gray-100 text-gray-400 hover:bg-emerald-100 hover:text-emerald-700'}`}>
                                            {s.activo ? 'Activo' : 'Baja'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                        <p className="text-2xl font-bold text-[#166534]">{activos.length}</p>
                        <p className="text-xs text-gray-500 mt-1">Activos</p>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center">
                        <p className="text-2xl font-bold text-gray-700">{suscriptores.filter(s => s.descuento_usado).length}</p>
                        <p className="text-xs text-gray-500 mt-1">Descuento usado</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
