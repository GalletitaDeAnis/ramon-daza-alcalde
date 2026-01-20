import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-50 pt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-16 lg:py-24 md:flex-row">
        {/* Texto */}
        <div className="z-10 md:w-1/2">
          <p className="mb-2 font-bold tracking-widest text-orange-500">COCHABAMBA 2026</p>

          <h1 className="mb-6 text-5xl font-black leading-none text-gray-900 md:text-7xl lg:text-8xl">
            ORDEN Y <br /> <span className="text-orange-500">CONFIANZA.</span>
          </h1>

          {/* FIX ESLINT: comillas escapadas */}
          <p className="mb-8 max-w-lg text-xl text-gray-600">
            &quot;No administramos la inercia, ordenamos el futuro para las próximas generaciones.&quot;
          </p>

          {/* CTA */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/es/ramon"
              className="inline-flex items-center justify-center rounded-lg bg-black px-8 py-4 font-bold text-white transition hover:bg-gray-800"
            >
              VER PROPUESTA
            </Link>

            <Link
              href="/es/sumate"
              className="inline-flex items-center justify-center rounded-lg border-2 border-orange-500 px-8 py-4 font-bold text-orange-500 transition hover:bg-orange-50"
            >
              UNIRSE AL EQUIPO
            </Link>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative mt-12 md:mt-0 md:w-1/2">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-orange-500 opacity-20 blur-3xl animate-pulse"
          />

          <div className="relative z-10 mx-auto w-full max-w-md">
            <Image
              src="/images/ramon-daza-hero.png"
              alt="Ramón Daza candidato"
              width={900}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
