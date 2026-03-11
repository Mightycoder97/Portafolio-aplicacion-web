'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertSede, toggleSedeActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, PowerOff, Power, X } from 'lucide-react'

type Sede = {
    id_sede: number
    id_empresa: number
    nombre_comercial: string
    direccion: string
    distrito: string | null
    provincia: string | null
    departamento: string | null
    contacto_nombre: string | null
    contacto_telefono: string | null
    contacto_email: string | null
    activo: boolean
    Empresa: { razon_social: string; ruc: string } | null
}

type Empresa = { id_empresa: number; razon_social: string }

export function SedesClient({ sedes, empresas }: { sedes: Sede[], empresas: Empresa[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Sede | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = sedes.filter(s =>
        s.nombre_comercial.toLowerCase().includes(search.toLowerCase()) ||
        (s.Empresa?.razon_social ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (s.distrito ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(s: Sede) { setEditing(s); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertSede(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por nombre, empresa o distrito…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Sede
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Sede</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Empresa</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Distrito</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Contacto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(s => (
                            <tr key={s.id_sede} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-900">{s.nombre_comercial}</p>
                                    <p className="text-xs text-gray-400 truncate max-w-[200px]">{s.direccion}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{s.Empresa?.razon_social ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600">{s.distrito ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600 text-xs">{s.contacto_nombre ?? '—'}</td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${s.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                        {s.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => startTransition(() => toggleSedeActivo(s.id_sede, s.activo))}
                                            disabled={isPending}
                                            className={`p-1.5 rounded-lg transition-colors ${s.activo ? 'text-gray-400 hover:text-red-600 hover:bg-red-50' : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'}`}>
                                            {s.activo ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {sedes.length} sedes</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Sede' : 'Nueva Sede'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_sede" value={editing.id_sede} />}
                            <div className="space-y-1.5">
                                <Label>Empresa *</Label>
                                <select name="id_empresa" required defaultValue={editing?.id_empresa ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar —</option>
                                    {empresas.map(e => <option key={e.id_empresa} value={e.id_empresa}>{e.razon_social}</option>)}
                                </select>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Nombre Comercial *</Label>
                                <Input name="nombre_comercial" required defaultValue={editing?.nombre_comercial} />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Dirección *</Label>
                                <Input name="direccion" required defaultValue={editing?.direccion} />
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Distrito</Label>
                                    <Input name="distrito" defaultValue={editing?.distrito ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Provincia</Label>
                                    <Input name="provincia" defaultValue={editing?.provincia ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Departamento</Label>
                                    <Input name="departamento" defaultValue={editing?.departamento ?? ''} />
                                </div>
                            </div>
                            <hr className="border-gray-100" />
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Contacto</p>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Nombre</Label>
                                    <Input name="contacto_nombre" defaultValue={editing?.contacto_nombre ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Teléfono</Label>
                                    <Input name="contacto_telefono" defaultValue={editing?.contacto_telefono ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Email de Contacto</Label>
                                <Input name="contacto_email" type="email" defaultValue={editing?.contacto_email ?? ''} />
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
