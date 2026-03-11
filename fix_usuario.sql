-- ============================================================
-- fix_usuario.sql
-- Reparación rápida: asegura que Usuario existe y el trigger funciona
-- Ejecutar en: Supabase SQL Editor
-- ============================================================

-- 1. Crear tabla Usuario si no existe aún
CREATE TABLE IF NOT EXISTS "Usuario" (
  "id_usuario"          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  "nombre_completo"     VARCHAR(100) NOT NULL DEFAULT 'Sin Nombre',
  "rol"                 rol_usuario_enum NOT NULL DEFAULT 'viewer',
  "activo"              BOOLEAN NOT NULL DEFAULT true,
  "ultimo_acceso"       TIMESTAMP DEFAULT NULL,
  "fecha_creacion"      TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "fecha_modificacion"  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Reemplazar la función con una versión robusta
--    (sin dependencia de raw_user_meta_data y con search_path explícito)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public."Usuario" ("id_usuario", "nombre_completo", "rol", "activo")
  VALUES (
    NEW.id,
    split_part(NEW.email, '@', 1),
    'viewer'::rol_usuario_enum,
    true
  )
  ON CONFLICT ("id_usuario") DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- 3. Recrear el trigger por si apunta a una versión vieja
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- 4. RLS — asegurar que las políticas existen
ALTER TABLE "Usuario" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "usuario_insert_trigger" ON "Usuario";
CREATE POLICY "usuario_insert_trigger" ON "Usuario"
  FOR INSERT WITH CHECK (true);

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

-- ✅ Listo. Ahora ve a Authentication → Users → Add user e intenta crear el admin.
-- Si funciona, promover luego a admin con:
--   UPDATE "Usuario" SET rol = 'admin'
--   WHERE id_usuario = (SELECT id FROM auth.users WHERE email = 'tu@email.com');
