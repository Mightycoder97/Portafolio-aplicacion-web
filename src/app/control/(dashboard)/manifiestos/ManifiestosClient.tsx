'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertManifiesto, deleteManifiesto } from '@/app/control/actions'
import { PlusCircle, Pencil, Trash2, X, Weight } from 'lucide-react'

type Servicio = {
    id_servicio: number
    fecha_ejecucion: string | null
    mes_servicio: string | null
    Sede: { nombre_comercial: string; Empresa: { razon_social: string } | null } | null
}
type Manifiesto = {
    id_manifiesto: number
    id_servicio: number
    numero_manifiesto: string | null
    tipo_residuo: string | null
    codigo_residuo: string | null
    descripcion_residuo: string | null
    peso_kg: number | null
    unidad_medida: string
    cantidad_bultos: number | null
    nombre_responsable: string | null
    cargo_responsable: string | null
    dni_responsable: string | null
    observaciones: string | null
    Servicio: Servicio | null
}

export function ManifiestosClient({ manifiestos, servicios }: { manifiestos: Manifiesto[], servicios: Servicio[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Manifiesto | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = manifiestos.filter(m =>
        (m.numero_manifiesto ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (m.tipo_residuo ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (m.Servicio?.Sede?.nombre_comercial ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (m.Servicio?.Sede?.Empresa?.razon_social ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(m: Manifiesto) { setEditing(m); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertManifiesto(form); closeModal() })
    }

    function handleDelete(id: number) {
        if (!confirm('¿Eliminar este manifiesto?')) return
        startTransition(() => deleteManifiesto(id))
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por número, residuo o empresa…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nuevo Manifiesto
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">N° Manifiesto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Servicio / Sede</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Tipo Residuo</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Peso / Bultos</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Responsable</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(m => (
                            <tr key={m.id_manifiesto} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-bold font-mono text-gray-900">{m.numero_manifiesto ?? `#${m.id_manifiesto}`}</p>
                                    <p className="text-xs text-gray-400">{m.codigo_residuo ?? ''}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-700 text-xs">{m.Servicio?.Sede?.nombre_comercial ?? '—'}</p>
                                    <p className="text-xs text-gray-400">{m.Servicio?.mes_servicio ?? ''}</p>
                                </td>
                                <td className="px-4 py-3">
                                    {m.tipo_residuo && (
                                        <span className="inline-flex px-2 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                                            {m.tipo_residuo}
                                        </span>
                                    )}
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-1 text-gray-700">
                                        <Weight className="h-3.5 w-3.5 text-gray-400" />
                                        <span className="text-sm font-medium">{m.peso_kg ?? '—'} {m.unidad_medida}</span>
                                    </div>
                                    <p className="text-xs text-gray-400">{m.cantidad_bultos ? `${m.cantidad_bultos} bultos` : ''}</p>
                                </td>
                                <td className="px-4 py-3 text-xs text-gray-600">
                                    <p>{m.nombre_responsable ?? '—'}</p>
                                    <p className="text-gray-400">{m.cargo_responsable ?? ''}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(m)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => handleDelete(m.id_manifiesto)} disabled={isPending}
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
                    <p className="text-xs text-gray-400">{filtered.length} de {manifiestos.length} manifiestos</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Manifiesto' : 'Nuevo Manifiesto'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_manifiesto" value={editing.id_manifiesto} />}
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
                            <div className="space-y-1.5">
                                <Label>Número de Manifiesto</Label>
                                <Input name="numero_manifiesto" defaultValue={editing?.numero_manifiesto ?? ''} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Tipo de Residuo</Label>
                                    <Input name="tipo_residuo" placeholder="Ej: BIOCONTAMINADO" defaultValue={editing?.tipo_residuo ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Código Residuo</Label>
                                    <Input name="codigo_residuo" defaultValue={editing?.codigo_residuo ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Descripción del Residuo</Label>
                                <Input name="descripcion_residuo" defaultValue={editing?.descripcion_residuo ?? ''} />
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="col-span-2 space-y-1.5">
                                    <Label>Peso (kg)</Label>
                                    <Input name="peso_kg" type="number" step="0.01" defaultValue={editing?.peso_kg ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Bultos</Label>
                                    <Input name="cantidad_bultos" type="number" defaultValue={editing?.cantidad_bultos ?? ''} />
                                </div>
                            </div>
                            <hr className="border-gray-100" />
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Responsable</p>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Nombre</Label>
                                    <Input name="nombre_responsable" defaultValue={editing?.nombre_responsable ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Cargo</Label>
                                    <Input name="cargo_responsable" defaultValue={editing?.cargo_responsable ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>DNI Responsable</Label>
                                <Input name="dni_responsable" maxLength={8} defaultValue={editing?.dni_responsable ?? ''} />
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
