import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CheckCircle, Target, Eye, Flag, ShieldCheck, Leaf, Users, Lightbulb, Handshake, Heart, Award, Scale, CheckCircle2 } from "lucide-react";

export const metadata = {
    title: "Nosotros | IO Group - Gestión de Residuos Peligrosos",
    description: "Conoce nuestra misión, visión y valores. Empresa peruana comprometida con el medio ambiente.",
};

export default function Nosotros() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />

            <main className="flex-1">
                {/* Banner Section */}
                <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-dark">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/img/nosotros/foto_grupal.jpg"
                            alt="Equipo IO Group"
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
                            <span className="text-white">Nosotros</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight">
                            Quiénes <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">Somos</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light mb-8">
                            Somos una empresa peruana comprometida con la preservación y conservación del medio ambiente,
                            dedicada a la gestión responsable del manejo de los residuos sólidos peligrosos para su disposición final.
                        </p>
                        <p className="text-base text-gray-400 max-w-4xl mx-auto leading-relaxed mb-10">
                            Desde nuestra fundación en 2019, nos hemos dedicado a brindar servicios de alta calidad en el recojo, transporte, tratamiento y
                            disposición final de residuos peligrosos, trabajando en estricto cumplimiento de las normativas ambientales y sanitarias establecidas
                            por las autoridades competentes como MINAM y MTC. Además del estricto cumplimiento de la norma N°144 del MINSA.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 text-white">
                            {[
                                "Empresa certificada",
                                "Personal capacitado",
                                "Tecnología moderna",
                                "Cobertura Lima e Ica"
                            ].map((feature, i) => (
                                <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/20">
                                    <CheckCircle2 className="w-5 h-5 text-primary" />
                                    <span className="font-medium text-sm md:text-base">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Mission & Vision Section */}
                <section className="py-24 bg-gray-50">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Misión, Visión y Objetivos</h2>
                            <p className="text-lg text-gray-600">Nuestros pilares fundamentales que guían cada una de nuestras acciones</p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 mb-8">
                            {/* Mission */}
                            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                                    <Target className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">Misión</h3>
                                <p className="text-gray-600 leading-relaxed text-lg">
                                    Ofrecer una gestión integral y responsable de residuos sólidos peligrosos para pequeños, medianos y grandes
                                    generadores, a través de tarifas accesibles que fomenten la participación activa en la reducción de impactos
                                    negativos sobre el medio ambiente.
                                </p>
                            </div>

                            {/* Vision */}
                            <div className="bg-dark rounded-3xl p-8 md:p-10 shadow-lg text-white">
                                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6">
                                    <Eye className="w-8 h-8" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">Visión</h3>
                                <p className="text-gray-300 leading-relaxed text-lg">
                                    Ser líderes en el mercado, ofreciendo soluciones efectivas y sostenibles para el recojo, transporte, tratamiento y
                                    disposición final de residuos sólidos peligrosos, contribuyendo activamente al cuidado del medio ambiente.
                                </p>
                            </div>
                        </div>

                        {/* Objectives */}
                        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                                    <Flag className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-gray-900">Objetivos</h3>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[
                                    "Garantizar la seguridad en todas las operaciones",
                                    "Minimizar el impacto ambiental",
                                    "Innovar constantemente en tecnología",
                                    "Capacitar permanentemente al personal",
                                    "Informar constantemente a nuestros clientes"
                                ].map((obj, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/80 border border-gray-100">
                                        <CheckCircle className="w-6 h-6 text-primary shrink-0" />
                                        <span className="text-gray-700 font-medium">{obj}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values Section */}
                <section className="py-24 bg-white">
                    <div className="container mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nuestros Valores</h2>
                            <p className="text-lg text-gray-600">Los principios que definen nuestra cultura organizacional</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                            {[
                                { icon: Handshake, title: "Compromiso Ambiental", desc: "Trabajamos con responsabilidad para proteger y preservar el medio ambiente." },
                                { icon: ShieldCheck, title: "Seguridad", desc: "En cada proceso y operación que realizamos." },
                                { icon: Scale, title: "Transparencia", desc: "Actuamos con ética, claridad y responsabilidad en todas nuestras operaciones." },
                                { icon: Leaf, title: "Accesibilidad", desc: "Ofrecemos soluciones viables y competitivas para todo tipo de generadores de residuos peligrosos." },
                                { icon: Award, title: "Excelencia", desc: "Buscamos la mejora continua en todo lo que hacemos." },
                                { icon: Lightbulb, title: "Innovación", desc: "Adoptamos nuevas tecnologías y metodologías." },
                                { icon: Users, title: "Trabajo en Equipo", desc: "Colaboramos para alcanzar objetivos comunes." },
                                { icon: Heart, title: "Responsabilidad Social", desc: "Contribuimos al bienestar de la comunidad." }
                            ].map((val, i) => (
                                <div key={i} className="p-8 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 text-center group">
                                    <div className="w-16 h-16 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-6">
                                        <val.icon className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-900 mb-3">{val.title}</h4>
                                    <p className="text-gray-600 leading-relaxed text-sm">{val.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline / History */}
                <section className="py-24 bg-dark text-white relative overflow-hidden">
                    {/* Decorative backgrounds */}
                    <div className="absolute top-0 right-0 -mr-48 -mt-48 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 -ml-48 -mb-48 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] pointer-events-none" />

                    <div className="container relative z-10 mx-auto px-4 md:px-6">
                        <div className="text-center mb-16 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Nuestra Historia</h2>
                            <p className="text-lg text-gray-400">Un recorrido por nuestros logros más importantes</p>
                        </div>

                        <div className="max-w-4xl mx-auto">
                            <div className="relative border-l-2 border-primary/30 pl-8 ml-4 md:ml-0 space-y-12 py-8">
                                {[
                                    { year: "2019", title: "Fundación", desc: "Iniciamos operaciones en Lima, Lince, con el compromiso de brindar servicios de gestión responsable de residuos sólidos peligrosos a pequeños generadores." },
                                    { year: "2020", title: "Alianzas Estratégicas", desc: "Establecimos convenios con empresas líderes como Inversiones Onix e Incineragas para ampliar nuestra cobertura." },
                                    { year: "2022", title: "Expansión de Servicios", desc: "Incorporamos servicios de incineración, destrucción notarial y declaración de manifiestos en la plataforma SIGERSOL." },
                                    { year: "2023", title: "Consolidación", desc: "Ampliamos nuestra cartera de clientes incluyendo clínicas veterinarias, laboratorios y centros de salud." },
                                    { year: "2024", title: "Nueva Alianza", desc: "PERISAC se une a la lista de alianzas estratégicas, siendo esta una planta de incineración en el sur del pais, exactamente en Pisco, Ica. Ampliando aun mas nuestra cobertura." },
                                    { year: "2025", title: "Modernización Tecnológica", desc: "Implementamos sistemas de trazabilidad digital y renovamos nuestra flota con vehículos de última generación." },
                                    { year: "2026", title: "Líderes del Sector", desc: "Consolidados como una de las empresas líderes en gestión de residuos peligrosos, con operaciones en cumplimiento de la Ley N.º 144 y normativas MINSA/DIGESA." }
                                ].map((item, i) => (
                                    <div key={i} className="relative">
                                        <div className="absolute -left-[41px] bg-dark border-[3px] border-primary w-5 h-5 rounded-full z-10 mt-1.5 shadow-[0_0_10px_rgba(232,71,26,0.5)]" />
                                        <div className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 hover:bg-white/10 transition-colors">
                                            <span className="inline-block text-primary font-bold text-xl mb-2">{item.year}</span>
                                            <h4 className="text-2xl font-bold text-white mb-3">{item.title}</h4>
                                            <p className="text-gray-400 leading-relaxed text-[15px]">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
