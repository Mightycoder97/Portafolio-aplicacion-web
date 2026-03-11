"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

    const navLinks = [
        { name: "Inicio", path: "/" },
        { name: "Nosotros", path: "/nosotros" },
        { name: "Servicios", path: "/servicios" },
        { name: "Blog", path: "/blog" },
    ];

    return (
        <>
            <nav
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 border-b border-black/10 backdrop-blur-[20px] bg-white/70",
                    scrolled ? "shadow-sm bg-white/90 py-2" : "py-3"
                )}
            >
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="hover:scale-[1.02] transform transition-transform">
                            <Image
                                src="/img/logos/logo-principal.png"
                                alt="IO Group"
                                width={120}
                                height={18}
                                priority
                                className="w-auto h-9"
                            />
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center space-x-8">
                            <ul className="flex space-x-6">
                                {navLinks.map((link) => (
                                    <li key={link.path}>
                                        <Link
                                            href={link.path}
                                            className={cn(
                                                "text-[15px] font-medium transition-colors hover:text-dark",
                                                pathname === link.path ? "text-primary" : "text-gray-700"
                                            )}
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contacto"
                                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium rounded-full bg-primary text-white hover:bg-primary-light transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(232,71,26,0.3)]"
                            >
                                <Phone className="w-4 h-4" />
                                Contáctanos
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 text-gray-700 hover:text-primary transition-colors"
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Wrapper */}
            <div
                className={cn(
                    "fixed inset-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300 lg:hidden",
                    mobileMenuOpen ? "opacity-100 visible h-[100dvh]" : "opacity-0 invisible h-0"
                )}
                style={{ top: "60px" }} // offset below header
            >
                <div className="flex flex-col h-full px-6 py-8 space-y-6">
                    <ul className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <li key={link.path} className="border-b border-gray-100 pb-4">
                                <Link
                                    href={link.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={cn(
                                        "text-xl font-medium block",
                                        pathname === link.path ? "text-primary" : "text-dark"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="/contacto"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-medium rounded-full bg-primary text-white w-full mt-4"
                    >
                        <Phone className="w-5 h-5" />
                        Contáctanos
                    </Link>
                </div>
            </div>
        </>
    );
}
