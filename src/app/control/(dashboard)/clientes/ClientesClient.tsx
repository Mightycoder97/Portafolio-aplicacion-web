'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertCliente, toggleClienteActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, PowerOff, Power, X } from 'lucide-react'

type Cliente = {
    id_cliente: number
    nombre: string
    tipo_documento: string
    dni: string | null
    activo: boolean
    fecha_creacion: string
}

export function ClientesClient({ clientes }: { clientes: Cliente[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Cliente | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = clientes.filter(c =>
        c.nombre.toLowerCase().includes(search.toLowerCase()) ||
        (c.dni ?? '').includes(search)
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(c: Cliente) { setEditing(c); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => {
            await upsertCliente(form)
            closeModal()
        })
    }

    async function handleToggle(id: number, activo: boolean) {
        startTransition(() => toggleClienteActivo(id, activo))
    }

    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <Input
                    placeholder="Buscar por nombre o DNI…"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="max-w-xs h-9"
                />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" />
                    Nuevo Cliente
                </Button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Cliente</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Tipo Doc.</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">DNI / RUC</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={5} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(c => (
                            <tr key={c.id_cliente} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-medium text-gray-900">{c.nombre}</td>
                                <td className="px-4 py-3 text-gray-600">{c.tipo_documento}</td>
                                <td className="px-4 py-3 text-gray-600">{c.dni ?? '—'}</td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${c.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                        {c.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex items-center justify-end gap-1">
                                        <button onClick={() => openEdit(c)}
                                            className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                            <Pencil className="h-3.5 w-3.5" />
                                        </button>
                                        <button onClick={() => handleToggle(c.id_cliente, c.activo)}
                                            disabled={isPending}
                                            className={`p-1.5 rounded-lg transition-colors ${c.activo ? 'text-gray-400 hover:text-red-600 hover:bg-red-50' : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'}`}>
                                            {c.activo ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {clientes.length} clientes</p>
                </div>
            </div>

            {/* Modal */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">
                                {editing ? 'Editar Cliente' : 'Nuevo Cliente'}
                            </h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_cliente" value={editing.id_cliente} />}
                            <div className="space-y-1.5">
                                <Label htmlFor="nombre">Nombre completo *</Label>
                                <Input id="nombre" name="nombre" required defaultValue={editing?.nombre} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label htmlFor="tipo_documento">Tipo Documento</Label>
                                    <select id="tipo_documento" name="tipo_documento" defaultValue={editing?.tipo_documento ?? 'DNI'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="DNI">DNI</option>
                                        <option value="RUC">RUC</option>
                                        <option value="Carnet de Extranjeria">Carnet de Extranjería</option>
                                        <option value="Otro">Otro</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label htmlFor="dni">Número</Label>
                                    <Input id="dni" name="dni" defaultValue={editing?.dni ?? ''} />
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
