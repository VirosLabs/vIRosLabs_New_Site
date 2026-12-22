"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const whatsappLink = `https://wa.me/244929277043?text=${encodeURIComponent(
    "Olá ViRoS Lab's, quero um orçamento!"
  )}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#servicos", label: "Serviços" },
    { href: "#projetos", label: "Projetos" },
    { href: "#sobre", label: "Sobre" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-md shadow-slate-900/5"
          : "bg-white/85"
      }`}
    >
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="ViRoS Lab's - página inicial"
        >
          <Image
            src="/viros.jpg"
            alt=""
            width={52}
            height={52}
            priority
            className="size-12 rounded-lg object-contain"
          />
          <span className="leading-none tracking-tighter">
            <span className="block text-xl font-bold text-brand-dark sm:text-2xl">
              <span className="text-brand-dark">v</span>
              <span className="text-brand-blue">IR</span>
              <span className="text-brand-dark">os</span>
            </span>
            <span className="mt-0.5 block text-[9px] font-bold tracking-[0.3em] text-brand-dark">
              LAB&apos;S
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1.5 lg:flex"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-white hover:text-brand-blue hover:shadow-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 items-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-blue/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-brand-blue/30 lg:inline-flex"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Fale no WhatsApp
        </a>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-brand-dark transition-colors hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navegação móvel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-slate-100 bg-white px-5 py-5 shadow-lg lg:hidden sm:px-6"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-brand-blue"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Fale no WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}