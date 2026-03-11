-- Parche Rápido: Ejecuta únicamente este bloque en el SQL Editor para actualizar los ENUMs sin tener que repetir de la parte 1 a la 8.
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
