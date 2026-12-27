"use client";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const points = [
  "Equipa multidisciplinar de developers, designers e game devs",
  "Metodologias ágeis e entregas contínuas",
  "Código limpo, escalável e documentado",
  "Suporte pós-lançamento e manutenção",
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-brand-dark text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
        >
          <p className="text-brand-blue font-semibold uppercase tracking-widest text-sm mb-2">Sobre Nós</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Somos o <span className="text-brand-blue">vIRos Lab&apos;s</span> - o laboratório onde ideias viram software.
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            Nascemos da paixão por resolver problemas com tecnologia. Do primeiro rascunho ao deploy final,
            transformamos conceitos em produtos digitais robustos, com foco em performance, usabilidade e inovação.
          </p>
          <ul className="space-y-3">
            {points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-200">
                <CheckCircle2 className="text-brand-blue shrink-0 mt-0.5" size={20} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { n: "5+", l: "Projetos entregues" },
            { n: "3+", l: "Clientes satisfeitos" },
            { n: "5+", l: "Anos de experiência" },
            { n: "100%", l: "Dedicação" },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-brand-blue transition-colors"
            >
              <div className="text-4xl font-bold text-brand-blue mb-1">{s.n}</div>
              <div className="text-sm text-gray-400">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}