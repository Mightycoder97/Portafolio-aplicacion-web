'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Download, Filter, FileSpreadsheet, CalendarIcon } from 'lucide-react'
import { format as formatDt } from 'date-fns'

interface ReportesProps {
    initialData: any[]
}

export default function ReportesClient({ initialData }: ReportesProps) {
    const [data, setData] = useState(initialData)
    const [searchTerm, setSearchTerm] = useState('')

    // Filtrado puramente en cliente para este caso base
    const filteredData = data.filter(d => {
        const query = searchTerm.toLowerCase()
        const rs = d.Sede?.Empresa?.razon_social?.toLowerCase() || ''
        const ns = d.Sede?.nombre_comercial?.toLowerCase() || ''
        const res = d.residuo?.toLowerCase() || ''
        return rs.includes(query) || ns.includes(query) || res.includes(query)
    })

    const handleExportCSV = () => {
        if (filteredData.length === 0) return alert('No hay datos para exportar')

        const headers = ['ID', 'Empresa', 'Sede', 'Fecha Ejecucion', 'Estado Servicio', 'Estado Pago', 'Residuo Tratado', 'Planta Destino']
        
        const csvRows = []
        csvRows.push(headers.join(',')) // Agregar cabeceras
        
        for (const row of filteredData) {
            const values = [
                row.id_servicio,
                `"${row.Sede?.Empresa?.razon_social || ''}"`,
                `"${row.Sede?.nombre_comercial || ''}"`,
                row.fecha_ejecucion || 'N/A',
                row.estado || 'Pendiente',
                row.estado_pago || 'Pendiente',
                row.residuo || 'N/A',
                `"${row.Planta?.razon_social || 'N/A'}"`
            ]
            csvRows.push(values.join(','))
        }

        const csvString = csvRows.join('\n')
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `Reporte_IO_Group_${formatDt(new Date(), 'yyyyMMdd')}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <div className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 overflow-hidden">
            {/* Toolbar Filtros */}
            <div className="p-5 border-b border-gray-100 flex flex-col lg:flex-row gap-4 justify-between items-center bg-gray-50/50">
                <div className="flex flex-col sm:flex-row w-full gap-3">
                    <div className="relative w-full sm:max-w-xs">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input 
                            placeholder="Buscar por cliente o residuo..." 
                            className="pl-9 bg-white"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <Button variant="outline" className="bg-white w-full sm:w-auto h-10">
                            <CalendarIcon className="h-4 w-4 mr-2 text-gray-500" />
                            Mes Actual
                        </Button>
                        <Button variant="outline" className="bg-white w-full sm:w-auto h-10 px-3" title="Más filtros">
                            <Filter className="h-4 w-4 text-gray-500" />
                        </Button>
                    </div>
                </div>

                <Button 
                    variant="outline"
                    className="w-full lg:w-auto bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 hover:text-emerald-800"
                    onClick={handleExportCSV}
                >
                    <Download className="h-4 w-4 mr-2" />
                    Exportar a CSV
                </Button>
            </div>

            {/* Vista Previa de Tabla */}
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-200">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-gray-600 font-medium whitespace-nowrap">
                        <tr>
                            <th className="px-6 py-4">Servicio ID</th>
                            <th className="px-6 py-4">Empresa / Sede</th>
                            <th className="px-6 py-4">Fecha Ejecución</th>
                            <th className="px-6 py-4">Estado Operativo</th>
                            <th className="px-6 py-4">Estado Cobranza</th>
                            <th className="px-6 py-4">Gestión</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredData.map((d) => (
                            <tr key={d.id_servicio} className="hover:bg-gray-50/80 transition-colors">
                                <td className="px-6 py-4 font-mono text-gray-500 whitespace-nowrap">
                                    SRV-{String(d.id_servicio).padStart(4, '0')}
                                </td>
                                <td className="px-6 py-4 min-w-[200px]">
                                    <div className="font-semibold text-gray-900">{d.Sede?.Empresa?.razon_social || 'S/E'}</div>
                                    <div className="text-gray-500 text-xs mt-0.5 max-w-[200px] truncate">{d.Sede?.nombre_comercial}</div>
                                </td>
                                <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                                    {d.fecha_ejecucion ? formatDt(new Date(d.fecha_ejecucion), 'dd/MM/yyyy') : 'Pendiente'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2 py-0.5 border rounded text-xs font-semibold ${
                                        d.estado === 'completado' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                                        d.estado === 'programado' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                                        'bg-gray-50 text-gray-700 border-gray-200'
                                    }`}>
                                        {d.estado?.toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2 py-0.5 border rounded text-xs font-semibold ${
                                        d.estado_pago === 'pagado' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                                        'bg-rose-50 text-rose-700 border-rose-100'
                                    }`}>
                                        {d.estado_pago?.toUpperCase() || 'PENDIENTE'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-xs whitespace-nowrap">
                                    <div className="text-gray-900 font-medium max-w-[150px] truncate">{d.residuo || 'No Asignado'}</div>
                                    <div className="text-gray-500 max-w-[150px] truncate">{d.Planta?.razon_social || 'Planta No Asign.'}</div>
                                </td>
                            </tr>
                        ))}
                        {filteredData.length === 0 && (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center">
                                    <FileSpreadsheet className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                                    <p className="text-gray-500 font-medium">No se encontraron registros</p>
                                    <p className="text-gray-400 text-xs mt-1">Intente cambiar los parámetros de búsqueda</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            <div className="border-t border-gray-100 bg-gray-50/50 p-4 text-center">
                <p className="text-xs text-gray-500">
                    Mostrando <span className="font-semibold text-gray-900">{filteredData.length}</span> registros pre-cargados (Vista Previa).
                </p>
            </div>
        </div>
    )
}
