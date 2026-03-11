import { login } from './actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'

export const metadata = {
    title: 'Iniciar Sesión | Control IO Group',
    description: 'Acceso corporativo para administradores de IO Group',
}

export default async function LoginPage(props: { searchParams?: Promise<{ error?: string }> }) {
    const searchParams = await props.searchParams
    const error = searchParams?.error

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <Image src="/img/logos/logo-principal.png" alt="IO Group Logo" width={180} height={50} priority className="h-12 w-auto" />
                </div>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                    Acceso Corporativo
                </h2>
                <p className="mt-2 text-center text-sm text-gray-600">
                    Panel de Control - IO Group
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <Card className="border-none shadow-xl rounded-xl">
                    <CardHeader>
                        <CardTitle>Iniciar Sesión</CardTitle>
                        <CardDescription>
                            Ingresa tus credenciales para acceder al sistema.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-6" action={login}>
                            <div>
                                <Label htmlFor="email">Correo Electrónico</Label>
                                <div className="mt-1">
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        placeholder="admin@io-group.com.pe"
                                        className="w-full"
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="password">Contraseña</Label>
                                <div className="mt-1">
                                    <Input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        placeholder="••••••••"
                                        className="w-full"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-md bg-red-50 p-4">
                                    <div className="flex">
                                        <div className="ml-3">
                                            <h3 className="text-sm font-medium text-red-800">{error}</h3>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <Button type="submit" className="w-full font-semibold">
                                Entrar al Sistema
                            </Button>
                        </form>
                    </CardContent>
                    <CardFooter className="flex justify-center border-t px-6 py-4">
                        <span className="text-xs text-gray-500">
                            &copy; {new Date().getFullYear()} IO Group. Todos los derechos reservados.
                        </span>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
