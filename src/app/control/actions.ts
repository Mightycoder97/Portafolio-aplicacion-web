'use server'

import { revalidatePath } from 'next/cache'
import { createClient } from '@/utils/supabase/server'

// ── CLIENTES ──────────────────────────────────────────────────

export async function getClientes() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Cliente')
        .select('*')
        .order('nombre')
    if (error) throw error
    return data ?? []
}

export async function upsertCliente(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_cliente')
    const payload = {
        nombre: formData.get('nombre') as string,
        tipo_documento: formData.get('tipo_documento') as string,
        dni: (formData.get('dni') as string) || null,
    }
    if (id) {
        await supabase.from('Cliente').update(payload).eq('id_cliente', Number(id))
    } else {
        await supabase.from('Cliente').insert(payload)
    }
    revalidatePath('/control/clientes')
}

export async function toggleClienteActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Cliente').update({ activo: !activo }).eq('id_cliente', id)
    revalidatePath('/control/clientes')
}

// ── EMPRESAS ──────────────────────────────────────────────────

export async function getEmpresas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Empresa')
        .select('*, Cliente(nombre)')
        .order('razon_social')
    if (error) throw error
    return data ?? []
}

export async function upsertEmpresa(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_empresa')
    const payload = {
        id_cliente: Number(formData.get('id_cliente')),
        razon_social: formData.get('razon_social') as string,
        ruc: formData.get('ruc') as string,
        rubro: (formData.get('rubro') as string) || null,
        direccion_fiscal: (formData.get('direccion_fiscal') as string) || null,
        distrito: (formData.get('distrito') as string) || null,
        provincia: (formData.get('provincia') as string) || null,
        departamento: (formData.get('departamento') as string) || null,
    }
    if (id) {
        await supabase.from('Empresa').update(payload).eq('id_empresa', Number(id))
    } else {
        await supabase.from('Empresa').insert(payload)
    }
    revalidatePath('/control/empresas')
}

export async function toggleEmpresaActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Empresa').update({ activo: !activo }).eq('id_empresa', id)
    revalidatePath('/control/empresas')
}

// ── SEDES ──────────────────────────────────────────────────────

export async function getSedes() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Sede')
        .select('*, Empresa(razon_social, ruc)')
        .order('nombre_comercial')
    if (error) throw error
    return data ?? []
}

export async function upsertSede(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_sede')
    const payload = {
        id_empresa: Number(formData.get('id_empresa')),
        nombre_comercial: formData.get('nombre_comercial') as string,
        direccion: formData.get('direccion') as string,
        distrito: (formData.get('distrito') as string) || null,
        provincia: (formData.get('provincia') as string) || null,
        departamento: (formData.get('departamento') as string) || null,
        contacto_nombre: (formData.get('contacto_nombre') as string) || null,
        contacto_telefono: (formData.get('contacto_telefono') as string) || null,
        contacto_email: (formData.get('contacto_email') as string) || null,
    }
    if (id) {
        await supabase.from('Sede').update(payload).eq('id_sede', Number(id))
    } else {
        await supabase.from('Sede').insert(payload)
    }
    revalidatePath('/control/sedes')
}

export async function toggleSedeActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Sede').update({ activo: !activo }).eq('id_sede', id)
    revalidatePath('/control/sedes')
}

// ── EMPLEADOS ───────────────────────────────────────────────────────────

export async function getEmpleados() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Empleado')
        .select('*')
        .order('apellidos')
    if (error) throw error
    return data ?? []
}

export async function upsertEmpleado(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_empleado')
    const payload = {
        dni: formData.get('dni') as string,
        nombres: formData.get('nombres') as string,
        apellidos: formData.get('apellidos') as string,
        telefono: (formData.get('telefono') as string) || null,
        email: (formData.get('email') as string) || null,
        direccion: (formData.get('direccion') as string) || null,
        licencia_conducir: (formData.get('licencia_conducir') as string) || null,
        categoria_licencia: (formData.get('categoria_licencia') as string) || null,
    }
    if (id) {
        await supabase.from('Empleado').update(payload).eq('id_empleado', Number(id))
    } else {
        await supabase.from('Empleado').insert(payload)
    }
    revalidatePath('/control/empleados')
}

export async function toggleEmpleadoActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Empleado').update({ activo: !activo }).eq('id_empleado', id)
    revalidatePath('/control/empleados')
}

// ── USUARIOS ───────────────────────────────────────────────────────────

export async function getUsuarios() {
    const { createAdminClient } = await import('@/utils/supabase/admin')
    const admin = createAdminClient()
    const { data, error } = await admin
        .from('Usuario')
        .select('*')
        .order('nombre_completo')
    if (error) throw new Error(`[getUsuarios] ${error.message} (code: ${error.code})`)
    return data ?? []
}

export async function createUsuario(formData: FormData) {
    const { createAdminClient } = await import('@/utils/supabase/admin')
    const admin = createAdminClient()
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const nombre_completo = formData.get('nombre_completo') as string
    const rol = formData.get('rol') as string

    const { data, error } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { nombre_completo, rol },
    })
    if (error) throw new Error(error.message)

    // Update profile created by trigger
    await admin.from('Usuario').update({ nombre_completo, rol }).eq('id_usuario', data.user.id)
    revalidatePath('/control/usuarios')
}

export async function updateUsuarioRol(id: string, rol: string) {
    const supabase = await createClient()
    await supabase.from('Usuario').update({ rol }).eq('id_usuario', id)
    revalidatePath('/control/usuarios')
}

export async function toggleUsuarioActivo(id: string, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Usuario').update({ activo: !activo }).eq('id_usuario', id)
    revalidatePath('/control/usuarios')
}

// ── VEHÍCULOS ────────────────────────────────────────────────────────

export async function getVehiculos() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Vehiculo')
        .select('*')
        .order('placa')
    if (error) throw error
    return data ?? []
}

export async function upsertVehiculo(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_vehiculo')
    const payload = {
        placa: (formData.get('placa') as string).toUpperCase(),
        marca: (formData.get('marca') as string) || null,
        modelo: (formData.get('modelo') as string) || null,
        anio: formData.get('anio') ? Number(formData.get('anio')) : null,
        color: (formData.get('color') as string) || null,
        tonelaje_max: formData.get('tonelaje_max') ? Number(formData.get('tonelaje_max')) : null,
        tipo: formData.get('tipo') as string,
        numero_motor: (formData.get('numero_motor') as string) || null,
        numero_chasis: (formData.get('numero_chasis') as string) || null,
        fecha_venc_soat: (formData.get('fecha_venc_soat') as string) || null,
        fecha_venc_revision: (formData.get('fecha_venc_revision') as string) || null,
        fecha_venc_mtc: (formData.get('fecha_venc_mtc') as string) || null,
    }
    if (id) {
        await supabase.from('Vehiculo').update(payload).eq('id_vehiculo', Number(id))
    } else {
        await supabase.from('Vehiculo').insert(payload)
    }
    revalidatePath('/control/vehiculos')
}

export async function toggleVehiculoActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Vehiculo').update({ activo: !activo }).eq('id_vehiculo', id)
    revalidatePath('/control/vehiculos')
}

// ── RUTAS ─────────────────────────────────────────────────────────────

export async function getRutas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Ruta')
        .select('*, Vehiculo(placa, marca), Chofer:Empleado!Ruta_id_chofer_fkey(nombres, apellidos), Ayudante:Empleado!Ruta_id_ayudante_fkey(nombres, apellidos)')
        .order('fecha', { ascending: false })
        .limit(200)
    if (error) throw error
    return data ?? []
}

export async function upsertRuta(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_ruta')
    const payload = {
        id_vehiculo: formData.get('id_vehiculo') ? Number(formData.get('id_vehiculo')) : null,
        id_chofer: formData.get('id_chofer') ? Number(formData.get('id_chofer')) : null,
        id_ayudante: formData.get('id_ayudante') ? Number(formData.get('id_ayudante')) : null,
        codigo_ruta: (formData.get('codigo_ruta') as string) || null,
        fecha: formData.get('fecha') as string,
        hora_salida: (formData.get('hora_salida') as string) || null,
        hora_retorno: (formData.get('hora_retorno') as string) || null,
        km_inicial: formData.get('km_inicial') ? Number(formData.get('km_inicial')) : null,
        km_final: formData.get('km_final') ? Number(formData.get('km_final')) : null,
        estado: formData.get('estado') as string,
        observaciones: (formData.get('observaciones') as string) || null,
    }
    if (id) {
        await supabase.from('Ruta').update(payload).eq('id_ruta', Number(id))
    } else {
        await supabase.from('Ruta').insert(payload)
    }
    revalidatePath('/control/rutas')
}

export async function updateRutaEstado(id: number, estado: string) {
    const supabase = await createClient()
    await supabase.from('Ruta').update({ estado }).eq('id_ruta', id)
    revalidatePath('/control/rutas')
}

// ── SERVICIOS ───────────────────────────────────────────────────────

export async function getServicios() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Servicio')
        .select('*, Sede(nombre_comercial, Empresa(razon_social)), Ruta(codigo_ruta, Vehiculo(placa))')
        .order('fecha_ejecucion', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function upsertServicio(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_servicio')
    const payload = {
        id_sede: formData.get('id_sede') ? Number(formData.get('id_sede')) : null,
        id_ruta: formData.get('id_ruta') ? Number(formData.get('id_ruta')) : null,
        mes_servicio: (formData.get('mes_servicio') as string) || null,
        fecha_ejecucion: (formData.get('fecha_ejecucion') as string) || null,
        estado: formData.get('estado') as string,
        estado_pago: formData.get('estado_pago') as string,
        fecha_pago: (formData.get('fecha_pago') as string) || null,
        forma_pago: (formData.get('forma_pago') as string) || null,
        residuo: (formData.get('residuo') as string) || null,
        observaciones: (formData.get('observaciones') as string) || null,
    }
    if (id) {
        await supabase.from('Servicio').update(payload).eq('id_servicio', Number(id))
    } else {
        await supabase.from('Servicio').insert(payload)
    }
    revalidatePath('/control/servicios')
}

export async function updateServicioPago(id: number, estado_pago: string, fecha_pago: string | null, forma_pago: string | null) {
    const supabase = await createClient()
    await supabase.from('Servicio').update({ estado_pago, fecha_pago, forma_pago }).eq('id_servicio', id)
    revalidatePath('/control/servicios')
}

// ── GUÍAS ──────────────────────────────────────────────────────────

export async function getGuias() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Guia')
        .select('*, Servicio(fecha_ejecucion, mes_servicio, Sede(nombre_comercial, Empresa(razon_social)))')
        .order('fecha_emision', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function upsertGuia(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_guia')
    const payload = {
        id_servicio: Number(formData.get('id_servicio')),
        serie: (formData.get('serie') as string) || null,
        numero_guia: formData.get('numero_guia') as string,
        fecha_emision: (formData.get('fecha_emision') as string) || null,
        punto_partida: (formData.get('punto_partida') as string) || null,
        punto_llegada: (formData.get('punto_llegada') as string) || null,
        observaciones: (formData.get('observaciones') as string) || null,
    }
    if (id) {
        await supabase.from('Guia').update(payload).eq('id_guia', Number(id))
    } else {
        await supabase.from('Guia').insert(payload)
    }
    revalidatePath('/control/guias')
}

export async function deleteGuia(id: number) {
    const supabase = await createClient()
    await supabase.from('Guia').delete().eq('id_guia', id)
    revalidatePath('/control/guias')
}

// ── MANIFIESTOS ────────────────────────────────────────────────────

export async function getManifiestos() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Manifiesto')
        .select('*, Servicio(fecha_ejecucion, mes_servicio, Sede(nombre_comercial, Empresa(razon_social)))')
        .order('fecha_creacion', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function upsertManifiesto(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_manifiesto')
    const payload = {
        id_servicio: Number(formData.get('id_servicio')),
        numero_manifiesto: (formData.get('numero_manifiesto') as string) || null,
        tipo_residuo: (formData.get('tipo_residuo') as string) || null,
        codigo_residuo: (formData.get('codigo_residuo') as string) || null,
        descripcion_residuo: (formData.get('descripcion_residuo') as string) || null,
        peso_kg: formData.get('peso_kg') ? Number(formData.get('peso_kg')) : null,
        unidad_medida: (formData.get('unidad_medida') as string) || 'kg',
        cantidad_bultos: formData.get('cantidad_bultos') ? Number(formData.get('cantidad_bultos')) : null,
        nombre_responsable: (formData.get('nombre_responsable') as string) || null,
        cargo_responsable: (formData.get('cargo_responsable') as string) || null,
        dni_responsable: (formData.get('dni_responsable') as string) || null,
        observaciones: (formData.get('observaciones') as string) || null,
    }
    if (id) {
        await supabase.from('Manifiesto').update(payload).eq('id_manifiesto', Number(id))
    } else {
        await supabase.from('Manifiesto').insert(payload)
    }
    revalidatePath('/control/manifiestos')
}

export async function deleteManifiesto(id: number) {
    const supabase = await createClient()
    await supabase.from('Manifiesto').delete().eq('id_manifiesto', id)
    revalidatePath('/control/manifiestos')
}

// ── EGRESOS ────────────────────────────────────────────────────────

export async function getEgresos() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Egreso')
        .select('*, Ruta(codigo_ruta), Vehiculo(placa), Usuario(nombre_completo)')
        .order('fecha', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function upsertEgreso(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_egreso')
    const { data: { user } } = await supabase.auth.getUser()
    const payload = {
        categoria: formData.get('categoria') as string,
        subcategoria: formData.get('subcategoria') as string,
        descripcion: formData.get('descripcion') as string,
        monto: Number(formData.get('monto')),
        fecha: formData.get('fecha') as string,
        id_ruta: formData.get('id_ruta') ? Number(formData.get('id_ruta')) : null,
        id_vehiculo: formData.get('id_vehiculo') ? Number(formData.get('id_vehiculo')) : null,
        id_usuario: user?.id ?? null,
        comprobante: (formData.get('comprobante') as string) || null,
        observaciones: (formData.get('observaciones') as string) || null,
    }
    if (id) {
        await supabase.from('Egreso').update(payload).eq('id_egreso', Number(id))
    } else {
        await supabase.from('Egreso').insert(payload)
    }
    revalidatePath('/control/egresos')
}

export async function deleteEgreso(id: number) {
    const supabase = await createClient()
    await supabase.from('Egreso').delete().eq('id_egreso', id)
    revalidatePath('/control/egresos')
}

// ── FACTURAS ───────────────────────────────────────────────────────

export async function getFacturas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Factura')
        .select('*, Servicio(fecha_ejecucion, mes_servicio, estado_pago, Sede(nombre_comercial, Empresa(razon_social)))')
        .order('fecha_creacion', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function upsertFactura(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_factura')
    const payload = {
        id_servicio: Number(formData.get('id_servicio')),
        numero_factura: formData.get('numero_factura') as string,
    }
    if (id) {
        await supabase.from('Factura').update(payload).eq('id_factura', Number(id))
    } else {
        await supabase.from('Factura').insert(payload)
    }
    revalidatePath('/control/facturas')
}

export async function deleteFactura(id: number) {
    const supabase = await createClient()
    await supabase.from('Factura').delete().eq('id_factura', id)
    revalidatePath('/control/facturas')
}

// ── COBRANZA ───────────────────────────────────────────────────────

export async function getCobranzas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('GestionCobranza')
        .select('*, Servicio(fecha_ejecucion, mes_servicio, Sede(nombre_comercial, Empresa(razon_social))), Sede(nombre_comercial)')
        .order('fecha_gestion', { ascending: false })
        .limit(300)
    if (error) throw error
    return data ?? []
}

export async function createCobranza(formData: FormData) {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('GestionCobranza').insert({
        id_servicio: formData.get('id_servicio') ? Number(formData.get('id_servicio')) : null,
        id_sede: Number(formData.get('id_sede')),
        tipo_gestion: formData.get('tipo_gestion') as string,
        resultado: formData.get('resultado') as string,
        observaciones: (formData.get('observaciones') as string) || null,
        fecha_proxima_gestion: (formData.get('fecha_proxima_gestion') as string) || null,
        gestionado_por: user?.id ?? null,
    })
    revalidatePath('/control/cobranza')
}

// ── PLANTAS ────────────────────────────────────────────────────────

export async function getPlantas() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('Planta')
        .select('*')
        .order('razon_social')
    if (error) throw error
    return data ?? []
}

export async function upsertPlanta(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_planta')
    const payload = {
        razon_social: formData.get('razon_social') as string,
        ruc: formData.get('ruc') as string,
        nombre_comercial: (formData.get('nombre_comercial') as string) || null,
        direccion: formData.get('direccion') as string,
        distrito: (formData.get('distrito') as string) || null,
        tipo_tratamiento: (formData.get('tipo_tratamiento') as string) || null,
        codigo_eps: (formData.get('codigo_eps') as string) || null,
        telefono: (formData.get('telefono') as string) || null,
        contacto_nombre: (formData.get('contacto_nombre') as string) || null,
        contacto_email: (formData.get('contacto_email') as string) || null,
    }
    if (id) {
        await supabase.from('Planta').update(payload).eq('id_planta', Number(id))
    } else {
        await supabase.from('Planta').insert(payload)
    }
    revalidatePath('/control/plantas')
}

export async function togglePlantaActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('Planta').update({ activo: !activo }).eq('id_planta', id)
    revalidatePath('/control/plantas')
}

// ── PROSPECTOS / CRM ──────────────────────────────────────────────

export async function getProspectos() {
    const { createAdminClient } = await import('@/utils/supabase/admin')
    const admin = createAdminClient()
    const { data, error } = await admin
        .from('Prospecto')
        .select('*')
        .order('fecha_creacion', { ascending: false })
    if (error) throw error
    return data ?? []
}


export async function upsertProspecto(formData: FormData) {
    const supabase = await createClient()
    const id = formData.get('id_prospecto')
    const payload = {
        nombre_comercial: formData.get('nombre_comercial') as string,
        tipo_cliente: formData.get('tipo_cliente') as string,
        ruc: (formData.get('ruc') as string) || null,
        dni: (formData.get('dni') as string) || null,
        telefono: (formData.get('telefono') as string) || null,
        email: (formData.get('email') as string) || null,
        direccion: (formData.get('direccion') as string) || null,
        distrito: (formData.get('distrito') as string) || null,
        fuente: (formData.get('fuente') as string) || null,
        estado: formData.get('estado') as string,
        valor_potencial: formData.get('valor_potencial') ? Number(formData.get('valor_potencial')) : null,
        notas: (formData.get('notas') as string) || null,
        fecha_proximo_contacto: (formData.get('fecha_proximo_contacto') as string) || null,
    }
    if (id) {
        await supabase.from('Prospecto').update(payload).eq('id_prospecto', Number(id))
    } else {
        await supabase.from('Prospecto').insert(payload)
    }
    revalidatePath('/control/crm')
}

export async function updateProspectoEstado(id: number, estado: string) {
    const supabase = await createClient()
    await supabase.from('Prospecto').update({ estado }).eq('id_prospecto', id)
    revalidatePath('/control/crm')
}

// ── NEWSLETTER SUBSCRIBERS ────────────────────────────────────────────

export async function getSuscriptores() {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('NewsletterSubscriber')
        .select('*')
        .order('fecha_suscripcion', { ascending: false })
    if (error) throw error
    return data ?? []
}

export async function toggleSuscriptorActivo(id: number, activo: boolean) {
    const supabase = await createClient()
    await supabase.from('NewsletterSubscriber').update({ activo: !activo }).eq('id_subscriber', id)
    revalidatePath('/control/mailing')
}

// ── MAILING CON RESEND ─────────────────────────────────────────────────

export async function enviarCampanaMailing(formData: FormData) {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)

    const asunto = formData.get('asunto') as string
    const contenido = formData.get('contenido') as string
    const remitente = (formData.get('remitente') as string) || 'IO Group <noreply@io-group.com.pe>'

    // Get active subscribers
    const supabase = await createClient()
    const { data: suscriptores } = await supabase
        .from('NewsletterSubscriber')
        .select('email, nombre')
        .eq('activo', true)

    if (!suscriptores?.length) throw new Error('No hay suscriptores activos')

    // Send in batches of 50 (Resend batch limit)
    const emails = suscriptores.map(s => ({
        from: remitente,
        to: s.email,
        subject: asunto,
        html: contenido.replace('{{nombre}}', s.nombre ?? 'Cliente'),
    }))

    const batchSize = 50
    let sent = 0
    for (let i = 0; i < emails.length; i += batchSize) {
        const batch = emails.slice(i, i + batchSize)
        await resend.batch.send(batch)
        sent += batch.length
    }

    return { sent }
}
