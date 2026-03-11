'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertEmpresa, toggleEmpresaActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, PowerOff, Power, X } from 'lucide-react'

type Empresa = {
    id_empresa: number
    id_cliente: number
    razon_social: string
    ruc: string
    rubro: string | null
    direccion_fiscal: string | null
    distrito: string | null
    activo: boolean
    Cliente: { nombre: string } | null
}

type Cliente = { id_cliente: number; nombre: string }

export function EmpresasClient({ empresas, clientes }: { empresas: Empresa[], clientes: Cliente[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Empresa | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = empresas.filter(e =>
        e.razon_social.toLowerCase().includes(search.toLowerCase()) ||
        e.ruc.includes(search) ||
        (e.Cliente?.nombre ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(e: Empresa) { setEditing(e); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertEmpresa(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por razón social, RUC o cliente…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Empresa
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Razón Social</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">RUC</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Rubro</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Cliente</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(e => (
                            <tr key={e.id_empresa} className="hover:bg-gray-50 transition-colors">
                                <td className="px-4 py-3 font-medium text-gray-900">{e.razon_social}</td>
                                <td className="px-4 py-3 text-gray-600 font-mono text-xs">{e.ruc}</td>
                                <td className="px-4 py-3 text-gray-600">{e.rubro ?? '—'}</td>
                                <td className="px-4 py-3 text-gray-600">{e.Cliente?.nombre ?? '—'}</td>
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
                                        <button onClick={() => startTransition(() => toggleEmpresaActivo(e.id_empresa, e.activo))}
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
                    <p className="text-xs text-gray-400">{filtered.length} de {empresas.length} empresas</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Empresa' : 'Nueva Empresa'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_empresa" value={editing.id_empresa} />}
                            <div className="space-y-1.5">
                                <Label>Cliente *</Label>
                                <select name="id_cliente" required defaultValue={editing?.id_cliente ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Seleccionar —</option>
                                    {clientes.map(c => <option key={c.id_cliente} value={c.id_cliente}>{c.nombre}</option>)}
                                </select>
                            </div>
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
                                    <Label>Rubro</Label>
                                    <Input name="rubro" defaultValue={editing?.rubro ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Dirección Fiscal</Label>
                                <Input name="direccion_fiscal" defaultValue={editing?.direccion_fiscal ?? ''} />
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Distrito</Label>
                                    <Input name="distrito" defaultValue={editing?.distrito ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Provincia</Label>
                                    <Input name="provincia" defaultValue={(editing as Empresa & { provincia?: string })?.provincia ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Departamento</Label>
                                    <Input name="departamento" defaultValue={(editing as Empresa & { departamento?: string })?.departamento ?? ''} />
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
