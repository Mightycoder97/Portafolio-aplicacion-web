'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addContratoAction(formData: FormData) {
    const supabase = await createClient()

    const id_sede = Number(formData.get('id_sede'))
    const tarifa = Number(formData.get('tarifa'))
    const tipo_tarifa = formData.get('tipo_tarifa') as string
    const frecuencia = formData.get('frecuencia') as string
    const fecha_inicio = formData.get('fecha_inicio') as string
    const fecha_fin = formData.get('fecha_fin') as string || null
    const peso_limite_kg = formData.get('peso_limite_kg') ? Number(formData.get('peso_limite_kg')) : null
    const tarifa_adicional_kg = formData.get('tarifa_adicional_kg') ? Number(formData.get('tarifa_adicional_kg')) : null
    const observaciones = formData.get('observaciones') as string || null

    if (!id_sede || !tarifa || !frecuencia || !fecha_inicio || !tipo_tarifa) {
        return { error: 'Por favor complete todos los campos obligatorios.' }
    }

    try {
        const payload = {
            id_sede,
            tarifa,
            tipo_tarifa,
            frecuencia,
            fecha_inicio,
            fecha_fin,
            peso_limite_kg,
            tarifa_adicional_kg,
            observaciones,
            activo: true
        }

        const { error } = await supabase
            .from('ContratoServicio')
            .insert(payload)

        if (error) throw error

        revalidatePath('/control/contratos')
        return { success: true }
    } catch (e: any) {
        console.error('AddContratoError:', e)
        return { error: 'Error al registrar el contrato de servicio.' }
    }
}
