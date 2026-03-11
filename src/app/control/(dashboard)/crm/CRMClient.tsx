'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertProspecto, updateProspectoEstado } from '@/app/control/actions'
import { PlusCircle, Pencil, X, ChevronDown, Calendar, DollarSign } from 'lucide-react'

type Prospecto = {
    id_prospecto: number
    nombre_comercial: string
    tipo_cliente: string
    ruc: string | null
    dni: string | null
    telefono: string | null
    email: string | null
    direccion: string | null
    distrito: string | null
    fuente: string | null
    estado: string
    valor_potencial: number | null
    notas: string | null
    fecha_proximo_contacto: string | null
    activo: boolean
}

const ESTADOS = [
    { value: 'nuevo', label: 'Nuevo', color: 'bg-gray-100 text-gray-600', dot: 'bg-gray-400' },
    { value: 'contactado', label: 'Contactado', color: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500' },
    { value: 'propuesta', label: 'Propuesta', color: 'bg-purple-100 text-purple-700', dot: 'bg-purple-500' },
    { value: 'negociacion', label: 'Negociación', color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500' },
    { value: 'ganado', label: 'Ganado ✓', color: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500' },
    { value: 'perdido', label: 'Perdido', color: 'bg-red-100 text-red-600', dot: 'bg-red-500' },
]

function getEstado(val: string) {
    return ESTADOS.find(e => e.value === val) ?? ESTADOS[0]
}

export function CRMClient({ prospectos }: { prospectos: Prospecto[] }) {
    const [search, setSearch] = useState('')
    const [filterEstado, setFilterEstado] = useState<string>('todos')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Prospecto | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = prospectos.filter(p => {
        const matchSearch = p.nombre_comercial.toLowerCase().includes(search.toLowerCase()) ||
            (p.email ?? '').toLowerCase().includes(search.toLowerCase()) ||
            (p.telefono ?? '').includes(search)
        const matchEstado = filterEstado === 'todos' || p.estado === filterEstado
        return matchSearch && matchEstado
    })

    const totalValor = filtered.reduce((acc, p) => acc + (p.valor_potencial ?? 0), 0)

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(p: Prospecto) { setEditing(p); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertProspecto(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            {/* Pipeline stats row */}
            <div className="grid grid-cols-6 gap-2">
                {ESTADOS.map(e => {
                    const count = prospectos.filter(p => p.estado === e.value).length
                    return (
                        <button key={e.value}
                            onClick={() => setFilterEstado(filterEstado === e.value ? 'todos' : e.value)}
                            className={`rounded-xl border p-3 text-left transition-all ${filterEstado === e.value ? 'border-[#166534] shadow-sm' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
                            <div className="flex items-center gap-1.5 mb-1">
                                <div className={`h-2 w-2 rounded-full ${e.dot}`} />
                                <span className="text-xs text-gray-500">{e.label}</span>
                            </div>
                            <p className="text-xl font-bold text-gray-900">{count}</p>
                        </button>
                    )
                })}
            </div>

            <div className="flex items-center justify-between gap-4">
                <Input placeholder="Buscar por nombre, email o teléfono…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <div className="flex items-center gap-3">
                    {totalValor > 0 && (
                        <span className="text-sm text-gray-600">
                            Valor potencial: <span className="font-semibold text-[#166534]">S/ {totalValor.toLocaleString('es-PE', { minimumFractionDigits: 0 })}</span>
                        </span>
                    )}
                    <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                        <PlusCircle className="h-4 w-4" /> Nuevo Prospecto
                    </Button>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Prospecto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Contacto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fuente</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Valor</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Próx. Contacto</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acción</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-10 text-gray-400">Sin prospectos</td></tr>
                        ) : filtered.map(p => {
                            const est = getEstado(p.estado)
                            const hoy = new Date().toISOString().split('T')[0]
                            const proxVencida = p.fecha_proximo_contacto && p.fecha_proximo_contacto <= hoy
                            return (
                                <tr key={p.id_prospecto} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3">
                                        <p className="font-semibold text-gray-900">{p.nombre_comercial}</p>
                                        <p className="text-xs text-gray-400">{p.distrito ?? p.direccion ?? ''}</p>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-gray-600">
                                        <p>{p.telefono ?? '—'}</p>
                                        <p className="text-gray-400">{p.email ?? ''}</p>
                                    </td>
                                    <td className="px-4 py-3 text-xs text-gray-500">{p.fuente ?? '—'}</td>
                                    <td className="px-4 py-3 text-sm font-semibold text-gray-700">
                                        {p.valor_potencial ? `S/ ${p.valor_potencial.toLocaleString('es-PE')}` : '—'}
                                    </td>
                                    <td className="px-4 py-3">
                                        {p.fecha_proximo_contacto ? (
                                            <div className={`flex items-center gap-1 text-xs ${proxVencida ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                                                <Calendar className="h-3 w-3" />
                                                {new Date(p.fecha_proximo_contacto + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short' })}
                                            </div>
                                        ) : <span className="text-xs text-gray-300">—</span>}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${est.color}`}>
                                            <ChevronDown className="h-3 w-3" />
                                            <select value={p.estado}
                                                onChange={e => startTransition(() => updateProspectoEstado(p.id_prospecto, e.target.value))}
                                                disabled={isPending}
                                                className="bg-transparent border-none outline-none cursor-pointer font-medium text-current">
                                                {ESTADOS.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
                                            </select>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end">
                                            <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                                <Pencil className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {prospectos.length} prospectos</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Prospecto' : 'Nuevo Prospecto'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_prospecto" value={editing.id_prospecto} />}
                            <div className="space-y-1.5">
                                <Label>Nombre / Empresa *</Label>
                                <Input name="nombre_comercial" required defaultValue={editing?.nombre_comercial} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Tipo</Label>
                                    <select name="tipo_cliente" defaultValue={editing?.tipo_cliente ?? 'empresa'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="empresa">Empresa</option>
                                        <option value="persona">Persona</option>
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Estado</Label>
                                    <select name="estado" defaultValue={editing?.estado ?? 'nuevo'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        {ESTADOS.map(e => <option key={e.value} value={e.value}>{e.label}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>RUC</Label>
                                    <Input name="ruc" maxLength={11} defaultValue={editing?.ruc ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>DNI</Label>
                                    <Input name="dni" maxLength={8} defaultValue={editing?.dni ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Teléfono</Label>
                                    <Input name="telefono" defaultValue={editing?.telefono ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Email</Label>
                                    <Input name="email" type="email" defaultValue={editing?.email ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Distrito</Label>
                                    <Input name="distrito" defaultValue={editing?.distrito ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Fuente</Label>
                                    <select name="fuente" defaultValue={editing?.fuente ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">—</option>
                                        <option value="referido">Referido</option>
                                        <option value="web">Web</option>
                                        <option value="redes_sociales">Redes Sociales</option>
                                        <option value="visita_directa">Visita Directa</option>
                                        <option value="llamada_saliente">Llamada Saliente</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Valor Potencial (S/)</Label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                        <Input name="valor_potencial" type="number" step="0.01" className="pl-8" defaultValue={editing?.valor_potencial ?? ''} />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Próx. Contacto</Label>
                                    <Input name="fecha_proximo_contacto" type="date" defaultValue={editing?.fecha_proximo_contacto ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Notas</Label>
                                <Input name="notas" defaultValue={editing?.notas ?? ''} />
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
