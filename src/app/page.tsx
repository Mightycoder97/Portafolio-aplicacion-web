import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Phone, ArrowRight, Truck, Route, Flame, Archive, FileText, PlusCircle, CheckCircle2, ShieldCheck, Leaf } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/img/hero/hero-principal.jpg"
              alt="IO Group Gestión de Residuos"
              fill
              className="object-cover object-center"
              priority
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/70 to-dark/90" />
          </div>

          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1]">
                Especialistas en <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                  Residuos Peligrosos
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
                Somos una empresa peruana comprometida con la preservación y conservación del medio ambiente,
                dedicada a la gestión responsable del manejo de los residuos peligrosos para su
                disposición final.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  href="/servicios"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-primary text-white hover:bg-primary-light transition-all hover:scale-105 shadow-[0_4px_20px_rgba(232,71,26,0.3)]"
                >
                  Nuestros Servicios
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/contacto"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium rounded-full bg-secondary text-white hover:bg-secondary-light transition-all hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Solicitar Cotización
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Nuestros Servicios</h2>
              <p className="text-lg text-gray-600">
                Ofrecemos soluciones completas para la gestión de residuos peligrosos, cumpliendo con todas las
                normativas ambientales y sanitarias vigentes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Truck, title: "Recojo de Residuos", desc: "Flota de transporte certificada con personal capacitado para el manejo seguro de residuos peligrosos según normativa vigente." },
                { icon: Route, title: "Traslado Seguro", desc: "Procedimientos alineados con la normativa sanitaria y ambiental, garantizando trazabilidad y legalidad durante todo el traslado." },
                { icon: Flame, title: "Tratamiento", desc: "Tecnología de hornos ecológicos para una incineración eficiente, segura y ambientalmente responsable de los residuos." },
                { icon: Archive, title: "Disposición Final", desc: "Garantizamos la disposición final segura y conforme a la normativa de todos los residuos peligrosos tratados." },
                { icon: FileText, title: "Destrucción Notarial", desc: "Servicio de destrucción notarial de residuos peligrosos con certificación y documentación legal completa." },
                { icon: PlusCircle, title: "Servicios Adicionales", desc: "Capacitaciones, elaboración de expedientes, declaración de manifiestos en SIGERSOL y más servicios especializados." }
              ].map((service, i) => (
                <div key={i} className="group relative bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary-light opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-primary-light/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-3">{service.desc}</p>
                  <Link href="/servicios" className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary-dark transition-colors">
                    Ver más <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-dark relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-dark to-[#1a1a1c]" />
          <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent" />

          <div className="container relative mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {[
                { num: "5+", label: "Años de Experiencia" },
                { num: "1200+", label: "Clientes Satisfechos" },
                { num: "200+", label: "Toneladas Incineradas" },
                { num: "10+", label: "Consorcios y Convenios" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-3 tracking-tighter">
                    {stat.num}
                  </div>
                  <div className="text-sm md:text-base text-gray-400 font-medium tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">

              <div className="w-full lg:w-1/2 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/img/hero/planta.jpg"
                    alt="Planta de Incineración"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <p className="font-medium text-lg">Planta de Incineración</p>
                    <p className="text-sm text-gray-300 opacity-90">Incineragas - Socio Estratégico</p>
                  </div>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -z-10 -bottom-8 -left-8 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute -z-10 -top-8 -right-8 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
              </div>

              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">¿Por qué elegirnos?</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Somos una empresa peruana comprometida con la preservación y conservación del medio
                    ambiente, dedicada a la gestión responsable del manejo de los residuos sólidos peligrosos.
                  </p>
                </div>

                <div className="space-y-6">
                  {[
                    { icon: CheckCircle2, title: "Certificaciones", desc: "Contamos con todas las certificaciones y autorizaciones requeridas por MINAM, MTC y autoridades competentes." },
                    { icon: ShieldCheck, title: "Seguridad Garantizada", desc: "Personal altamente capacitado, con sus respectivos EPPs y equipos de última generación para un manejo 100% seguro." },
                    { icon: Leaf, title: "Compromiso Ambiental", desc: "Tecnologías limpias y procesos ecoeficientes para minimizar el impacto ambiental." }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-primary">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                        <p className="text-gray-600">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  href="/nosotros"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-base font-medium rounded-full bg-gray-900 text-white hover:bg-gray-800 transition-all hover:scale-105"
                >
                  Conoce más sobre nosotros
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-primary" />
          <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_50%)]" />

          <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">¿Necesitas gestionar tus residuos peligrosos?</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              Contáctanos hoy y recibe una cotización personalizada para tu empresa. Estamos listos para ayudarte.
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

      {/* WhatsApp float button */}
      <a
        href="https://wa.me/51997571262"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform"
        aria-label="Contactar por WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
      <Footer />
    </div>
  );
}
