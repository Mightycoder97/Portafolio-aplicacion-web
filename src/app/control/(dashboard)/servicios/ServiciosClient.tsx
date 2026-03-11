'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertServicio, updateServicioPago } from '@/app/control/actions'
import { PlusCircle, Pencil, X, CreditCard } from 'lucide-react'

type Sede = { id_sede: number; nombre_comercial: string; Empresa: { razon_social: string } | null }
type Ruta = { id_ruta: number; codigo_ruta: string | null; Vehiculo: { placa: string } | null }
type Servicio = {
    id_servicio: number
    id_sede: number | null
    id_ruta: number | null
    mes_servicio: string | null
    fecha_ejecucion: string | null
    estado: string
    estado_pago: string
    fecha_pago: string | null
    forma_pago: string | null
    residuo: string | null
    observaciones: string | null
    Sede: { nombre_comercial: string; Empresa: { razon_social: string } | null } | null
    Ruta: { codigo_ruta: string | null; Vehiculo: { placa: string } | null } | null
}

const PAGO_COLORS: Record<string, string> = {
    pendiente: 'bg-yellow-100 text-yellow-700',
    pagado: 'bg-emerald-100 text-emerald-700',
    facturado: 'bg-blue-100 text-blue-700',
}
const ESTADO_COLORS: Record<string, string> = {
    programado: 'bg-gray-100 text-gray-600',
    en_curso: 'bg-amber-100 text-amber-700',
    completado: 'bg-emerald-100 text-emerald-700',
    cancelado: 'bg-red-100 text-red-600',
}

export function ServiciosClient({ servicios, sedes, rutas }: { servicios: Servicio[], sedes: Sede[], rutas: Ruta[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [pagoOpen, setPagoOpen] = useState(false)
    const [editing, setEditing] = useState<Servicio | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = servicios.filter(s =>
        (s.Sede?.nombre_comercial ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (s.Sede?.Empresa?.razon_social ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (s.mes_servicio ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (s.fecha_ejecucion ?? '').includes(search)
    )

    function openEdit(s: Servicio) { setEditing(s); setOpen(true) }
    function openPago(s: Servicio) { setEditing(s); setPagoOpen(true) }
    function closeAll() { setOpen(false); setPagoOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertServicio(form); closeAll() })
    }

    async function handlePago(form: FormData) {
        if (!editing) return
        startTransition(async () => {
            await updateServicioPago(
                editing.id_servicio,
                form.get('estado_pago') as string,
                (form.get('fecha_pago') as string) || null,
                (form.get('forma_pago') as string) || null,
            )
            closeAll()
        })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por sede, empresa o mes…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={() => { setEditing(null); setOpen(true) }} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nuevo Servicio
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Sede / Empresa</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fecha</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Ruta</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Residuo</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Pago</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(s => (
                            <tr key={s.id_servicio} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-900 text-xs">{s.Sede?.nombre_comercial ?? '—'}</p>
                                    <p className="text-xs text-gray-400">{s.Sede?.Empresa?.razon_social ?? ''}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">
                                    <p>{s.fecha_ejecucion ? new Date(s.fecha_ejecucion + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) : '—'}</p>
                                    <p className="text-gray-400">{s.mes_servicio ?? ''}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{s.Ruta?.Vehiculo?.placa ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{s.residuo ?? '—'}</td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${ESTADO_COLORS[s.estado] ?? 'bg-gray-100 text-gray-600'}`}>
                                        {s.estado}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${PAGO_COLORS[s.estado_pago] ?? 'bg-gray-100 text-gray-600'}`}>
                                        {s.estado_pago}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => openPago(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors" title="Registrar pago">
                                            <CreditCard className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {servicios.length} servicios</p>
                </div>
            </div>

            {/* Editar servicio */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeAll} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Servicio' : 'Nuevo Servicio'}</h2>
                            <button onClick={closeAll} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_servicio" value={editing.id_servicio} />}
                            <div className="space-y-1.5">
                                <Label>Sede *</Label>
                                <select name="id_sede" required defaultValue={editing?.id_sede ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar —</option>
                                    {sedes.map(s => <option key={s.id_sede} value={s.id_sede}>{s.Empresa?.razon_social ?? ''} › {s.nombre_comercial}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Ruta</Label>
                                <select name="id_ruta" defaultValue={editing?.id_ruta ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Sin ruta asignada —</option>
                                    {rutas.map(r => <option key={r.id_ruta} value={r.id_ruta}>{r.codigo_ruta ?? `Ruta #${r.id_ruta}`} – {r.Vehiculo?.placa ?? ''}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Fecha Ejecución</Label>
                                    <Input name="fecha_ejecucion" type="date" defaultValue={editing?.fecha_ejecucion?.split('T')[0] ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Mes Servicio</Label>
                                    <Input name="mes_servicio" placeholder="Ej: Marzo 2025" defaultValue={editing?.mes_servicio ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Estado</Label>
                                    <select name="estado" defaultValue={editing?.estado ?? 'completado'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="programado">Programado</option>
                                        <option value="en_curso">En Curso</option>
                                        <option value="completado">Completado</option>
                                        <option value="cancelado">Cancelado</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Tipo Residuo</Label>
                                    <select name="residuo" defaultValue={editing?.residuo ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">— Ninguno —</option>
                                        <option value="BIOCONTAMINADO">Biocontaminado</option>
                                        <option value="ESPECIAL">Especial</option>
                                        <option value="COMUN">Común</option>
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Observaciones</Label>
                                <Input name="observaciones" defaultValue={editing?.observaciones ?? ''} />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" onClick={closeAll} className="flex-1">Cancelar</Button>
                                <Button type="submit" disabled={isPending} className="flex-1 bg-[#166534] hover:bg-[#14532D] text-white">
                                    {isPending ? 'Guardando…' : 'Guardar'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Registrar pago */}
            {pagoOpen && editing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeAll} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">Registrar Pago</h2>
                            <button onClick={closeAll} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">{editing.Sede?.nombre_comercial ?? `Servicio #${editing.id_servicio}`}</p>
                        <form action={handlePago} className="space-y-4">
                            <div className="space-y-1.5">
                                <Label>Estado de Pago</Label>
                                <select name="estado_pago" defaultValue={editing.estado_pago}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="pendiente">Pendiente</option>
                                    <option value="pagado">Pagado</option>
                                    <option value="facturado">Facturado</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Fecha de Pago</Label>
                                    <Input name="fecha_pago" type="date" defaultValue={editing.fecha_pago?.split('T')[0] ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Forma de Pago</Label>
                                    <select name="forma_pago" defaultValue={editing.forma_pago ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">—</option>
                                        <option value="transferencia">Transferencia</option>
                                        <option value="efectivo">Efectivo</option>
                                        <option value="cheque">Cheque</option>
                                        <option value="yape">Yape</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" onClick={closeAll} className="flex-1">Cancelar</Button>
                                <Button type="submit" disabled={isPending} className="flex-1 bg-[#166534] hover:bg-[#14532D] text-white">
                                    {isPending ? 'Guardando…' : 'Confirmar'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
