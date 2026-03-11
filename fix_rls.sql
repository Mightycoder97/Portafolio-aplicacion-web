-- fix_rls.sql
-- Corrige el error 42P17: "infinite recursion detected in policy for relation Usuario"
-- Ejecutar en: Supabase SQL Editor

-- 1. Función helper que bypasa RLS para obtener el rol del usuario actual
CREATE OR REPLACE FUNCTION public.get_my_rol()
RETURNS TEXT AS $$
  SELECT rol::text FROM public."Usuario" WHERE id_usuario = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER STABLE SET search_path = public;

-- 2. Reemplazar la política recursiva con una que usa la función
DROP POLICY IF EXISTS "usuario_select_own" ON "Usuario";
CREATE POLICY "usuario_select_own" ON "Usuario"
  FOR SELECT USING (
    auth.uid() = "id_usuario"
    OR public.get_my_rol() = 'admin'
  );

-- Verificación: debería mostrar 0 políticas con recursión
-- SELECT * FROM pg_policies WHERE tablename = 'Usuario';
