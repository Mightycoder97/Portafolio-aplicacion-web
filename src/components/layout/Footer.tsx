import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, Clock, MapPin, Lock } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-dark text-gray-400 pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Brand Info */}
                    <div className="lg:col-span-4">
                        <div className="mb-6">
                            <Image
                                src="/img/logos/logo-principal.png"
                                alt="IO Group"
                                width={150}
                                height={22}
                                className="brightness-0 invert opacity-90 object-contain w-auto h-8"
                            />
                        </div>
                        <p className="text-gray-500 text-[15px] leading-relaxed max-w-[300px] mb-6">
                            Somos una empresa peruana comprometida con la preservación y conservación del
                            medio ambiente, dedicada a la gestión responsable del manejo de los residuos sólidos peligrosos.
                        </p>
                        <div className="flex gap-3">
                            <a href="https://www.facebook.com/iogroup.oficial" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-dark-surface rounded-full text-gray-400 hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300">
                                <Facebook className="w-4 h-4" />
                                <span className="sr-only">Facebook</span>
                            </a>
                            <a href="https://www.instagram.com/iogroup.residuos/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-dark-surface rounded-full text-gray-400 hover:bg-primary hover:text-white hover:-translate-y-1 transition-all duration-300">
                                <Instagram className="w-4 h-4" />
                                <span className="sr-only">Instagram</span>
                            </a>
                            <a href="https://wa.me/51997571262" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-dark-surface rounded-full text-gray-400 hover:bg-[#25D366] hover:text-white hover:-translate-y-1 transition-all duration-300">
                                <Phone className="w-4 h-4" />
                                <span className="sr-only">WhatsApp</span>
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-2">
                        <h5 className="text-gray-200 text-sm uppercase tracking-widest font-semibold mb-6">Enlaces</h5>
                        <ul className="flex flex-col space-y-3.5">
                            <li><Link href="/" className="text-gray-400 text-[15px] hover:text-white transition-colors">Inicio</Link></li>
                            <li><Link href="/nosotros" className="text-gray-400 text-[15px] hover:text-white transition-colors">Nosotros</Link></li>
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Servicios</Link></li>
                            <li><Link href="/blog" className="text-gray-400 text-[15px] hover:text-white transition-colors">Blog</Link></li>
                            <li><Link href="/contacto" className="text-gray-400 text-[15px] hover:text-white transition-colors">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="lg:col-span-3">
                        <h5 className="text-gray-200 text-sm uppercase tracking-widest font-semibold mb-6">Servicios</h5>
                        <ul className="flex flex-col space-y-3.5">
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Recojo de Residuos</Link></li>
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Traslado Seguro</Link></li>
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Incineración</Link></li>
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Disposición Final</Link></li>
                            <li><Link href="/servicios" className="text-gray-400 text-[15px] hover:text-white transition-colors">Destrucción Notarial</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="lg:col-span-3">
                        <h5 className="text-gray-200 text-sm uppercase tracking-widest font-semibold mb-6">Contacto</h5>
                        <ul className="flex flex-col space-y-4 text-[15px]">
                            <li>
                                <a href="https://maps.google.com/?q=Halcones+260+Surquillo+Lima" target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-white transition-colors group">
                                    <MapPin className="w-5 h-5 opacity-70 mt-0.5 group-hover:opacity-100 flex-shrink-0" />
                                    <span>Calle Los Halcones 260 - 4to piso, Surquillo, Lima</span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:+51997571262" className="flex items-center gap-3 hover:text-white transition-colors group">
                                    <Phone className="w-5 h-5 opacity-70 group-hover:opacity-100 flex-shrink-0" />
                                    <span>+51 997 571 262<br />+51 973 224 733</span>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:naenciso@iogroup.pe" className="flex items-center gap-3 hover:text-white transition-colors group break-all">
                                    <Mail className="w-5 h-5 opacity-70 flex-shrink-0 group-hover:opacity-100" />
                                    <span>naenciso@iogroup.pe<br />jgarcia@iogroup.pe</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-5 h-5 opacity-70 mt-0.5 flex-shrink-0" />
                                <span>Lun - Vie: 9:00 AM - 6:00 PM<br />Sáb: 9:00 AM - 1:00 PM</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} IO Group. Todos los derechos reservados.
                    </p>
                    <Link href="/control" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-400 transition-colors" title="Acceso al Sistema de Control">
                        <Lock className="w-4 h-4" />
                        Área de Control
                    </Link>
                </div>
            </div>
        </footer>
    );
}
