"use client";

import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/** ========= Tipos ========= */
type Theme = {
  ink: string;
  ink2: string;
  ink3: string;
  gold: string;
  paper: string;
  accent: string;
};

type KpiCase = {
  label: string;
  context: string;
  before: string;
  after: string;
  result: string;
};

type MemberMetric = {
  label: string;
  value: string;
};

type Member = {
  name: string;
  role: string;
  specialty: string;
  description: string;
  avatarSrc: string;
  cvHref?: string;
  phone?: string;
  whatsappHref?: string;
  focusAreas?: string[];
  metrics?: MemberMetric[];
  highlight?: boolean;
  hireHref?: string;
  hireLabel?: string;
  bullets?: string[];
};

type GalleryItem = {
  kind: "image" | "video";
  src: string;
  thumb?: string;
  title: string;
  note?: string;
};

/** ========= Helper YouTube / Video ========= */
function YouTubeEmbed({
  id,
  title,
  aspect = "aspect-video",
}: {
  id: string;
  title?: string;
  aspect?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-xl shadow ${aspect}`}>
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube.com/embed/${id}`}
        title={title || "Video"}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

/** ========= Página principal ========= */
export default function SumatePitchPage() {
  const C: Theme = {
/*
    // Morado principal Súmate (títulos, textos fuertes)
    ink: "#430956",
    // Morado más oscuro para fondos / contrastes
    ink2: "#2C0640",
    // Rojo del corazón del logo, solo para detalles puntuales
    ink3: "#E1321C",
    // Lila/morado brillante en vez de “naranja”
    gold: "#C084FC",
    // Fondo claro
    paper: "#FFFFFF",
    // Morado vivo para botones, chips, acentos
    accent: "#7C3AED",
*/
/*
    // Morado principal de Súmate (fondo)
    ink: "#430956",
    // Morado aún más oscuro para textos fuertes / títulos
    ink2: "#290237",
    // Rojo del corazón / “APB”
    ink3: "#D62100",
    // Naranja-rojo un poco más claro para detalles y barras
    gold: "#FF6B3D",
    // Fondo claro
    paper: "#FFFFFF",
    // Color de acento (botones, chips, etc.)
    accent: "#D62100",
*/
/*
    ink: "#111827",
    ink2: "#0b2559",
    ink3: "#e11d48", // acento “campaña”
    gold: "#f59e0b",
    paper: "#ffffff",
    accent: "#2563eb",
*/
    ink: "#111827",
    ink2: "#0b2559",
    ink3: "#e11d48", // acento “campaña”
    gold: "#7C3AED",
    paper: "#ffffff",
    accent: "#2563eb",
  };

  const kpiCases: KpiCase[] = [
    {
      label: "Página de Facebook",
      context: "Contenido antes muy informativo, sin narrativa ni ritmo.",
      before: "Alcance promedio mensual: 25.000 · ER 1,2%",
      after: "Alcance promedio mensual: 110.000 · ER 4,8%",
      result: "Más conversación orgánica y más guardados/compartidos.",
    },
    {
      label: "Cuenta TikTok comunidad",
      context: "Videos sueltos, sin línea visual ni ganchos claros.",
      before: "Seguidores: 2.300 · Visualizaciones / mes: 18.000",
      after: "Seguidores: 9.800 · Visualizaciones / mes: 120.000+",
      result: "Mejoramos ganchos, ritmo de edición y CTA por video.",
    },
    {
      label: "Campaña puntual (lanzamiento)",
      context: "Lanzamiento con poco tiempo y baja producción.",
      before: "CTR piezas estáticas: 0,8%",
      after: "CTR piezas híbridas (video + gráficos): 3,9%",
      result: "Mismo presupuesto, más clics hacia la acción que importaba.",
    },
  ];

const members: Member[] = [
  {
    name: "Paolo Pizarro Arispe",
    role: "Dirección creativa, estrategia digital y desarrollo web (PP Studio)",
    specialty:
      "Une branding político, contenido y sistemas web con base de datos para que comunicación y gestión vayan de la mano.",
    description:
      "Lidera la parte estratégica y visual: baja el relato político a una identidad clara, piezas coherentes y plataformas digitales que organizan datos de campaña (formularios, registros, dashboards). Es el puente entre el mensaje, el diseño y la tecnología.",
    avatarSrc: "/sumate/members/paolo.jpg",
    cvHref: "/es/cv",
    phone: "+591 76900608",
    whatsappHref:
      "https://wa.me/59176900608?text=Hola%20Paolo%2C%20quiero%20hablar%20sobre%20la%20campa%C3%B1a%20S%C3%BAmate",
    focusAreas: [
      "Branding político & storytelling",
      "Piezas para redes, spots y reels",
      "Sitios web y landings (Next.js)",
      "Sistemas, bases de datos y CRM para campaña",
    ],
    metrics: [
      { label: "Años en diseño y edición", value: "6+" },
      { label: "Proyectos web lanzados", value: "15+" },
      { label: "Campañas / proyectos comunicacionales", value: "20+" },
      { label: "Piezas producidas", value: "500+" },
    ],
    highlight: true, // núcleo creativo de primera línea true o false para desactivar
    bullets: [
      "Convierte propuestas y logros de gestión en una narrativa visual consistente para Súmate.",
      "Diseña y produce piezas listas para campaña (posts, reels, spots, afiches) manteniendo siempre la misma línea gráfica.",
      "Construye webs, landings y paneles de datos que permiten registrar, segmentar y leer mejor a la audiencia.",
      "Ayuda a que la comunicación no sea solo estética: conecta diseño, datos y objetivos políticos concretos.",
    ],
  },
  {
    name: "Mauricio Prado",
    role: "Community Manager & contenido IA — Loco Blanco",
    specialty:
      "Rostro y cerebro detrás de Loco Blanco: humor, cercanía y ritmos de TikTok / Reels puestos al servicio de la campaña.",
    description:
      "Creador de contenido carismático y extrovertido. Entiende qué hace que un video funcione: ganchos en los primeros segundos, lenguaje cotidiano, humor y cercanía. Usa IA como apoyo para ideas y guiones, pero siempre con sello humano.",
    avatarSrc: "/sumate/members/mauri.jpg",
    cvHref: "#",
    focusAreas: [
      "TikTok & Reels de humor / opinión",
      "Gestión de comunidad en Facebook",
      "Guiones cortos apoyados en IA",
      "Tendencias y formatos virales",
    ],
    metrics: [
      { label: "Cuentas principales", value: "FB + TikTok: Loco Blanco" },
      { label: "Videos publicados / mes", value: "30+" },
      { label: "Alcance mensual estimado", value: "100k+" },
      { label: "Formatos trabajados", value: "Humor, opinión, reacción" },
    ],
    highlight: true, // núcleo de comunidad y alcance true o false para desactivar
    bullets: [
      "Transforma temas serios de ciudad en contenido digerible y entretenido para públicos jóvenes.",
      "Ideal para manejar el día a día de redes, responder comentarios y construir comunidad alrededor de Súmate.",
      "Propone secciones, dinámicas y lives que mantienen la página viva y en conversación constante.",
      "Puede usar su comunidad como puente suave para acercar mensajes de Súmate sin saturar con política dura.",
    ],
  },
  {
    name: "Benjamín Infante",
    role: "Operaciones de campo & transmisiones en vivo",
    specialty:
      "Transmisiones en vivo, cobertura en territorio y registro de actividades en barrios y provincias.",
    description:
      "Especialista en hacer que las cosas pasen fuera de la oficina: llega donde otros equipos no llegan, se adapta a condiciones difíciles y mantiene la calidad del material. Es rápido, puntual y confiable para registrar actos clave de la campaña.",
    avatarSrc: "/sumate/members/benjamin.jpg",
    cvHref: "#",
    focusAreas: [
      "Transmisiones en vivo en campo",
      "Cobertura en provincias y áreas rurales",
      "Logística de rodajes en zonas complejas",
      "Backstage y contenido cercano con la gente",
    ],
    metrics: [
      { label: "Lives producidos", value: "80+" },
      { label: "Ciudades / provincias cubiertas", value: "10+" },
      { label: "Horas de cobertura", value: "200+" },
      { label: "Cumplimiento en agenda", value: "≈100%" },
    ],
    bullets: [
      "Perfecto para actos, barrios y provincias donde se necesita alguien que ‘llegue como sea’.",
      "Asegura registro visual de calidad (video y foto) incluso en condiciones complicadas.",
      "Permite mostrar al candidato en territorio, cerca de la gente y no solo en escenarios formales.",
      "Ideal para contenidos de backstage que humanizan la campaña y generan confianza.",
    ],
  },
  {
    name: "Fabio Guardia",
    role: "Abogado, editor & creador cara a cámara",
    specialty:
      "Presencia frente a cámara, discurso claro y revisión legal de mensajes sensibles.",
    description:
      "Combina experiencia de tiktoker con formación jurídica. Le gusta aparecer a cámara, hacer preguntas, explicar temas complejos en sencillo y transmitir confianza. Puede ayudar en guiones donde se necesita precisión y credibilidad.",
    avatarSrc: "/sumate/members/fabio.jpg",
    cvHref: "#",
    focusAreas: [
      "Reels cara a cámara",
      "Mensajes claros y estructurados",
      "Edición rápida para videos cortos",
    ],
    metrics: [
      { label: "Videos en TikTok", value: "150+" },
      { label: "Formato principal", value: "Cara a cámara" },
      { label: "Temáticas", value: "Ciudad, derecho, opinión" },
      { label: "Percepción", value: "Cercano y confiable" },
    ],
    bullets: [
      "Ideal para piezas donde se necesita hablar directo a cámara con tono serio pero cercano.",
      "Puede revisar guiones sensibles desde un punto de vista legal antes de publicarlos.",
      "Buen fit para lives, debates breves y contenido explicativo sobre gestión o propuestas.",
      "Ayuda a bajar el lenguaje técnico a palabras que cualquier vecino pueda entender.",
    ],
  },
];


  // Galerías separadas
/*  const galleryPaolo: GalleryItem[] = [
    // ===== PP Studio · Campaña / branding político =====
    {
      kind: "image",
      src: "/sumate/gallery/paolo-branding-1.jpg",
      title: "Branding & línea gráfica para campaña",
      note: "Sistema visual coherente para piezas políticas con tono humano y cercano.",
    },
    {
      kind: "image",
      src: "/sumate/gallery/paolo-post-campania.jpg",
      title: "Piezas de campaña para redes",
      note: "Posts y carruseles pensados para explicar mensajes complejos de forma simple.",
    },
    {
      kind: "image",
      src: "/sumate/gallery/paolo-web-dashboard.jpg",
      title: "Web & dashboard de datos",
      note: "Ejemplo de plataforma web con indicadores claros para tomar decisiones de comunicación.",
    },
    {
      kind: "image",
      src: "/sumate/gallery/paolo-reel-frames.jpg",
      title: "Frames de reels y spots",
      note: "Cortes optimizados para Instagram, Facebook y TikTok, con texto y ritmo para retención.",
    },

    // ===== Caso Team “Monos” · Merch, RRSS & activaciones =====
    {
      kind: "image",
      src: "/monos/polera-oversize.jpg",
      title: "Polera oversize Team Monos",
      note: "Merch principal para asistentes · serigrafía tinta al agua · 240 g/m² · dirección de arte completa.",
    },
    {
      kind: "image",
      src: "/monos/gorra-snapback.jpg",
      title: "Gorra snapback bordada",
      note: "Producto premium para crew · bordado 3D frontal + detalle lateral · pensado para percepción de valor.",
    },
    {
      kind: "image",
      src: "/monos/stickers-pack.jpg",
      title: "Sticker pack coleccionable",
      note: "Vinilo laminado mate · perfecto para activaciones, giveaways y recordación orgánica de marca.",
    },
    {
      kind: "image",
      src: "/monos/figura-3d.jpg",
      title: "Figura 3D mini coleccionable",
      note: "Resina SLA · 9 cm · ejemplo de producto de alto impacto visual para fans y comunidad.",
    },
    {
      kind: "image",
      src: "/monos/poster-a3.jpg",
      title: "Poster A3 ilustrado",
      note: "Pieza para ambientar eventos, stands o oficinas · refuerza identidad visual de la marca.",
    },
    {
      kind: "image",
      src: "/monos/postrrss-01.jpg",
      title: "Post RRSS 01 · Monos",
      note: "Diseño pensado tanto para impresión como para redes, con foco en impacto rápido en el feed.",
    },
    {
      kind: "image",
      src: "/monos/postrrss-02.jpg",
      title: "Post RRSS 02 · Monos",
      note: "Variación de layout dentro de la misma serie visual para mantener coherencia sin repetición.",
    },
    {
      kind: "image",
      src: "/monos/postrrss-03.jpg",
      title: "Post RRSS 03 · Monos",
      note: "Composición para photo–op: invita a que la gente saque fotos y genere contenido orgánico.",
    },
    {
      kind: "image",
      src: "/monos/postrrss-04.jpg",
      title: "Post RRSS 04 · Monos",
      note: "Refuerza frase clave y universo gráfico del personaje / submarca.",
    },
    {
      kind: "image",
      src: "/monos/key-visual.jpg",
      title: "Key Visual campaña Team Monos",
      note: "Eje central del sistema gráfico: de aquí derivan productos, posts y piezas para eventos.",
    },
    {
      kind: "image",
      src: "/monos/pdv-stand.jpg",
      title: "Stand & punto de venta",
      note: "Aplicación de marca en un montaje físico · ejemplo de cómo se ve la identidad en el terreno.",
    },
    {
      kind: "image",
      src: "/monos/photo-op.jpg",
      title: "Photo–op / Backdrop para fotos",
      note: "Escenografía lista para que la gente genere contenido y lo suba a redes sin pedirlo explícitamente.",
    },
  ];
*/
const galleryMauricio: GalleryItem[] = [
  {
    kind: "image",
    src: "/sumate/gallery/mauricio4.jpg",
    title: "Feed principal · Loco Blanco",
    note: "Vista general del feed donde se mezcla humor, ciudad y opinión ligera.",
  },
  {
    kind: "image",
    src: "/sumate/gallery/mauricio3.jpg",
    title: "Shorts & clips verticales",
    note: "Grid con varios clips cortos que ayudan a mantener la cuenta siempre en movimiento.",
  },
  {
    kind: "image",
    src: "/sumate/gallery/mauricio2.jpg",
    title: "Memes & humor sobre ciudad",
    note: "Piezas ligeras que conectan problemas reales con el tono relajado de la página.",
  },
  {
    kind: "image",
    src: "/sumate/gallery/mauricio5.jpg",
    title: "Historias & encuestas",
    note: "Uso de stories para lanzar preguntas, encuestas y activar comentarios.",
  },
  {
    kind: "image",
    src: "/sumate/gallery/mauricio1.jpg",
    title: "Famosos & personajes",
    note: "Uso de persoanjes para contenido divertido y juvenil.",
  },
{
  kind: "image",
  src: "/sumate/gallery/facebook1.jpg",
  title: "Página de Facebook · Charlie Reacciona (Team Monos)",
  note: "Vista de la página principal con ~47 mil seguidores y comunidad activa.",
},
{
  kind: "image",
  src: "/sumate/gallery/facebook2.jpg",
  title: "Resultados recientes · Panel profesional",
  note: "Captura del panel profesional de Facebook: 187.768 visualizaciones en 28 días y crecimiento fuerte en interacción.",
},
{
  kind: "image",
  src: "/sumate/gallery/facebook3.jpg",
  title: "Métricas de rendimiento de contenido",
  note: "Estadísticas de los últimos 28 días: 96,1 mil visualizaciones, 450 interacciones, 75 contactos por mensaje y 98 seguimientos, todos en crecimiento.",
},
];

  const [activePillar, setActivePillar] =
    React.useState<"brand" | "community" | "campaign">("brand");
    
  const [lightboxItem, setLightboxItem] = React.useState<{
    src: string;
    title: string;
    note?: string;
  } | null>(null);

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Barra de progreso superior */}
<motion.div
  style={{ scaleX }}
  className="fixed left-0 top-0 z-[999] h-[3px] origin-left"
  aria-hidden
/>
<style jsx global>{`
  .fixed.top-0.h-\[3px\] {
    background: linear-gradient(90deg, #6d28d9 0%, #a855f7 100%);
    box-shadow: 0 0 8px rgba(168, 85, 247, 0.35);
  }

  @keyframes shineHero {
    0% {
      transform: translateX(-100%);
    }
    100% {
      transform: translateX(200%);
    }
  }
`}</style>


      <main className="min-h-screen bg-[#e5edf7] py-6">
        <div className="mx-auto max-w-[1300px] px-3">
          {/* HERO */}
          <HeroSumate C={C} />

          {/* Sheet 1: quiénes somos / propuesta */}
          <Sheet C={C}>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 p-6 items-start md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            >
              <section>
                {/* Badge con logo Súmate */}
                <div className="mb-3 flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-[#2b0b3f] shadow-md ring-1 ring-white/20">
                    <Image
                      src="/sumate/gallery/logosumate.jpg" // ajusta la ruta si está en otra carpeta (por ej. "/sumate/logosumate.jpg")
                      alt="APB Súmate"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="leading-tight">
                    <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                      Equipo creativo 
                    </p>
                    <p
                      className="text-[13px] font-semibold"
                      style={{ color: C.ink2 }}
                    >
                      Propuesta Súmate
                    </p>
                  </div>
                </div>

                <HeaderMini
                  title="¿Quiénes somos?"
                  subtitle="Un escuadrón de comunicación listo para enchufarse a Súmate."
                  C={C}
                />
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-800">
                  Somos un equipo selecto, muy enfocado en{" "}
                  <strong>resultados en redes y contenido</strong>, más que en
                  solo “publicar cosas”. Venimos de proyectos ciudadanos y
                  comerciales, donde tuvimos que{" "}
                  <strong>hacer crecer audiencia desde cero</strong>, con
                  métricas claras y poco presupuesto.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-800">
                  Nuestra propuesta es sumarnos a <strong>Súmate</strong> como{" "}
                  <strong>unidad creativa externa</strong> que:
                </p>
                <ul className="mt-2 ml-4 list-disc text-[13.5px] text-slate-800">
                  <li>
                    Aporta piezas listas para campaña, pensadas para la gente
                    joven.
                  </li>
                  <li>
                    Conecta discurso de gestión con contenido entretenido (no
                    solo político).
                  </li>
                  <li>
                    Apalanca la comunidad existente del{" "}
                    <strong>Loco Blanco</strong> y sus redes.
                  </li>
                </ul>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Stat label="Años trabajando contenido" value="5+" C={C} />
                  <Stat label="Páginas manejadas" value="10+" C={C} />
                  <Stat label="Piezas publicadas" value="500+" C={C} />
                  <Stat label="Comunidades acumuladas" value="50k+" C={C} />
                </div>
              </section>

              <section>
                <HeaderMini
                  title="¿Dónde podemos sumar mejor?"
                  subtitle="Tres frentes, una misma línea visual y estratégica."
                  C={C}
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <PillarChip
                    label="Marca & percepción"
                    active={activePillar === "brand"}
                    onClick={() => setActivePillar("brand")}
                  />
                  <PillarChip
                    label="Comunidad & conversación"
                    active={activePillar === "community"}
                    onClick={() => setActivePillar("community")}
                  />
                  <PillarChip
                    label="Campañas puntuales"
                    active={activePillar === "campaign"}
                    onClick={() => setActivePillar("campaign")}
                  />
                </div>

                <div className="mt-4 rounded-xl border bg-[#f9fafb] p-4 text-[13.5px] text-slate-800">
                  {activePillar === "brand" && (
                    <>
                      <p>
                        Ordenamos la <strong>línea gráfica</strong>, definimos
                        plantillas y jerarquía de mensajes para que cada post,
                        historia o reel refuerce la marca <strong>Súmate</strong>{" "}
                        y al Alcalde, sin verse genérico.
                      </p>
                      <p className="mt-2">
                        Esto ahorra tiempo a la campaña y permite que cualquier
                        equipo interno pueda producir piezas coherentes
                        rápidamente.
                      </p>
                    </>
                  )}
                  {activePillar === "community" && (
                    <>
                      <p>
                        Conectamos la campaña con una comunidad que ya existe y
                        que{" "}
                        <strong>
                          no consume política dura todo el tiempo
                        </strong>
                        , sino contenido entretenido, cercano y aspiracional.
                      </p>
                      <p className="mt-2">
                        Usamos el tono del <strong>Loco Blanco</strong> y
                        cuentas relacionadas para abrir puertas, generar
                        conversación y luego aterrizar mensajes clave de Súmate
                        cuando corresponde.
                      </p>
                    </>
                  )}
                  {activePillar === "campaign" && (
                    <>
                      <p>
                        Para momentos importantes (lanzamientos, anuncios, hitos
                        de gestión), armamos{" "}
                        <strong>microcampañas</strong> con piezas coordinadas:
                        teaser, anuncio, recordatorio, resumen final y contenido
                        de backstage.
                      </p>
                      <p className="mt-2">
                        El objetivo es que cada acción política tenga su “mini
                        narrativa” y no sea solo un post suelto.
                      </p>
                    </>
                  )}
                </div>
              </section>
            </motion.div>
          </Sheet>

          {/* Portada / separador: Propuesta de aporte */}
          <section
            className="relative mx-auto my-8 w-[1100px] max-w-full overflow-hidden rounded-2xl text-white shadow-xl"
            style={{
              background: `radial-gradient(circle at 0% 0%, #f97316 0%, ${C.ink2} 40%, #020617 100%)`,
            }}
            aria-label="Portada — Qué queremos aportar a Súmate"
          >
            {/* Capas decorativas */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(15,23,42,.65) 0%, rgba(15,23,42,.10) 40%, transparent 80%)",
                }}
              />
              <div
                className="absolute -right-16 -top-20 h-[260px] w-[260px] opacity-40"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 50%, rgba(248,250,252,.9) 0%, rgba(248,250,252,.25) 45%, transparent 75%)",
                  filter: "blur(24px)",
                  mixBlendMode: "screen",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(15,23,42,.88) 100%)",
                }}
              />
            </div>

            {/* Contenido centrado */}
            <div className="relative z-10 px-6 py-10 md:px-10 md:py-12">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
                <p className="text-[12px] uppercase tracking-[0.2em] text-amber-200">
                  Propuesta · Qué queremos aportar a Súmate
                </p>
                <h2 className="mt-1 text-[30px] md:text-[36px] font-extrabold leading-tight">
                  Diseño, comunidad y cobertura,
                  <br />
                  puestos al servicio de la campaña.
                </h2>

                <p className="mt-3 max-w-xl text-[13.5px] text-slate-100">
                  Aportamos <strong>diseño gráfico y edición de calidad</strong>,
                  una <strong>comunidad con buen alcance y sin carga política</strong>,
                  y la capacidad de <strong>crear contenido y cubrir eventos</strong> para
                  que el mensaje de Súmate se vea, se entienda y circule en redes.
                </p>

                <p className="mt-3 max-w-xl text-[12.5px] text-slate-200">
                  La idea es sumar como equipo de apoyo: generar piezas,
                  publicar con estrategia y estar presentes en actividades
                  clave para que cada acción tenga contenido listo para
                  difundirse.
                </p>
              </div>
            </div>
          </section>

          {/* Sheet: Planes concretos / Propuestas SMART */}
          <Sheet C={C}>
            <div className="p-6">
              <HeaderMini
                title="Qué ofrecemos en la práctica"
                subtitle="Planes concretos, medibles y alcanzables para apoyar la campaña."
                C={C}
              />

              <p className="mt-2 text-[13.5px] text-slate-800">
                Más que solo “estar disponibles”, queremos llegar con{" "}
                <strong>propuestas claras</strong>: qué hacemos, con qué
                frecuencia y qué se puede medir. Estos son ejemplos de cómo
                podríamos empezar a trabajar junto a Súmate.
              </p>

              <div className="mt-4 grid gap-4 md:grid-cols-2 text-[12.5px] text-slate-800">
                {/* Plan 1 */}
                <div
                  className="flex h-full flex-col rounded-xl border bg-white p-4"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <h3 className="text-[13.5px] font-bold text-slate-900">
                    Plan 1 — Contenido constante en redes
                  </h3>
                  <p className="mt-1">
                    Mantener las páginas con contenido para Súmate, con una frecuencia
                    clara y piezas pensadas para gente joven.
                  </p>
                  <ul className="mt-3 ml-4 list-disc space-y-1">
                    <li>
                      <strong>Frecuencia:</strong> mínimo 3–5 piezas por semana
                      (reels, posts, historias).
                    </li>
                    <li>
                      <strong>Formato:</strong> mezcla de contenido informativo,
                      emocional y ligero (no solo político duro).
                    </li>
                    <li>
                      <strong>Meta 90 días:</strong> aumentar alcance orgánico
                      en un 30–50% y mejorar ER (engagement) en cada plataforma.
                    </li>
                    <li>
                      <strong>Qué aportamos:</strong> diseño, edición y copies
                      listos para publicar, alineados al mensaje de campaña.
                    </li>
                  </ul>
                </div>

                {/* Plan 2 */}
                <div
                  className="flex h-full flex-col rounded-xl border bg-white p-4"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <h3 className="text-[13.5px] font-bold text-slate-900">
                    Plan 2 — Comunidad Loco Blanco como puente
                  </h3>
                  <p className="mt-1">
                    Aprovechar una comunidad ya activa, que sigue contenido
                    de humor y opinión ligera, para acercar mensajes de ciudad.
                  </p>
                  <ul className="mt-3 ml-4 list-disc space-y-1">
                    <li>
                      <strong>Frecuencia:</strong> 2–3 piezas al mes en
                      Loco Blanco conectadas a temas de gestión o ciudad.
                    </li>
                    <li>
                      <strong>Estilo:</strong> humor, cercanía y lenguaje
                      cotidiano, sin convertir la página en política 24/7.
                    </li>
                    <li>
                      <strong>Meta:</strong> generar conversación sana,
                      medir percepción y llevar parte de esa audiencia hacia
                      las páginas oficiales de Súmate.
                    </li>
                    <li>
                      <strong>Qué aportamos:</strong> guiones, edición y
                      coordinación para que cada mención tenga sentido
                      estratégico.
                    </li>
                  </ul>
                </div>

                {/* Plan 3 */}
                <div
                  className="flex h-full flex-col rounded-xl border bg-white p-4"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <h3 className="text-[13.5px] font-bold text-slate-900">
                    Plan 3 — Cobertura de eventos & territorio
                  </h3>
                  <p className="mt-1">
                    Que cada actividad importante deje contenido listo para
                    redes: ciudad, barrios y provincias.
                  </p>
                  <ul className="mt-3 ml-4 list-disc space-y-1">
                    <li>
                      <strong>Frecuencia:</strong> cubrir 2–3 actividades clave
                      al mes (actos, visitas a barrios, provincias, ferias).
                    </li>
                    <li>
                      <strong>Entregables por evento:</strong> 1 reel resumen,
                      1–2 clips cortos adicionales y 5–8 fotos editadas.
                    </li>
                    <li>
                      <strong>Meta:</strong> que ningún evento importante se
                      quede sin material publicable en las siguientes 24–48 h.
                    </li>
                    <li>
                      <strong>Qué aportamos:</strong> equipo humano (video,
                      foto) y edición rápida para que el contenido salga a
                      tiempo.
                    </li>
                  </ul>
                </div>

                {/* Plan 4 */}
                <div
                  className="flex h-full flex-col rounded-xl border bg-white p-4"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <h3 className="text-[13.5px] font-bold text-slate-900">
                    Plan 4 — Datos, web y mejora continua
                  </h3>
                  <p className="mt-1">
                    No solo publicar: medir qué funciona y ajustar. Vincular
                    contenido con una base de datos y una lógica de campaña.
                  </p>
                  <ul className="mt-3 ml-4 list-disc space-y-1">
                    <li>
                      <strong>Panel simple:</strong> registro de piezas,
                      fechas, métricas clave (alcance, ER, clics, guardados).
                    </li>
                    <li>
                      <strong>Web / landing:</strong> páginas específicas
                      para campañas puntuales (encuestas, registros, anuncios).
                    </li>
                    <li>
                      <strong>Ritmo:</strong> revisión quincenal de resultados
                      y ajustes en formatos, horarios y mensajes.
                    </li>
                    <li>
                      <strong>Meta:</strong> que cada mes se note una mejora
                      en los indicadores y no se repita lo que no funciona.
                    </li>
                  </ul>
                </div>
              </div>

              <div
                className="mt-4 rounded-xl border bg-[#f1f5f9] p-4 text-[12.5px] text-slate-700"
                style={{ borderColor: "#e5e7eb" }}
              >
                <p>
                  Todos estos planes son{" "}
                  <strong>flexibles y ajustables</strong> y al
                  ritmo real de la campaña. Podemos empezar por el bloque que
                  más les interese (por ejemplo, solo cobertura de eventos o
                  solo contenido semanal) y, si ven resultados, escalar al
                  resto.
                </p>
              </div>
            </div>
          </Sheet>




          {/* Sheet 2: Antes / Después · Qué gana la campaña */}
          <Sheet C={C}>
            <div className="p-6">
              <HeaderMini
                title="Antes / Después en redes"
                subtitle="Cómo cambia una página cuando se trabaja con estructura y contenido pensado."
                C={C}
              />

              <p className="mt-2 text-[13.5px] text-slate-800">
                No prometemos “viralidad mágica”. Lo que sí ponemos sobre la mesa es{" "}
                <strong>orden, constancia y piezas que la gente realmente quiere ver</strong>.
                Eso, con el tiempo, se traduce en más alcance, mejor engagement y más clics a lo que importa.
              </p>

              {/* Resumen rápido de ganancias clave */}
              <div className="mt-4 grid gap-4 md:grid-cols-3 text-[12.5px] text-slate-800">
                {/* Alcance */}
                <div className="relative overflow-hidden rounded-xl border bg-gradient-to-b from-white to-[#eff6ff] p-4" style={{ borderColor: "#e5e7eb" }}>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-sky-700">
                    Alcance orgánico
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[22px] font-extrabold text-slate-900">25k → 110k</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-slate-700">
                    Más personas viendo el contenido sin aumentar presupuesto, solo mejorando piezas y ritmo.
                  </p>

                  {/* Barra comparativa */}
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Antes</span>
                      <span>25k / mes</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-slate-500/80" style={{ width: "25%" }} />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                      <span>Con estructura</span>
                      <span>110k / mes</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-sky-500" style={{ width: "90%" }} />
                    </div>
                  </div>
                </div>

                {/* Engagement */}
                <div className="relative overflow-hidden rounded-xl border bg-gradient-to-b from-white to-[#ecfdf3] p-4" style={{ borderColor: "#bbf7d0" }}>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-700">
                    Engagement (ER)
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[22px] font-extrabold text-slate-900">1,2% → 4,8%</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-slate-700">
                    Más gente comentando, guardando y compartiendo, no solo mirando de paso.
                  </p>

                  {/* Barra comparativa */}
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Antes</span>
                      <span>ER 1,2%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-emerald-500/70" style={{ width: "20%" }} />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                      <span>Con contenido optimizado</span>
                      <span>ER 4,8%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-emerald-500" style={{ width: "85%" }} />
                    </div>
                  </div>
                </div>

                {/* CTR / clics */}
                <div className="relative overflow-hidden rounded-xl border bg-gradient-to-b from-white to-[#fff7ed] p-4" style={{ borderColor: "#fed7aa" }}>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-amber-700">
                    CTR & clics a la acción
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-[22px] font-extrabold text-slate-900">0,8% → 3,9%</span>
                  </div>
                  <p className="mt-1 text-[11.5px] text-slate-700">
                    Más gente haciendo clic hacia lo que la campaña necesita: WhatsApp, registro, web o encuesta.
                  </p>

                  {/* Barra comparativa */}
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Antes</span>
                      <span>CTR 0,8%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-amber-500/60" style={{ width: "18%" }} />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-600">
                      <span>Con piezas híbridas</span>
                      <span>CTR 3,9%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-amber-500" style={{ width: "80%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Casos explicados uno por uno */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {kpiCases.map((c) => (
                  <KpiBeforeAfterCard key={c.label} c={c} C={C} />
                ))}
              </div>

              {/* Qué mediríamos específicamente en Súmate */}
              <div className="mt-6 rounded-xl border border-amber-200 bg-[#fefce8] p-4 text-[12.5px] text-slate-700">
                <p>
                  <strong>En Súmate, todo esto se puede medir.</strong> Lo mínimo que revisaríamos juntos:
                </p>
                <ul className="mt-2 ml-4 list-disc space-y-1">
                  <li>Alcance orgánico por tipo de pieza (reel, post, historia).</li>
                  <li>ER (engagement rate): comentarios, compartidos, guardados y reacciones.</li>
                  <li>Tiempo de visualización en video y retención en los primeros segundos.</li>
                  <li>Clics a WhatsApp, links, encuestas o landings específicas.</li>
                  <li>Comentarios con intención positiva o de apoyo (no solo volumen de comentarios).</li>
                </ul>
                <p className="mt-2">
                  La idea es que no sea solo “se ve bonito”, sino{" "}
                  <strong>“se nota en números que la comunicación está funcionando mejor”</strong>.
                </p>
              </div>
            </div>
          </Sheet>


          {/* Sheet 3: Comunidad Loco Blanco */}
          <Sheet C={C}>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[45%_1fr] gap-6 p-6"
            >
              {/* Columna izquierda: explicación y números */}
              <section>
                <HeaderMini
                  title="Nuestra comunidad: Loco Blanco & amigos"
                  subtitle="Audiencia que ya confía en el contenido (aunque no sea política)."
                  C={C}
                />
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-800">
                  No empezamos de cero. Venimos trabajando una comunidad que sigue contenido de{" "}
                  <strong>humor, entretenimiento y opinión ligera</strong>, con un tono humano,
                  cercano y muy cochabambino. No es una página de política; es un espacio donde la
                  gente entra a relajarse, reírse y comentar sin tanta formalidad.
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-800">
                  Justamente por eso es valiosa para la campaña: puede funcionar como{" "}
                  <strong>puente suave</strong> entre el día a día de la gente y los mensajes de Súmate.
                  Primero conectamos con contenido entretenido y cercano, y cuando toca, podemos
                  introducir temas de ciudad, gestión y propuestas sin que se sienta forzado.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Stat label="Alcance mensual (estimado)" value="100k+" C={C} />
                  <Stat label="ER promedio" value="4–6%" C={C} />
                  <Stat label="Principales edades" value="18–34" C={C} />
                  <Stat label="Plataformas fuertes" value="FB · TikTok" C={C} />
                </div>

                <div className="mt-4 rounded-xl border bg-[#f9fafb] p-3 text-[12.5px] text-slate-700" style={{ borderColor: "#e5e7eb" }}>
                  <p className="font-semibold" style={{ color: C.ink2 }}>
                    ¿Cómo ayuda a la campaña?
                  </p>
                  <ul className="mt-1 ml-4 list-disc space-y-1">
                    <li>Permite <strong>escuchar a la gente</strong> en un contexto relajado (comentarios reales).</li>
                    <li>Sirve para probar formatos e ideas antes de llevarlas a canales oficiales.</li>
                    <li>Ayuda a que más personas conozcan la gestión y los proyectos, sin sentir que “solo les hablan de política”.</li>
                  </ul>
                  <p className="mt-2 text-slate-600">
                    Es una forma de acercar la campaña a la vida diaria, más que solo a los spots formales.
                  </p>
                </div>
              </section>

              {/* Columna derecha: tipos de contenido + mockup visual */}
              <section>
                <HeaderMini
                  title="Qué tipo de contenido funciona aquí"
                  subtitle="Líneas que podemos adaptar a Súmate respetando el tono de la comunidad."
                  C={C}
                />

                <div className="mt-3 rounded-xl border bg-white p-4 text-[13.5px] text-slate-800" style={{ borderColor: "#e5e7eb" }}>
                  <ul className="ml-4 list-disc space-y-1.5">
                    <li>
                      <strong>Clips de humor</strong> sobre politicos contrarios y
                      cómo Sumate es la mejorar opcion.
                    </li>
                    <li>
                      Reels tipo <strong>“antes / después”</strong> cuando se concreta una mejora u obra concreta.
                    </li>
                    <li>
                      <strong>Historias humanas</strong>: vecinos, emprendedores, testimonios cortos y cercanos.
                    </li>
                    <li>
                      Formatos rápidos como <strong>“pregunta callejera”</strong> o “mitos vs realidad” sobre la gestión municipal.
                    </li>
                    <li>
                      Piezas que conectan con <strong>orgullo cochabambino</strong>: barrios, comidas, frases y humor local.
                    </li>
                  </ul>
                </div>

                {/* Única imagen cuadrada como ejemplo de feed / historias */}
                <div
                  className="mt-4 overflow-hidden rounded-2xl border bg-white"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div className="relative">
                    <ImgCover
                      src="/sumate/gallery/feed-mock.jpg"
                      alt="Mockup de feed con mezcla de contenido ligero y mensajes de ciudad"
                      ratio="1/1"
                    />
                    {/* Overlay suave opcional con texto corto */}
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/55 via-black/10 to-transparent p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-100">
                        Comunidad Loco Blanco
                      </p>
                      <p className="text-[12.5px] text-slate-50">
                        Tono relajado, humor y cercanía. El lugar perfecto para acercar mensajes de ciudad sin perder
                        la esencia de la comunidad.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          </Sheet>



          {/* Portada / separador: Piezas & ejemplos visuales */}
          <section
            className="relative mx-auto my-8 w-[1100px] max-w-full overflow-hidden rounded-2xl text-white shadow-xl"
            style={{
              background: `radial-gradient(circle at 0% 0%, #22c55e 0%, ${C.ink2} 40%, #020617 100%)`,
            }}
            aria-label="Portada — Piezas y ejemplos visuales"
          >
            {/* Capas decorativas */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(120deg, rgba(15,23,42,.60) 0%, rgba(15,23,42,.10) 40%, transparent 80%)",
                }}
              />
              <div
                className="absolute -right-16 -top-20 h-[280px] w-[280px] opacity-40"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 50%, rgba(248,250,252,.85) 0%, rgba(248,250,252,.25) 45%, transparent 75%)",
                  filter: "blur(26px)",
                  mixBlendMode: "screen",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-20"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(15,23,42,.85) 100%)",
                }}
              />
            </div>

            {/* Contenido centrado */}
            <div className="relative z-10 px-6 py-10 md:px-10 md:py-12">
              <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
                <p className="text-[12px] uppercase tracking-[0.2em] text-emerald-200">
                  Capítulo · Piezas & ejemplos visuales
                </p>
                <h2 className="mt-1 text-[30px] md:text-[36px] font-extrabold leading-tight">
                  Lo que ya sabemos hacer:
                  <br />
                  piezas, reels, tiktoks y sistemas visuales listos para campaña.
                </h2>

                <p className="mt-3 max-w-xl text-[13.5px] text-slate-100">
                  Esta sección se divide en dos bloques claros:{" "}
                  <strong>trabajos de PP Studio (Paolo)</strong> y{" "}
                  <strong>contenido de comunidad Loco Blanco (Mauricio)</strong>.
                  Entre ambos cubrimos tanto la parte visual/profesional como la
                  parte humana y entretenida.
                </p>

                <p className="mt-3 max-w-xl text-[12.5px] text-slate-200">
                  Son ejemplos de formatos que podemos adaptar directamente a
                  Súmate: showreels, reels verticales, posts de antes/después,
                  historias interactivas, tiktoks y más.
                </p>
              </div>
            </div>
          </section>

          {/* Sheet 4A: Trabajos de PP Studio (Paolo Pizarro) */}
          <Sheet C={C}>
            <div className="p-6 space-y-6">
              <HeaderMini
                title="Trabajos de PP Studio (Paolo Pizarro)"
                subtitle="Caso real de merch, branding y contenido que podemos poner al servicio de Súmate."
                C={C}
              />

              <p className="mt-2 text-[13.5px] text-slate-800">
                Usamos como referencia el proyecto real{" "}
                <strong>Team “Monos”</strong>, sub–línea creativa de{" "}
                <strong>Alianza Libre</strong>. Es un ejemplo concreto de cómo
                trabajamos la mezcla entre <strong>diseño de marca</strong>,
                <strong> productos físicos</strong> y{" "}
                <strong>contenido para redes</strong>. Todo ese enfoque se puede
                adaptar a <strong>Súmate</strong>: con sus colores, su
                narrativa y sus prioridades políticas.
              </p>

              {/* ===== Página interna 1: Resumen del proyecto + moodboard ===== */}
              <div className="mt-4 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-6">
                {/* Columna izquierda: resumen + KPIs + paleta */}
                <section>
                  <h4
                    className="text-[14px] font-extrabold"
                    style={{ color: C.ink2 }}
                  >
                    Resumen del proyecto: Team “Monos”
                  </h4>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-800">
                    Línea de merchandising oficial para{" "}
                    <strong>Team “Monos”</strong>. El objetivo fue construir una
                    identidad joven, coleccionable y amigable que conecte con el
                    público más <em>juvenil de Cochabamba</em>, integrando
                    productos de alto impacto visual y mucha recordación en
                    redes.
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Stat
                      label="Productos realizados"
                      value="5 productos"
                      C={C}
                    />
                    <Stat label="Stock inicial" value="12 unidades" C={C} />
                    <Stat label="Éxito de venta" value="100%" C={C} />
                    <Stat
                      label="Aceptación promedio"
                      value="≈ 95%"
                      C={C}
                    />
                  </div>

                  <div className="mt-5">
                    <div
                      className="h-px w-full"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${C.ink3}33, transparent)`,
                      }}
                    />
                    <h5
                      className="mb-2 mt-3 text-[13px] font-extrabold uppercase tracking-wider"
                      style={{ color: C.ink3 }}
                    >
                      Paleta & tipografía (caso Monos)
                    </h5>

                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { name: "Ink", hex: "#1f2b73" },
                        { name: "Ink 2", hex: "#022a55" },
                        { name: "Ink 3", hex: "#c50909" },
                        { name: "Gold", hex: "#d4af37" },
                        { name: "Paper", hex: "#ffffff" },
                      ].map((c) => (
                        <div
                          key={c.hex}
                          className="overflow-hidden rounded-lg border"
                          style={{ borderColor: "#e8edf3" }}
                        >
                          <div
                            className="h-8"
                            style={{ background: c.hex }}
                          />
                          <div className="px-2 py-1">
                            <div className="text-[11px] font-semibold text-slate-900">
                              {c.name}
                            </div>
                            <div className="text-[10px] text-slate-600">
                              {c.hex}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <p className="mt-2 text-[12.5px] text-slate-600">
                      Titulares: <strong>Manrope / 800</strong>. Texto:{" "}
                      <strong>Inter / 500</strong>. Mismo criterio podemos usar
                      para definir una tipografía clara y consistente para{" "}
                      <strong>Súmate</strong>.
                    </p>
                  </div>
                </section>

                {/* Columna derecha: moodboard + key visual */}
                <section>
                  <h4
                    className="text-[14px] font-extrabold"
                    style={{ color: C.ink2 }}
                  >
                    Moodboard & Key Visual
                  </h4>
                  <p className="mt-2 text-[13px] text-slate-700">
                    El universo visual mezcla juguetes de vinilo, cultura urbana
                    y humor. La idea es mostrar cómo una{" "}
                    <strong>identidad coherente</strong> se puede llevar a
                    productos, posts y escenarios físicos.
                  </p>

                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {[
                      "/monos/mood-1.jpg",
                      "/monos/mood-2.jpg",
                      "/monos/mood-3.jpg",
                      "/monos/mood-4.jpg",
                      "/monos/mood-5.jpg",
                      "/monos/mood-6.jpg",
                    ].map((src, i) => (
                      <div
                        key={src}
                        className="overflow-hidden rounded-xl border bg-white"
                        style={{ borderColor: "#e8edf3" }}
                      >
                        <ImgCover
                          src={src}
                          alt={`Mood Team Monos ${i + 1}`}
                          ratio="1/1"
                        />
                      </div>
                    ))}
                  </div>

                  <div
                    className="mt-3 overflow-hidden rounded-xl border bg-white"
                    style={{ borderColor: "#e8edf3" }}
                  >
                    <ImgCover
                      src="/monos/key-visual.jpg"
                      alt="Key Visual Team Monos"
                      ratio="16/9"
                    />
                  </div>
                </section>
              </div>

              {/* ===== Página interna 2: Línea de productos ===== */}
              <div
                className="pt-5"
                style={{ borderTop: "1px solid #e5e7eb" }}
              >
                <HeaderMini
                  title="Línea de productos & piezas visuales"
                  subtitle="Cómo se ve una marca cuando vive en poleras, gorras, posters y posts."
                  C={C}
                />

                <p className="mt-2 text-[13px] text-slate-800">
                  Este tipo de productos y piezas sirven como referencia de{" "}
                  <strong>calidad visual</strong> y{" "}
                  <strong>coherencia de marca</strong>. Para Súmate, la misma
                  lógica se aplica a: afiches, banners, material de brigadas,
                  redes sociales y cualquier elemento que salga a la calle.
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {[
                    {
                      kind: "Polera Oversize",
                      goal: "Merch principal para asistentes",
                      src: "/monos/polera-oversize.jpg",
                      notes:
                        "Serigrafía tinta al agua + sello interno; 240 g/m²; talles S–XL.",
                    },
                    {
                      kind: "Gorra Snapback",
                      goal: "Producto premium / crew",
                      src: "/monos/gorra-snapback.jpg",
                      notes:
                        "Bordado 3D frontal, bordado lateral “Monos”. Ideal para staff o líderes visibles.",
                    },
                    {
                      kind: "Stickers Pack",
                      goal: "Activación / giveaway",
                      src: "/monos/stickers-pack.jpg",
                      notes:
                        "Vinilo corte beso, laminado mate; 6 piezas / pack. Perfecto para regalar y generar fotos en redes.",
                    },
                    {
                      kind: "Figura 3D (Mini)",
                      goal: "Coleccionable edición limitada",
                      src: "/monos/figura-3d.jpg",
                      notes:
                        "Resina SLA, 9 cm; base magnetizada. Pensado como objeto de deseo y recordación.",
                    },
                    {
                      kind: "Poster A3",
                      goal: "Ambientación & venta",
                      src: "/monos/poster-a3.jpg",
                      notes:
                        "Couché 200 g; barniz sectorizado. Referencia para cómo podría verse material gráfico de campaña.",
                    },
                    {
                      kind: "Post RRSS 01",
                      goal: "Photo–op & RRSS",
                      src: "/monos/postrrss-01.jpg",
                      notes:
                        "Diseño para impresión + redes. Pensado para que la gente saque fotos y las suba.",
                    },
                    {
                      kind: "Post RRSS 02",
                      goal: "Serie de contenido",
                      src: "/monos/postrrss-02.jpg",
                      notes:
                        "Variación dentro de la misma serie gráfica, manteniendo coherencia de marca.",
                    },
                    {
                      kind: "Post RRSS 03",
                      goal: "Contenido recurrente",
                      src: "/monos/postrrss-03.jpg",
                      notes:
                        "Composición para reforzar frases o ideas clave de la marca.",
                    },
                    {
                      kind: "Post RRSS 04",
                      goal: "Refuerzo de identidad",
                      src: "/monos/postrrss-04.jpg",
                      notes:
                        "Refuerza el universo visual del personaje/mascota y su tono.",
                    },
                    /*{
                      kind: "Stand & punto de venta",
                      goal: "Activaciones presenciales",
                      src: "/monos/pdv-stand.jpg",
                      notes:
                        "Ejemplo de cómo la identidad baja a un stand físico. Útil como referencia para eventos de campaña.",
                    },
                    {
                      kind: "Photo–op / Backdrop",
                      goal: "Espacio para fotos",
                      src: "/monos/photo-op.jpg",
                      notes:
                        "Escenografía lista para que la gente se saque fotos y genere contenido orgánico en redes.",
                    },*/
                  ].map((p) => (
                    <div
                      key={p.kind}
                      onClick={() =>
                        setLightboxItem({
                          src: p.src,
                          title: p.kind,
                          note: p.notes,
                        })
                      }
                      className="group relative cursor-zoom-in overflow-hidden rounded-xl border bg-white text-left transition-all hover:shadow-xl"
                      style={{ borderColor: "#e8edf3" }}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={p.src}
                          alt={p.kind}
                          fill
                          sizes="(max-width: 1024px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "radial-gradient(60% 60% at 50% 80%, rgba(212,175,55,.18), transparent 60%)",
                          }}
                          aria-hidden
                        />
                        <div
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,.28) 100%)",
                          }}
                          aria-hidden
                        />
                      </div>
                      <div className="p-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                        <h4 className="mb-0.5 text-[14px] font-extrabold text-slate-900">
                          {p.kind}
                        </h4>
                        <p className="text-[11.5px] text-slate-600">
                          {p.goal}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[11.5px] text-slate-600">
                          {p.notes}
                        </p>
                      </div>
                      <span
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{
                          background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)`,
                        }}
                        aria-hidden
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* ===== Página interna 3: Reels & teaser ===== */}
              <div
                className="pt-5"
                style={{ borderTop: "1px solid #e5e7eb" }}
              >
                <HeaderMini
                  title="Reels & teaser"
                  subtitle="1 verticales (9:16) + 1 horizontal (16:9), formato listo para redes."
                  C={C}
                />

                <p className="mt-2 text-[13px] text-slate-800">
                  El mismo enfoque visual se traduce en{" "}
                  <strong>video corto</strong>: piezas pensadas para retener
                  atención, generar comentarios y compartir. Para Súmate,
                  podemos producir cortes similares mostrando{" "}
                  <strong>obras, equipo y vecinos</strong>.
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="flex flex-col gap-4">
                    <YouTubeEmbed
                      id="JW0IqXegaQU"
                      aspect="aspect-[9/16]"
                      title="Reel vertical 1"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <YouTubeEmbed
                      id="0sNlZ-U03wU"
                      aspect="aspect-video"
                      title="Teaser horizontal"
                    />
                  </div>
                </div>
              </div>
            </div>
          </Sheet>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-[9999] grid place-items-center bg-black/70 p-4"
          onClick={(e) => e.currentTarget === e.target && setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            {/* Botón cerrar */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow ring-1 ring-slate-200 hover:bg-white"
              aria-label="Cerrar"
              type="button"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              {/* Imagen grande */}
              <div className="relative w-full bg-black/5 aspect-[16/10]">
                <Image
                  src={lightboxItem.src}
                  alt={lightboxItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 70vw"
                  className="object-contain"
                  priority
                />
              </div>

              {/* Texto lateral */}
              <div className="p-5">
                <h4 className="text-lg font-extrabold text-slate-900">
                  {lightboxItem.title}
                </h4>
                {lightboxItem.note && (
                  <p className="mt-2 text-sm text-slate-700">
                    {lightboxItem.note}
                  </p>
                )}
                <div
                  className="mt-3 h-[1px] w-16 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)`,
                  }}
                />
                <p className="mt-3 text-[12px] text-slate-500">
                  *Vista ampliada para revisar detalles de diseño, tipografía y
                  composición. Ideal para mostrar calidad de producción.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}


{/* Sheet 4B: Contenido de Mauricio Prado (Loco Blanco) */}
<Sheet C={C}>
  <div className="p-6">
    <HeaderMini
      title="Contenido de Mauricio Prado (Loco Blanco)"
      subtitle="Humor, comunidad y tiktoks que podemos poner al servicio de Súmate."
      C={C}
    />

<p className="mt-2 text-[13.5px] text-slate-800">
  Mauricio maneja una comunidad que responde a{" "}
  <strong>humor, cercanía y opinión ligera</strong>. El personaje del{" "}
  <strong>Mono Blanco</strong> ya tiene una relación de confianza con su público:
  la idea no es volver esa audiencia “política dura”, sino usar ese tono como{" "}
  <strong>puente</strong> para acercar mensajes de ciudad y gestión cuando toque.
  {" "}
  Podés ver la página directamente en{" "}
  <a
    href="https://www.facebook.com/profile.php?id=61560892602108"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold underline underline-offset-2"
    style={{ color: C.accent }}
  >
    Facebook · Charlie Reacciona (Team Monos)
  </a>
  .
</p>


    <div className="mt-4 grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      {/* Columna principal: showreels + shorts verticales */}
      <div className="space-y-3">
        {/* Compilado / showreel de Loco Blanco */}
        <div
          className="rounded-xl border bg-black/5 p-2"
          style={{ borderColor: "#e5e7eb" }}
        >
          <YouTubeEmbed
            id="_KtzKOKGTVg"
            title="Showreel Loco Blanco · humor & comunidad"
          />
          <p className="mt-2 text-[12.5px] text-slate-700">
            Video que resume el estilo del <strong>Mono Blanco</strong>:
            humor cochabambino, opiniones directas y una forma muy humana de
            hablar de la ciudad. Es la referencia perfecta para ver el tono que
            podríamos conectar con Súmate.
          </p>

          <div className="mt-3">
            <YouTubeEmbed
              id="iXVMMM5frbg"
              title="Clip largo · perspectiva Loco Blanco"
            />
            <p className="mt-2 text-[11.5px] text-slate-700">
              Pieza más larga donde se ve cómo sostiene una idea, conversa con la audiencia
              y mantiene atención más tiempo. Útil para lives, entrevistas cortas o
              mensajes más profundos vinculados a la campaña.
            </p>
          </div>
        </div>

        {/* Tiktoks / Reels verticales (Mono Blanco) */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div
            className="rounded-xl border bg-black/5 p-2"
            style={{ borderColor: "#e5e7eb" }}
          >
            <YouTubeEmbed
              id="RQD1h7wN1Fk"
              title="Short · humor cotidiano Mono Blanco"
              aspect="aspect-[9/16]"
            />
            <p className="mt-2 text-[11.5px] text-slate-700">
              Short vertical con humor cotidiano. Es el tipo de pieza perfecta
              para enganchar primero con risa y luego cerrar con una frase o
              idea que Súmate quiera reforzar.
            </p>
          </div>

          <div
            className="rounded-xl border bg-black/5 p-2"
            style={{ borderColor: "#e5e7eb" }}
          >
            <YouTubeEmbed
              id="fK7ZeEkk4SM"
              title="Short · interacción con seguidores"
              aspect="aspect-[9/16]"
            />
            <p className="mt-2 text-[11.5px] text-slate-700">
              Formato donde se siente la interacción con la comunidad: reacciones,
              comentarios y respuestas. Ideal para medir percepción real y sacar
              frases que luego se pueden llevar a piezas de campaña.
            </p>
          </div>

          <div
            className="rounded-xl border bg-black/5 p-2 md:col-span-2"
            style={{ borderColor: "#e5e7eb" }}
          >
            <YouTubeEmbed
              id="d-DG7Ph4mtU"
              title="Short · problemas reales de la ciudad"
              aspect="aspect-[9/16]"
            />
            <p className="mt-2 text-[11.5px] text-slate-700">
              Clip donde se tocan temas más cercanos a la realidad de la ciudad.
              Es un buen ejemplo de cómo se puede hablar de problemas reales sin
              perder el tono ligero del personaje.
            </p>
          </div>
        </div>
      </div>

      {/* Columna lateral: piezas estáticas / feed de comunidad (Mauricio) */}
      <div className="grid gap-3">
        {galleryMauricio.map((g) => (
          <GalleryCard key={g.title} item={g} />
        ))}
      </div>
    </div>

    <div
      className="mt-4 rounded-xl border bg-[#f1f5f9] p-4 text-[12.5px] text-slate-700"
      style={{ borderColor: "#e5e7eb" }}
    >
      <p>
        La fuerza de Mauricio está en que ya existe{" "}
        <strong>confianza y familiaridad</strong> con su público. No se trata
        de “politizar” la página, sino de usarla estratégicamente en{" "}
        <strong>momentos clave</strong>: lanzamientos, anuncios importantes,
        obras visibles o mensajes que valga la pena amplificar con humor
        y cercanía.
      </p>
    </div>
  </div>
</Sheet>


{/* Portada / separador: Escuadrón de comunicación */}
<section
  className="relative mx-auto my-8 w-[1100px] max-w-full overflow-hidden rounded-2xl text-white shadow-xl"
  style={{
    background: `radial-gradient(circle at 0% 0%, #38bdf8 0%, ${C.ink2} 40%, #020617 100%)`,
  }}
  aria-label="Portada — Escuadrón de comunicación"
>
  {/* Capas decorativas */}
  <div className="pointer-events-none absolute inset-0" aria-hidden>
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(120deg, rgba(15,23,42,.60) 0%, rgba(15,23,42,.10) 40%, transparent 80%)",
      }}
    />
    <div
      className="absolute -right-16 -top-20 h-[280px] w-[280px] opacity-40"
      style={{
        background:
          "radial-gradient(60% 60% at 50% 50%, rgba(248,250,252,.85) 0%, rgba(248,250,252,.25) 45%, transparent 75%)",
        filter: "blur(26px)",
        mixBlendMode: "screen",
      }}
    />
    <div
      className="absolute inset-x-0 bottom-0 h-20"
      style={{
        background:
          "linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(15,23,42,.85) 100%)",
      }}
    />
  </div>

  {/* Contenido centrado */}
  <div className="relative z-10 px-6 py-10 md:px-10 md:py-12">
    <div className="mx-auto flex max-w-3xl flex-col items-center text-center gap-3">
      <p className="text-[12px] uppercase tracking-[0.2em] text-sky-200">
        Capítulo · Escuadrón de comunicación para Súmate
      </p>

      <h2 className="mt-1 text-[30px] md:text-[38px] font-extrabold leading-tight">
        Núcleo de primera línea,
        <br />
        con apoyo mucho más grande.
      </h2>

      <p className="mt-3 text-[13.5px] text-slate-100">
        Los perfiles que verán a continuación forman el{" "}
        <strong>núcleo del escuadrón de comunicación</strong>: gente con la que
        ya trabajamos, coordinamos a diario y que puede enchufarse a Súmate
        desde el primer día.
      </p>

      <div className="mt-3 max-w-2xl text-[13.5px] text-slate-100/95">
        <p>
          Cada integrante puede:
        </p>
        <ul className="mt-2 list-disc space-y-1 text-left text-[13.5px] text-slate-100/90 mx-auto max-w-xl pl-5">
          <li>
            Integrarse al <strong>equipo oficial de comunicación de Súmate</strong>,
            recibiendo línea directa.
          </li>
          <li>
            Trabajar como <strong>equipo de apoyo externo</strong> en tareas
            puntuales: redes, contenido, campo, lives, web, piezas clave, etc.
          </li>
        </ul>
      </div>

      <p className="mt-3 text-[12.5px] text-slate-200 max-w-xl">
        Además del núcleo que verán en estas fichas, contamos con una{" "}
        <strong>red de segunda línea de aproximadamente 150 personas</strong>:
        creativos, voluntarios y equipos de apoyo que se pueden activar donde
        la campaña más lo necesite.
      </p>
    </div>
  </div>
</section>

{/* Hojas individuales por miembro (buffet de talentos) */}
{members.map((m, index) => (
  <Sheet key={m.name} C={C}>
    <div className="p-6">
      <HeaderMini title={m.name} subtitle={m.role} C={C} />
      <MemberProfile m={m} C={C} index={index} />
    </div>
  </Sheet>
))}



{/* Red de segunda línea / equipo ampliado */}
<Sheet C={C}>
  <div className="p-6">
    <HeaderMini
      title="Segunda línea de apoyo"
      subtitle="Una red amplia lista para Súmate."
      C={C}
    />

    {/* Bloque centrado y muy fácil de leer */}
    <div className="mt-6 flex flex-col items-center text-center">
      <p
        className="text-[11px] font-semibold uppercase tracking-[0.35em]"
        style={{ color: C.gold }}
      >
        SEGUNDA LÍNEA
      </p>

      <h3 className="mt-2 text-[26px] md:text-[30px] font-extrabold text-slate-900">
        150 personas listas para apoyar a Súmate
      </h3>

      <p className="mt-4 max-w-2xl text-[18px] leading-relaxed text-slate-800">
        La <strong>primera línea</strong> está formada por un equipo pequeño de
        profesionales muy especializados en comunicación, contenido, campo y
        desarrollo web. Son los perfiles de confianza, preparados para asumir
        responsabilidad directa y coordinarse con el equipo.
      </p>

      <p className="mt-3 max-w-2xl text-[18px] leading-relaxed text-slate-800">
        A ese núcleo se suma una <strong>segunda línea de alrededor de 150 personas</strong>:
        gente con <strong>experiencia política previa</strong>, distintos perfiles
        (comunicación, brigadas, estructura, logística, voluntariado) y, sobre todo,{" "}
        <strong>ganas reales de sumarse a Súmate</strong> y poner el hombro donde más se los necesite.
      </p>

      <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-slate-700">
        En resumen: un <strong>equipo de primera línea reducido y profesional</strong>,
        conectado a una <strong>red amplia de 150 personas</strong> que puede activarse por etapas,
        según prioridades de la campaña.
      </p>
    </div>
  </div>
</Sheet>


        {/* Sección final: Propuesta de trabajo + CTA */}
<section
  className="relative mx-auto my-8 w-[1100px] max-w-full overflow-hidden rounded-2xl text-white shadow-xl"
  style={{
    background:
      "radial-gradient(circle at 0% 0%, #7c3aed55 0%, #2b123f 40%, #020617 100%)",
  }}
  aria-label="Cierre — Cómo empezar a trabajar juntos"
>
  {/* Capas decorativas */}
  <div className="pointer-events-none absolute inset-0" aria-hidden>
    <div
      className="absolute inset-0"
      style={{
        background:
          "linear-gradient(120deg, rgba(15,23,42,.70) 0%, rgba(15,23,42,.15) 40%, transparent 80%)",
      }}
    />
    <div
      className="absolute -right-16 -top-20 h-[260px] w-[260px] opacity-50"
      style={{
        background:
          "radial-gradient(60% 60% at 50% 50%, rgba(244,219,255,.95) 0%, rgba(244,219,255,.25) 45%, transparent 75%)",
        filter: "blur(26px)",
        mixBlendMode: "screen",
      }}
    />
    <div
      className="absolute inset-x-0 bottom-0 h-20"
      style={{
        background:
          "linear-gradient(180deg, rgba(15,23,42,0) 0%, rgba(15,23,42,.9) 100%)",
      }}
    />
  </div>

  {/* Contenido centrado */}
  <div className="relative z-10 px-6 py-10 md:px-10 md:py-12">
    <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
      <p className="text-[12px] uppercase tracking-[0.22em] text-violet-200">
        Siguiente paso · Súmate × PP Studio
      </p>

      <h2 className="mt-1 text-[26px] md:text-[32px] font-extrabold leading-tight">
        Queremos sumarnos a Súmate
        <br className="hidden sm:block" />
        donde más les seamos útiles.
      </h2>

      <p className="mt-3 max-w-2xl text-[13.5px] text-slate-100">
        Ponemos a disposición nuestras habilidades en{" "}
        <strong>diseño, comunidad y cobertura</strong> como un equipo externo
        que se integra sin complicar la estructura actual. Podemos aportar
        piezas, contenido y soporte técnico justo donde la campaña lo necesite.
      </p>

      <p className="mt-2 max-w-xl text-[12.5px] text-slate-200">
        Cada integrante puede sumarse de forma{" "}
        <strong>individual</strong> según el frente que haga falta
        (redes, diseño, video, web) o como <strong>equipo completo</strong>,
        colaborando con otros grupos o dentro de las estructuras ya armadas.
        Nuestra intención es ayudar a que Súmate gane estas elecciones,
        trabajando fuerte y con todo nuestro talento allí donde se nos requiera.
      </p>

      {/* Botones CTA */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="https://wa.me/59162666333?text=Hola%20Mauricio%2C%20quiero%20hablar%20sobre%20la%20campa%C3%B1a%20S%C3%BAmate"
          className="rounded-full px-5 py-2.5 text-[13px] font-semibold shadow-md transition-transform hover:-translate-y-[1px] hover:shadow-lg"
          style={{
            background: `linear-gradient(90deg, ${C.accent} 0%, ${C.gold} 100%)`,
            color: "#fff",
          }}
        >
          Agendar reunión con el equipo
        </Link>

        <Link
          href="https://www.paolopizarrostudio.studio/es/portfolio"
          className="rounded-full border px-5 py-2.5 text-[13px] font-semibold backdrop-blur-sm transition-colors hover:bg-white/10"
          style={{
            borderColor: "rgba(226,232,240,0.9)",
            color: "#e5e7eb",
          }}
        >
          Ver más trabajos de Studio
        </Link>
      </div>
    </div>
  </div>
</section>


          {/* Navegación simple */}
          <div className="mx-auto mb-10 mt-2 flex w-[1100px] max-w-full items-center justify-between">
            <Link
              href="/"
              className="rounded-full border px-3 py-1 text-[12px]"
              style={{
                borderColor: "#e5e7eb",
                background: "linear-gradient(180deg,#fff,#f6f7f9)",
                color: "#0f172a",
              }}
            >
              ← Volver a inicio
            </Link>
            <a
              href="#"
              className="group relative rounded-full border px-3 py-1 text-[12px]"
              style={{ borderColor: "#e5e7eb", background: C.gold, color: "#ffffff" }}
            >
              <span className="relative z-10">
                Descargar esta presentación en PDF (próximamente)
              </span>
              <span
                className="pointer-events-none absolute inset-0 -z-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                style={{ boxShadow: "0 10px 30px rgba(125,158,250,.35)" }}
                aria-hidden
              />
            </a>
          </div>
        </div>
      </main>
    </>
  );
}

/* ========= Hero ========= */
function HeroSumate({ C }: { C: Theme }) {
  return (
    <section
      className="relative mx-auto mb-0 overflow-hidden rounded-t-xl text-white"
      style={{
        width: "1100px",
        maxWidth: "100%",
        background: `radial-gradient(circle at 0% 0%, #1d4ed8 0%, ${C.ink2} 45%, #020617 100%)`,
      }}
      aria-label="PP Studio x Súmate — Presentación de escuadrón de comunicación"
    >
      {/* Capas decorativas */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,.40) 0%, rgba(0,0,0,.18) 35%, rgba(0,0,0,0) 75%)",
          }}
        />
        <div
          className="absolute top-[-16%] right-[-8%] h-[520px] w-[560px] opacity-40"
          style={{
            background:
              "radial-gradient(60% 60% at 60% 40%, rgba(96,165,250,.80) 0%, rgba(96,165,250,.35) 40%, transparent 70%)",
            mixBlendMode: "screen",
            filter: "blur(38px)",
          }}
        />
        <div
          className="absolute bottom-[-12%] right-[-10%] h-[420px] w-[520px] opacity-40"
          style={{
            background:
              "radial-gradient(55% 55% at 50% 50%, rgba(248,250,252,.75) 0%, rgba(248,250,252,.15) 45%, transparent 72%)",
            mixBlendMode: "screen",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 50% 0%, transparent 50%, rgba(0,0,0,.20) 100%)",
          }}
        />
      </div>

      {/* Contenido */}
      <div className="relative z-10 grid grid-cols-[1fr_auto] items-center gap-4 px-7 py-9">
        <motion.div
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ textShadow: "0 2px 14px rgba(0,0,0,.35)" }}
        >
          <p className="text-[13px] uppercase tracking-[0.18em] text-sky-200">
            Los Monos x Súmate
          </p>
          <h1 className="mt-1 text-[30px] font-extrabold leading-tight md:text-[32px]">
            Propuesta de publicidad
            <br />
            para campaña de Manfred Reyes Villa
          </h1>
          <p className="mt-2 max-w-xl text-[13.5px] text-slate-100">
            Propuesta creativa y táctica para sumar a la campaña desde{" "}
            <strong>contenido, comunidad y resultados medibles</strong> en
            redes. Menos ruido, más impacto.
          </p>

{/* subrayado */}
<div className="relative mt-3 h-[3px] w-56 overflow-hidden rounded-full">
  {/* barra base */}
  <span
    className="absolute inset-0"
    style={{
      background: `linear-gradient(90deg, ${C.accent} 0%, ${C.gold} 100%)`,
      boxShadow: "0 0 16px rgba(192,132,252,.40)", // glow lila
      opacity: 0.95,
    }}
  />

  {/* brillo que recorre TODO */}
  <span
    className="absolute top-0 h-full"
    style={{
      left: "-100%", // empieza fuera de la izquierda
      width: "100%", // recorre todo el ancho
      background:
        "linear-gradient(90deg, transparent, #fff, transparent)",
      opacity: 0.7,
      animation: "shineHero 2.1s ease-in-out infinite",
    }}
    aria-hidden
  />
</div>


          <div className="mt-4 flex flex-wrap gap-3 text-[12.5px]">
            <span className="rounded-full bg-white/10 px-3 py-1 backdrop-blur">
              Branding & contenido diario
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 backdrop-blur">
              Piezas para momentos clave
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 backdrop-blur">
              Comunidad Loco Blanco como puente
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 10, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-right"
        >
          <div className="inline-flex flex-col items-end gap-2">
            <span className="rounded-full border border-white/30 px-3 py-1 text-[12px] backdrop-blur-[1px]">
              🗓 2025 · Cochabamba, BO
            </span>
            <span className="rounded-xl bg-white/10 px-3 py-2 text-[11.5px] leading-snug text-slate-100">
              “Art that moves. Strategy that connects.”
              <br />
              PP Studio — Branding
            </span>
          </div>
        </motion.div>
      </div>

      {/* separador */}
      <div
        className="relative z-10 h-[6px] overflow-hidden rounded-full"
        style={{
          background: `linear-gradient(90deg, ${C.accent} 0%, ${C.gold} 100%)`,
          boxShadow: "0 0 12px rgba(147,51,234,.35)", // moradito suave
        }}
      >
        <span
          className="absolute inset-y-0 left-0 opacity-45"
          style={{
            width: "30%", // el brillo ocupa ~1/3 de la barra
            background:
              "linear-gradient(90deg, transparent, #fff, transparent)",
            animation: "shineHeroSlow 2.6s ease-in-out infinite",
          }}
          aria-hidden
        />
      </div>

      {/* OJO: style normal, sin jsx */}
      <style>{`
        @keyframes shineHeroSlow {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(320%);
          }
        }
      `}</style>
    </section>
  );
}

/* ========= Sheet genérico ========= */
function Sheet({ C, children }: { C: Theme; children: React.ReactNode }) {
  return (
    <section
      className="relative mx-auto mb-6 flex w-[1100px] max-w-full flex-col overflow-hidden rounded-b-xl bg-white shadow-xl"
      style={{ minHeight: 720 }}
    >
      <div className="flex-1">{children}</div>
      <footer
        className="mt-auto border-t px-6 py-3 text-right text-[11px] text-slate-600"
        style={{ borderColor: `${C.ink3}22` }}
      >
        “Art that moves. Strategy that connects.”
      </footer>
    </section>
  );
}

/* ========= UI bits ========= */
function HeaderMini({
  title,
  subtitle,
  C,
}: {
  title: string;
  subtitle?: string;
  C: Theme;
}) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <h3 className="text-[16px] font-extrabold" style={{ color: C.ink2 }}>
          {title}
        </h3>
        {subtitle ? (
          <p className="text-[12.5px] text-slate-600">{subtitle}</p>
        ) : null}
      </div>
      <div className="relative h-[6px] w-28 overflow-hidden rounded-full">
        <span
          className="absolute inset-0"
          style={{
            background: `linear-gradient(90deg, ${C.accent} 0%, ${C.gold} 100%)`,
          }}
        />
      </div>
    </div>
  );
}

function Stat({ label, value, C }: { label: string; value: string; C: Theme }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-lg border bg-white px-3 py-2 text-center"
      style={{ borderColor: "#e5e7eb" }}
    >
      <div className="text-[18px] font-extrabold" style={{ color: C.gold }}>
        {value}
      </div>
      <div className="text-[11px] text-slate-600">{label}</div>
    </motion.div>
  );
}

function PillarChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full border px-3 py-1.5 text-[12.5px] transition",
        active
          ? "border-sky-500 bg-sky-50 text-sky-800 shadow-sm"
          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
      ].join(" ")}
    >
      {label}
    </button>
  );
}

function KpiBeforeAfterCard({ c, C }: { c: KpiCase; C: Theme }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-full flex-col rounded-xl border bg-gradient-to-b from-white to-[#f9fafb] p-4"
      style={{ borderColor: "#e5e7eb" }}
    >
      <h4 className="text-[13.5px] font-bold text-slate-900">{c.label}</h4>
      <p className="mt-1 text-[12.5px] text-slate-600">{c.context}</p>

      <div className="mt-3 grid grid-cols-2 gap-2 text-[11.5px] text-slate-800">
        <div className="rounded-lg bg-[#fef2f2] p-2">
          <div className="text-[11px] font-semibold text-rose-700">
            Antes
          </div>
          <div className="mt-1">{c.before}</div>
        </div>
        <div className="rounded-lg bg-[#ecfdf3] p-2">
          <div className="text-[11px] font-semibold text-emerald-700">
            Después
          </div>
          <div className="mt-1">{c.after}</div>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-sky-100 bg-[#eff6ff] p-2 text-[11.5px] text-slate-700">
        <span className="font-semibold" style={{ color: C.ink2 }}>
          Resultado:
        </span>{" "}
        {c.result}
      </div>
    </motion.div>
  );
}

/** Perfil ampliado de cada miembro (hoja individual) */
function MemberProfile({
  m,
  C,
  index,
}: {
  m: Member;
  C: Theme;
  index: number;
}) {
  const isPrimary = m.highlight;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.03 * index,
      }}
      className="mt-4 rounded-xl border bg-white p-4 md:p-5"
      style={{
        borderColor: isPrimary ? "#bfdbfe" : "#e5e7eb",
        boxShadow: isPrimary
          ? "0 12px 35px rgba(37, 99, 235, 0.16)"
          : "0 6px 20px rgba(15,23,42,0.06)",
      }}
    >
      <div
        className={`grid items-start gap-5 ${
          isPrimary
            ? "md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            : "md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        }`}
      >
        {/* Lado A: foto + focos + métricas */}
        <div className="space-y-4">
          <div className="flex flex-col items-center">
            <div
              className={`relative h-32 w-32 overflow-hidden rounded-full bg-slate-200 md:h-36 md:w-36 ${
                isPrimary
                  ? "ring-4 ring-sky-400/70"
                  : "ring-2 ring-slate-200"
              }`}
            >
              <Image
                src={m.avatarSrc}
                alt={m.name}
                fill
                sizes="144px"
                className="object-cover"
              />
            </div>
            {m.phone && (
              <p className="mt-2 text-[12px] text-slate-600">
                Teléfono directo:{" "}
                <span className="font-semibold">{m.phone}</span>
              </p>
            )}
          </div>

          {m.focusAreas && m.focusAreas.length > 0 && (
            <div className="space-y-1">
              <p className="text-[11.5px] font-semibold text-slate-700">
                Focos de valor:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {m.focusAreas.map((fa) => (
                  <span
                    key={fa}
                    className="rounded-full border px-2 py-1 text-[11px]"
                    style={{
                      borderColor: isPrimary ? "#bfdbfe" : "#e5e7eb",
                      backgroundColor: isPrimary ? "#eff6ff" : "#f8fafc",
                      color: "#0f172a",
                    }}
                  >
                    {fa}
                  </span>
                ))}
              </div>
            </div>
          )}

          {m.metrics && m.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {m.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border bg-[#f9fafb] px-2 py-2 text-center"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  <div
                    className="text-[14px] font-extrabold"
                    style={{ color: C.gold }}
                  >
                    {metric.value}
                  </div>
                  <div className="text-[10.5px] text-slate-600">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Lado B: texto, bullets, CTA */}
        <div>
          <p className="text-[12.5px] font-semibold text-slate-700">
            {m.specialty}
          </p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-slate-700">
            {m.description}
          </p>

          {m.bullets && m.bullets.length > 0 && (
            <ul className="mt-3 ml-4 list-disc text-[12.5px] text-slate-700">
              {m.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          )}

          {(m.whatsappHref || m.cvHref || m.hireHref) && (
            <div className="mt-4 flex flex-wrap gap-2">
              {m.whatsappHref && (
                <a
                  href={m.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-semibold shadow hover:shadow-md"
                  style={{
                    background:
                      "linear-gradient(90deg,#22c55e, #16a34a)",
                    color: "#fff",
                  }}
                >
                  Hablar por WhatsApp
                  <span aria-hidden>↗</span>
                </a>
              )}
              {m.cvHref && (
                <Link
                  href={m.cvHref}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-semibold hover:bg-slate-50"
                  style={{ borderColor: "#e5e7eb", color: C.ink2 }}
                >
                  Ver CV completo
                  <span aria-hidden>↗</span>
                </Link>
              )}
              {m.hireHref && (
                <Link
                  href={m.hireHref}
                  className="inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-[12px] font-semibold hover:bg-amber-50"
                  style={{ borderColor: "#facc15", color: "#92400e" }}
                >
                  {m.hireLabel || "Explorar incorporación"}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function GalleryCard({ item }: { item: GalleryItem }) {
  if (item.kind === "video") {
    return (
      <div
        className="rounded-xl border bg-white p-2 text-[12.5px] text-slate-700"
        style={{ borderColor: "#e5e7eb" }}
      >
        <div className="relative w-full overflow-hidden rounded-lg bg-black">
          <iframe
            className="aspect-video w-full"
            src={item.src}
            title={item.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <p className="mt-1 font-semibold text-slate-900">{item.title}</p>
        {item.note && (
          <p className="text-[11.5px] text-slate-600">{item.note}</p>
        )}
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border bg-white p-2 text-[12.5px] text-slate-700"
      style={{ borderColor: "#e5e7eb" }}
    >
      <div className="overflow-hidden rounded-lg">
        <ImgCover src={item.src} alt={item.title} ratio="16/10" />
      </div>
      <p className="mt-1 font-semibold text-slate-900">{item.title}</p>
      {item.note && (
        <p className="text-[11.5px] text-slate-600">{item.note}</p>
      )}
    </div>
  );
}

function ImgCover({
  src,
  alt,
  ratio = "16/9",
}: {
  src: string;
  alt: string;
  ratio?: "16/9" | "21/9" | "1/1" | "16/10";
}) {
  const map: Record<string, string> = {
    "16/9": "aspect-[16/9]",
    "21/9": "aspect-[21/9]",
    "1/1": "aspect-square",
    "16/10": "aspect-[16/10]",
  };
  return (
    <div className={`relative ${map[ratio] || "aspect-[16/9]"}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );
}
