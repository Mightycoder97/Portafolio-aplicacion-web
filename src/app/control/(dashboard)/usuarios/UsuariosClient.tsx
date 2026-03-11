'use client'

import { useState, useTransition } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createUsuario, updateUsuarioRol, toggleUsuarioActivo } from '@/app/control/actions'
import { PlusCircle, X, Shield, ShieldCheck, Eye, ShoppingBag } from 'lucide-react'

type Usuario = {
    id_usuario: string
    nombre_completo: string
    rol: 'admin' | 'editor' | 'viewer' | 'vendedor'
    activo: boolean
    ultimo_acceso: string | null
    fecha_creacion: string
}

const ROL_LABELS: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
    admin: { label: 'Admin', color: 'bg-red-100 text-red-700', icon: <ShieldCheck className="h-3 w-3" /> },
    editor: { label: 'Editor', color: 'bg-blue-100 text-blue-700', icon: <Shield className="h-3 w-3" /> },
    viewer: { label: 'Viewer', color: 'bg-gray-100 text-gray-600', icon: <Eye className="h-3 w-3" /> },
    vendedor: { label: 'Vendedor', color: 'bg-amber-100 text-amber-700', icon: <ShoppingBag className="h-3 w-3" /> },
}

export function UsuariosClient({ usuarios }: { usuarios: Usuario[] }) {
    const [open, setOpen] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()

    async function handleCreate(form: FormData) {
        setError(null)
        startTransition(async () => {
            try {
                await createUsuario(form)
                setOpen(false)
            } catch (e: unknown) {
                setError(e instanceof Error ? e.message : 'Error al crear usuario')
            }
        })
    }

    function handleRolChange(id: string, rol: string) {
        startTransition(() => updateUsuarioRol(id, rol))
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-end">
                <Button onClick={() => setOpen(true)} className="gap-2 bg-[#166534] hover:bg-[#14532D] text-white">
                    <PlusCircle className="h-4 w-4" /> Nuevo Usuario
                </Button>
            </div>

            <div className="space-y-3">
                {usuarios.length === 0 ? (
                    <div className="text-center py-10 text-gray-400 bg-white rounded-xl border border-gray-100">
                        No hay usuarios del sistema registrados
                    </div>
                ) : usuarios.map(u => {
                    const rolInfo = ROL_LABELS[u.rol] ?? ROL_LABELS.viewer
                    return (
                        <div key={u.id_usuario}
                            className={`bg-white rounded-xl border px-5 py-4 flex items-center justify-between gap-4 transition-opacity ${u.activo ? 'border-gray-100' : 'border-gray-100 opacity-60'}`}>
                            {/* Info */}
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="h-9 w-9 rounded-full bg-[#166534] flex items-center justify-center shrink-0 text-white text-sm font-bold">
                                    {u.nombre_completo.charAt(0).toUpperCase()}
                                </div>
                                <div className="min-w-0">
                                    <p className="font-semibold text-gray-900 truncate">{u.nombre_completo}</p>
                                    <p className="text-xs text-gray-400">
                                        {u.ultimo_acceso
                                            ? `Último acceso: ${new Date(u.ultimo_acceso).toLocaleDateString('es-PE')}`
                                            : 'Sin accesos registrados'}
                                    </p>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="flex items-center gap-3 shrink-0">
                                {/* Rol selector */}
                                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${rolInfo.color}`}>
                                    {rolInfo.icon}
                                    <select
                                        value={u.rol}
                                        onChange={e => handleRolChange(u.id_usuario, e.target.value)}
                                        disabled={isPending}
                                        className="bg-transparent border-none outline-none cursor-pointer font-medium text-current"
                                    >
                                        <option value="admin">Admin</option>
                                        <option value="editor">Editor</option>
                                        <option value="viewer">Viewer</option>
                                        <option value="vendedor">Vendedor</option>
                                    </select>
                                </div>

                                {/* Estado */}
                                <button
                                    onClick={() => startTransition(() => toggleUsuarioActivo(u.id_usuario, u.activo))}
                                    disabled={isPending}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${u.activo
                                        ? 'bg-emerald-100 text-emerald-700 hover:bg-red-100 hover:text-red-700'
                                        : 'bg-gray-100 text-gray-500 hover:bg-emerald-100 hover:text-emerald-700'}`}
                                >
                                    {u.activo ? 'Activo' : 'Inactivo'}
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* Create modal */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-bold text-gray-900">Nuevo Usuario del Sistema</h2>
                            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600"><X className="h-5 w-5" /></button>
                        </div>
                        {error && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600">
                                {error}
                            </div>
                        )}
                        <form action={handleCreate} className="space-y-4">
                            <div className="space-y-1.5">
                                <Label>Nombre Completo *</Label>
                                <Input name="nombre_completo" required placeholder="Ej. Juan Pérez" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Email *</Label>
                                <Input name="email" type="email" required placeholder="usuario@io-group.com.pe" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Contraseña temporal *</Label>
                                <Input name="password" type="password" required minLength={8} placeholder="Mínimo 8 caracteres" />
                            </div>
                            <div className="space-y-1.5">
                                <Label>Rol</Label>
                                <select name="rol" defaultValue="viewer"
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#166534]/30">
                                    <option value="viewer">Viewer – Solo lectura</option>
                                    <option value="editor">Editor – Puede editar</option>
                                    <option value="vendedor">Vendedor – Módulo CRM</option>
                                    <option value="admin">Admin – Acceso total</option>
                                </select>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">Cancelar</Button>
                                <Button type="submit" disabled={isPending} className="flex-1 bg-[#166534] hover:bg-[#14532D] text-white">
                                    {isPending ? 'Creando…' : 'Crear Usuario'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}
