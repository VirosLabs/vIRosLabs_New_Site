"use client";

import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";

export default function Footer() {
  function openCookieSettings() {
    window.dispatchEvent(new Event("viroslabs-open-cookie-settings"));
  }

  return (
    <footer className="bg-brand-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-bold tracking-tighter mb-4">
            <span>v</span>
            <span className="text-brand-blue">IR</span>
            <span>os</span>
            <span className="text-[10px] block tracking-widest mt-[-4px]">LAB&apos;S</span>
          </div>
          <p className="text-sm text-gray-400">Programação, inovação e soluções digitais sob medida.</p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Navegação</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="#servicos" className="hover:text-brand-blue">Serviços</Link></li>
            <li><Link href="#projetos" className="hover:text-brand-blue">Projetos</Link></li>
            <li><Link href="#sobre" className="hover:text-brand-blue">Sobre</Link></li>
            <li><Link href="#contacto" className="hover:text-brand-blue">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Serviços</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Websites</li>
            <li>Apps Mobile</li>
            <li>Jogos</li>
            <li>Sistemas Sob Medida</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Siga-nos</h4>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61591522237002"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-blue"
              aria-label="Facebook"
            >
              <Facebook size={20} />
            </a>
            <a
              href="https://www.instagram.com/viroslabs/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-blue"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-white/10 text-sm text-gray-500 text-center">
        <div>© {new Date().getFullYear()} vIRos Lab&apos;s. Todos os direitos reservados.</div>
        <button
          type="button"
          onClick={openCookieSettings}
          className="mt-3 text-gray-400 underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Gerir cookies e privacidade
        </button>
      </div>
    </footer>
  );
}