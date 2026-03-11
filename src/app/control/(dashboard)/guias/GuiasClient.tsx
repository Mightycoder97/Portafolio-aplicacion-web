'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertGuia, deleteGuia } from '@/app/control/actions'
import { PlusCircle, Pencil, Trash2, X } from 'lucide-react'

type Servicio = {
    id_servicio: number
    fecha_ejecucion: string | null
    mes_servicio: string | null
    Sede: { nombre_comercial: string; Empresa: { razon_social: string } | null } | null
}
type Guia = {
    id_guia: number
    id_servicio: number
    serie: string | null
    numero_guia: string
    fecha_emision: string | null
    punto_partida: string | null
    punto_llegada: string | null
    observaciones: string | null
    Servicio: Servicio | null
}

export function GuiasClient({ guias, servicios }: { guias: Guia[], servicios: Servicio[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Guia | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = guias.filter(g =>
        g.numero_guia.toLowerCase().includes(search.toLowerCase()) ||
        (g.serie ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (g.Servicio?.Sede?.nombre_comercial ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (g.Servicio?.Sede?.Empresa?.razon_social ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(g: Guia) { setEditing(g); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertGuia(form); closeModal() })
    }

    function handleDelete(id: number) {
        if (!confirm('¿Eliminar esta guía?')) return
        startTransition(() => deleteGuia(id))
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por número, serie o empresa…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Guía
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">N° Guía</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Servicio / Sede</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fecha Emisión</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Punto Partida</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Punto Llegada</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(g => (
                            <tr key={g.id_guia} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-bold text-gray-900 font-mono">{g.serie ? `${g.serie}-` : ''}{g.numero_guia}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-700 text-xs">{g.Servicio?.Sede?.nombre_comercial ?? '—'}</p>
                                    <p className="text-xs text-gray-400">{g.Servicio?.mes_servicio ?? ''}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">
                                    {g.fecha_emision
                                        ? new Date(g.fecha_emision + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })
                                        : '—'}
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{g.punto_partida ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{g.punto_llegada ?? '—'}</td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(g)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(g.id_guia)} disabled={isPending}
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
                    <p className="text-xs text-gray-400">{filtered.length} de {guias.length} guías</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Guía' : 'Nueva Guía de Remisión'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_guia" value={editing.id_guia} />}
                            <div className="space-y-1.5">
                                <Label>Servicio *</Label>
                                <select name="id_servicio" required defaultValue={editing?.id_servicio ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar servicio —</option>
                                    {servicios.map(s => (
                                        <option key={s.id_servicio} value={s.id_servicio}>
                                            {s.Sede?.Empresa?.razon_social ?? ''} › {s.Sede?.nombre_comercial ?? `#${s.id_servicio}`} {s.mes_servicio ? `— ${s.mes_servicio}` : ''}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Serie</Label>
                                    <Input name="serie" placeholder="T001" defaultValue={editing?.serie ?? ''} />
                                </div>
                                <div className="col-span-2 space-y-1.5">
                                    <Label>Número de Guía *</Label>
                                    <Input name="numero_guia" required defaultValue={editing?.numero_guia} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Fecha de Emisión</Label>
                                <Input name="fecha_emision" type="date" defaultValue={editing?.fecha_emision?.split('T')[0] ?? ''} />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Punto de Partida</Label>
                                <Input name="punto_partida" placeholder="Dirección de origen" defaultValue={editing?.punto_partida ?? ''} />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Punto de Llegada</Label>
                                <Input name="punto_llegada" placeholder="Dirección de destino (planta)" defaultValue={editing?.punto_llegada ?? ''} />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Observaciones</Label>
                                <Input name="observaciones" defaultValue={editing?.observaciones ?? ''} />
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
