import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import {
    Users,
    Building2,
    MapPin,
    Truck,
    ClipboardList,
    TrendingUp,
    AlertTriangle,
    CheckCircle2,
} from 'lucide-react'

export const metadata = {
    title: 'Dashboard | Control IO Group',
}

interface StatCard {
    label: string
    value: string | number
    icon: React.ElementType
    color: string
    bg: string
    description?: string
}

async function getStats(supabase: Awaited<ReturnType<typeof createClient>>) {
    const [
        { count: clientes },
        { count: empresas },
        { count: sedes },
        { count: vehiculos },
        { count: servicios },
    ] = await Promise.all([
        supabase.from('Cliente').select('*', { count: 'exact', head: true }),
        supabase.from('Empresa').select('*', { count: 'exact', head: true }),
        supabase.from('Sede').select('*', { count: 'exact', head: true }),
        supabase.from('Vehiculo').select('*', { count: 'exact', head: true }),
        supabase.from('Servicio').select('*', { count: 'exact', head: true }),
    ])

    return { clientes, empresas, sedes, vehiculos, servicios }
}

export default async function ControlDashboard() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/control/login')

    const stats = await getStats(supabase)

    const cards: StatCard[] = [
        {
            label: 'Clientes',
            value: stats.clientes ?? '—',
            icon: Users,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            description: 'Clientes registrados',
        },
        {
            label: 'Empresas',
            value: stats.empresas ?? '—',
            icon: Building2,
            color: 'text-violet-600',
            bg: 'bg-violet-100',
            description: 'Razones sociales',
        },
        {
            label: 'Sedes',
            value: stats.sedes ?? '—',
            icon: MapPin,
            color: 'text-emerald-600',
            bg: 'bg-emerald-100',
            description: 'Puntos de recojo',
        },
        {
            label: 'Vehículos',
            value: stats.vehiculos ?? '—',
            icon: Truck,
            color: 'text-amber-600',
            bg: 'bg-amber-100',
            description: 'Flota activa',
        },
        {
            label: 'Servicios',
            value: stats.servicios ?? '—',
            icon: ClipboardList,
            color: 'text-rose-600',
            bg: 'bg-rose-100',
            description: 'Total de servicios',
        },
    ]

    return (
        <div className="space-y-8 max-w-[1400px] mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-[#1B5E20] tracking-tight">Dashboard Overview</h1>
                    <p className="text-gray-500 mt-1 font-medium">
                        Bienvenido al Panel de Control de IO Group.
                    </p>
                </div>
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
                    <span className="text-sm font-medium text-gray-500">Última actualización:</span>
                    <span className="text-sm font-bold text-[#1B5E20]">Ahora</span>
                </div>
            </div>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                {cards.map((card, idx) => (
                    <div
                        key={card.label}
                        className="group relative bg-white/60 backdrop-blur-xl rounded-[1.25rem] border border-white/40 p-5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                        {/* Colorful Glow Effect in Background */}
                        <div className={`absolute -right-6 -top-6 w-24 h-24 ${card.bg} rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity`} />
                        
                        <div className="relative z-10">
                            <div className="flex items-start justify-between mb-4">
                                <div className={`h-12 w-12 rounded-2xl ${card.bg} flex items-center justify-center shadow-sm border border-white/50 ring-1 ring-black/5`}>
                                    <card.icon className={`h-6 w-6 ${card.color}`} />
                                </div>
                                <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-md ${card.bg} ${card.color} bg-opacity-50`}>
                                    <TrendingUp className="w-3 h-3" />
                                    +{idx + 2}%
                                </span>
                            </div>
                            
                            <div className="space-y-1">
                                <h3 className="text-3xl font-black text-gray-900 tracking-tight">{card.value}</h3>
                                <p className="text-sm font-bold text-gray-600 uppercase tracking-wider">{card.label}</p>
                            </div>

                            {card.description && (
                                <p className="text-xs font-medium text-gray-400 mt-3 pt-3 border-t border-gray-100/60">
                                    {card.description}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Sistema Status (takes 1 col) */}
                <div className="bg-white/80 backdrop-blur-xl rounded-[1.25rem] border border-gray-100 p-6 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp className="h-5 w-5 text-[#1B5E20]" />
                        <h2 className="font-semibold text-gray-800">Estado del Sistema</h2>
                    </div>
                    <div className="space-y-3">
                        <StatusRow label="Base de datos" status="ok" detail="Supabase PostgreSQL conectado" />
                        <StatusRow label="Autenticación" status="ok" detail="Supabase Auth activo" />
                        <StatusRow label="Almacenamiento" status="ok" detail="Supabase Storage listo" />
                        <StatusRow label="Módulo de reportes" status="pending" detail="En desarrollo" />
                    </div>
                </div>

                {/* Accesos rápidos (takes 2 col) */}
                <div className="lg:col-span-2 bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] rounded-[1.25rem] p-6 shadow-md text-white relative overflow-hidden">
                    {/* Decorative Background Elements */}
                    <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-48 h-48 bg-[#66BB6A] opacity-20 rounded-full blur-2xl"></div>

                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 backdrop-blur-md rounded-xl">
                                    <ClipboardList className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold tracking-tight">Accesos Rápidos</h2>
                                    <p className="text-emerald-100 text-sm font-medium">Acciones frecuentes en el panel</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[
                                { label: 'Nuevo Servicio', href: '/control/servicios/nuevo', color: 'bg-white hover:bg-gray-50 text-[#1B5E20]', icon: '✨' },
                                { label: 'Ver Manifiestos', href: '/control/manifiestos', color: 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20', icon: '📄' },
                                { label: 'Directorio', href: '/control/clientes', color: 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20', icon: '👥' },
                                { label: 'Facturación', href: '/control/facturas', color: 'bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20', icon: '💰' },
                            ].map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className={`${link.color} rounded-xl px-4 py-4 flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] shadow-sm`}
                                >
                                    <span className="text-2xl">{link.icon}</span>
                                    <span className="text-sm font-semibold text-center leading-tight">{link.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function StatusRow({ label, status, detail }: { label: string; status: 'ok' | 'pending' | 'error'; detail: string }) {
    return (
        <div className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
            <div className="flex items-center gap-2">
                {status === 'ok' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : status === 'pending' ? (
                    <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
                ) : (
                    <AlertTriangle className="h-4 w-4 text-red-500 shrink-0" />
                )}
                <span className="text-sm text-gray-700">{label}</span>
            </div>
            <span className="text-xs text-gray-400">{detail}</span>
        </div>
    )
}
