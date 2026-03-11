import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Truck, Route, Flame, Archive, FileText, CheckCircle2, PawPrint, Presentation, FileSearch, Code, Phone, ClipboardCheck, Award } from "lucide-react";

export const metadata = {
    title: "Servicios de Gestión de Residuos Peligrosos | IO Group",
    description: "Recojo, traslado, incineración, tratamiento y disposición final de residuos peligrosos. Servicios certificados en Lima, Perú.",
};

export default function Servicios() {
    const mainServices = [
        {
            id: "01",
            title: "Recojo de Residuos",
            desc: "Disponemos de una flota de transporte certificada, operada por nuestro personal capacitado y equipado según la normativa vigente; garantizando un manejo seguro y profesional de Residuos Peligrosos.",
            image: "/img/servicios/recojo.jpg",
            icon: Truck,
            features: [
                "Flota de vehículos certificados",
                "Personal capacitado y equipado",
                "Cumplimiento de normativas vigentes",
                "Programación flexible",
                "Documentación completa"
            ],
            reverse: false
        },
        {
            id: "02",
            title: "Traslado Seguro",
            desc: "Implementamos procedimientos alineados con la normativa sanitaria y ambiental, asegurando una gestión responsable, trazable y legal de los Residuos Peligrosos durante todo su traslado.",
            image: "/img/servicios/disposicion_final.jpg",
            icon: Route,
            features: [
                "Rutas optimizadas y seguras",
                "Trazabilidad en tiempo real",
                "Cumplimiento normativo sanitario",
                "Manifiestos de transporte",
                "Seguros y garantías"
            ],
            reverse: true
        },
        {
            id: "03",
            title: "Tratamiento de Residuos (Incineración)",
            desc: "Contamos con tecnologías de vanguardia, entre ellas el tratamiento de Residuos Peligrosos a través de Hornos Ecológicos, permitiendo una eliminación eficiente, segura y ambientalmente responsable de los residuos.",
            image: "/img/servicios/incineracion.jpg",
            icon: Flame,
            features: [
                "Hornos ecológicos de última generación",
                "Control de emisiones",
                "Eliminación eficiente y segura",
                "Certificados de tratamiento",
                "Tecnología ambientalmente responsable"
            ],
            reverse: false
        },
        {
            id: "04",
            title: "Disposición Final",
            desc: "Contamos con tecnologías de vanguardia, entre ellas el tratamiento de Residuos Peligrosos a través de Hornos Ecológicos, permitiendo una eliminación eficiente, segura y ambientalmente responsable de los residuos.",
            image: "/img/servicios/traslado.jpg",
            icon: Archive,
            features: [
                "Rellenos sanitarios autorizados",
                "Disposición conforme a normativa",
                "Certificados de disposición",
                "Trazabilidad completa",
                "Gestión documentaria"
            ],
            reverse: true
        },
        {
            id: "05",
            title: "Destrucción Notarial de Residuos Peligrosos",
            desc: "Contamos con tecnologías de vanguardia, entre ellas el tratamiento de Residuos Peligrosos a través de Hornos Ecológicos, permitiendo una eliminación eficiente, segura y ambientalmente responsable de los residuos.",
            image: "/img/servicios/destruccion_notarial.jpg",
            icon: FileText,
            features: [
                "Presencia de notario público",
                "Acta notarial de destrucción",
                "Documentación legal completa",
                "Registro fotográfico y/o videográfico",
                "Certificado de destrucción"
            ],
            reverse: false
        }
    ];

    const processSteps = [
        { icon: Phone, title: "1. Contacto", desc: "Comunícate con nosotros para evaluar tus necesidades y elaborar una propuesta personalizada." },
        { icon: ClipboardCheck, title: "2. Evaluación", desc: "Realizamos una evaluación técnica para determinar el tipo y cantidad de residuos a gestionar." },
        { icon: Truck, title: "3. Ejecución", desc: "Ejecutamos el servicio de recojo, traslado y tratamiento según el plan acordado." },
        { icon: Award, title: "4. Certificación", desc: "Entregamos toda la documentación y certificados que acreditan la correcta gestión." }
    ];

    const additionalServices = [
        {
            icon: PawPrint,
            title: "Incineración de Cadáveres de Animales",
            desc: "Ofrecemos incineración de cadáveres de animales para clínicas veterinarias, hospitales y centros de salud animal. Contamos con instalaciones especializadas que garantizan un proceso digno, higiénico y ambientalmente responsable.",
            items: ["Clínicas veterinarias", "Hospitales de animales", "Centros de salud animal"]
        },
        {
            icon: Presentation,
            title: "Capacitaciones sobre Manejo de Residuos",
            desc: "Capacitación personalizada sobre manejo de residuos según la normativa vigente. Nuestros programas están diseñados para formar al personal de su empresa en las mejores prácticas de gestión de residuos peligrosos.",
            items: ["Capacitación in-house", "Certificados de participación", "Material didáctico incluido"]
        },
        {
            icon: FileSearch,
            title: "Elaboración de Expedientes",
            desc: "Desarrollamos la documentación e informes requeridos para establecimientos, conforme a los lineamientos establecidos por DIRIS, DIGESA y OEFA. Nuestro servicio asegura la correcta presentación de expedientes.",
            items: ["Expedientes para DIGESA", "Documentación para OEFA", "Informes municipales"]
        },
        {
            icon: Code,
            title: "Declaración de Manifiestos en SIGERSOL",
            desc: "Ofrecemos el servicio completo para la declaración de manifiestos de residuos peligrosos a través de la plataforma SIGERSOL. Nuestro trabajo se realiza en estricto cumplimiento según el requerimiento.",
            items: ["Registro de manifiestos", "Seguimiento de declaraciones", "Asesoría en plataforma SIGERSOL"]
        }
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">

                {/* Banner Section */}
                <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-dark">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/img/servicios/servicios.jpg"
                            alt="Servicios IO Group"
                            fill
                            className="object-cover object-center opacity-40"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />
                    </div>

                    <div className="container relative z-10 mx-auto px-4 text-center">
                        <div className="inline-flex items-center space-x-2 text-sm md:text-base text-gray-400 mb-6 bg-dark/50 backdrop-blur-md px-4 py-2 rounded-full border border-gray-700">
                            <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                            <span>/</span>
                            <span className="text-white">Servicios</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight">
                            Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Servicios</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light mb-10">
                            Ofrecemos soluciones integrales en gestión de residuos peligrosos, desde el recojo hasta la
                            disposición final, garantizando el cumplimiento de todas las normativas ambientales y sanitarias.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/contacto"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-primary text-white hover:bg-primary-light transition-all hover:scale-105 shadow-lg shadow-primary/30"
                            >
                                Solicitar Cotización
                            </Link>
                            <a
                                href="tel:+51997571262"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-white/10 text-white hover:bg-white/20 backdrop-blur-md transition-all border border-white/20"
                            >
                                <Phone className="w-5 h-5" />
                                Llamar Ahora
                            </a>
                        </div>
                    </div>
                </section>

                {/* Main Services */}
                <section className="py-24 bg-gray-50 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:20px_20px]" id="servicios-principales">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-20 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Servicios Principales</h2>
                            <p className="text-lg text-gray-600">Gestión integral de residuos peligrosos con los más altos estándares de calidad y seguridad.</p>
                        </div>

                        <div className="space-y-24">
                            {mainServices.map((service, idx) => (
                                <div key={idx} className={`flex flex-col gap-12 lg:gap-16 items-center ${service.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>

                                    <div className="w-full lg:w-1/2 relative group">
                                        <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-500" />
                                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gray-100 bg-white">
                                            <Image
                                                src={service.image}
                                                alt={service.title}
                                                width={600}
                                                height={400}
                                                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                    </div>

                                    <div className="w-full lg:w-1/2 space-y-6">
                                        <div className="flex items-center gap-4 mb-2">
                                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 shadow-sm border border-primary/20">
                                                <service.icon className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold tracking-wide uppercase mb-1">
                                                    Servicio {service.id}
                                                </span>
                                                <h3 className="text-3xl font-bold text-gray-900 leading-tight">{service.title}</h3>
                                            </div>
                                        </div>

                                        <p className="text-lg text-gray-600 leading-relaxed">
                                            {service.desc}
                                        </p>

                                        <ul className="grid sm:grid-cols-2 gap-4 pt-4">
                                            {service.features.map((feature, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                                    <span className="text-gray-700 font-medium">{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Work Process */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestro Proceso de Trabajo</h2>
                            <p className="text-lg text-gray-600">Pasos claros y transparentes para una gestión eficiente</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {processSteps.map((step, idx) => (
                                <div key={idx} className="relative p-8 rounded-3xl bg-gray-50 border border-gray-100 text-center hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/30">
                                        <step.icon className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>

                                    {/* Decorative Arrow for lg screens */}
                                    {idx < 3 && (
                                        <div className="hidden lg:block absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 text-gray-300">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Additional Services */}
                <section className="py-24 bg-dark relative overflow-hidden" id="servicios-adicionales">
                    {/* Decorative background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]" />
                    <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                    <div className="container relative z-10 mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Servicios Adicionales</h2>
                            <p className="text-lg text-gray-400">Complementamos nuestra oferta con servicios especializados para una gestión integral</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {additionalServices.map((service, idx) => (
                                <div key={idx} className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                            <service.icon className="w-7 h-7" />
                                        </div>
                                        <h5 className="text-xl font-bold text-white leading-tight flex-1">{service.title}</h5>
                                    </div>

                                    <p className="text-gray-400 leading-relaxed mb-6 line-clamp-3">
                                        {service.desc}
                                    </p>

                                    <ul className="space-y-3">
                                        {service.items.map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                                                <div className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 relative overflow-hidden bg-primary">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-primary" />
                    <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />

                    <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">¿Necesitas nuestros servicios?</h2>
                        <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
                            Contáctanos para recibir una cotización personalizada sin compromiso. Estamos listos para ayudarte.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link
                                href="/contacto"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-full bg-white text-dark hover:bg-gray-50 transition-all hover:scale-105 shadow-xl"
                            >
                                <FileText className="w-5 h-5" />
                                Solicitar Cotización
                            </Link>
                            <a
                                href="tel:+51997571262"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-full bg-transparent border-2 border-white/30 text-white hover:bg-white/10 transition-all hover:scale-105"
                            >
                                <Phone className="w-5 h-5" />
                                +51 997 571 262
                            </a>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
