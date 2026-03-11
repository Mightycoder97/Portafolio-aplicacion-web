'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
    LayoutDashboard,
    Users,
    Building2,
    MapPin,
    Truck,
    Route,
    ClipboardList,
    FileText,
    Receipt,
    BadgeDollarSign,
    TrendingUp,
    Settings,
    ChevronDown,
    FileSpreadsheet,
    X,
} from 'lucide-react'
import { useState } from 'react'

interface NavItem {
    label: string
    href?: string
    icon: React.ElementType
    children?: { label: string; href: string }[]
}

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
    {
        group: 'General',
        items: [
            { label: 'Dashboard', href: '/control', icon: LayoutDashboard },
        ],
    },
    {
        group: 'Administración',
        items: [
            { label: 'Clientes', href: '/control/clientes', icon: Users },
            { label: 'Empresas', href: '/control/empresas', icon: Building2 },
            { label: 'Sedes', href: '/control/sedes', icon: MapPin },
            { label: 'Contratos', href: '/control/contratos', icon: ClipboardList },
        ],
    },
    {
        group: 'Operaciones',
        items: [
            { label: 'Calendario', href: '/control/calendario', icon: Route },
            { label: 'Servicios', href: '/control/servicios', icon: ClipboardList },
            { label: 'Vehículos', href: '/control/vehiculos', icon: Truck },
            { label: 'Rutas', href: '/control/rutas', icon: Route },
            { label: 'Manifiestos', href: '/control/manifiestos', icon: FileText },
            { label: 'Reportes', href: '/control/reportes', icon: FileSpreadsheet },
        ],
    },
    {
        group: 'Finanzas',
        items: [
            { label: 'Facturas', href: '/control/facturas', icon: Receipt },
            { label: 'Cobranza', href: '/control/cobranza', icon: BadgeDollarSign },
            { label: 'Reportes', href: '/control/reportes', icon: TrendingUp },
        ],
    },
    {
        group: 'Sistema y Herramientas',
        items: [
            { label: 'Centro de Alertas', href: '/control/alertas', icon: TrendingUp },
            { label: 'Mapa de Sedes', href: '/control/mapa', icon: MapPin },
            { label: 'Usuarios', href: '/control/usuarios', icon: Users },
            { label: 'Configuración', href: '/control/configuracion', icon: Settings },
        ],
    },
]

export function Sidebar({ isOpen, onClose }: { isOpen?: boolean; onClose?: () => void }) {
    const pathname = usePathname()

    return (
        <aside className={cn(
            "flex flex-col w-[260px] h-[100dvh] bg-[#1B5E20] text-white shrink-0 shadow-xl z-40 transition-transform duration-300 absolute md:relative",
            isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}>
            {/* Logo */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/10 bg-black/10">
                <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-xl backdrop-blur-sm">
                        <Image
                            src="/img/logos/logo-principal.png"
                            alt="IO Group"
                            width={140}
                            height={40}
                            priority
                            style={{ height: '32px', width: 'auto' }}
                            className="brightness-0 invert drop-shadow-md"
                        />
                    </div>
                </div>
                <button onClick={onClose} className="md:hidden text-white/70 hover:text-white">
                    <X className="h-6 w-6" />
                </button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                {NAV_GROUPS.map((group) => (
                    <div key={group.group}>
                        <p className="px-3 mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#A5D6A7]">
                            {group.group}
                        </p>
                        <ul className="space-y-0.5">
                            {group.items.map((item) => (
                                <NavLink key={item.label} item={item} pathname={pathname} />
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-white/10">
                <p className="text-[10px] text-white/30 text-center">
                    IO Group v2.0 &bull; {new Date().getFullYear()}
                </p>
            </div>
        </aside>
    )
}

function NavLink({ item, pathname }: { item: NavItem; pathname: string }) {
    const [open, setOpen] = useState(false)
    const isActive = item.href
        ? pathname === item.href || pathname.startsWith(item.href + '/')
        : false

    if (item.children) {
        return (
            <li>
                <button
                    onClick={() => setOpen(!open)}
                    className={cn(
                        'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                        'text-white/70 hover:text-white hover:bg-white/10'
                    )}
                >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
                </button>
                {open && (
                    <ul className="mt-0.5 ml-7 space-y-0.5">
                        {item.children.map((child) => (
                            <li key={child.href}>
                                <Link
                                    href={child.href}
                                    className={cn(
                                        'block px-3 py-2 rounded-xl text-sm transition-all duration-200',
                                        pathname === child.href
                                            ? 'bg-white/20 text-white font-semibold shadow-sm backdrop-blur-sm'
                                            : 'text-[#C8E6C9] hover:text-white hover:bg-white/10'
                                    )}
                                >
                                    {child.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </li>
        )
    }

    return (
        <li>
            <Link
                href={item.href!}
                className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                        ? 'bg-white/20 text-white shadow-[0_4px_12px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/10 font-semibold'
                        : 'text-[#C8E6C9] hover:text-white hover:bg-white/10'
                )}
            >
                <item.icon className={cn('h-[18px] w-[18px] shrink-0 transition-transform duration-200', isActive ? 'text-white scale-110' : 'opacity-80')} />
                {item.label}
            </Link>
        </li>
    )
}
