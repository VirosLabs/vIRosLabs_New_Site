"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Clock } from "lucide-react";

function padDate(value) {
  return String(value).padStart(2, "0");
}

function toDateKey(year, month, day) {
  return `${year}-${padDate(month)}-${padDate(day)}`;
}

function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function addUtcDays(date, days) {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result;
}

function getWeekdayNumber(shortName) {
  return {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  }[shortName];
}

function getAngolaHoliday(dateKey) {
  const year = Number(dateKey.slice(0, 4));
  const easter = getEasterSunday(year);
  const [monthName, dayName] = dateKey.slice(5).split("-");
  const monthNames = [
    "Jan",
    "Fev",
    "Mar",
    "Abr",
    "Mai",
    "Jun",
    "Jul",
    "Ago",
    "Set",
    "Out",
    "Nov",
    "Dez",
  ];
  const dateLabel = `${Number(dayName)} ${monthNames[Number(monthName) - 1]}`;

  const fixedHolidays = [
    [1, 1, "Ano Novo", "Feriado nacional e internacional"],
    [2, 4, "Dia dos Mártires da Colonização", "Feriado nacional"],
    [3, 8, "Dia da Mulher", "Feriado nacional e internacional"],
    [4, 4, "Dia da Paz", "Feriado nacional"],
    [4, 5, "Fundação da vIRos Lab's", "Aniversário da empresa"],
    [5, 1, "Dia do Trabalhador", "Feriado nacional e internacional"],
    [6, 1, "Dia Mundial da Criança", "Feriado internacional"],
    [7, 25, "Dia da Criança Africana", "Feriado internacional"],
    [9, 17, "Dia dos Heróis", "Feriado nacional"],
    [11, 2, "Dia dos Fiéis Defuntos", "Feriado nacional"],
    [11, 11, "Dia da Independência", "Feriado nacional"],
    [12, 25, "Natal e Dia da Família", "Feriado nacional e internacional"],
  ];

  const easterHolidays = [
    [addUtcDays(easter, -2), "Sexta-feira Santa"],
    [easter, "Domingo de Páscoa"],
    [addUtcDays(easter, -48), "Carnaval"],
  ];

  for (const [month, day, name, type] of fixedHolidays) {
    if (dateKey === toDateKey(year, month, day)) {
      return {
        date: dateLabel,
        name,
        type,
      };
    }
  }

  for (const [date, name] of easterHolidays) {
    if (
      dateKey ===
      toDateKey(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate())
    ) {
      return {
        date: dateLabel,
        name,
        type: "Feriado nacional",
      };
    }
  }
  return null;
}

export default function Contact() {
  const whatsappNumber = "244929277043";
  const emails = [
    { address: "geral@viroslabs.com", label: "Informações gerais" },
    { address: "contacto@viroslabs.com", label: "Contacto e orçamentos" },
    { address: "suporte@viroslabs.com", label: "Suporte técnico" },
  ];

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Olá vIRos Lab's! Gostaria de solicitar um orçamento para um projeto."
  )}`;

  const [openingStatus, setOpeningStatus] = useState(null);

  useEffect(() => {
    const updateOpeningStatus = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Luanda",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(now);

      const values = Object.fromEntries(
        parts
          .filter((part) => part.type !== "literal")
          .map((part) => [part.type, part.value])
      );

      const dateKey = `${values.year}-${values.month}-${values.day}`;
      const minutes = Number(values.hour) * 60 + Number(values.minute);
      const holiday = getAngolaHoliday(dateKey);
      const weekday = getWeekdayNumber(values.weekday);

      let isOpen = false;
      let closesAt = null;

      if (!holiday && weekday >= 1 && weekday <= 5) {
        isOpen = minutes >= 7 * 60 + 30 && minutes < 17 * 60;
        closesAt = "17h00";
      } else if (!holiday && weekday === 6) {
        isOpen = minutes >= 7 * 60 + 30 && minutes < 13 * 60;
        closesAt = "13h00";
      }

      setOpeningStatus({
        isOpen,
        holiday,
        weekday,
        minutes,
        closesAt,
      });
    };

    updateOpeningStatus();
    const intervalId = window.setInterval(updateOpeningStatus, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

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
                <p className="mt-1 text-base font-bold text-brand-dark">07:30 - 17:00</p>
              </div>
              <div className="bg-white px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Sábado
                </p>
                <p className="mt-1 text-base font-bold text-brand-dark">07:30 - 13:00</p>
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
      </div>
    </section>
  );
}