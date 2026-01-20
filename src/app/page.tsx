// app/page.tsx
import type { Metadata } from "next";
import HomeBook from "./components/HomeBook";

export const metadata: Metadata = {
  title: "Book | Paolo Pizarro Studio – Diseño, Motion, Filmmaker y Fotografía",
  description:
    "Book profesional multidisciplinario: diseño gráfico, motion graphics, filmmaker y fotografía. Proyectos curados con contexto, proceso y resultados.",
  alternates: {
    canonical: "https://paolopizarrostudio.studio/es",
    languages: {
      es: "https://paolopizarrostudio.studio/es",
      en: "https://paolopizarrostudio.studio/en",
    },
  },
  openGraph: {
    title: "Book | Paolo Pizarro Studio",
    description:
      "Muestra curada de proyectos en diseño, motion graphics, filmmaker y fotografía.",
    url: "https://paolopizarrostudio.studio/es",
    siteName: "Paolo Pizarro Studio",
    images: [{ url: "/og-image-es.jpg", width: 1200, height: 630, alt: "Paolo Pizarro Studio – Book" }],
    type: "website",
    locale: "es_BO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Book | Paolo Pizarro Studio",
    description: "Proyectos destacados en diseño, motion, filmmaker y fotografía.",
    images: ["/og-image-es.jpg"],
    creator: "@paolopizarro",
  },
};

export default function Page() {
  return <HomeBook />;
}
