// app/page.tsx
import type { Metadata } from "next";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ClimaPerfecto from "./components/ClimaPerfecto";
import BioSummary from "./components/BioSummary";
import Footer from "./components/Footer";
import NewsCarousel from "./components/NewsCarousel";
export const metadata: Metadata = {
  title: "Ramón Daza | Alcalde Cochabamba 2026 - Clima Perfecto",
  description: "Sitio oficial de Ramón Daza, candidato a la Alcaldía de Cochabamba. Conoce nuestra propuesta 'Clima Perfecto' para una ciudad que funciona.",
  openGraph: {
    title: "Ramón Daza Alcalde 2026",
    description: "Orden, servicios y oportunidades para Cochabamba.",
    images: [{ url: "/images/ramon-daza-og.jpg" }], // Asegúrate de tener esta imagen
    type: "website",
  },
};



export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <NewsCarousel />
      <BioSummary />
      <ClimaPerfecto />
      {/* Secciones adicionales como Donaciones se pueden llamar aquí */}
      <section className="bg-orange-500 py-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Haz que el cambio suceda</h2>
        <p className="mb-6">Tu apoyo es fundamental para construir la Cochabamba del futuro.</p>
        <a href="/donaciones" className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition">
          DONAR AHORA
        </a>
      </section>
      <Footer />
    </main>
  );
}