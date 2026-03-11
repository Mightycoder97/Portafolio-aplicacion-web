'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Check, ChevronRight, UserCircle, MapPin, FileText, BadgeCheck } from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/utils/supabase/client'

const STEPS = [
    { id: 1, name: 'Captura', icon: UserCircle, description: 'Datos empresa' },
    { id: 2, name: 'Generado', icon: MapPin, description: 'Sedes y Rutas' },
    { id: 3, name: 'Documentos', icon: FileText, description: 'Contrato' },
    { id: 4, name: 'Completado', icon: BadgeCheck, description: 'Finalización' }
]

export default function AltaClient() {
    const [currentStep, setCurrentStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const supabase = createClient()

    // Mock form state
    const [formData, setFormData] = useState({
        razonSocial: '',
        ruc: '',
        nombreSede: '',
        direccionSede: '',
        tarifa: '',
        frecuencia: 'diario'
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleNext = async () => {
        if (currentStep === 3) {
            // Simulate saving all to DB
            setIsLoading(true)
            await new Promise(res => setTimeout(res, 1500))
            
            // In real app, call Server Action here passing formData
            setIsLoading(false)
        }
        
        if (currentStep < 4) {
            setCurrentStep(prev => prev + 1)
        }
    }

    const resetWizard = () => {
        setCurrentStep(1)
        setFormData({
            razonSocial: '',
            ruc: '',
            nombreSede: '',
            direccionSede: '',
            tarifa: '',
            frecuencia: 'diario'
        })
    }

    return (
        <div className="bg-white rounded-[1.25rem] shadow-sm border border-gray-100 p-6 md:p-8">
            
            {/* Stepper Header */}
            <div className="mb-10">
                <div className="flex items-center justify-between relative">
                    <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-100 -z-10 -translate-y-1/2"></div>
                    {/* Active line */}
                    <div 
                        className="absolute left-0 top-1/2 h-0.5 bg-[#1B5E20] -z-10 -translate-y-1/2 transition-all duration-500 ease-in-out"
                        style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
                    ></div>
                    
                    {STEPS.map((step, idx) => {
                        const Icon = step.icon
                        const isCompleted = currentStep > step.id
                        const isCurrent = currentStep === step.id
                        
                        return (
                            <div key={step.id} className="flex flex-col items-center relative z-10">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300",
                                    isCompleted ? "bg-[#1B5E20] border-[#1B5E20] text-white" : 
                                    isCurrent ? "bg-white border-[#1B5E20] text-[#1B5E20] shadow-[0_0_15px_rgba(27,94,32,0.2)]" : 
                                    "bg-white border-gray-200 text-gray-400"
                                )}>
                                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                                </div>
                                <div className="absolute top-12 text-center w-24 -ml-7 hidden sm:block">
                                    <p className={cn("text-xs font-bold", isCurrent || isCompleted ? "text-gray-900" : "text-gray-400")}>{step.name}</p>
                                    <p className="text-[10px] text-gray-500">{step.description}</p>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Step Content */}
            <div className="mt-16 sm:mt-12 bg-gray-50/50 rounded-xl p-6 border border-gray-100 min-h-[300px]">
                {currentStep === 1 && (
                    <div className="space-y-4 max-w-lg mx-auto animate-in fade-in slide-in-from-right-4">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-800 w-6 h-6 rounded flex items-center justify-center text-sm">1</span> 
                            Datos del Cliente Organizacional
                        </h3>
                        <div className="grid gap-4">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">Razón Social <span className="text-red-500">*</span></label>
                                <Input name="razonSocial" placeholder="Ej: Industria Textil S.A.C." value={formData.razonSocial} onChange={handleChange} className="bg-white" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">RUC <span className="text-red-500">*</span></label>
                                <Input name="ruc" placeholder="20123456789" value={formData.ruc} onChange={handleChange} className="bg-white" />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="space-y-4 max-w-lg mx-auto animate-in fade-in slide-in-from-right-4">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-800 w-6 h-6 rounded flex items-center justify-center text-sm">2</span> 
                            Definición de Sede
                        </h3>
                        <div className="grid gap-4">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">Nombre Comercial de la Sede</label>
                                <Input name="nombreSede" placeholder="Sede Principal / Local Miraflores" value={formData.nombreSede} onChange={handleChange} className="bg-white" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">Dirección Exacta</label>
                                <Input name="direccionSede" placeholder="Av. Pardo 123..." value={formData.direccionSede} onChange={handleChange} className="bg-white" />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="space-y-4 max-w-lg mx-auto animate-in fade-in slide-in-from-right-4">
                        <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-800 w-6 h-6 rounded flex items-center justify-center text-sm">3</span> 
                            Servicios y Contrato Inicial
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">Tarifa Acordada (S/)</label>
                                <Input name="tarifa" placeholder="0.00" type="number" value={formData.tarifa} onChange={handleChange} className="bg-white" />
                            </div>
                            <div>
                                <label className="text-sm font-semibold text-gray-700 mb-1 block">Frecuencia</label>
                                <select 
                                    name="frecuencia" 
                                    value={formData.frecuencia}
                                    onChange={handleChange}
                                    className="flex h-10 w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <option value="diario">Diario</option>
                                    <option value="semanal">Semanal</option>
                                    <option value="quincenal">Quincenal</option>
                                    <option value="mensual">Mensual</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-4 bg-amber-50 p-3 rounded-lg border border-amber-100 text-amber-800 text-xs flex gap-2">
                            <FileText className="h-4 w-4 shrink-0" />
                            Al avanzar se creará la Entidad Empresa, Sede y el Contrato Base. Se generará un enlace de Firma Digital automáticamente.
                        </div>
                    </div>
                )}

                {currentStep === 4 && (
                    <div className="py-8 text-center animate-in zoom-in-95 duration-500">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 mb-6">
                            <Check className="h-10 w-10 text-emerald-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Onboarding Completo!</h3>
                        <p className="text-gray-500 max-w-md mx-auto">
                            El cliente <span className="font-semibold text-gray-900">{formData.razonSocial}</span> ha sido dado de alta correctamente en el sistema junto con su contrato.
                        </p>
                        
                        <div className="mt-8 flex justify-center gap-4">
                            <Button onClick={resetWizard} variant="outline" className="min-w-32">
                                Registrar Otro
                            </Button>
                            <Button className="bg-[#1B5E20] hover:bg-[#14532D] min-w-32" onClick={() => window.location.href = '/control/contratos'}>
                                Ir a Contratos
                            </Button>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer Buttons */}
            {currentStep < 4 && (
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
                    <Button 
                        variant="outline" 
                        onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                        disabled={currentStep === 1 || isLoading}
                    >
                        Atrás
                    </Button>
                    <Button 
                        onClick={handleNext} 
                        className="bg-[#1B5E20] hover:bg-[#14532D] px-8"
                        disabled={isLoading || (currentStep === 1 && !formData.razonSocial)}
                    >
                        {isLoading ? (
                            <div className="h-4 w-4 rounded-full border-2 border-white/20 border-t-white animate-spin mx-4" />
                        ) : (
                            <>
                                {currentStep === 3 ? 'Finalizar y Crear' : 'Siguiente Paso'}
                                {currentStep < 3 && <ChevronRight className="w-4 h-4 ml-2" />}
                            </>
                        )}
                    </Button>
                </div>
            )}
        </div>
    )
}
