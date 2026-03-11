'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createCobranza } from '@/app/control/actions'
import { PlusCircle, X, Calendar } from 'lucide-react'

type Sede = { id_sede: number; nombre_comercial: string; Empresa: { razon_social: string } | null }
type Servicio = {
    id_servicio: number
    fecha_ejecucion: string | null
    mes_servicio: string | null
    Sede: { nombre_comercial: string; Empresa: { razon_social: string } | null } | null
}
type Cobranza = {
    id: number
    id_servicio: number | null
    id_sede: number
    tipo_gestion: string
    resultado: string
    observaciones: string | null
    fecha_proxima_gestion: string | null
    fecha_gestion: string
    Servicio: Servicio | null
    Sede: { nombre_comercial: string } | null
}

const RESULTADO_COLORS: Record<string, string> = {
    contactado: 'bg-blue-100 text-blue-700',
    promesa_pago: 'bg-amber-100 text-amber-700',
    pagado: 'bg-emerald-100 text-emerald-700',
    no_contactado: 'bg-gray-100 text-gray-500',
    rechazado: 'bg-red-100 text-red-600',
}

export function CobranzaClient({ cobranzas, sedes, servicios }: { cobranzas: Cobranza[], sedes: Sede[], servicios: Servicio[] }) {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()
    const [search, setSearch] = useState('')

    const filtered = cobranzas.filter(c =>
        (c.Sede?.nombre_comercial ?? '').toLowerCase().includes(search.toLowerCase()) ||
        c.tipo_gestion.toLowerCase().includes(search.toLowerCase()) ||
        c.resultado.toLowerCase().includes(search.toLowerCase())
    )

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await createCobranza(form); setOpen(false) })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por sede, tipo o resultado…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={() => setOpen(true)} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Gestión
                </Button>
            </div>

            <div className="space-y-3">
                {filtered.length === 0 ? (
                    <div className="text-center py-10 text-gray-400 bg-white rounded-xl border border-gray-100">Sin gestiones registradas</div>
                ) : filtered.map(c => (
                    <div key={c.id} className="bg-white rounded-xl border border-gray-100 px-5 py-4">
                        <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="font-semibold text-gray-900 text-sm">{c.Sede?.nombre_comercial ?? '—'}</p>
                                    <span className="text-xs text-gray-400">·</span>
                                    <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                        {c.tipo_gestion}
                                    </span>
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${RESULTADO_COLORS[c.resultado] ?? 'bg-gray-100 text-gray-600'}`}>
                                        {c.resultado}
                                    </span>
                                </div>
                                {c.observaciones && <p className="text-xs text-gray-500 mt-1">{c.observaciones}</p>}
                                {c.Servicio?.mes_servicio && <p className="text-xs text-gray-400 mt-0.5">Servicio: {c.Servicio.mes_servicio}</p>}
                            </div>
                            <div className="text-right shrink-0">
                                <p className="text-xs text-gray-400">{new Date(c.fecha_gestion).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}</p>
                                {c.fecha_proxima_gestion && (
                                    <div className="flex items-center gap-1 mt-1 text-xs text-amber-600">
                                        <Calendar className="h-3 w-3" />
                                        <span>Próx: {new Date(c.fecha_proxima_gestion + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">Nueva Gestión de Cobranza</h2>
                            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            <div className="space-y-1.5">
                                <Label>Sede *</Label>
                                <select name="id_sede" required
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar —</option>
                                    {sedes.map(s => <option key={s.id_sede} value={s.id_sede}>{s.Empresa?.razon_social ?? ''} › {s.nombre_comercial}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Servicio relacionado</Label>
                                <select name="id_servicio"
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Ninguno —</option>
                                    {servicios.map(s => (
                                        <option key={s.id_servicio} value={s.id_servicio}>
                                            {s.Sede?.Empresa?.razon_social ?? ''} › {s.Sede?.nombre_comercial ?? `#${s.id_servicio}`} {s.mes_servicio ? `— ${s.mes_servicio}` : ''}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Tipo de gestión *</Label>
                                    <select name="tipo_gestion" required
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="llamada">Llamada</option>
                                        <option value="visita">Visita</option>
                                        <option value="correo">Correo</option>
                                        <option value="whatsapp">WhatsApp</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Resultado *</Label>
                                    <select name="resultado" required
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="contactado">Contactado</option>
                                        <option value="promesa_pago">Promesa de pago</option>
                                        <option value="pagado">Pagado</option>
                                        <option value="no_contactado">No contactado</option>
                                        <option value="rechazado">Rechazado</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Observaciones</Label>
                                <Input name="observaciones" placeholder="Notas de la gestión…" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Fecha próxima gestión</Label>
                                <Input name="fecha_proxima_gestion" type="date" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">Cancelar</Button>
                                <Button type="submit" disabled={isPending} className="flex-1 bg-[#166534] hover:bg-[#14532D] text-white">
                                    {isPending ? 'Guardando…' : 'Registrar'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
