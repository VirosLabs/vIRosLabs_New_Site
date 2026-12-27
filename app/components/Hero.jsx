"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const slides = [
  {
    image: "/programacao.jpg",
    word: "Websites",
    sub: "Sites modernos, rápidos e otimizados para SEO.",
  },
  {
    image: "/aplicativos.jpg",
    word: "Aplicativos",
    sub: "Apps mobile nativos e multiplataforma.",
  },
  {
    image: "/gamaes.jpg",
    word: "Jogos",
    sub: "Experiências interativas e gamificação.",
  },
  {
    image: "/sistemas.jpg",
    word: "Sistemas",
    sub: "Softwares sob medida para a sua empresa.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[index].image})` }}
        >
          <div className="absolute inset-0 bg-brand-dark/80" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
        <p className="text-brand-blue font-semibold tracking-widest uppercase mb-4 text-sm">
          vIRos Lab&apos;s - Programação &amp; Inovação
        </p>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
          Criamos{" "}
          <AnimatePresence mode="wait">
            <motion.span
              key={slides[index].word}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-brand-blue inline-block"
            >
              {slides[index].word}
            </motion.span>
          </AnimatePresence>
          <br />
          que impulsionam o seu negócio.
        </h1>

        <AnimatePresence mode="wait">
          <motion.p
            key={slides[index].sub}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            {slides[index].sub}
          </motion.p>
        </AnimatePresence>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contacto"
            className="bg-brand-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-xl shadow-brand-blue/40 flex items-center justify-center gap-2"
          >
            Pedir Orçamento <ArrowRight size={18} />
          </a>
          <a
            href="#projetos"
            className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-brand-dark transition-all"
          >
            Ver Projetos
          </a>
        </div>

        <div className="flex gap-2 justify-center mt-12">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-10 bg-brand-blue" : "w-4 bg-white/40"
              }`}
              aria-label={`Ir para slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}