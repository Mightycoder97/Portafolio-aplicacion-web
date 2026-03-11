'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertFactura, deleteFactura } from '@/app/control/actions'
import { PlusCircle, Pencil, Trash2, X } from 'lucide-react'

type Servicio = {
    id_servicio: number
    fecha_ejecucion: string | null
    mes_servicio: string | null
    estado_pago: string
    Sede: { nombre_comercial: string; Empresa: { razon_social: string } | null } | null
}
type Factura = {
    id_factura: number
    id_servicio: number
    numero_factura: string
    doc_escaneado: string | null
    fecha_creacion: string
    Servicio: Servicio | null
}

const PAGO_COLORS: Record<string, string> = {
    pendiente: 'bg-yellow-100 text-yellow-700',
    pagado: 'bg-emerald-100 text-emerald-700',
    facturado: 'bg-blue-100 text-blue-700',
}

export function FacturasClient({ facturas, servicios }: { facturas: Factura[], servicios: Servicio[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Factura | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = facturas.filter(f =>
        f.numero_factura.toLowerCase().includes(search.toLowerCase()) ||
        (f.Servicio?.Sede?.nombre_comercial ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (f.Servicio?.Sede?.Empresa?.razon_social ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(f: Factura) { setEditing(f); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertFactura(form); closeModal() })
    }

    function handleDelete(id: number) {
        if (!confirm('¿Eliminar esta factura?')) return
        startTransition(() => deleteFactura(id))
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por número o empresa…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Factura
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">N° Factura</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Empresa / Sede</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Mes Servicio</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado Pago</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fecha Emisión</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(f => (
                            <tr key={f.id_factura} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-bold font-mono text-gray-900">{f.numero_factura}</td>
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-700 text-xs">{f.Servicio?.Sede?.Empresa?.razon_social ?? '—'}</p>
                                    <p className="text-xs text-gray-400">{f.Servicio?.Sede?.nombre_comercial ?? ''}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{f.Servicio?.mes_servicio ?? '—'}</td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${PAGO_COLORS[f.Servicio?.estado_pago ?? ''] ?? 'bg-gray-100 text-gray-500'}`}>
                                        {f.Servicio?.estado_pago ?? '—'}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-gray-500 text-xs">
                                    {new Date(f.fecha_creacion).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(f)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(f.id_factura)} disabled={isPending}
                                            className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {facturas.length} facturas</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Factura' : 'Nueva Factura'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_factura" value={editing.id_factura} />}
                            <div className="space-y-1.5">
                                <Label>Servicio *</Label>
                                <select name="id_servicio" required defaultValue={editing?.id_servicio ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar —</option>
                                    {servicios.map(s => (
                                        <option key={s.id_servicio} value={s.id_servicio}>
                                            {s.Sede?.Empresa?.razon_social ?? ''} › {s.Sede?.nombre_comercial ?? `#${s.id_servicio}`} {s.mes_servicio ? `— ${s.mes_servicio}` : ''}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Número de Factura *</Label>
                                <Input name="numero_factura" required placeholder="Ej: F001-001234" defaultValue={editing?.numero_factura} />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" onClick={closeModal} className="flex-1">Cancelar</Button>
                                <Button type="submit" disabled={isPending} className="flex-1 bg-[#166534] hover:bg-[#14532D] text-white">
                                    {isPending ? 'Guardando…' : 'Guardar'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
