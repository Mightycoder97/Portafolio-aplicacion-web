'use client'

import { useRef, useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Check, Eraser, PenTool } from 'lucide-react'
import { submitFirmaAction } from './actions'

export default function FirmaClient({ contratoId }: { contratoId: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [isDrawing, setIsDrawing] = useState(false)
    const [hasFirma, setHasFirma] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    // Ajustar resolución del canvas para pantallas de alta densidad (Retina)
    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Set display size (css pixels)
        const rect = canvas.getBoundingClientRect()
        canvas.width = rect.width
        canvas.height = rect.height

        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.strokeStyle = '#0F172A' // Dark navy/black
        ctx.lineWidth = 3
    }, [])

    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        setIsDrawing(true)
        setHasFirma(true)

        const rect = canvas.getBoundingClientRect()
        let clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
        let clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

        ctx.beginPath()
        ctx.moveTo(clientX - rect.left, clientY - rect.top)
    }

    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (!isDrawing) return
        
        // Prevent scrolling on mobile while signing
        if ('touches' in e) e.preventDefault()

        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const rect = canvas.getBoundingClientRect()
        let clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
        let clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

        ctx.lineTo(clientX - rect.left, clientY - rect.top)
        ctx.stroke()
    }

    const stopDrawing = () => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.closePath()
        setIsDrawing(false)
    }

    const clearCanvas = () => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        setHasFirma(false)
    }

    const handleSubmit = async () => {
        if (!hasFirma) return
        const canvas = canvasRef.current
        if (!canvas) return

        setIsSubmitting(true)
        
        try {
            // Generar imagen PNG en base64
            const dataUrl = canvas.toDataURL('image/png')
            
            const req = await submitFirmaAction(contratoId, dataUrl)
            
            if (req?.error) {
                alert(req.error)
            } else {
                setIsSuccess(true)
            }
        } catch (error) {
            alert('Ocurrió un error al enviar su firma. Por favor, reintente.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="text-center py-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 mb-4">
                    <Check className="h-8 w-8 text-emerald-600" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">¡Firma Registrada!</h3>
                <p className="text-gray-500">
                    El documento ha sido firmado exitosamente. Sus datos han sido asegurados.
                </p>
                <p className="text-sm font-semibold text-[#1B5E20] mt-4">Ya puede cerrar esta pestaña.</p>
            </div>
        )
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-600 flex items-center gap-1.5">
                    <PenTool className="h-4 w-4" /> Dibuje su firma aquí
                </span>
                <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-gray-400 hover:text-red-600 h-8 px-2"
                    onClick={clearCanvas}
                >
                    <Eraser className="h-3.5 w-3.5 mr-1" />
                    Limpiar
                </Button>
            </div>

            <div className="relative bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl overflow-hidden mb-6 cursor-crosshair group hover:border-[#1B5E20]/50 transition-colors">
                <canvas
                    ref={canvasRef}
                    className="w-full h-[250px] touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                />
                {!hasFirma && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity">
                        <span className="text-gray-400 font-medium">Use su mouse o dedo para firmar</span>
                    </div>
                )}
                {/* Reference line */}
                <div className="absolute bottom-10 left-10 right-10 h-px bg-gray-200 pointer-events-none" />
            </div>

            <Button
                className="w-full bg-[#1B5E20] hover:bg-[#14532D] text-white h-12 text-lg rounded-xl shadow-[0_4px_14px_0_rgba(27,94,32,0.39)] transition-all hover:shadow-[0_6px_20px_rgba(27,94,32,0.23)] hover:-translate-y-0.5"
                disabled={!hasFirma || isSubmitting}
                onClick={handleSubmit}
            >
                {isSubmitting ? (
                    <span className="flex items-center gap-2">
                        <div className="h-4 w-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                        Guardando Firma Segura...
                    </span>
                ) : (
                    'Confirmar y Firmar Documento'
                )}
            </Button>
        </div>
    )
}
