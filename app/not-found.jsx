import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Página não encontrada",
  description: "A página solicitada não existe ou foi movida.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-24 bg-brand-light text-brand-dark">
      <div className="w-full max-w-2xl text-center">
        <Link
          href="/"
          aria-label="vIRos Lab's — página inicial"
          className="mx-auto mb-8 inline-flex rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          <Image
            src="/viros.jpg"
            alt="Logótipo da vIRos Lab's"
            width={88}
            height={88}
            priority
            className="size-20 rounded-2xl object-cover"
          />
        </Link>
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.24em] text-brand-blue">
          Erro 404
        </p>
        <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
          Página não encontrada
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-slate-600">
          O endereço que tentou visitar não existe ou foi movido.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-blue px-8 py-4 font-semibold text-white shadow-lg shadow-brand-blue/20 transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          Voltar à página inicial
        </Link>
      </div>
    </main>
  );
}
