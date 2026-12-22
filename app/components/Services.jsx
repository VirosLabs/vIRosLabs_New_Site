"use client";
import { motion } from "framer-motion";
import { Globe, Smartphone, Gamepad2, Database, Cloud, Code2 } from "lucide-react";

const services = [
  { icon: <Globe size={32} />, title: "Websites & Landing Pages", desc: "Sites institucionais, e-commerce e landing pages de alta conversão." },
  { icon: <Smartphone size={32} />, title: "Apps Mobile", desc: "Aplicações nativas e multiplataforma (iOS e Android)." },
  { icon: <Gamepad2 size={32} />, title: "Jogos", desc: "Jogos 2D/3D, gamificação e experiências interativas." },
  { icon: <Database size={32} />, title: "Sistemas Sob Medida", desc: "ERPs, CRMs e plataformas personalizadas para o seu negócio." },
  { icon: <Cloud size={32} />, title: "Cloud & DevOps", desc: "Infraestrutura escalável, deploy e manutenção contínua." },
  { icon: <Code2 size={32} />, title: "Consultoria Tech", desc: "Arquitetura de software, auditoria e mentoria técnica." },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-blue font-semibold uppercase tracking-widest text-sm mb-2">O que fazemos</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Serviços</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Do conceito ao lançamento, entregamos soluções digitais completas e escaláveis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 100, damping: 18 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 hover:border-brand-blue hover:shadow-xl hover:shadow-brand-blue/10 transition-all group"
            >
              <div className="text-brand-blue mb-4 group-hover:scale-110 transition-transform">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-brand-dark">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}