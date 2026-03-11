'use client'

import { useState, useMemo, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { ChevronLeft, ChevronRight, Plus, Search, Calendar as CalendarIcon, Save, Copy, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

interface CalendarioClientProps {
    initialData: Record<string, string[]>
    baseDistritos: string[]
}

const SPECIAL_TAGS = ['QUINCENALES', 'GAMARRA', 'ONCOLOGIA', 'CHORRISALUD', 'ESCUELA EJERCITO', 'SEMANALES', 'MAPEVAS']
const DAYS_OF_WEEK = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

// Función de Hashing para colores consistentes
function getDistritoColor(distrito: string) {
    if (distrito === 'QUINCENALES') return 'bg-orange-600 text-white'
    if (!SPECIAL_TAGS.includes(distrito)) return 'bg-gray-100 text-gray-700 border border-gray-200'

    let hash = 0
    for (let i = 0; i < distrito.length; i++) {
        hash = distrito.charCodeAt(i) + ((hash << 5) - hash)
    }
    const h = Math.abs(hash) % 360
    return `bg-[hsl(${h},70%,35%)] text-white`
}

export default function CalendarioClient({ initialData, baseDistritos }: CalendarioClientProps) {
    const supabase = createClient()
    const [currentDate, setCurrentDate] = useState(new Date())
    const [calendarioData, setCalendarioData] = useState<Record<string, string[]>>(initialData)
    const [allDistritos, setAllDistritos] = useState<string[]>(() => {
        const unique = new Set([...SPECIAL_TAGS, ...baseDistritos])
        Object.values(initialData).forEach(tags => tags.forEach(t => unique.add(t)))
        return Array.from(unique).sort()
    })
    
    const [searchQuery, setSearchQuery] = useState('')
    const [newTag, setNewTag] = useState('')
    const [selectedTag, setSelectedTag] = useState<string | null>(null)
    const [isSaving, setIsSaving] = useState(false)

    const currentYear = currentDate.getFullYear()
    const currentMonth = currentDate.getMonth()

    // Cargar datos al cambiar de mes
    useEffect(() => {
        let isMounted = true
        async function fetchMonthData() {
            const { data } = await supabase
                .from('CalendarioRecojo')
                .select('dias_json')
                .eq('anio', currentYear)
                .eq('mes', currentMonth + 1)
                .single()
            
            if (isMounted) {
                setCalendarioData(data?.dias_json || {})
            }
        }
        // Solo recargar si no es el mes actual montado inicialmente (optimización leve)
        if (currentMonth !== new Date().getMonth() || currentYear !== new Date().getFullYear()) {
            fetchMonthData()
        }
    }, [currentMonth, currentYear, supabase])

    const nextMonth = () => setCurrentDate(new Date(currentYear, currentMonth + 1, 1))
    const prevMonth = () => setCurrentDate(new Date(currentYear, currentMonth - 1, 1))

    const filteredTags = useMemo(() => {
        if (!searchQuery) return allDistritos
        return allDistritos.filter(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    }, [allDistritos, searchQuery])

    const handleAddTag = () => {
        const tag = newTag.trim().toUpperCase()
        if (!tag || allDistritos.includes(tag)) return
        setAllDistritos(prev => [tag, ...prev])
        setSelectedTag(tag)
        setNewTag('')
    }

    const handleDayClick = (dateStr: string) => {
        if (!selectedTag) return

        setCalendarioData(prev => {
            const dayTags = prev[dateStr] || []
            if (dayTags.includes(selectedTag)) {
                // Remover tag
                const newTags = dayTags.filter(t => t !== selectedTag)
                return { ...prev, [dateStr]: newTags }
            } else {
                // Agregar tag
                return { ...prev, [dateStr]: [...dayTags, selectedTag] }
            }
        })
    }

    const handleSave = async () => {
        setIsSaving(true)
        try {
            const payload = {
                anio: currentYear,
                mes: currentMonth + 1,
                dias_json: calendarioData
            }

            const { error } = await supabase
                .from('CalendarioRecojo')
                .upsert(payload, { onConflict: 'mes,anio' })

            if (error) throw error
            alert('Calendario guardado con éxito')
        } catch (err: any) {
            console.error(err)
            alert('Error al guardar el calendario')
        } finally {
            setIsSaving(false)
        }
    }

    const renderCalendarGrid = () => {
        const firstDay = new Date(currentYear, currentMonth, 1).getDay()
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
        
        const days = []
        // Empty cells for alignment
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="min-h-[100px] border border-transparent rounded-xl" />)
        }

        const today = new Date()
        const isThisMonth = today.getFullYear() === currentYear && today.getMonth() === currentMonth

        // Actual days
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const isToday = isThisMonth && today.getDate() === day
            const tags = calendarioData[dateStr] || []

            days.push(
                <div 
                    key={dateStr}
                    onClick={() => handleDayClick(dateStr)}
                    className={cn(
                        "min-h-[120px] p-2 border rounded-xl flex flex-col gap-1 transition-all",
                        selectedTag ? "cursor-pointer hover:border-[#1B5E20] hover:shadow-sm bg-white" : "bg-gray-50/50 border-gray-100",
                        isToday && "border-emerald-300 bg-emerald-50/30"
                    )}
                >
                    <div className="flex justify-between items-center mb-1">
                        <span className={cn("text-sm font-semibold", isToday ? "text-[#1B5E20]" : "text-gray-700")}>{day}</span>
                        <span className="text-[10px] text-gray-400 font-medium uppercase">{DAYS_OF_WEEK[(firstDay + day - 1) % 7]}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                        {tags.map(tag => (
                            <span 
                                key={tag} 
                                className={cn("text-[9px] px-1.5 py-0.5 rounded font-bold uppercase truncate max-w-full", getDistritoColor(tag))}
                                title={tag}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            )
        }
        return days
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
            {/* Sidebar Tools */}
            <div className="lg:col-span-1 bg-white rounded-[1.25rem] shadow-sm border border-gray-100 p-5 space-y-6">
                <div>
                    <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-4">
                        <MapPin className="h-4 w-4 text-[#1B5E20]" />
                        Distritos / Rutas Especiales
                    </h3>
                    
                    <div className="space-y-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input 
                                placeholder="Buscar distrito..." 
                                className="pl-9 h-9"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-2">
                            <Input 
                                placeholder="Nueva ruta/distrito" 
                                className="h-9"
                                value={newTag}
                                onChange={e => setNewTag(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleAddTag()}
                            />
                            <Button size="sm" variant="secondary" onClick={handleAddTag} className="shrink-0 bg-green-50 text-green-700 hover:bg-green-100">
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 text-xs text-amber-800">
                    <span className="font-bold">Instrucciones:</span> Selecciona un distrito abajo y luego haz clic en los días del calendario para asignarlo.
                </div>

                <div className="space-y-1.5 max-h-[400px] overflow-y-auto scrollbar-thin pr-2">
                    {filteredTags.map(tag => {
                        const count = Object.values(calendarioData).flat().filter(t => t === tag).length
                        
                        return (
                        <button
                            key={tag}
                            onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                            className={cn(
                                "w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all border",
                                selectedTag === tag 
                                    ? "bg-[#1B5E20] text-white border-[#1B5E20] shadow-md" 
                                    : "bg-white hover:bg-gray-50 border-gray-200 text-gray-700"
                            )}
                        >
                            <span className="flex items-center gap-2 truncate">
                                <span className={cn("h-3 w-3 rounded-full shrink-0 border border-black/10", getDistritoColor(tag).split(' ')[0])} />
                                <span className="truncate">{tag}</span>
                            </span>
                            <span className={cn(
                                "text-[10px] px-2 py-0.5 rounded-full font-bold",
                                selectedTag === tag ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"
                            )}>
                                {count}
                            </span>
                        </button>
                    )})}
                    {filteredTags.length === 0 && (
                        <p className="text-center text-sm text-gray-500 py-4">No hay resultados.</p>
                    )}
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-2">
                    <Button 
                        className="w-full bg-[#1B5E20] hover:bg-[#14532D]" 
                        onClick={handleSave} 
                        disabled={isSaving}
                    >
                        <Save className="h-4 w-4 mr-2" />
                        {isSaving ? 'Guardando...' : 'Guardar Calendario'}
                    </Button>
                    <Button variant="outline" className="w-full">
                        <Copy className="h-4 w-4 mr-2" />
                        Copiar Mes Anterior
                    </Button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="lg:col-span-3 bg-white rounded-[1.25rem] shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4 bg-gray-50 p-1.5 rounded-full border border-gray-200">
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white hover:shadow-sm" onClick={prevMonth}>
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                        <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider min-w-[160px] text-center">
                            {MONTHS[currentMonth]} {currentYear}
                        </h2>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-white hover:shadow-sm" onClick={nextMonth}>
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-2">
                    {DAYS_OF_WEEK.map(day => (
                        <div key={day} className="text-center text-xs font-bold text-gray-400 py-2 uppercase tracking-wide">
                            {day}
                        </div>
                    ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                    {renderCalendarGrid()}
                </div>
            </div>
        </div>
    )
}
