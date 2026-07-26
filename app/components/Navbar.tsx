import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import MenuIcon from './icons/menuIcon'
import { SECTION_IDS } from '../data';
import { useTranslation } from 'react-i18next';
import Image from "next/image";
import logo from '../favicon.ico';

function Navbar() {
    const { t } = useTranslation();

    const SECTIONS = SECTION_IDS.map((id) => ({ id, label: t(`nav.${id}`) }));
    const [isOpen, setIsOpen] = useState(false);
    const [hideNav, setHideNav] = useState(false);

    useEffect(() => {
        let lastScroll = 0;

        const handleScroll = () => {
            const currentScroll = window.scrollY;

            if (currentScroll > lastScroll && currentScroll > 100) {
                // bajando
                setHideNav(true);
            } else {
                // subiendo
                setHideNav(false);
            }

            lastScroll = currentScroll;
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Bloquea el scroll del body cuando el menú mobile está abierto
    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Cierra el menú mobile si se agranda la pantalla a desktop
    useEffect(() => {
        const mql = window.matchMedia("(min-width: 1024px)");
        const handleChange = (e: MediaQueryListEvent) => {
            if (e.matches) setIsOpen(false);
        };
        mql.addEventListener("change", handleChange);
        return () => mql.removeEventListener("change", handleChange);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 lg:py-4 transition-transform duration-300 ${hideNav ? "-translate-y-full" : "translate-y-0"
                }`}
        >
            <div className="logo shrink-0">
                <Image src={logo} width={30} height={30} alt="logo" />
            </div>

            {/* Menú desktop */}
            <div className="hidden lg:flex flex-row items-center gap-6">
                {SECTIONS.map((section) => (
                    <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="hover:text-accent transition-colors"
                    >
                        {section.label}
                    </a>
                ))}
                <LanguageToggle />
            </div>

            {/* Botón hamburguesa */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden relative z-50 p-2 shrink-0"
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isOpen}
            >
                {isOpen ? (
                    <span className="relative block w-6 h-6">
                        <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-current rotate-45" />
                        <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-current -rotate-45" />
                    </span>
                ) : (
                    <MenuIcon size={24} />
                )}
            </button>


            {isOpen && typeof document !== "undefined" && createPortal(
                <div className="lg:hidden fixed inset-0 h-dvh w-dvw bg-background backdrop-blur-sm flex flex-col items-center justify-center gap-8 z-40 px-6">
                    {SECTIONS.map((section) => (
                        <a
                            key={section.id}
                            href={`#${section.id}`}
                            onClick={() => setIsOpen(false)}
                            className="text-text text-xl hover:text-accent transition-colors"
                        >
                            {section.label}
                        </a>
                    ))}
                    <LanguageToggle />
                </div>,
                document.body
            )}
        </nav>
    )
}

function LanguageToggle() {
    const { i18n } = useTranslation()
    function changeLanguage(lang: 'es' | 'en') {
        i18n.changeLanguage(lang)
    }
    return (
        <button
            type="button"
            onClick={() => { changeLanguage(i18n.language === 'es' ? 'en' : 'es') }}
            className="glass px-3 py-1 text-sm"
            aria-label={i18n.language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
        >
            {i18n.language === 'es' ? 'EN' : 'ES'}
        </button>
    );
}

export default Navbar