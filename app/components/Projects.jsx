"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  { title: "E-commerce FashionX", category: "Website", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80", link: "#" },
  { title: "App FitTrack", category: "Mobile", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80", link: "#" },
  { title: "Jogo SpaceRunner", category: "Jogo", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80", link: "#" },
  { title: "Sistema ERP GestorPro", category: "Sistema", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", link: "#" },
  { title: "Plataforma EduLearn", category: "Website", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80", link: "#" },
  { title: "App Delivery Rápido", category: "Mobile", image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80", link: "#" },
];

function ProjectCard({ project, index }) {
  const [imageStatus, setImageStatus] = useState("loading");

  return (
    <motion.a
      href={project.link}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.06, type: "spring", stiffness: 100, damping: 18 }}
      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200"
    >
      {imageStatus === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-slate-200 motion-reduce:animate-none"
        />
      )}
      {imageStatus !== "error" ? (
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          onLoad={() => setImageStatus("loaded")}
          onError={() => setImageStatus("error")}
          className={`object-cover transition-all duration-700 group-hover:scale-105 ${
            imageStatus === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div
          role="img"
          aria-label={`Pré-visualização indisponível: ${project.title}`}
          className="absolute inset-0 flex items-center justify-center bg-slate-200 text-sm text-slate-600"
        >
          Pré-visualização indisponível
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
          {project.category}
        </span>
        <h3 className="mt-1 flex items-center justify-between text-xl font-bold">
          {project.title}
          <ExternalLink size={18} className="opacity-0 transition-opacity group-hover:opacity-100" />
        </h3>
      </div>
    </motion.a>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-brand-blue font-semibold uppercase tracking-widest text-sm mb-2">Portfólio</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projetos que Falam por Nós</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Algumas das soluções que desenvolvemos para clientes em diferentes segmentos.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contacto" className="inline-block border-2 border-brand-dark text-brand-dark px-8 py-3 rounded-full font-semibold hover:bg-brand-dark hover:text-white transition-all">
            Quero um projeto assim
          </a>
        </div>
      </div>
    </section>
  );
}