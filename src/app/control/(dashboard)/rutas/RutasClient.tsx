'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertRuta, updateRutaEstado } from '@/app/control/actions'
import { PlusCircle, Pencil, X } from 'lucide-react'

type Empleado = { id_empleado: number; nombres: string; apellidos: string }
type Vehiculo = { id_vehiculo: number; placa: string; marca: string | null }
type Ruta = {
    id_ruta: number
    id_vehiculo: number | null
    id_chofer: number | null
    id_ayudante: number | null
    codigo_ruta: string | null
    fecha: string
    hora_salida: string | null
    hora_retorno: string | null
    km_inicial: number | null
    km_final: number | null
    estado: string
    observaciones: string | null
    Vehiculo: { placa: string; marca: string | null } | null
    Chofer: { nombres: string; apellidos: string } | null
    Ayudante: { nombres: string; apellidos: string } | null
}

const ESTADO_COLORS: Record<string, string> = {
    programada: 'bg-blue-100 text-blue-700',
    en_curso: 'bg-amber-100 text-amber-700',
    completada: 'bg-emerald-100 text-emerald-700',
    cancelada: 'bg-red-100 text-red-600',
}
const ESTADO_LABELS: Record<string, string> = {
    programada: 'Programada', en_curso: 'En Curso', completada: 'Completada', cancelada: 'Cancelada'
}

export function RutasClient({ rutas, vehiculos, empleados }: { rutas: Ruta[], vehiculos: Vehiculo[], empleados: Empleado[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Ruta | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = rutas.filter(r =>
        (r.codigo_ruta ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (r.Vehiculo?.placa ?? '').toLowerCase().includes(search.toLowerCase()) ||
        r.fecha.includes(search)
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(r: Ruta) { setEditing(r); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertRuta(form); closeModal() })
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por código, placa o fecha…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nueva Ruta
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Fecha / Código</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Vehículo</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Chofer</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">KM recorridos</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={6} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(r => {
                            const km = r.km_final && r.km_inicial ? r.km_final - r.km_inicial : null
                            return (
                                <tr key={r.id_ruta} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3">
                                        <p className="font-medium text-gray-900">{new Date(r.fecha + 'T12:00:00').toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                                        <p className="text-xs text-gray-400">{r.codigo_ruta ?? '—'}</p>
                                    </td>
                                    <td className="px-4 py-3 text-gray-700 font-mono font-semibold">{r.Vehiculo?.placa ?? '—'}</td>
                                    <td className="px-4 py-3 text-gray-600 text-xs">{r.Chofer ? `${r.Chofer.apellidos}, ${r.Chofer.nombres}` : '—'}</td>
                                    <td className="px-4 py-3 text-gray-600">{km !== null ? `${km} km` : '—'}</td>
                                    <td className="px-4 py-3">
                                        <select value={r.estado}
                                            onChange={e => startTransition(() => updateRutaEstado(r.id_ruta, e.target.value))}
                                            disabled={isPending}
                                            className={`px-2 py-0.5 rounded-full text-xs font-medium border-0 cursor-pointer ${ESTADO_COLORS[r.estado] ?? 'bg-gray-100 text-gray-600'}`}>
                                            {Object.entries(ESTADO_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                        </select>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex justify-end">
                                            <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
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
                    <p className="text-xs text-gray-400">{filtered.length} de {rutas.length} rutas</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Ruta' : 'Nueva Ruta'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_ruta" value={editing.id_ruta} />}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Fecha *</Label>
                                    <Input name="fecha" type="date" required defaultValue={editing?.fecha ?? new Date().toISOString().split('T')[0]} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Código Ruta</Label>
                                    <Input name="codigo_ruta" defaultValue={editing?.codigo_ruta ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Vehículo</Label>
                                <select name="id_vehiculo" defaultValue={editing?.id_vehiculo ?? ''}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="">— Sin vehículo —</option>
                                    {vehiculos.map(v => <option key={v.id_vehiculo} value={v.id_vehiculo}>{v.placa} – {v.marca}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Chofer</Label>
                                    <select name="id_chofer" defaultValue={editing?.id_chofer ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">— Ninguno —</option>
                                        {empleados.map(e => <option key={e.id_empleado} value={e.id_empleado}>{e.apellidos} {e.nombres}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Ayudante</Label>
                                    <select name="id_ayudante" defaultValue={editing?.id_ayudante ?? ''}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="">— Ninguno —</option>
                                        {empleados.map(e => <option key={e.id_empleado} value={e.id_empleado}>{e.apellidos} {e.nombres}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Hora Salida</Label>
                                    <Input name="hora_salida" type="time" defaultValue={editing?.hora_salida ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Hora Retorno</Label>
                                    <Input name="hora_retorno" type="time" defaultValue={editing?.hora_retorno ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>KM Inicial</Label>
                                    <Input name="km_inicial" type="number" defaultValue={editing?.km_inicial ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>KM Final</Label>
                                    <Input name="km_final" type="number" defaultValue={editing?.km_final ?? ''} />
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <Label>Estado</Label>
                                <select name="estado" defaultValue={editing?.estado ?? 'programada'}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    {Object.entries(ESTADO_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                                </select>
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
