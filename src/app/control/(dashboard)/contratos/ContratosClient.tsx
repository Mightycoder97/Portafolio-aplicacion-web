'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
    Plus, Search, FileText, CheckCircle2, XCircle, 
    MoreVertical, Eye, FileSignature, Link2, ExternalLink
} from 'lucide-react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { format as formatDt } from 'date-fns'
import { es } from 'date-fns/locale'

interface ContratosClientProps {
    initialContratos: any[] // En un caso real usar type de GeneratedSupaDB
    sedesDisponibles: any[] 
}

export default function ContratosClient({ initialContratos, sedesDisponibles }: ContratosClientProps) {
    const supabase = createClient()
    const [contratos, setContratos] = useState(initialContratos)
    const [searchTerm, setSearchTerm] = useState('')

    // Filtro rápido de contratos
    const filteredContratos = contratos.filter(c => {
        const query = searchTerm.toLowerCase()
        const rs = c.Sede?.Empresa?.razon_social?.toLowerCase() || ''
        const nc = c.Sede?.nombre_comercial?.toLowerCase() || ''
        return rs.includes(query) || nc.includes(query)
    })

    const handleCopyLink = (id: number) => {
        const baseUrl = window.location.origin
        const link = `${baseUrl}/firma/${id}`
        navigator.clipboard.writeText(link)
        alert('Enlace de firma copiado al portapapeles:\n' + link)
    }

    const formatSoles = (val: number | string) => {
        if (!val) return 'S/ 0.00'
        return `S/ ${Number(val).toFixed(2)}`
    }

    return (
        <div className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 overflow-hidden">
            {/* Toolbar */}
            <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center bg-gray-50/50">
                <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                        placeholder="Buscar por Empresa o Sede..." 
                        className="pl-9 bg-white"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button className="w-full sm:w-auto bg-[#1B5E20] hover:bg-[#14532D]">
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Contrato
                </Button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium">
                        <tr>
                            <th className="px-6 py-4">Sede / Empresa</th>
                            <th className="px-6 py-4">Tarifa y Frecuencia</th>
                            <th className="px-6 py-4">Fechas de Vigencia</th>
                            <th className="px-6 py-4">Doc. Firma</th>
                            <th className="px-6 py-4">Estado</th>
                            <th className="px-6 py-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredContratos.map((contrato) => (
                            <tr key={contrato.id_contrato} className="hover:bg-gray-50/80 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-gray-900">{contrato.Sede?.Empresa?.razon_social || 'S/E'}</div>
                                    <div className="text-gray-500 text-xs mt-0.5">{contrato.Sede?.nombre_comercial}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-bold text-[#1B5E20]">{formatSoles(contrato.tarifa)}</div>
                                    <div className="text-xs text-gray-500 uppercase font-medium mt-0.5 tracking-wider">
                                        {contrato.frecuencia} — {contrato.tipo_tarifa.replace(/_/g, ' ')}
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-600">
                                    <div className="flex flex-col gap-1 text-xs">
                                        <span><span className="font-medium text-gray-400">Inicio:</span> {formatDt(new Date(contrato.fecha_inicio), 'dd MMM yyyy', { locale: es })}</span>
                                        {contrato.fecha_fin ? (
                                            <span><span className="font-medium text-gray-400">Fin:</span> {formatDt(new Date(contrato.fecha_fin), 'dd MMM yyyy', { locale: es })}</span>
                                        ) : (
                                            <span className="text-emerald-600 font-medium">Indefinido</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {contrato.doc_escaneado ? (
                                        <div className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">Firmado</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            <XCircle className="h-4 w-4 text-rose-500" />
                                            <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">Pendiente</span>
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${contrato.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {contrato.activo ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger className="inline-flex items-center justify-center shrink-0 h-8 w-8 rounded-md hover:bg-white border border-transparent hover:border-gray-200 outline-none focus-visible:ring-1 focus-visible:ring-gray-300">
                                            <MoreVertical className="h-4 w-4 text-gray-500" />
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-56">
                                            <DropdownMenuItem className="cursor-pointer">
                                                <Eye className="h-4 w-4 mr-2" /> Ver Detalles
                                            </DropdownMenuItem>
                                            
                                            {/* Firmas Digitales Mgmt */}
                                            {contrato.doc_escaneado ? (
                                                <DropdownMenuItem className="cursor-pointer text-[#1B5E20] focus:bg-[#1B5E20]/5 focus:text-[#1B5E20]" onClick={() => window.open(contrato.doc_escaneado, '_blank')}>
                                                    <ExternalLink className="h-4 w-4 mr-2" /> Ver Firma/PDF Registrado
                                                </DropdownMenuItem>
                                            ) : (
                                                <DropdownMenuItem className="cursor-pointer text-blue-600 focus:bg-blue-50 focus:text-blue-700" onClick={() => handleCopyLink(contrato.id_contrato)}>
                                                    <Link2 className="h-4 w-4 mr-2" /> Copiar Enlace de Firma
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </td>
                            </tr>
                        ))}
                        {filteredContratos.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                    No se encontraron contratos con los filtros aplicados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            <div className="border-t border-gray-100 bg-gray-50/50 p-4 text-center">
                <p className="text-xs text-gray-500">
                    Mostrando <span className="font-semibold text-gray-900">{filteredContratos.length}</span> resultados vinculados.
                </p>
            </div>
        </div>
    )
}
