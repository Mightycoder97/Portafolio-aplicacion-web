'use client'

import { Bell, LogOut, User, ChevronDown, Key, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuGroup,
} from '@/components/ui/dropdown-menu'
import { logout, updatePassword } from '@/app/control/login/actions'
import { useTransition, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface TopbarProps {
    userEmail?: string | null
    onMenuClick?: () => void
}

export function Topbar({ userEmail, onMenuClick }: TopbarProps) {
    const [isPending, startTransition] = useTransition()
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')
    const [successMsg, setSuccessMsg] = useState('')
    const [isUpdating, setIsUpdating] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const handleUpdatePassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setErrorMsg('')
        setSuccessMsg('')

        if (password !== confirmPassword) {
            setErrorMsg('Las contraseñas no coinciden')
            return
        }

        if (password.length < 6) {
            setErrorMsg('La contraseña debe tener al menos 6 caracteres')
            return
        }

        setIsUpdating(true)
        const formData = new FormData()
        formData.append('password', password)

        const result = await updatePassword(formData)
        
        if (result.success) {
            setSuccessMsg('Contraseña actualizada correctamente')
            setTimeout(() => {
                setIsPasswordModalOpen(false)
                setPassword('')
                setConfirmPassword('')
                setSuccessMsg('')
            }, 2000)
        } else {
            setErrorMsg(result.error || 'Error al actualizar contraseña')
        }
        setIsUpdating(false)
    }

    return (
        <>
            <header className="h-[72px] bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <div className="flex items-center gap-3">
                <Button variant="ghost" size="icon" className="md:hidden text-gray-500 hover:text-[#1B5E20]" onClick={onMenuClick}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
                </Button>
                <div>
                    <h2 className="text-lg font-bold text-gray-800 tracking-tight hidden md:block" id="topbar-title">Control Panel</h2>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <a href="/control/alertas" className="relative group">
                    <div className="h-10 w-10 bg-gray-50 group-hover:bg-red-50 rounded-full flex items-center justify-center transition-colors border border-gray-100 group-hover:border-red-100">
                        <Bell className="h-5 w-5 text-gray-500 group-hover:text-red-500 transition-colors" />
                    </div>
                    <span className="absolute -top-1 -right-1 h-5 min-w-[20px] px-1.5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm border-2 border-white">
                        3
                    </span>
                </a>

                <div className="h-8 w-px bg-gray-200 mx-1 hidden sm:block" />

                <DropdownMenu>
                    <DropdownMenuTrigger className="outline-none">
                        <div className="flex items-center gap-3 h-10 px-2 rounded-xl hover:bg-gray-50 text-gray-700 cursor-pointer transition-colors border border-transparent hover:border-gray-200">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-[#1B5E20] to-[#2E7D32] flex items-center justify-center shrink-0 shadow-sm ring-2 ring-white">
                                <User className="h-4 w-4 text-white" />
                            </div>
                            <div className="hidden sm:flex flex-col items-start pr-1">
                                <span className="text-sm font-semibold text-gray-800 max-w-[140px] truncate leading-tight">
                                    {userEmail?.split('@')[0] || 'Usuario'}
                                </span>
                                <span className="text-[11px] text-gray-500 font-medium">Administrador</span>
                            </div>
                            <ChevronDown className="h-4 w-4 text-gray-400 hidden sm:block" />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-52">
                        <DropdownMenuGroup>
                            <DropdownMenuLabel className="text-xs text-gray-500 font-normal truncate">
                                {userEmail}
                            </DropdownMenuLabel>
                        </DropdownMenuGroup>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                            className="text-sm cursor-pointer"
                            onClick={() => setIsPasswordModalOpen(true)}
                        >
                            <Key className="h-3.5 w-3.5 mr-2" />
                            Cambiar Contraseña
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            className="text-sm text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50"
                            onClick={() => startTransition(() => logout())}
                            disabled={isPending}
                        >
                            <LogOut className="h-3.5 w-3.5 mr-2" />
                            {isPending ? 'Saliendo...' : 'Cerrar Sesión'}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>

        {/* Password Modal Overlay */}
            {isPasswordModalOpen && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                            <h3 className="text-lg font-bold text-gray-900">Cambiar Contraseña</h3>
                            <p className="text-sm text-gray-500">Actualiza tu credencial de acceso.</p>
                        </div>
                        
                        <form onSubmit={handleUpdatePassword} className="p-6 space-y-4">
                            {errorMsg && (
                                <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg border border-red-100 font-medium">
                                    {errorMsg}
                                </div>
                            )}
                            {successMsg && (
                                <div className="p-3 bg-emerald-50 text-emerald-700 text-sm rounded-lg border border-emerald-100 font-medium whitespace-pre-wrap">
                                    {successMsg}
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="new-password">Nueva Contraseña</Label>
                                <div className="relative">
                                    <Input 
                                        id="new-password"
                                        type={showPassword ? "text" : "password"} 
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        disabled={isUpdating || !!successMsg}
                                        className="pr-10"
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirmar Contraseña</Label>
                                <div className="relative">
                                    <Input 
                                        id="confirm-password"
                                        type={showPassword ? "text" : "password"} 
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="••••••••"
                                        required
                                        disabled={isUpdating || !!successMsg}
                                        className="pr-10"
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            <div className="pt-4 flex items-center justify-end gap-3">
                                <Button 
                                    type="button" 
                                    variant="outline" 
                                    onClick={() => {
                                        setIsPasswordModalOpen(false)
                                        setPassword('')
                                        setConfirmPassword('')
                                        setErrorMsg('')
                                        setSuccessMsg('')
                                    }}
                                    disabled={isUpdating || !!successMsg}
                                >
                                    Cancelar
                                </Button>
                                <Button 
                                    type="submit" 
                                    className="bg-primary text-white hover:bg-primary-light"
                                    disabled={isUpdating || !!successMsg}
                                >
                                    {isUpdating ? 'Guardando...' : 'Actualizar'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
