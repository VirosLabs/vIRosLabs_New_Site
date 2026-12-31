"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { CONTACT_EMAILS, WHATSAPP_LINK } from "../site-config";
import {
  getCurrentOpeningStatus,
  formatMinutes,
  OPENING_HOURS,
} from "../../lib/holidays";

import { services } from "../../lib/content";

const SERVICES_OPTIONS = services.map((service) => service.title);

export default function Contact() {
  const [openingStatus, setOpeningStatus] = useState(null);

  useEffect(() => {
    const updateOpeningStatus = () => {
      setOpeningStatus(getCurrentOpeningStatus());
    };

    updateOpeningStatus();
    const intervalId = window.setInterval(updateOpeningStatus, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [formStatus, setFormStatus] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    setFormStatus("sending");

    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Falha ao enviar");
        }
        setForm({ name: "", email: "", service: "", message: "" });
        setFormStatus("sent");
      })
      .catch(() => setFormStatus("error"));
  }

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
            href={WHATSAPP_LINK}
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
              {CONTACT_EMAILS.map(({ address, label }) => (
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
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-blue/10">
                  <Clock className="text-brand-blue" size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-dark">Horário de atendimento</p>
                  <p className="text-xs text-slate-500">Horário de Luanda - WAT</p>
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${
                  openingStatus?.isOpen
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                <span
                  className={`size-2 rounded-full ${
                    openingStatus?.isOpen ? "bg-green-500" : "bg-red-500"
                  }`}
                  aria-hidden="true"
                />
                {openingStatus?.isOpen
                  ? "Aberto agora"
                  : openingStatus?.holiday
                    ? "Encerrado por feriado"
                    : openingStatus
                      ? "Fechado agora"
                      : "Verificando"}
              </span>
            </div>

            <div className="grid gap-px bg-slate-100 sm:grid-cols-2">
              <div className="bg-white px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Segunda a sexta
                </p>
                <p className="mt-1 text-base font-bold text-brand-dark">
                  {formatMinutes(OPENING_HOURS.weekdays.start)} - {formatMinutes(OPENING_HOURS.weekdays.end)}
                </p>
              </div>
              <div className="bg-white px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Sábado
                </p>
                <p className="mt-1 text-base font-bold text-brand-dark">
                  {formatMinutes(OPENING_HOURS.saturday.start)} - {formatMinutes(OPENING_HOURS.saturday.end)}
                </p>
              </div>
            </div>

            <div className="px-5 py-3 text-sm text-slate-500">
              Domingo - encerrado
            </div>

            {openingStatus?.holiday ? (
              <div className="mx-5 mb-5 rounded-xl border border-red-100 bg-red-50/70 px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-wider text-red-500">
                  Feriado de hoje
                </p>
                <p className="mt-1 font-bold text-red-800">
                  {openingStatus.holiday.date} - {openingStatus.holiday.name}
                </p>
                <p className="mt-0.5 text-xs text-red-600">{openingStatus.holiday.type}</p>
              </div>
            ) : openingStatus?.isOpen ? (
              <div className="mx-5 mb-5 rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">
                Fecha às {openingStatus.closesAt} (WAT)
              </div>
            ) : openingStatus ? (
              <div className="mx-5 mb-5 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
                Retorno no próximo período de atendimento
              </div>
            ) : null}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid gap-4 rounded-2xl border border-gray-100 bg-white p-6 md:grid-cols-2 md:gap-6"
        >
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-brand-dark mb-1">
              Nome
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-brand-dark mb-1">
              E-mail
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-service" className="block text-sm font-semibold text-brand-dark mb-1">
              Serviço
            </label>
            <select
              id="contact-service"
              required
              value={form.service}
              onChange={(event) => setForm({ ...form, service: event.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
            >
              <option value="">Selecione</option>
              {SERVICES_OPTIONS.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-brand-dark mb-1">
              Mensagem
            </label>
            <textarea
              id="contact-message"
              required
              rows={3}
              value={form.message}
              onChange={(event) => setForm({ ...form, message: event.target.value })}
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-brand-blue focus:outline-none"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="rounded-full bg-brand-blue px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-blue/20 transition-all hover:bg-blue-700 disabled:opacity-60"
            >
              {formStatus === "sending" ? "A enviar..." : "Enviar mensagem"}
            </button>
          </div>
        </form>
        {formStatus === "sent" && (
          <p className="mt-4 text-sm font-semibold text-green-700">
            Obrigado! A sua mensagem foi enviada.
          </p>
        )}
        {formStatus === "error" && (
          <p className="mt-4 text-sm font-semibold text-red-600">
            Não foi possível enviar. Tente novamente mais tarde.
          </p>
        )}
      </div>
    </section>
  );
}
