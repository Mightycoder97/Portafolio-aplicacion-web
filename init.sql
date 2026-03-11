-- PostgreSQL / Supabase Migration script
-- Converted from MySQL `Squema.SQL`
-- Time: Mar 10, 2026

-- 1. Create native ENUM types (PostgreSQL style)
CREATE TYPE tipo_documento_enum AS ENUM ('DNI', 'Carnet de Extranjeria', 'RUC', 'Otro');
CREATE TYPE categoria_egreso_enum AS ENUM ('operativo', 'fijo', 'nomina', 'administrativo', 'extraordinario');
CREATE TYPE tipo_contrato_enum AS ENUM ('indefinido', 'plazo_fijo', 'por_obra', 'practicas');
CREATE TYPE frecuencia_servicio_enum AS ENUM ('diario', 'semanal', 'quincenal', 'mensual', 'bimestral', 'trimestral', 'eventual');
CREATE TYPE tipo_tarifa_enum AS ENUM ('por_servicio', 'por_kg', 'mensual_fijo');
CREATE TYPE tipo_cliente_enum AS ENUM ('persona', 'empresa');
CREATE TYPE estado_prospecto_enum AS ENUM ('nuevo', 'contactado', 'interesado', 'propuesta', 'negociacion', 'ganado', 'perdido');
CREATE TYPE tipo_vehiculo_enum AS ENUM ('camion', 'furgoneta', 'camioneta', 'otro');
CREATE TYPE estado_ruta_enum AS ENUM ('programada', 'en_curso', 'completada', 'cancelada');
CREATE TYPE estado_servicio_enum AS ENUM ('programado', 'en_curso', 'completado', 'cancelado');
CREATE TYPE estado_pago_enum AS ENUM ('pendiente', 'pagado');
CREATE TYPE residuo_enum AS ENUM ('BIOCONTAMINADO', 'ESPECIAL', 'ANIMAL CONTAMINADO', 'MERMA Y/O DESMEDRO');
CREATE TYPE rol_servicio_enum AS ENUM ('conductor', 'ayudante', 'supervisor');
CREATE TYPE rol_usuario_enum AS ENUM ('admin', 'editor', 'viewer', 'vendedor');
CREATE TYPE tipo_gestion_enum AS ENUM ('whatsapp', 'llamada', 'visita');
CREATE TYPE resultado_gestion_enum AS ENUM ('contactado', 'no_contesta', 'promesa_pago', 'pagado', 'rechazado');
CREATE TYPE log_accion_enum AS ENUM ('INSERT', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT');


-- 2. Create Tables

-- Usuario references auth.users directly (Supabase Auth is the source of truth)
CREATE TABLE "Usuario" (
  "id_usuario"          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  "nombre_completo"     VARCHAR(100) NOT NULL DEFAULT 'Sin Nombre',
  "rol"                 rol_usuario_enum NOT NULL DEFAULT 'viewer',
  "activo"              BOOLEAN NOT NULL DEFAULT true,
  "ultimo_acceso"       TIMESTAMP DEFAULT NULL,
  "fecha_creacion"      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion"  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "AuditLog" (
  "id_log" SERIAL PRIMARY KEY,
  "id_usuario" UUID REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL,
  "tabla_afectada" VARCHAR(50) NOT NULL,
  "id_registro" INTEGER DEFAULT NULL,
  "accion" log_accion_enum NOT NULL,
  "datos_anteriores" JSONB DEFAULT NULL,
  "datos_nuevos" JSONB DEFAULT NULL,
  "ip_address" VARCHAR(45) DEFAULT NULL,
  "fecha_hora" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "CalendarioRecojo" (
  "id" SERIAL PRIMARY KEY,
  "mes" INTEGER NOT NULL,
  "anio" INTEGER NOT NULL,
  "dias_json" JSONB DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE("mes", "anio")
);

CREATE TABLE "Cliente" (
  "id_cliente" SERIAL PRIMARY KEY,
  "nombre" VARCHAR(100) NOT NULL,
  "tipo_documento" tipo_documento_enum DEFAULT 'DNI',
  "dni" VARCHAR(15) DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Empleado" (
  "id_empleado" SERIAL PRIMARY KEY,
  "dni" VARCHAR(8) NOT NULL UNIQUE,
  "nombres" VARCHAR(100) NOT NULL,
  "apellidos" VARCHAR(100) NOT NULL,
  "telefono" VARCHAR(20) DEFAULT NULL,
  "email" VARCHAR(100) DEFAULT NULL,
  "direccion" VARCHAR(255) DEFAULT NULL,
  "fecha_nacimiento" DATE DEFAULT NULL,
  "licencia_conducir" VARCHAR(20) DEFAULT NULL,
  "categoria_licencia" VARCHAR(10) DEFAULT NULL,
  "fecha_venc_licencia" DATE DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ContratoLaboral" (
  "id_contrato_laboral" SERIAL PRIMARY KEY,
  "id_empleado" INTEGER REFERENCES "Empleado"("id_empleado") ON DELETE RESTRICT,
  "cargo" VARCHAR(100) NOT NULL,
  "fecha_inicio" DATE NOT NULL,
  "fecha_fin" DATE DEFAULT NULL,
  "sueldo" NUMERIC(10,2) DEFAULT NULL,
  "tipo_contrato" tipo_contrato_enum DEFAULT 'indefinido',
  "doc_escaneado" VARCHAR(500) DEFAULT NULL, -- URL de Supabase Storage
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Empresa" (
  "id_empresa" SERIAL PRIMARY KEY,
  "id_cliente" INTEGER REFERENCES "Cliente"("id_cliente") ON DELETE RESTRICT,
  "razon_social" VARCHAR(200) NOT NULL,
  "rubro" VARCHAR(100) DEFAULT NULL,
  "ruc" VARCHAR(11) NOT NULL UNIQUE,
  "direccion_fiscal" VARCHAR(255) DEFAULT NULL,
  "distrito" VARCHAR(100) DEFAULT NULL,
  "provincia" VARCHAR(100) DEFAULT NULL,
  "departamento" VARCHAR(100) DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Sede" (
  "id_sede" SERIAL PRIMARY KEY,
  "id_empresa" INTEGER REFERENCES "Empresa"("id_empresa") ON DELETE CASCADE,
  "nombre_comercial" VARCHAR(200) NOT NULL,
  "direccion" VARCHAR(255) NOT NULL,
  "distrito" VARCHAR(100) DEFAULT NULL,
  "provincia" VARCHAR(100) DEFAULT NULL,
  "departamento" VARCHAR(100) DEFAULT NULL,
  "referencia" TEXT DEFAULT NULL,
  "coordenadas_gps" VARCHAR(50) DEFAULT NULL,
  "contacto_nombre" VARCHAR(100) DEFAULT NULL,
  "contacto_telefono" VARCHAR(20) DEFAULT NULL,
  "contacto_telefono_2" VARCHAR(20) DEFAULT NULL,
  "contacto_email" VARCHAR(100) DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ContratoServicio" (
  "id_contrato" SERIAL PRIMARY KEY,
  "id_sede" INTEGER REFERENCES "Sede"("id_sede") ON DELETE RESTRICT,
  "fecha_inicio" DATE NOT NULL,
  "fecha_fin" DATE DEFAULT NULL,
  "frecuencia" frecuencia_servicio_enum NOT NULL,
  "peso_limite_kg" NUMERIC(10,2) DEFAULT NULL,
  "tarifa_adicional_kg" NUMERIC(10,2) DEFAULT NULL,
  "tarifa" NUMERIC(10,2) NOT NULL,
  "tipo_tarifa" tipo_tarifa_enum DEFAULT 'por_servicio',
  "doc_escaneado" VARCHAR(500) DEFAULT NULL,
  "comprobante_pago" VARCHAR(500) DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Vehiculo" (
  "id_vehiculo" SERIAL PRIMARY KEY,
  "placa" VARCHAR(10) NOT NULL UNIQUE,
  "marca" VARCHAR(50) DEFAULT NULL,
  "modelo" VARCHAR(50) DEFAULT NULL,
  "anio" INTEGER DEFAULT NULL,
  "color" VARCHAR(30) DEFAULT NULL,
  "tonelaje_max" NUMERIC(6,2) DEFAULT NULL,
  "tipo" tipo_vehiculo_enum DEFAULT 'camion',
  "numero_motor" VARCHAR(50) DEFAULT NULL,
  "numero_chasis" VARCHAR(50) DEFAULT NULL,
  "fecha_venc_soat" DATE DEFAULT NULL,
  "fecha_venc_revision" DATE DEFAULT NULL,
  "fecha_venc_mtc" DATE DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Ruta" (
  "id_ruta" SERIAL PRIMARY KEY,
  "id_vehiculo" INTEGER REFERENCES "Vehiculo"("id_vehiculo") ON DELETE RESTRICT,
  "id_chofer" INTEGER REFERENCES "Empleado"("id_empleado") ON DELETE SET NULL,
  "id_ayudante" INTEGER REFERENCES "Empleado"("id_empleado") ON DELETE SET NULL,
  "codigo_ruta" VARCHAR(50) DEFAULT NULL,
  "fecha" DATE NOT NULL,
  "hora_salida" TIME DEFAULT NULL,
  "hora_retorno" TIME DEFAULT NULL,
  "km_inicial" INTEGER DEFAULT NULL,
  "km_final" INTEGER DEFAULT NULL,
  "estado" estado_ruta_enum DEFAULT 'programada',
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "EgresoSubcategoria" (
  "id_subcategoria" SERIAL PRIMARY KEY,
  "categoria" categoria_egreso_enum NOT NULL,
  "nombre" VARCHAR(50) NOT NULL,
  "descripcion" VARCHAR(100) DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  UNIQUE("categoria", "nombre")
);

CREATE TABLE "Egreso" (
  "id_egreso" SERIAL PRIMARY KEY,
  "categoria" categoria_egreso_enum NOT NULL,
  "subcategoria" VARCHAR(50) NOT NULL,
  "descripcion" VARCHAR(255) NOT NULL,
  "monto" NUMERIC(10,2) NOT NULL,
  "fecha" DATE NOT NULL,
  "id_ruta" INTEGER REFERENCES "Ruta"("id_ruta") ON DELETE SET NULL,
  "id_vehiculo" INTEGER REFERENCES "Vehiculo"("id_vehiculo") ON DELETE SET NULL,
  "id_usuario" UUID REFERENCES "Usuario"("id_usuario") ON DELETE RESTRICT,
  "comprobante" VARCHAR(100) DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Planta" (
  "id_planta" SERIAL PRIMARY KEY,
  "razon_social" VARCHAR(200) NOT NULL,
  "ruc" VARCHAR(11) NOT NULL UNIQUE,
  "nombre_comercial" VARCHAR(200) DEFAULT NULL,
  "direccion" VARCHAR(255) NOT NULL,
  "distrito" VARCHAR(100) DEFAULT NULL,
  "provincia" VARCHAR(100) DEFAULT NULL,
  "departamento" VARCHAR(100) DEFAULT NULL,
  "tipo_tratamiento" VARCHAR(100) DEFAULT NULL,
  "codigo_eps" VARCHAR(50) DEFAULT NULL,
  "telefono" VARCHAR(20) DEFAULT NULL,
  "contacto_nombre" VARCHAR(100) DEFAULT NULL,
  "contacto_email" VARCHAR(100) DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Servicio" (
  "id_servicio" SERIAL PRIMARY KEY,
  "id_sede" INTEGER REFERENCES "Sede"("id_sede") ON DELETE RESTRICT,
  "id_ruta" INTEGER REFERENCES "Ruta"("id_ruta") ON DELETE SET NULL,
  "id_planta" INTEGER REFERENCES "Planta"("id_planta") ON DELETE SET NULL,
  "id_contrato" INTEGER REFERENCES "ContratoServicio"("id_contrato") ON DELETE SET NULL,
  "mes_servicio" VARCHAR(50) DEFAULT NULL,
  "fecha_ejecucion" DATE DEFAULT NULL,
  "estado" estado_servicio_enum DEFAULT 'completado',
  "estado_pago" estado_pago_enum DEFAULT 'pendiente',
  "fecha_pago" DATE DEFAULT NULL,
  "forma_pago" VARCHAR(50) DEFAULT NULL,
  "residuo" residuo_enum DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ServicioEmpleado" (
  "id_servicio_empleado" SERIAL PRIMARY KEY,
  "id_servicio" INTEGER REFERENCES "Servicio"("id_servicio") ON DELETE CASCADE,
  "id_empleado" INTEGER REFERENCES "Empleado"("id_empleado") ON DELETE CASCADE,
  "rol" rol_servicio_enum DEFAULT 'ayudante',
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE("id_servicio", "id_empleado")
);

CREATE TABLE "Factura" (
  "id_factura" SERIAL PRIMARY KEY,
  "id_servicio" INTEGER REFERENCES "Servicio"("id_servicio") ON DELETE CASCADE,
  "numero_factura" VARCHAR(50) NOT NULL,
  "doc_escaneado" VARCHAR(500) DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "GestionCobranza" (
  "id" SERIAL PRIMARY KEY,
  "id_servicio" INTEGER REFERENCES "Servicio"("id_servicio") ON DELETE CASCADE,
  "id_sede" INTEGER REFERENCES "Sede"("id_sede") ON DELETE CASCADE,
  "tipo_gestion" tipo_gestion_enum NOT NULL,
  "resultado" resultado_gestion_enum NOT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_proxima_gestion" DATE DEFAULT NULL,
  "gestionado_por" UUID REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL,
  "fecha_gestion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Guia" (
  "id_guia" SERIAL PRIMARY KEY,
  "id_servicio" INTEGER REFERENCES "Servicio"("id_servicio") ON DELETE CASCADE,
  "serie" VARCHAR(10) DEFAULT NULL,
  "numero_guia" VARCHAR(20) NOT NULL,
  "fecha_emision" DATE DEFAULT NULL,
  "punto_partida" VARCHAR(255) DEFAULT NULL,
  "punto_llegada" VARCHAR(255) DEFAULT NULL,
  "doc_escaneado" VARCHAR(500) DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "Manifiesto" (
  "id_manifiesto" SERIAL PRIMARY KEY,
  "id_servicio" INTEGER REFERENCES "Servicio"("id_servicio") ON DELETE CASCADE,
  "numero_manifiesto" VARCHAR(50) DEFAULT NULL,
  "tipo_residuo" VARCHAR(100) DEFAULT NULL,
  "codigo_residuo" VARCHAR(20) DEFAULT NULL,
  "descripcion_residuo" TEXT DEFAULT NULL,
  "peso_kg" NUMERIC(10,2) DEFAULT NULL,
  "unidad_medida" VARCHAR(20) DEFAULT 'kg',
  "cantidad_bultos" INTEGER DEFAULT NULL,
  "nombre_responsable" VARCHAR(100) DEFAULT NULL,
  "cargo_responsable" VARCHAR(100) DEFAULT NULL,
  "dni_responsable" VARCHAR(15) DEFAULT NULL,
  "doc_escaneado" VARCHAR(500) DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ProcesoAlta" (
  "id_proceso" SERIAL PRIMARY KEY,
  "datos_json" JSONB NOT NULL,
  "etapa_actual" INTEGER DEFAULT 1,
  "id_usuario_creador" UUID REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL,
  "id_usuario_modificador" UUID REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL,
  "doc_generado" VARCHAR(500) DEFAULT NULL,
  "doc_firmado" VARCHAR(500) DEFAULT NULL,
  "comprobante_pago" VARCHAR(500) DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "FirmaDigital" (
  "id_firma" SERIAL PRIMARY KEY,
  "id_proceso" INTEGER REFERENCES "ProcesoAlta"("id_proceso") ON DELETE CASCADE,
  "token" VARCHAR(64) NOT NULL UNIQUE,
  "firmado" BOOLEAN DEFAULT false,
  "firma_imagen" VARCHAR(500) DEFAULT NULL,
  "ip_firmante" VARCHAR(45) DEFAULT NULL,
  "user_agent" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_firma" TIMESTAMP DEFAULT NULL
);

CREATE TABLE "IngresoNuevoCliente" (
  "id" SERIAL PRIMARY KEY,
  "id_contrato" INTEGER REFERENCES "ContratoServicio"("id_contrato") ON DELETE CASCADE,
  "id_sede" INTEGER REFERENCES "Sede"("id_sede") ON DELETE CASCADE,
  "meses_pagados" INTEGER NOT NULL,
  "monto_total" NUMERIC(10,2) NOT NULL,
  "fecha_pago" DATE NOT NULL,
  "metodo_pago" VARCHAR(50) DEFAULT NULL,
  "observaciones" TEXT DEFAULT NULL,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "NewsletterSubscriber" (
  "id_subscriber" SERIAL PRIMARY KEY,
  "email" VARCHAR(255) NOT NULL UNIQUE,
  "nombre" VARCHAR(100) DEFAULT NULL,
  "codigo_descuento" VARCHAR(50) NOT NULL,
  "descuento_usado" BOOLEAN DEFAULT false,
  "activo" BOOLEAN DEFAULT true,
  "ip_address" VARCHAR(45) DEFAULT NULL,
  "user_agent" TEXT DEFAULT NULL,
  "pagina_origen" VARCHAR(255) DEFAULT NULL,
  "fecha_suscripcion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_uso_descuento" TIMESTAMP DEFAULT NULL
);

CREATE TABLE "Prospecto" (
  "id_prospecto" SERIAL PRIMARY KEY,
  "nombre_comercial" VARCHAR(200) NOT NULL,
  "tipo_cliente" tipo_cliente_enum DEFAULT 'persona',
  "ruc" VARCHAR(11) DEFAULT NULL,
  "dni" VARCHAR(15) DEFAULT NULL,
  "telefono" VARCHAR(20) DEFAULT NULL,
  "email" VARCHAR(100) DEFAULT NULL,
  "direccion" VARCHAR(255) DEFAULT NULL,
  "distrito" VARCHAR(100) DEFAULT NULL,
  "fuente" VARCHAR(50) DEFAULT NULL,
  "estado" estado_prospecto_enum DEFAULT 'nuevo',
  "valor_potencial" NUMERIC(10,2) DEFAULT NULL,
  "notas" TEXT DEFAULT NULL,
  "id_usuario_asignado" UUID REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL,
  "fecha_proximo_contacto" DATE DEFAULT NULL,
  "activo" BOOLEAN DEFAULT true,
  "fecha_creacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- 3. Update Function for Modified At columns (PostgreSQL Trigger alternative for current_timestamp ON UPDATE)
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
    NEW.fecha_modificacion = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger applications for updated_at
CREATE TRIGGER update_usuario_modtime BEFORE UPDATE ON "Usuario" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_calendariorecojo_modtime BEFORE UPDATE ON "CalendarioRecojo" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_cliente_modtime BEFORE UPDATE ON "Cliente" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_empleado_modtime BEFORE UPDATE ON "Empleado" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_contratolaboral_modtime BEFORE UPDATE ON "ContratoLaboral" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_empresa_modtime BEFORE UPDATE ON "Empresa" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_sede_modtime BEFORE UPDATE ON "Sede" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_contratoservicio_modtime BEFORE UPDATE ON "ContratoServicio" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_vehiculo_modtime BEFORE UPDATE ON "Vehiculo" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_ruta_modtime BEFORE UPDATE ON "Ruta" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_egreso_modtime BEFORE UPDATE ON "Egreso" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_planta_modtime BEFORE UPDATE ON "Planta" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_servicio_modtime BEFORE UPDATE ON "Servicio" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_guia_modtime BEFORE UPDATE ON "Guia" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_manifiesto_modtime BEFORE UPDATE ON "Manifiesto" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_procesoalta_modtime BEFORE UPDATE ON "ProcesoAlta" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();
CREATE TRIGGER update_prospecto_modtime BEFORE UPDATE ON "Prospecto" FOR EACH ROW EXECUTE PROCEDURE set_updated_at();

-- Trigger: auto-create Usuario profile when a Supabase Auth user is created
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public."Usuario" ("id_usuario", "nombre_completo", "rol", "activo")
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'nombre_completo', split_part(NEW.email, '@', 1)),
    COALESCE((NEW.raw_user_meta_data->>'rol')::rol_usuario_enum, 'viewer'),
    true
  )
  ON CONFLICT ("id_usuario") DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Row Level Security
ALTER TABLE "Usuario" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "usuario_select_own" ON "Usuario"
  FOR SELECT USING (
    auth.uid() = "id_usuario"
    OR EXISTS (SELECT 1 FROM "Usuario" u WHERE u."id_usuario" = auth.uid() AND u."rol" = 'admin')
  );

CREATE POLICY "usuario_update_own" ON "Usuario"
  FOR UPDATE USING (auth.uid() = "id_usuario");

CREATE POLICY "usuario_insert_trigger" ON "Usuario"
  FOR INSERT WITH CHECK (true);


-- 4. Reconstruct VIEWS in PostgreSQL Native Syntax
CREATE OR REPLACE VIEW vw_DocumentosPorVencer AS
SELECT 
  'Vehiculo' AS tipo_documento,
  "Vehiculo".placa || ' - SOAT' AS documento,
  'Vehículo ' || "Vehiculo".placa || ' - ' || "Vehiculo".marca || ' ' || "Vehiculo".modelo AS descripcion,
  "Vehiculo".fecha_venc_soat AS fecha_vencimiento,
  ("Vehiculo".fecha_venc_soat - CURRENT_DATE) AS dias_restantes,
  CASE 
    WHEN "Vehiculo".fecha_venc_soat < CURRENT_DATE THEN 'VENCIDO' 
    WHEN ("Vehiculo".fecha_venc_soat - CURRENT_DATE) <= 7 THEN 'CRITICO' 
    WHEN ("Vehiculo".fecha_venc_soat - CURRENT_DATE) <= 30 THEN 'ADVERTENCIA' 
    ELSE 'OK' 
  END AS estado 
FROM "Vehiculo" 
WHERE "Vehiculo".activo = true AND "Vehiculo".fecha_venc_soat IS NOT NULL

UNION ALL

SELECT 
  'Vehiculo' AS tipo_documento,
  "Vehiculo".placa || ' - Revisión Técnica' AS documento,
  'Vehículo ' || "Vehiculo".placa || ' - ' || "Vehiculo".marca || ' ' || "Vehiculo".modelo AS descripcion,
  "Vehiculo".fecha_venc_revision AS fecha_vencimiento,
  ("Vehiculo".fecha_venc_revision - CURRENT_DATE) AS dias_restantes,
  CASE 
    WHEN "Vehiculo".fecha_venc_revision < CURRENT_DATE THEN 'VENCIDO' 
    WHEN ("Vehiculo".fecha_venc_revision - CURRENT_DATE) <= 7 THEN 'CRITICO' 
    WHEN ("Vehiculo".fecha_venc_revision - CURRENT_DATE) <= 30 THEN 'ADVERTENCIA' 
    ELSE 'OK' 
  END AS estado 
FROM "Vehiculo" 
WHERE "Vehiculo".activo = true AND "Vehiculo".fecha_venc_revision IS NOT NULL 

UNION ALL 

SELECT 
  'ContratoServicio' AS tipo_documento,
  'Contrato #' || "ContratoServicio".id_contrato AS documento,
  (SELECT "Sede".nombre_comercial FROM "Sede" WHERE "Sede".id_sede = "ContratoServicio".id_sede) AS descripcion,
  "ContratoServicio".fecha_fin AS fecha_vencimiento,
  ("ContratoServicio".fecha_fin - CURRENT_DATE) AS dias_restantes,
  CASE 
    WHEN "ContratoServicio".fecha_fin < CURRENT_DATE THEN 'VENCIDO' 
    WHEN ("ContratoServicio".fecha_fin - CURRENT_DATE) <= 15 THEN 'CRITICO' 
    WHEN ("ContratoServicio".fecha_fin - CURRENT_DATE) <= 30 THEN 'ADVERTENCIA' 
    ELSE 'OK' 
  END AS estado 
FROM "ContratoServicio" 
WHERE "ContratoServicio".activo = true AND "ContratoServicio".fecha_fin IS NOT NULL 

UNION ALL 

SELECT 
  'Empleado' AS tipo_documento,
  "Empleado".nombres || ' ' || "Empleado".apellidos || ' - Licencia' AS documento,
  'Licencia ' || "Empleado".categoria_licencia || ': ' || "Empleado".licencia_conducir AS descripcion,
  "Empleado".fecha_venc_licencia AS fecha_vencimiento,
  ("Empleado".fecha_venc_licencia - CURRENT_DATE) AS dias_restantes,
  CASE 
    WHEN "Empleado".fecha_venc_licencia < CURRENT_DATE THEN 'VENCIDO' 
    WHEN ("Empleado".fecha_venc_licencia - CURRENT_DATE) <= 15 THEN 'CRITICO' 
    WHEN ("Empleado".fecha_venc_licencia - CURRENT_DATE) <= 30 THEN 'ADVERTENCIA' 
    ELSE 'OK' 
  END AS estado 
FROM "Empleado" 
WHERE "Empleado".activo = true AND "Empleado".fecha_venc_licencia IS NOT NULL 

UNION ALL 

SELECT 
  'ContratoLaboral' AS tipo_documento,
  'Contrato Laboral #' || "ContratoLaboral".id_contrato_laboral AS documento,
  (SELECT "Empleado".nombres || ' ' || "Empleado".apellidos FROM "Empleado" WHERE "Empleado".id_empleado = "ContratoLaboral".id_empleado) AS descripcion,
  "ContratoLaboral".fecha_fin AS fecha_vencimiento,
  ("ContratoLaboral".fecha_fin - CURRENT_DATE) AS dias_restantes,
  CASE 
    WHEN "ContratoLaboral".fecha_fin < CURRENT_DATE THEN 'VENCIDO' 
    WHEN ("ContratoLaboral".fecha_fin - CURRENT_DATE) <= 15 THEN 'CRITICO' 
    WHEN ("ContratoLaboral".fecha_fin - CURRENT_DATE) <= 30 THEN 'ADVERTENCIA' 
    ELSE 'OK' 
  END AS estado 
FROM "ContratoLaboral" 
WHERE "ContratoLaboral".activo = true AND "ContratoLaboral".fecha_fin IS NOT NULL;


CREATE OR REPLACE VIEW vw_ServiciosCompleto AS 
SELECT 
  s.id_servicio, 
  s.mes_servicio, 
  s.fecha_ejecucion, 
  s.estado, 
  se.nombre_comercial AS sede_nombre, 
  se.direccion AS sede_direccion, 
  e.razon_social AS empresa_razon_social, 
  e.ruc AS empresa_ruc, 
  c.nombre AS cliente_nombre, 
  p.nombre_comercial AS planta_nombre, 
  r.codigo_ruta, 
  v.placa AS vehiculo_placa, 
  m.peso_kg, 
  m.tipo_residuo, 
  f.numero_factura, 
  s.estado_pago, 
  s.residuo, 
  s.observaciones 
FROM "Servicio" s 
JOIN "Sede" se ON s.id_sede = se.id_sede 
JOIN "Empresa" e ON se.id_empresa = e.id_empresa 
JOIN "Cliente" c ON e.id_cliente = c.id_cliente 
JOIN "Planta" p ON s.id_planta = p.id_planta 
LEFT JOIN "Ruta" r ON s.id_ruta = r.id_ruta 
LEFT JOIN "Vehiculo" v ON r.id_vehiculo = v.id_vehiculo 
LEFT JOIN "Manifiesto" m ON s.id_servicio = m.id_servicio 
LEFT JOIN "Factura" f ON s.id_servicio = f.id_servicio;
