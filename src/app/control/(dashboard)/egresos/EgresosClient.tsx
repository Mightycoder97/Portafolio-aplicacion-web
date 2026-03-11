'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertEgreso, deleteEgreso } from '@/app/control/actions'
import { PlusCircle, Pencil, Trash2, X } from 'lucide-react'

type Ruta = { id_ruta: number; codigo_ruta: string | null }
type Vehiculo = { id_vehiculo: number; placa: string }
type Egreso = {
    id_egreso: number
    categoria: string
    subcategoria: string
    descripcion: string
    monto: number
    fecha: string
    id_ruta: number | null
    id_vehiculo: number | null
    comprobante: string | null
    observaciones: string | null
    Ruta: { codigo_ruta: string | null } | null
    Vehiculo: { placa: string } | null
    Usuario: { nombre_completo: string } | null
}

const CAT_COLORS: Record<string, string> = {
    combustible: 'bg-orange-100 text-orange-700',
    mantenimiento: 'bg-blue-100 text-blue-700',
    peaje: 'bg-yellow-100 text-yellow-700',
    viaticos: 'bg-purple-100 text-purple-700',
    administrativo: 'bg-gray-100 text-gray-600',
    otro: 'bg-gray-100 text-gray-500',
}

export function EgresosClient({ egresos, rutas, vehiculos }: { egresos: Egreso[], rutas: Ruta[], vehiculos: Vehiculo[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Egreso | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = egresos.filter(e =>
        e.descripcion.toLowerCase().includes(search.toLowerCase()) ||
        e.categoria.toLowerCase().includes(search.toLowerCase()) ||
        e.subcategoria.toLowerCase().includes(search.toLowerCase()) ||
        (e.Vehiculo?.placa ?? '').toLowerCase().includes(search.toLowerCase())
    )

    const total = filtered.reduce((acc, e) => acc + e.monto, 0)

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(e: Egreso) { setEditing(e); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertEgreso(form); closeModal() })
    }

    function handleDelete(id: number) {
        if (!confirm('¿Eliminar este egreso?')) return
        startTransition(() => deleteEgreso(id))
    }

    return (
        <div className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <Input placeholder="Buscar por descripción, categoría o placa…"
                    value={search} onChange={e => setSearch(e.target.value)} className="w-full md:max-w-xs h-9" />
                <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3">
                    <span className="text-sm font-semibold text-gray-700">
                        Total: <span className="text-red-600">S/ {total.toLocaleString('es-PE', { minimumFractionDigits: 2 })}</span>
                    </span>
                    <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white whitespace-nowrap">
                        <PlusCircle className="h-4 w-4" /> Nuevo Egreso
                    </Button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-200 min-h-[300px]">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fecha</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Categoría</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Descripción</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Vehículo / Ruta</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Monto</th>
                                <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                            ) : filtered.map(e => (
                                <tr key={e.id_egreso} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3 text-gray-600 text-xs whitespace-nowrap">
                                        {new Date(e.fecha + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </td>
                                    <td className="px-4 py-3">
                                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${CAT_COLORS[e.categoria] ?? 'bg-gray-100 text-gray-600'}`}>
                                            {e.categoria}
                                        </span>
                                        <p className="text-xs text-gray-400 mt-0.5">{e.subcategoria}</p>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 text-xs max-w-[200px] truncate">{e.descripcion}</td>
                                    <td className="px-4 py-3 text-xs text-gray-500 font-mono whitespace-nowrap">
                                        {e.Vehiculo?.placa ?? ''}
                                        {e.Ruta?.codigo_ruta ? <span className="ml-1 text-gray-400">({e.Ruta.codigo_ruta})</span> : null}
                                    </td>
                                    <td className="px-4 py-3 text-right font-semibold text-gray-900 whitespace-nowrap">
                                        S/ {e.monto.toLocaleString('es-PE', { minimumFractionDigits: 2 })}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-1">
                                            <button onClick={() => openEdit(e)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                                <Pencil className="h-3.5 w-3.5" />
                                            </button>
                                            <button onClick={() => handleDelete(e.id_egreso)} disabled={isPending}
                                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {egresos.length} egresos</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Egreso' : 'Nuevo Egreso'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4 pt-2">
                            {editing && <input type="hidden" name="id_egreso" value={editing.id_egreso} />}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>Categoría *</Label>
                                    <select name="categoria" required defaultValue={editing?.categoria ?? 'otro'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="combustible">Combustible</option>
                                        <option value="mantenimiento">Mantenimiento</option>
                                        <option value="peaje">Peaje</option>
                                        <option value="viaticos">Viáticos</option>
                                        <option value="administrativo">Administrativo</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Subcategoría *</Label>
                                    <Input name="subcategoria" required defaultValue={editing?.subcategoria} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Descripción *</Label>
                                <Input name="descripcion" required defaultValue={editing?.descripcion} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>Monto (S/) *</Label>
                                    <Input name="monto" type="number" step="0.01" required defaultValue={editing?.monto} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Fecha *</Label>
                                    <Input name="fecha" type="date" required defaultValue={editing?.fecha ?? new Date().toISOString().split('T')[0]} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>Vehículo</Label>
                                    <select name="id_vehiculo" defaultValue={editing?.id_vehiculo ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">— Ninguno —</option>
                                        {vehiculos.map(v => <option key={v.id_vehiculo} value={v.id_vehiculo}>{v.placa}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Ruta</Label>
                                    <select name="id_ruta" defaultValue={editing?.id_ruta ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">— Ninguna —</option>
                                        {rutas.map(r => <option key={r.id_ruta} value={r.id_ruta}>{r.codigo_ruta ?? `Ruta #${r.id_ruta}`}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>N° Comprobante</Label>
                                <Input name="comprobante" placeholder="Ej: F001-001234" defaultValue={editing?.comprobante ?? ''} />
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
