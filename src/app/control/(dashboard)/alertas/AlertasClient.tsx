'use client'

import { useMemo, useState } from 'react'
import { AlertCircle, CalendarClock, ShieldAlert, Truck, Users, FileText, CheckCircle2 } from 'lucide-react'
import { differenceInDays, isPast, parseISO, format } from 'date-fns'
import { es } from 'date-fns/locale'

interface AlertaItem {
    id: string
    tipo: 'Vehiculo' | 'Empleado' | 'Contrato'
    entidad: string
    descripcion: string
    fechaVencimiento: string
    diasRestantes: number
    gravedad: 'Critico' | 'Advertencia' | 'Ok'
    icon: any
}

export default function AlertasClient({ empleados, vehiculos, contratos }: any) {
    const [filtro, setFiltro] = useState<'Todos' | 'Critico' | 'Advertencia'>('Todos')

    const getGravedad = (dias: number) => {
        if (dias < 0) return 'Critico'
        if (dias <= 15) return 'Critico'
        if (dias <= 45) return 'Advertencia'
        return 'Ok'
    }

    const unificarAlertas = useMemo(() => {
        const alertas: AlertaItem[] = []
        const hoy = new Date()

        // Procesar Vehículos
        vehiculos.forEach((v: any) => {
            if (v.fecha_venc_soat) {
                const dias = differenceInDays(parseISO(v.fecha_venc_soat), hoy)
                const grav = getGravedad(dias)
                if (grav !== 'Ok') alertas.push({
                    id: `v-soat-${v.id_vehiculo}`, tipo: 'Vehiculo', entidad: `Placa: ${v.placa}`,
                    descripcion: 'Vencimiento de SOAT', fechaVencimiento: v.fecha_venc_soat, diasRestantes: dias,
                    gravedad: grav, icon: Truck
                })
            }
            if (v.fecha_venc_revision) {
                const dias = differenceInDays(parseISO(v.fecha_venc_revision), hoy)
                const grav = getGravedad(dias)
                if (grav !== 'Ok') alertas.push({
                    id: `v-rev-${v.id_vehiculo}`, tipo: 'Vehiculo', entidad: `Placa: ${v.placa}`,
                    descripcion: 'Vencimiento de Rev. Técnica', fechaVencimiento: v.fecha_venc_revision, diasRestantes: dias,
                    gravedad: grav, icon: Truck
                })
            }
            if (v.fecha_venc_mtc) {
                const dias = differenceInDays(parseISO(v.fecha_venc_mtc), hoy)
                const grav = getGravedad(dias)
                if (grav !== 'Ok') alertas.push({
                    id: `v-mtc-${v.id_vehiculo}`, tipo: 'Vehiculo', entidad: `Placa: ${v.placa}`,
                    descripcion: 'Vencimiento de Permiso MTC', fechaVencimiento: v.fecha_venc_mtc, diasRestantes: dias,
                    gravedad: grav, icon: ShieldAlert
                })
            }
        })

        // Procesar Empleados
        empleados.forEach((e: any) => {
            if (e.fecha_venc_licencia) {
                const dias = differenceInDays(parseISO(e.fecha_venc_licencia), hoy)
                const grav = getGravedad(dias)
                if (grav !== 'Ok') alertas.push({
                    id: `e-lic-${e.id_empleado}`, tipo: 'Empleado', entidad: `${e.nombres} ${e.apellidos}`,
                    descripcion: `Vencimiento Licencia (${e.licencia_conducir})`, fechaVencimiento: e.fecha_venc_licencia, diasRestantes: dias,
                    gravedad: grav, icon: Users
                })
            }
        })

        // Procesar Contratos
        contratos.forEach((c: any) => {
            if (c.fecha_fin) {
                const dias = differenceInDays(parseISO(c.fecha_fin), hoy)
                const grav = getGravedad(dias)
                if (grav !== 'Ok') alertas.push({
                    id: `c-fin-${c.id_contrato}`, tipo: 'Contrato', entidad: c.Sede?.Empresa?.razon_social || 'Desconocido',
                    descripcion: `Fin de Contrato Sede: ${c.Sede?.nombre_comercial}`, fechaVencimiento: c.fecha_fin, diasRestantes: dias,
                    gravedad: grav, icon: FileText
                })
            }
        })

        return alertas.sort((a, b) => a.diasRestantes - b.diasRestantes)
    }, [empleados, vehiculos, contratos])

    const alertasFiltradas = unificarAlertas.filter(a => filtro === 'Todos' || a.gravedad === filtro)

    const criticosCount = unificarAlertas.filter(a => a.gravedad === 'Critico').length
    const advertenciasCount = unificarAlertas.filter(a => a.gravedad === 'Advertencia').length

    return (
        <div className="space-y-6">
            {/* KPI Cards de Alertas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div 
                    onClick={() => setFiltro('Todos')}
                    className={`cursor-pointer bg-white p-6 rounded-[1.25rem] border ${filtro === 'Todos' ? 'border-[#1B5E20] ring-2 ring-[#1B5E20]/20' : 'border-gray-100'} shadow-sm transition-all hover:-translate-y-1`}
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-gray-50 rounded-xl text-gray-600">
                            <CalendarClock className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Total Preocupaciones</p>
                            <h3 className="text-2xl font-bold text-gray-900">{unificarAlertas.length}</h3>
                        </div>
                    </div>
                </div>

                <div 
                    onClick={() => setFiltro('Critico')}
                    className={`cursor-pointer bg-white p-6 rounded-[1.25rem] border ${filtro === 'Critico' ? 'border-rose-500 ring-2 ring-rose-500/20' : 'border-rose-100'} shadow-sm transition-all hover:-translate-y-1`}
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-rose-50 rounded-xl text-rose-600">
                            <AlertCircle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Críticos (≤ 15 días / Vencidos)</p>
                            <h3 className="text-2xl font-bold text-rose-600">{criticosCount}</h3>
                        </div>
                    </div>
                </div>

                <div 
                    onClick={() => setFiltro('Advertencia')}
                    className={`cursor-pointer bg-white p-6 rounded-[1.25rem] border ${filtro === 'Advertencia' ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-amber-100'} shadow-sm transition-all hover:-translate-y-1`}
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                            <ShieldAlert className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-500">Advertencias (16 - 45 días)</p>
                            <h3 className="text-2xl font-bold text-amber-600">{advertenciasCount}</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Lista de Alertas */}
            <div className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="font-bold text-gray-800">
                        {filtro === 'Todos' ? 'Todas las Alertas Activas' : `Mostrando: ${filtro}s`}
                    </h3>
                    <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2.5 py-1 rounded-full">{alertasFiltradas.length} elementos</span>
                </div>
                
                <div className="divide-y divide-gray-100">
                    {alertasFiltradas.length > 0 ? (
                        alertasFiltradas.map((alerta) => (
                            <div key={alerta.id} className="p-5 hover:bg-gray-50/80 transition-colors flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                                <div className={`p-3 rounded-full shrink-0 ${alerta.gravedad === 'Critico' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                                    <alerta.icon className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{alerta.tipo}</span>
                                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${alerta.gravedad === 'Critico' ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white'}`}>
                                            {alerta.gravedad}
                                        </span>
                                    </div>
                                    <h4 className="font-semibold text-gray-900">{alerta.entidad}</h4>
                                    <p className="text-sm text-gray-600">{alerta.descripcion}</p>
                                </div>
                                <div className="sm:text-right shrink-0 mt-2 sm:mt-0">
                                    <div className="text-sm text-gray-500 mb-1">
                                        Vence el {format(parseISO(alerta.fechaVencimiento), "d 'de' MMMM, yyyy", { locale: es })}
                                    </div>
                                    <div className={`font-bold text-sm ${alerta.diasRestantes < 0 ? 'text-rose-600' : 'text-gray-900'}`}>
                                        {alerta.diasRestantes < 0 
                                            ? `¡Vencido hace ${Math.abs(alerta.diasRestantes)} días!` 
                                            : alerta.diasRestantes === 0 
                                                ? '¡Vence HOY!' 
                                                : `Faltan ${alerta.diasRestantes} días`
                                        }
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="p-12 text-center text-emerald-600">
                            <CheckCircle2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
                            <h3 className="text-lg font-bold">¡Todo en Orden!</h3>
                            <p className="text-sm mt-1 text-emerald-700/70">No hay alertas de este tipo actualmente.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
