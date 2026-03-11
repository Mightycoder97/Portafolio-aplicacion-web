-- ============================================================
-- migrate_auth.sql
-- Migración: Integrar Usuario con Supabase Auth puro (tabla única)
-- Ejecutar en: Supabase SQL Editor (una sola vez)
-- ============================================================

-- PASO 1: Limpiar la única referencia RESTRICT (Egreso)
-- Las demás FK son ON DELETE SET NULL y se gestionan automáticamente
UPDATE "Egreso" SET "id_usuario" = NULL;

-- PASO 2: Eliminar tablas de usuario antiguas
DROP TABLE IF EXISTS "UsuarioPermiso" CASCADE;
DROP TABLE IF EXISTS "Usuario" CASCADE;

-- PASO 3: Eliminar todos los usuarios de Supabase Auth (clean slate)
DELETE FROM auth.users;

-- PASO 4: Recrear tabla Usuario (una sola, vinculada directamente a auth.users)
CREATE TABLE "Usuario" (
  "id_usuario"          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  "nombre_completo"     VARCHAR(100) NOT NULL DEFAULT 'Sin Nombre',
  "rol"                 rol_usuario_enum NOT NULL DEFAULT 'viewer',
  "activo"              BOOLEAN NOT NULL DEFAULT true,
  "ultimo_acceso"       TIMESTAMP DEFAULT NULL,
  "fecha_creacion"      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion"  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PASO 5: Trigger de fecha_modificacion
DROP TRIGGER IF EXISTS update_usuario_modtime ON "Usuario";
CREATE TRIGGER update_usuario_modtime
    BEFORE UPDATE ON "Usuario"
    FOR EACH ROW EXECUTE PROCEDURE set_updated_at();

-- PASO 6: Trigger para auto-crear perfil al registrar usuario en Auth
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

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- PASO 7: Row Level Security
ALTER TABLE "Usuario" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "usuario_select_own" ON "Usuario";
CREATE POLICY "usuario_select_own" ON "Usuario"
  FOR SELECT USING (
    auth.uid() = "id_usuario"
    OR EXISTS (
      SELECT 1 FROM "Usuario" u
      WHERE u."id_usuario" = auth.uid() AND u."rol" = 'admin'
    )
  );

DROP POLICY IF EXISTS "usuario_update_own" ON "Usuario";
CREATE POLICY "usuario_update_own" ON "Usuario"
  FOR UPDATE USING (auth.uid() = "id_usuario");

DROP POLICY IF EXISTS "usuario_insert_trigger" ON "Usuario";
CREATE POLICY "usuario_insert_trigger" ON "Usuario"
  FOR INSERT WITH CHECK (true);

-- ============================================================
-- SIGUIENTE PASO — Crear el usuario administrador:
--
-- 1. Ve a: Supabase Dashboard → Authentication → Users → Add user
-- 2. Ingresa email y contraseña
-- 3. El trigger crea el perfil automáticamente con rol 'viewer'
--
-- 4. Promueve a admin ejecutando esto en el SQL Editor:
--    UPDATE "Usuario" SET rol = 'admin'
--    WHERE id_usuario = (SELECT id FROM auth.users WHERE email = 'tu@email.com');
-- ============================================================
