

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Reusing the data structure, this would ideally come from a CMS or API
const allNewsItems = [
    {
        id: 1,
        category: "Boletines",
        date: "27 NOV. 2025",
        title: "Movimiento Ciudadano, fuerza electoral en crecimiento.",
        excerpt: "El crecimiento sostenido del movimiento demuestra que la ciudadanía busca alternativas reales y concretas para el futuro.",
        image: "/images/ramon-familia.jpg",
    },
    {
        id: 2,
        category: "Noticias",
        date: "19 NOV. 2025",
        title: "Convocatoria Campamento Foro Nacional.",
        excerpt: "Jóvenes de todo el país se reunirán para debatir sobre gobernanza, participación ciudadana y el rol de las nuevas generaciones.",
        image: "/images/ramon-daza-hero.png",
    },
    {
        id: 3,
        category: "Boletines",
        date: "28 OCT. 2025",
        title: "Movimiento Ciudadano se posiciona como alternativa.",
        excerpt: "Las últimas encuestas reflejan un apoyo creciente a las propuestas de orden y confianza que impulsamos.",
        image: "/images/ramon-familia.jpg",
    },
    {
        id: 4,
        category: "Boletines",
        date: "1 OCT. 2025",
        title: "México tiene futuro, una alternativa real.",
        excerpt: "Construir un futuro mejor es posible si trabajamos unidos con una visión clara y pragmática.",
        image: "/images/ramon-daza-hero.png",
    },
    {
        id: 5,
        category: "Boletines",
        date: "25 SEP. 2025",
        title: "La juventud se levanta para construir futuro.",
        excerpt: "No somos el futuro, somos el presente que está tomando acción para transformar nuestra realidad.",
        image: "/images/ramon-familia.jpg",
    },
    {
        id: 6,
        category: "Prensa",
        date: "15 SEP. 2025",
        title: "Entrevista Exclusiva: La visión de Cochabamba 2030.",
        excerpt: "Ramón Daza detalla los puntos clave de su plan maestro para la modernización de la ciudad.",
        image: "/images/ramon-daza-hero.png",
    },
];

import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Noticias y Boletines",
    description: "Mantente informado sobre las actividades de campaña, propuestas y noticias de Ramón Daza.",
};

export default function NoticiasPage() {
    return (
        <main className="min-h-screen bg-slate-50">
            <Navbar />

            {/* Header Space */}
            <div className="h-20 bg-white"></div>

            {/* Page Header */}
            <section className="bg-white py-12 md:py-20 border-b border-gray-100">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight mb-4">
                        NOTICIAS
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Mantente informado sobre nuestras actividades, propuestas y la actualidad de nuestra campaña.
                    </p>
                </div>
            </section>

            {/* Grid Section */}
            <section className="py-16">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    {/* Featured Item (First one) */}
                    <div className="mb-12">
                        <Link href={`/noticias/1`} className="group grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300">
                            <div className="relative h-64 md:h-96 w-full overflow-hidden">
                                <Image
                                    src={allNewsItems[0].image}
                                    alt={allNewsItems[0].title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                                    Destacado
                                </div>
                            </div>
                            <div className="p-8 md:p-12">
                                <div className="text-sm font-bold text-orange-500 mb-2">{allNewsItems[0].category} | {allNewsItems[0].date}</div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors">
                                    {allNewsItems[0].title}
                                </h2>
                                <p className="text-gray-600 text-lg mb-6">
                                    {allNewsItems[0].excerpt}
                                </p>
                                <span className="inline-flex items-center text-sm font-bold text-gray-900 border-b-2 border-gray-900 pb-0.5 group-hover:border-orange-500 group-hover:text-orange-500 transition-all">
                                    LEER MÁS
                                </span>
                            </div>
                        </Link>
                    </div>

                    {/* Grid of remaining items */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {allNewsItems.slice(1).map((item) => (
                            <Link key={item.id} href={`/noticias/${item.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                                <div className="relative h-60 w-full overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[10px] font-bold text-gray-800 uppercase tracking-wider">
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="text-xs font-bold text-orange-500 mb-2">{item.date}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-grow">
                                        {item.excerpt}
                                    </p>
                                    <div className="mt-auto">
                                        <span className="text-xs font-bold text-gray-400 group-hover:text-orange-500 transition-colors flex items-center gap-1">
                                            LEER NOTA COMPLETA
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Pagination / Load More */}
                    <div className="mt-16 text-center">
                        <button className="inline-block border-2 border-gray-200 text-gray-500 font-bold py-3 px-8 rounded-full hover:border-orange-500 hover:text-orange-500 transition-all">
                            CARGAR MÁS NOTICIAS
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
