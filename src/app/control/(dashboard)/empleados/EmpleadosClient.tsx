'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertEmpleado, toggleEmpleadoActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, PowerOff, Power, X } from 'lucide-react'

type Empleado = {
    id_empleado: number
    dni: string
    nombres: string
    apellidos: string
    telefono: string | null
    email: string | null
    licencia_conducir: string | null
    categoria_licencia: string | null
    activo: boolean
}

export function EmpleadosClient({ empleados }: { empleados: Empleado[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Empleado | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = empleados.filter(e =>
        `${e.nombres} ${e.apellidos}`.toLowerCase().includes(search.toLowerCase()) ||
        e.dni.includes(search) ||
        (e.email ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(e: Empleado) { setEditing(e); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertEmpleado(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por nombre, DNI o email…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nuevo Empleado
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Empleado</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">DNI</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Teléfono</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Licencia</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(e => (
                            <tr key={e.id_empleado} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3">
                                    <p className="font-medium text-gray-900">{e.apellidos}, {e.nombres}</p>
                                    <p className="text-xs text-gray-400">{e.email ?? ''}</p>
                                </td>
                                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{e.dni}</td>
                                <td className="px-4 py-3 text-gray-600">{e.telefono ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600">
                                    {e.licencia_conducir
                                        ? <span className="text-xs">{e.categoria_licencia} – {e.licencia_conducir}</span>
                                        : <span className="text-gray-300">—</span>}
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${e.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                        {e.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(e)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => startTransition(() => toggleEmpleadoActivo(e.id_empleado, e.activo))}
                                            disabled={isPending}
                                            className={`p-1.5 rounded-lg transition-colors ${e.activo ? 'text-gray-400 hover:text-red-600 hover:bg-red-50' : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'}`}>
                                            {e.activo ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {empleados.length} empleados</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Empleado' : 'Nuevo Empleado'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_empleado" value={editing.id_empleado} />}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Nombres *</Label>
                                    <Input name="nombres" required defaultValue={editing?.nombres} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Apellidos *</Label>
                                    <Input name="apellidos" required defaultValue={editing?.apellidos} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>DNI *</Label>
                                    <Input name="dni" required maxLength={8} defaultValue={editing?.dni} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Teléfono</Label>
                                    <Input name="telefono" defaultValue={editing?.telefono ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Email</Label>
                                <Input name="email" type="email" defaultValue={editing?.email ?? ''} />
                            </div>
                            <hr className="border-gray-100" />
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Licencia de Conducir</p>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Número de Licencia</Label>
                                    <Input name="licencia_conducir" defaultValue={editing?.licencia_conducir ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Categoría</Label>
                                    <Input name="categoria_licencia" placeholder="A-I, A-IIa…" defaultValue={editing?.categoria_licencia ?? ''} />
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
