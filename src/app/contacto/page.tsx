"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock, User, Building2, Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function Contacto() {
    const [clientType, setClientType] = useState<"natural" | "empresa">("natural");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus("idle");

        const form = e.currentTarget;
        const formData = new FormData(form);

        const nombre = formData.get("nombre");
        const tipo = clientType === "natural" ? "Persona Natural" : "Empresa";

        formData.append("_subject", `Nueva Solicitud - ${tipo} - ${nombre}`);
        formData.append("_cc", "naenciso@iogroup.pe");
        formData.append("_template", "table");
        formData.append("tipo_cliente", clientType);

        try {
            const response = await fetch("https://formsubmit.co/ajax/admin@iogroup.pe", {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json",
                },
            });

            const data = await response.json();

            if (data.success === "true" || data.success === true) {
                setSubmitStatus("success");
                form.reset();
            } else {
                setSubmitStatus("error");
            }
        } catch (error) {
            setSubmitStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const services = [
        "Recojo de Residuos",
        "Traslado Seguro",
        "Incineración y Tratamiento",
        "Disposición Final",
        "Destrucción Notarial",
        "Incineración de Cadáveres de Animales",
        "Capacitaciones",
        "Elaboración de Expedientes",
        "Declaración en SIGERSOL",
        "Otro"
    ];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />

            {/* Page Header */}
            <header className="pt-32 pb-16 bg-dark border-b border-gray-800 relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/img/hero/hero-principal.jpg"
                        alt="Contacto IO Group"
                        fill
                        className="object-cover object-center opacity-30"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
                </div>

                <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
                        Contáctanos
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8 font-light">
                        Estamos listos para atenderte. Solicita una cotización o visítanos en nuestras instalaciones.
                    </p>
                    <div className="inline-flex items-center space-x-2 text-sm text-gray-400 font-medium bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                        <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
                        <span>/</span>
                        <span className="text-white">Contacto</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 py-16 md:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">

                        {/* Contact Info */}
                        <div className="w-full lg:w-5/12">
                            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border border-gray-100 h-full relative overflow-hidden">
                                {/* Decorative background element */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                                <div className="relative z-10">
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Información de Contacto</h3>
                                    <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                                        Estamos listos para atenderte. Contáctanos por cualquiera de nuestros canales de comunicación o visítanos.
                                    </p>

                                    <div className="space-y-8">
                                        <div className="flex gap-4 group">
                                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                                <MapPin className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 mb-1 text-lg">Dirección</h5>
                                                <p className="text-gray-600">Calle Los Halcones 260 - 4to piso, Surquillo<br />Lima, Perú</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 group">
                                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                                <Phone className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 mb-1 text-lg">Teléfono</h5>
                                                <p className="text-gray-600">
                                                    <a href="tel:+51997571262" className="hover:text-primary transition-colors">+51 997 571 262</a><br />
                                                    <a href="tel:+51973224733" className="hover:text-primary transition-colors">+51 973 224 733</a>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 group">
                                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                                <Mail className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 mb-1 text-lg">Correo Electrónico</h5>
                                                <p className="text-gray-600">
                                                    <a href="mailto:naenciso@iogroup.pe" className="hover:text-primary transition-colors">naenciso@iogroup.pe</a><br />
                                                    <a href="mailto:jgarcia@iogroup.pe" className="hover:text-primary transition-colors">jgarcia@iogroup.pe</a>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 group">
                                            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                                <Clock className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h5 className="font-bold text-gray-900 mb-1 text-lg">Horario de Atención</h5>
                                                <p className="text-gray-600">Lunes a Viernes: 9:00 AM - 6:00 PM<br />Sábados: 9:00 AM - 1:00 PM</p>
                                            </div>
                                        </div>
                                    </div>

                                    <hr className="my-10 border-gray-100" />

                                    <div>
                                        <h5 className="font-bold text-gray-900 mb-4 text-lg">Síguenos en redes sociales</h5>
                                        <div className="flex gap-3">
                                            <a href="https://www.facebook.com/iogroup.oficial" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#1877F2] hover:text-white transition-all hover:-translate-y-1">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                                            </a>
                                            <a href="https://www.instagram.com/iogroup.residuos/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#E4405F] hover:text-white transition-all hover:-translate-y-1">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
                                            </a>
                                            <a href="https://wa.me/51997571262" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#25D366] hover:text-white transition-all hover:-translate-y-1">
                                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12c0 2.19.71 4.22 1.9 5.86L2.62 22l4.28-1.13C8.42 21.6 10.15 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.72 14.54c-.26.74-1.53 1.4-2.11 1.48-.52.07-1.18.17-3.32-.71-2.58-1.06-4.22-3.71-4.35-3.88-.13-.17-1.04-1.39-1.04-2.65 0-1.26.65-1.89.89-2.15.24-.26.52-.33.69-.33.17 0 .35 0 .5.01.16.01.37-.06.57.42.22.52.74 1.81.8 1.94.07.13.11.28.02.45-.09.17-.13.28-.26.43-.13.15-.28.34-.39.45-.13.15-.28.3-.13.56.15.26.67 1.11 1.45 1.81.99.89 1.82 1.17 2.08 1.3.26.13.41.11.56-.06.15-.17.65-.76.82-1.02.17-.26.35-.22.58-.13.24.09 1.5.71 1.76.84.26.13.43.2.5.3.06.11.06.63-.2 1.37z" clipRule="evenodd" /></svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="w-full lg:w-7/12">
                            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
                                <div className="mb-8">
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Solicita nuestros servicios</h3>
                                    <p className="text-gray-600">Completa el formulario y nos pondremos en contacto contigo a la brevedad posible.</p>
                                </div>

                                {/* Client Type Toggle */}
                                <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
                                    <button
                                        onClick={() => setClientType("natural")}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium text-sm transition-all ${clientType === "natural"
                                                ? "bg-white text-primary shadow-sm"
                                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/50"
                                            }`}
                                    >
                                        <User className="w-4 h-4" /> Persona Natural
                                    </button>
                                    <button
                                        onClick={() => setClientType("empresa")}
                                        className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium text-sm transition-all ${clientType === "empresa"
                                                ? "bg-white text-primary shadow-sm"
                                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200/50"
                                            }`}
                                    >
                                        <Building2 className="w-4 h-4" /> Empresa
                                    </button>
                                </div>

                                {/* Status Messages */}
                                {submitStatus === "success" && (
                                    <div className="mb-8 p-4 bg-green-50 border border-green-200 rounded-xl flex gap-3 text-green-700">
                                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                                        <div>
                                            <h4 className="font-bold">¡Mensaje enviado con éxito!</h4>
                                            <p className="text-sm mt-1">Hemos recibido tu solicitud. Nos pondremos en contacto contigo lo más pronto posible.</p>
                                        </div>
                                    </div>
                                )}
                                {submitStatus === "error" && (
                                    <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl flex gap-3 text-red-700">
                                        <AlertCircle className="w-6 h-6 shrink-0" />
                                        <div>
                                            <h4 className="font-bold">Hubo un error</h4>
                                            <p className="text-sm mt-1">No pudimos enviar tu mensaje. Por favor, inténtalo nuevamente o comunícate por teléfono.</p>
                                        </div>
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {clientType === "natural" ? (
                                        // Persona Natural Fields
                                        <>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label htmlFor="nombre_natural" className="text-sm font-bold text-gray-700 block">Nombre Completo *</label>
                                                    <input type="text" id="nombre_natural" name="nombre" placeholder="Tu nombre y apellidos" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label htmlFor="dni_natural" className="text-sm font-bold text-gray-700 block">DNI *</label>
                                                    <input type="text" id="dni_natural" name="dni" placeholder="12345678" pattern="[0-9]{8}" maxLength={8} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        // Empresa Fields
                                        <>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label htmlFor="nombre_empresa" className="text-sm font-bold text-gray-700 block">Nombre del Contacto *</label>
                                                    <input type="text" id="nombre_empresa" name="nombre" placeholder="Nombre del representante" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                                </div>
                                                <div className="space-y-2">
                                                    <label htmlFor="razon_social" className="text-sm font-bold text-gray-700 block">Razón Social *</label>
                                                    <input type="text" id="razon_social" name="razon_social" placeholder="Nombre legal de la empresa" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                                </div>
                                            </div>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div className="space-y-2">
                                                    <label htmlFor="ruc_empresa" className="text-sm font-bold text-gray-700 block">RUC *</label>
                                                    <input type="text" id="ruc_empresa" name="ruc" placeholder="20123456789" pattern="[0-9]{11}" maxLength={11} required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* Common Fields */}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="telefono" className="text-sm font-bold text-gray-700 block">Teléfono / Celular *</label>
                                            <input type="tel" id="telefono" name="telefono" placeholder="999 999 999" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-bold text-gray-700 block">Correo Electrónico *</label>
                                            <input type="email" id="email" name="email" placeholder="tu@email.com" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="servicio" className="text-sm font-bold text-gray-700 block">Tipo de Servicio *</label>
                                        <select id="servicio" name="servicio" required defaultValue="" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px_auto] bg-no-repeat bg-[position:right_1rem_center]">
                                            <option value="" disabled>Selecciona un servicio</option>
                                            {services.map(s => <option key={s} value={s}>{s}</option>)}
                                        </select>
                                    </div>

                                    <div className="space-y-2">
                                        <label htmlFor="mensaje" className="text-sm font-bold text-gray-700 block">Mensaje / Detalles Adicionales</label>
                                        <textarea id="mensaje" name="mensaje" rows={4} placeholder="Bríndanos más detalles sobre tu requerimiento..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-y"></textarea>
                                    </div>

                                    <div className="pt-2">
                                        <label className="flex items-start gap-3 cursor-pointer group">
                                            <div className="relative flex items-center mt-1">
                                                <input type="checkbox" required className="peer sr-only" />
                                                <div className="w-5 h-5 border-2 border-gray-300 rounded peer-checked:bg-primary peer-checked:border-primary peer-focus:ring-2 peer-focus:ring-primary/20 transition-all flex items-center justify-center">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-white opacity-0 peer-checked:opacity-100" />
                                                </div>
                                            </div>
                                            <span className="text-sm text-gray-600 leading-relaxed font-medium">
                                                Acepto la política de privacidad y autorizo el tratamiento de mis datos personales de acuerdo a la ley de protección de datos.
                                            </span>
                                        </label>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary-light focus:ring-4 focus:ring-primary/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group shadow-lg shadow-primary/20"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    Enviando...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                                    Enviar Solicitud
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Map Section */}
            <section className="h-[400px] md:h-[500px] relative w-full border-t border-gray-200">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.5511661040567!2d-77.0057!3d-12.1086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8630c0a9c5f%3A0x0!2sCalle%20Halcones%20260%2C%20Surquillo%2015038!5e0!3m2!1ses!2spe!4v1702800000000!5m2!1ses!2spe"
                    className="absolute inset-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación IO Group"
                />
                {/* Overlay to ensure scrolling isn't immediately hijacked */}
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]" />
            </section>

            {/* Final CTA */}
            <section className="bg-primary pt-16 pb-24 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-dark to-primary" />
                <div className="container relative z-10 mx-auto px-4 md:px-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">¿Necesitas ayuda inmediata?</h2>
                    <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                        Nuestro equipo de atención al cliente está disponible para resolver tus urgencias.
                    </p>
                    <a
                        href="tel:+51997571262"
                        className="inline-flex items-center gap-3 bg-white text-primary font-bold py-4 px-8 rounded-full hover:bg-gray-50 hover:scale-105 transition-all shadow-xl"
                    >
                        <Phone className="w-5 h-5" /> Llamar Ahora: +51 997 571 262
                    </a>
                </div>
            </section>

            <Footer />
        </div>
    );
}
