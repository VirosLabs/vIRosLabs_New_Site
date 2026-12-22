"use client";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const whatsappNumber = "244929277043";
  const emails = [
    { address: "geral@viroslabs.com", label: "Informações gerais" },
    { address: "contacto@viroslabs.com", label: "Contacto e orçamentos" },
    { address: "suporte@viroslabs.com", label: "Suporte técnico" },
  ];

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Olá ViRoS Lab's! Gostaria de solicitar um orçamento para um projeto."
  )}`;

  return (
    <section id="contacto" className="py-24 bg-brand-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-blue font-semibold uppercase tracking-widest text-sm mb-2">Contacto</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Vamos construir algo juntos?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Fale connosco diretamente pelo WhatsApp ou envie um e-mail. Respondemos em até 24h.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-green-500 hover:shadow-2xl hover:shadow-green-500/10 transition-all"
          >
            <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
              <MessageCircle className="text-green-600 group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-brand-dark">WhatsApp</h3>
            <p className="text-gray-600 mb-4">Resposta rápida e direta com a nossa equipa.</p>
            <span className="text-green-600 font-semibold group-hover:underline">+244 929 277 043 →</span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.1 }}
            className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-brand-blue hover:shadow-2xl hover:shadow-brand-blue/10"
          >
            <div className="w-14 h-14 rounded-full bg-brand-blue/10 flex items-center justify-center mb-6 group-hover:bg-brand-blue transition-colors">
              <Mail className="text-brand-blue group-hover:text-white transition-colors" size={28} />
            </div>
            <h3 className="text-2xl font-bold mb-2 text-brand-dark">E-mail</h3>
            <p className="mb-4 text-gray-600">Escolha o endereço mais adequado ao seu pedido.</p>
            <ul className="space-y-3">
              {emails.map(({ address, label }) => (
                <li key={address}>
                  <a
                    href={`mailto:${address}`}
                    className="inline-flex flex-col rounded-lg text-brand-blue transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
                  >
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="font-semibold">{address}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-3">
            <MapPin className="text-brand-blue" size={20} />
            <span>Luanda, Angola - Atendimento remoto global</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="text-brand-blue" size={20} />
            <span>Seg–Sex, 08h–18h (WAT)</span>
          </div>
        </div>
      </div>
    </section>
  );
}