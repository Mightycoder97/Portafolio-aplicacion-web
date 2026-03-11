'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { upsertVehiculo, toggleVehiculoActivo } from '@/app/control/actions'
import { PlusCircle, Pencil, PowerOff, Power, X, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

type Vehiculo = {
    id_vehiculo: number
    placa: string
    marca: string | null
    modelo: string | null
    anio: number | null
    color: string | null
    tonelaje_max: number | null
    tipo: string
    numero_motor: string | null
    numero_chasis: string | null
    fecha_venc_soat: string | null
    fecha_venc_revision: string | null
    fecha_venc_mtc: string | null
    activo: boolean
}

function docStatus(fecha: string | null) {
    if (!fecha) return { label: 'Sin fecha', color: 'text-gray-400', icon: null }
    const hoy = new Date()
    const venc = new Date(fecha)
    const dias = Math.floor((venc.getTime() - hoy.getTime()) / 86400000)
    if (dias < 0) return { label: 'VENCIDO', color: 'text-red-600 font-semibold', icon: <AlertTriangle className="h-3 w-3" /> }
    if (dias <= 30) return { label: `${dias}d`, color: 'text-orange-500 font-semibold', icon: <Clock className="h-3 w-3" /> }
    return { label: new Date(fecha).toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: '2-digit' }), color: 'text-emerald-600', icon: <CheckCircle className="h-3 w-3" /> }
}

export function VehiculosClient({ vehiculos }: { vehiculos: Vehiculo[] }) {
    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [editing, setEditing] = useState<Vehiculo | null>(null)
    const [isPending, startTransition] = useTransition()

    const filtered = vehiculos.filter(v =>
        v.placa.toLowerCase().includes(search.toLowerCase()) ||
        (v.marca ?? '').toLowerCase().includes(search.toLowerCase()) ||
        (v.modelo ?? '').toLowerCase().includes(search.toLowerCase())
    )

    function openCreate() { setEditing(null); setOpen(true) }
    function openEdit(v: Vehiculo) { setEditing(v); setOpen(true) }
    function closeModal() { setOpen(false); setEditing(null) }

    async function handleSubmit(form: FormData) {
        startTransition(async () => { await upsertVehiculo(form); closeModal() })
    }

    const TIPO_LABELS: Record<string, string> = {
        camion: 'Camión', furgoneta: 'Furgoneta', camioneta: 'Camioneta', otro: 'Otro'
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <Input placeholder="Buscar por placa, marca o modelo…"
                    value={search} onChange={e => setSearch(e.target.value)} className="max-w-xs h-9" />
                <Button onClick={openCreate} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nuevo Vehículo
                </Button>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Vehículo</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Tipo / Ton.</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">SOAT</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Rev. Técnica</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">MTC</th>
                            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Estado</th>
                            <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filtered.length === 0 ? (
                            <tr><td colSpan={7} className="text-center py-10 text-gray-400">Sin resultados</td></tr>
                        ) : filtered.map(v => {
                            const soat = docStatus(v.fecha_venc_soat)
                            const rev = docStatus(v.fecha_venc_revision)
                            const mtc = docStatus(v.fecha_venc_mtc)
                            return (
                                <tr key={v.id_vehiculo} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-4 py-3">
                                        <p className="font-bold text-gray-900 font-mono">{v.placa}</p>
                                        <p className="text-xs text-gray-500">{v.marca ?? ''} {v.modelo ?? ''} {v.anio ? `(${v.anio})` : ''}</p>
                                    </td>
                                    <td className="px-4 py-3 text-gray-600">
                                        <p>{TIPO_LABELS[v.tipo] ?? v.tipo}</p>
                                        <p className="text-xs text-gray-400">{v.tonelaje_max ? `${v.tonelaje_max}t` : '—'}</p>
                                    </td>
                                    {[soat, rev, mtc].map((doc, i) => (
                                        <td key={i} className="px-4 py-3">
                                            <div className={`flex items-center gap-1 ${doc.color}`}>
                                                {doc.icon}
                                                <span className="text-xs">{doc.label}</span>
                                            </div>
                                        </td>
                                    ))}
                                    <td className="px-4 py-3">
                                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${v.activo ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                                            {v.activo ? 'Activo' : 'Inactivo'}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center justify-end gap-1">
                                            <button onClick={() => openEdit(v)} className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                                                <Pencil className="h-3.5 w-3.5" />
                                            </button>
                                            <button onClick={() => startTransition(() => toggleVehiculoActivo(v.id_vehiculo, v.activo))}
                                                disabled={isPending}
                                                className={`p-1.5 rounded-lg transition-colors ${v.activo ? 'text-gray-400 hover:text-red-600 hover:bg-red-50' : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50'}`}>
                                                {v.activo ? <PowerOff className="h-3.5 w-3.5" /> : <Power className="h-3.5 w-3.5" />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
                <div className="px-4 py-2 border-t border-gray-50">
                    <p className="text-xs text-gray-400">{filtered.length} de {vehiculos.length} vehículos</p>
                </div>
            </div>

            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={closeModal} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">{editing ? 'Editar Vehículo' : 'Nuevo Vehículo'}</h2>
                            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        <form action={handleSubmit} className="space-y-4">
                            {editing && <input type="hidden" name="id_vehiculo" value={editing.id_vehiculo} />}
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Placa *</Label>
                                    <Input name="placa" required className="uppercase" defaultValue={editing?.placa} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Tipo</Label>
                                    <select name="tipo" defaultValue={editing?.tipo ?? 'camion'}
                                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                        <option value="camion">Camión</option>
                                        <option value="furgoneta">Furgoneta</option>
                                        <option value="camioneta">Camioneta</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Marca</Label>
                                    <Input name="marca" defaultValue={editing?.marca ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Modelo</Label>
                                    <Input name="modelo" defaultValue={editing?.modelo ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Año</Label>
                                    <Input name="anio" type="number" min="1990" max="2030" defaultValue={editing?.anio ?? ''} />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Color</Label>
                                    <Input name="color" defaultValue={editing?.color ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Tonelaje Máx. (t)</Label>
                                    <Input name="tonelaje_max" type="number" step="0.01" defaultValue={editing?.tonelaje_max ?? ''} />
                                </div>
                            </div>
                            <hr className="border-gray-100" />
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Documentos</p>
                            <div className="grid grid-cols-3 gap-3">
                                <div className="space-y-1.5">
                                    <Label>Venc. SOAT</Label>
                                    <Input name="fecha_venc_soat" type="date" defaultValue={editing?.fecha_venc_soat?.split('T')[0] ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Venc. Rev. Técnica</Label>
                                    <Input name="fecha_venc_revision" type="date" defaultValue={editing?.fecha_venc_revision?.split('T')[0] ?? ''} />
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Venc. MTC</Label>
                                    <Input name="fecha_venc_mtc" type="date" defaultValue={editing?.fecha_venc_mtc?.split('T')[0] ?? ''} />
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
