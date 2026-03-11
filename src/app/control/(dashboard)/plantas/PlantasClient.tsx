'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertPlanta, togglePlantaActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, Power, PowerOff, X } from 'lucide-react'

type Planta = {
    id_planta: number
    razon_social: string
    ruc: string
    nombre_comercial: string | null
    direccion: string
    distrito: string | null
    tipo_tratamiento: string | null
    codigo_eps: string | null
    telefono: string | null
    contacto_nombre: string | null
    contacto_email: string | null
    activo: boolean
}

export function PlantasClient({ plantas }: { plantas: Planta[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Planta | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = plantas.filter(p =>
        p.razon_social.toLowerCase().includes(search.toLowerCase()) ||
        p.ruc.includes(search) ||
        (p.tipo_tratamiento ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(p: Planta) { setEditing(p); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertPlanta(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por razón social, RUC o tratamiento…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Planta
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Planta / RUC</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Tipo Tratamiento</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Código EPS</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Contacto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(p => (
                            <tr key={p.id_planta} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-semibold text-gray-900 text-sm">{p.nombre_comercial ?? p.razon_social}</p>
                                    <p className="text-xs text-gray-400">{p.ruc} · {p.distrito ?? p.direccion}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{p.tipo_tratamiento ?? '—'}</td>
                                <td className="px-4 py-3 font-mono text-xs text-gray-600">{p.codigo_eps ?? '—'}</td>
                                <td className="px-4 py-3 text-xs text-gray-600">
                                    <p>{p.contacto_nombre ?? '—'}</p>
                                    <p className="text-gray-400">{p.telefono ?? ''}</p>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${p.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                        {p.activo ? 'Activa' : 'Inactiva'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => startTransition(() => togglePlantaActivo(p.id_planta, p.activo))}
                                            disabled={isPending}
                                            className={`p-1.5 rounded-lg transition-colors ${p.activo ? 'text-gray-400 hover:text-red-600 hover:bg-red-50' : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'}`}>
                                            {p.activo ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {plantas.length} plantas</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Planta' : 'Nueva Planta de Tratamiento'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_planta" value={editing.id_planta} />}
                            <div className="space-y-1.5">
                                <Label>Razón Social *</Label>
                                <Input name="razon_social" required defaultValue={editing?.razon_social} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>RUC *</Label>
                                    <Input name="ruc" required maxLength={11} defaultValue={editing?.ruc} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Nombre Comercial</Label>
                                    <Input name="nombre_comercial" defaultValue={editing?.nombre_comercial ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Dirección *</Label>
                                <Input name="direccion" required defaultValue={editing?.direccion} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Distrito</Label>
                                    <Input name="distrito" defaultValue={editing?.distrito ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Tipo Tratamiento</Label>
                                    <Input name="tipo_tratamiento" defaultValue={editing?.tipo_tratamiento ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Código EPS</Label>
                                    <Input name="codigo_eps" defaultValue={editing?.codigo_eps ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Teléfono</Label>
                                    <Input name="telefono" defaultValue={editing?.telefono ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Contacto</Label>
                                    <Input name="contacto_nombre" defaultValue={editing?.contacto_nombre ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Email Contacto</Label>
                                    <Input name="contacto_email" type="email" defaultValue={editing?.contacto_email ?? ''} />
                                </div>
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
