"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Calendar, User, Clock, ArrowRight, Search, Folder, Tags, FileText, Truck, Hospital, Laptop, Flame, Factory, GraduationCap } from "lucide-react";



export default function Blog() {
    const posts = [
        {
            id: "transporte-residuos-biocontaminados",
            title: "Requisitos para el transporte seguro de residuos biocontaminados",
            desc: "Guía completa sobre los requisitos legales y técnicos para el transporte de residuos biocontaminados en el Perú.",
            category: "Transporte",
            date: "10 Dic 2025",
            icon: Truck
        },
        {
            id: "gestion-residuos-hospitalarios",
            title: "Gestión de residuos hospitalarios: Buenas prácticas para clínicas",
            desc: "Descubre las mejores prácticas para la gestión adecuada de residuos en establecimientos de salud.",
            category: "Salud",
            date: "5 Dic 2025",
            icon: Hospital
        },
        {
            id: "sigersol-guia-completa",
            title: "Cómo declarar manifiestos en la plataforma SIGERSOL paso a paso",
            desc: "Tutorial completo para realizar correctamente tus declaraciones en el sistema SIGERSOL.",
            category: "SIGERSOL",
            date: "28 Nov 2025",
            icon: Laptop
        },
        {
            id: "incineracion-vs-otros-metodos",
            title: "Ventajas de la incineración controlada vs. otros métodos de tratamiento",
            desc: "Comparativa de los diferentes métodos de tratamiento de residuos peligrosos y sus beneficios.",
            category: "Tratamiento",
            date: "20 Nov 2025",
            icon: Flame
        },
        {
            id: "residuos-industriales-clasificacion",
            title: "Residuos industriales: Clasificación y manejo responsable",
            desc: "Aprende a clasificar correctamente los residuos industriales y las mejores prácticas de manejo.",
            category: "Industria",
            date: "15 Nov 2025",
            icon: Factory
        },
        {
            id: "capacitacion-manejo-respel",
            title: "Importancia de la capacitación del personal en manejo de RESPEL",
            desc: "Por qué es fundamental capacitar a tu equipo en el manejo seguro de residuos peligrosos.",
            category: "Capacitación",
            date: "8 Nov 2025",
            icon: GraduationCap
        }
    ];

    const categories = [
        { name: "Normativas", count: 8 },
        { name: "Transporte", count: 5 },
        { name: "Tratamiento", count: 6 },
        { name: "SIGERSOL", count: 4 },
        { name: "Capacitación", count: 3 },
        { name: "Industria", count: 7 }
    ];

    const tags = ["Residuos peligrosos", "DIGESA", "OEFA", "SIGERSOL", "Incineración", "Transporte", "Normativas", "Capacitación"];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <Navbar />

            {/* Page Header */}
            <header className="pt-32 pb-16 bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 md:px-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">Blog</h1>
                    <div className="inline-flex items-center space-x-2 text-sm text-gray-500 font-medium">
                        <Link href="/" className="hover:text-primary transition-colors">Inicio</Link>
                        <span>/</span>
                        <span className="text-gray-900">Blog</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 py-16">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col lg:flex-row gap-12">

                        {/* Main Content */}
                        <div className="w-full lg:w-2/3">

                            {/* Featured Post */}
                            <article className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 mb-12 group">
                                <div className="relative h-64 md:h-80 w-full overflow-hidden">
                                    <Image
                                        src="/img/blog/OEFA.jpg"
                                        alt="Nueva normativa MINSA 2025"
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                                <div className="p-8 md:p-10">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider">
                                            Normativas
                                        </span>
                                        <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold uppercase tracking-wider">
                                            Destacado
                                        </span>
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 leading-tight group-hover:text-primary transition-colors">
                                        <Link href="/blog/normativa-oefa-2024">
                                            Nueva normativa MINSA 2025: Lo que debes saber sobre la gestión de residuos peligrosos
                                        </Link>
                                    </h3>
                                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                                        Conoce los cambios más importantes en la normativa ambiental que afectan a las empresas generadoras de residuos peligrosos.
                                        Te explicamos paso a paso cómo cumplir con los nuevos requisitos.
                                    </p>
                                    <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-gray-500 font-medium mb-8">
                                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> 15 Dic 2025</div>
                                        <div className="flex items-center gap-2"><User className="w-4 h-4" /> Equipo IO Group</div>
                                        <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> 8 min de lectura</div>
                                    </div>
                                    <Link
                                        href="/blog/normativa-oefa-2024"
                                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-light transition-colors"
                                    >
                                        Leer más <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>
                            </article>

                            {/* Post Grid */}
                            <div className="grid md:grid-cols-2 gap-8">
                                {posts.map((post, i) => (
                                    <article key={i} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
                                        <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center border-b border-gray-100">
                                            <post.icon className="w-16 h-16 text-gray-300 group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                                        </div>
                                        <div className="p-6 md:p-8 flex flex-col flex-1">
                                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4 self-start">
                                                {post.category}
                                            </span>
                                            <h4 className="text-xl font-bold text-gray-900 mb-3 leading-tight group-hover:text-primary transition-colors">
                                                <Link href={`/blog/${post.id}`}>{post.title}</Link>
                                            </h4>
                                            <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-1">
                                                {post.desc}
                                            </p>
                                            <div className="flex items-center gap-2 text-sm text-gray-500 font-medium pt-4 border-t border-gray-100 mt-auto">
                                                <Calendar className="w-4 h-4" /> {post.date}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {/* Pagination Info */}
                            <div className="mt-12 text-center text-gray-500 font-medium">
                                <p>Mostrando 7 artículos</p>
                            </div>

                        </div>

                        {/* Sidebar */}
                        <div className="w-full lg:w-1/3 space-y-8">

                            {/* Search */}
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h5 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                    <Search className="w-5 h-5 text-primary" /> Buscar
                                </h5>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Buscar artículos..."
                                        className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 px-5 pr-12 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                                    />
                                    <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-light transition-colors">
                                        <Search className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>

                            {/* Categories */}
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h5 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                    <Folder className="w-5 h-5 text-primary" /> Categorías
                                </h5>
                                <ul className="space-y-1">
                                    {categories.map((cat, i) => (
                                        <li key={i}>
                                            <Link href="#" className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0 group">
                                                <span className="text-gray-600 group-hover:text-primary font-medium transition-colors">{cat.name}</span>
                                                <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                                                    {cat.count}
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Recent Posts */}
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h5 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                    <Clock className="w-5 h-5 text-primary" /> Artículos Recientes
                                </h5>
                                <ul className="space-y-4">
                                    {[
                                        { title: "Nueva normativa OEFA 2025", date: "15 Dic 2025", link: "normativa-oefa-2024" },
                                        { title: "Transporte de residuos biocontaminados", date: "10 Dic 2025", link: "transporte-residuos-biocontaminados" },
                                        { title: "Gestión de residuos hospitalarios", date: "5 Dic 2025", link: "gestion-residuos-hospitalarios" }
                                    ].map((post, i) => (
                                        <li key={i} className="flex gap-4 group">
                                            <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                                <FileText className="w-6 h-6" />
                                            </div>
                                            <div className="py-1 flex flex-col justify-center">
                                                <Link href={`/blog/${post.link}`} className="text-gray-900 font-bold text-sm leading-tight hover:text-primary transition-colors mb-2 line-clamp-2">
                                                    {post.title}
                                                </Link>
                                                <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                                                    <Calendar className="w-3 h-3" /> {post.date}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Tags */}
                            <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h5 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                    <Tags className="w-5 h-5 text-primary" /> Etiquetas
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, i) => (
                                        <Link
                                            key={i}
                                            href="#"
                                            className="px-4 py-2 bg-gray-50 border border-gray-100 text-gray-600 rounded-full text-sm font-medium hover:bg-primary hover:text-white hover:border-primary transition-colors"
                                        >
                                            {tag}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Newsletter */}
                            <div className="bg-gradient-to-br from-primary-dark to-primary p-6 md:p-8 rounded-3xl shadow-lg relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                                <h5 className="text-white text-xl font-bold mb-3 relative z-10">Newsletter</h5>
                                <p className="text-white/80 text-sm mb-6 relative z-10">Suscríbete para recibir las últimas noticias y actualizaciones del sector.</p>
                                <form className="relative z-10" onSubmit={(e) => e.preventDefault()}>
                                    <div className="mb-4">
                                        <input
                                            type="email"
                                            placeholder="Tu correo electrónico"
                                            required
                                            className="w-full bg-black/20 border border-white/20 rounded-xl py-3 px-4 text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:bg-black/30 transition-all"
                                        />
                                    </div>
                                    <button type="submit" className="w-full bg-white text-primary font-bold py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors">
                                        Suscribirse
                                    </button>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
