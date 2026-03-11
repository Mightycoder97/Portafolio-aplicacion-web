import re

def convert_mysql_to_postgres(input_file):
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Eliminar pragmas y comentarios
    content = re.sub(r'/\*!.*?\*/;', '', content, flags=re.DOTALL)
    content = re.sub(r'-- .*', '', content)
    content = re.sub(r'(?m)^SET .*?;.*', '', content)
    content = re.sub(r'(?m)^START TRANSACTION;.*', '', content)
    content = re.sub(r'(?m)^COMMIT;.*', '', content)
    content = re.sub(r'(?m)^LOCK TABLES .*?;.*', '', content)
    content = re.sub(r'(?m)^UNLOCK TABLES;.*', '', content)
    content = re.sub(r'(?m)^CREATE ALGORITHM=.*', '', content)
    content = re.sub(r'(?m)^DROP TABLE IF EXISTS "vw_.*', '', content)

    # 2. Reemplazar backticks (`) por comillas dobles (")
    content = content.replace('`', '"')

    # 3. Solucionar escapes
    content = content.replace("\\'", "''")
    content = content.replace('\\"', '"')
    content = content.replace("\\\\", "\\")
    
    # 3.5. Fechas Cero de MySQL -> '1970-01-01'
    content = content.replace("'0000-00-00 00:00:00'", "'1970-01-01 00:00:00'")
    content = content.replace("'0000-00-00'", "'1970-01-01'")

    header_schema = """
-- -1. TRUNCATE preventivo: Vaciamos todas las tablas por si el script falló
DO $$ DECLARE
    r RECORD;
BEGIN
    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') LOOP
        EXECUTE 'TRUNCATE TABLE public.' || quote_ident(r.tablename) || ' CASCADE';
    END LOOP;
END $$;

-- -0.5 Agregar soporte para strings vacíos heredados de MySQL en TODOS los ENUMs
ALTER TYPE tipo_documento_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE categoria_egreso_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE tipo_contrato_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE frecuencia_servicio_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE tipo_tarifa_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE tipo_cliente_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE estado_prospecto_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE tipo_vehiculo_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE estado_ruta_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE estado_servicio_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE estado_pago_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE residuo_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE rol_servicio_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE rol_usuario_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE tipo_gestion_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE resultado_gestion_enum ADD VALUE IF NOT EXISTS '';
ALTER TYPE log_accion_enum ADD VALUE IF NOT EXISTS '';

-- 0. Reversión temporal de Usuario a INTEGER para compatibilidad
ALTER TABLE "AuditLog" DROP CONSTRAINT IF EXISTS "AuditLog_id_usuario_fkey";
ALTER TABLE "Egreso" DROP CONSTRAINT IF EXISTS "Egreso_id_usuario_fkey";
ALTER TABLE "GestionCobranza" DROP CONSTRAINT IF EXISTS "GestionCobranza_gestionado_por_fkey";
ALTER TABLE "ProcesoAlta" DROP CONSTRAINT IF EXISTS "ProcesoAlta_id_usuario_creador_fkey";
ALTER TABLE "ProcesoAlta" DROP CONSTRAINT IF EXISTS "ProcesoAlta_id_usuario_modificador_fkey";
ALTER TABLE "Prospecto" DROP CONSTRAINT IF EXISTS "Prospecto_id_usuario_asignado_fkey";
ALTER TABLE "UsuarioPermiso" DROP CONSTRAINT IF EXISTS "UsuarioPermiso_id_usuario_fkey";

ALTER TABLE "Usuario" DROP CONSTRAINT IF EXISTS "Usuario_pkey";
ALTER TABLE "Usuario" DROP COLUMN IF EXISTS "id_usuario";
ALTER TABLE "Usuario" ADD COLUMN "id_usuario" SERIAL PRIMARY KEY;

ALTER TABLE "AuditLog" DROP COLUMN IF EXISTS "id_usuario";
ALTER TABLE "AuditLog" ADD COLUMN "id_usuario" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL;

ALTER TABLE "Egreso" DROP COLUMN IF EXISTS "id_usuario";
ALTER TABLE "Egreso" ADD COLUMN "id_usuario" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE RESTRICT;

ALTER TABLE "GestionCobranza" DROP COLUMN IF EXISTS "gestionado_por";
ALTER TABLE "GestionCobranza" ADD COLUMN "gestionado_por" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL;

ALTER TABLE "ProcesoAlta" DROP COLUMN IF EXISTS "id_usuario_creador";
ALTER TABLE "ProcesoAlta" ADD COLUMN "id_usuario_creador" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL;

ALTER TABLE "ProcesoAlta" DROP COLUMN IF EXISTS "id_usuario_modificador";
ALTER TABLE "ProcesoAlta" ADD COLUMN "id_usuario_modificador" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL;

ALTER TABLE "Prospecto" DROP COLUMN IF EXISTS "id_usuario_asignado";
ALTER TABLE "Prospecto" ADD COLUMN "id_usuario_asignado" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL;

ALTER TABLE "UsuarioPermiso" DROP COLUMN IF EXISTS "id_usuario";
ALTER TABLE "UsuarioPermiso" ADD COLUMN "id_usuario" INTEGER REFERENCES "Usuario"("id_usuario") ON DELETE CASCADE;

ALTER TABLE "Usuario" ADD COLUMN IF NOT EXISTS "username" VARCHAR(255);
ALTER TABLE "Usuario" ADD COLUMN IF NOT EXISTS "password_hash" VARCHAR(255);

-- 0.2 Eliminar Vistas Temporalmente porque bloquean el Alter Column Boolean
DROP VIEW IF EXISTS vw_DocumentosPorVencer CASCADE;
DROP VIEW IF EXISTS vw_ServiciosCompleto CASCADE;
"""

    booleans = [
        ("Usuario", "activo", "true"),
        ("Cliente", "activo", "true"),
        ("Empleado", "activo", "true"),
        ("ContratoLaboral", "activo", "true"),
        ("Empresa", "activo", "true"),
        ("Sede", "activo", "true"),
        ("ContratoServicio", "activo", "true"),
        ("Vehiculo", "activo", "true"),
        ("EgresoSubcategoria", "activo", "true"),
        ("Planta", "activo", "true"),
        ("FirmaDigital", "firmado", "false"),
        ("NewsletterSubscriber", "descuento_usado", "false"),
        ("NewsletterSubscriber", "activo", "true"),
        ("Prospecto", "activo", "true"),
        ("UsuarioPermiso", "puede_ver", "true"),
        ("UsuarioPermiso", "puede_editar", "false"),
    ]

    for table, col, default in booleans:
        header_schema += f'ALTER TABLE "{table}" ALTER COLUMN "{col}" DROP DEFAULT;\n'
        header_schema += f'ALTER TABLE "{table}" ALTER COLUMN "{col}" TYPE INTEGER USING (CASE WHEN "{col}" THEN 1 ELSE 0 END);\n'

    footer_schema = """
ALTER TABLE "Usuario" DROP COLUMN IF EXISTS "username";
ALTER TABLE "Usuario" DROP COLUMN IF EXISTS "password_hash";
"""

    for table, col, default in booleans:
        footer_schema += f'ALTER TABLE "{table}" ALTER COLUMN "{col}" TYPE BOOLEAN USING ("{col}" != 0);\n'
        footer_schema += f'ALTER TABLE "{table}" ALTER COLUMN "{col}" SET DEFAULT {default};\n'

    footer_schema += """
DO $$
DECLARE row record;
BEGIN
    FOR row IN SELECT table_name, column_name FROM information_schema.columns WHERE table_schema = 'public' AND column_default LIKE 'nextval(%'
    LOOP
        EXECUTE format('SELECT setval(pg_get_serial_sequence(%L, %L), coalesce(max(%I), 0) + 1, false) FROM %I', quote_ident(row.table_name), quote_ident(row.column_name), row.column_name, row.table_name);
    END LOOP;
END;
$$;


-- Recrear VIEWS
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
"""

    lines = [line for line in content.splitlines() if line.strip() != ""]
    
    chunks = []
    current_chunk = []
    
    for line in lines:
        current_chunk.append(line)
        if len(current_chunk) >= 3000 and line.strip().endswith(';'):
            chunks.append(current_chunk)
            current_chunk = []
            
    if current_chunk:
        chunks.append(current_chunk)

    for idx, chunk in enumerate(chunks, 1):
        filename = f"data_import_part{idx}.sql"
        chunk_str = "\n".join(chunk)
        
        # Agregamos protección global "ON CONFLICT DO NOTHING" antes del punto y coma final
        # de cada statement de insert para que no salten errores de duplicidad si una parte falla por timeout y se reintenta.
        chunk_str = re.sub(r'\);\s*$', ') ON CONFLICT DO NOTHING;', chunk_str, flags=re.MULTILINE)
        
        with open(filename, 'w', encoding='utf-8') as f:
            if idx == 1:
                f.write(header_schema + "\n")
            
            f.write("SET session_replication_role = 'replica';\n\n")
            f.write(chunk_str)
            f.write("\n\nSET session_replication_role = 'origin';\n")

            if idx == len(chunks):
                f.write(footer_schema + "\n")

    print(f"Dividido exitosamente en {len(chunks)} partes con ON CONFLICT DO NOTHING.")

if __name__ == '__main__':
    convert_mysql_to_postgres('data_db.sql')
