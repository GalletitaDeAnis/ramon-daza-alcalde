"use client";

import { useMemo, useState, type ReactNode} from "react";
import Image from "next/image";
import IntroGate from "../../components/IntroGate";
import useAntiCopy from "../../hooks/useAntiCopy";
import Shield from "../../components/Shield";
import NoSaveImg from "../../components/NoSaveImg";

/** Paleta estricta */
type Palette = {
  ink: string;
  ink2: string;
  ink3: string;
  gold: string;
  paper: string;
};

/** CV online A4 · azul profundo + dorado, endurecido contra copia */
export default function CVPage() {
  useAntiCopy("main"); // activa protecciones sobre el <main> de tu página

  const [showCerts, setShowCerts] = useState(false);
  const [pwd, setPwd] = useState("");
  const [ask, setAsk] = useState(false);
  const correct = useMemo(() => pwd === "123456789", [pwd]);

  // Paleta (igual que tu CV)
  const C: Palette = {
    ink: "#0d1b2a",
    ink2: "#1b263b",
    ink3: "#415a77",
    gold: "#d4af37",
    paper: "#ffffff",
  };

  return (
    <IntroGate>
      {/* CSS de protección scoped a esta página (no toca globals) */}
      <style jsx global>{`
        /* SOLO afecta al main con clase añadida por el hook */
        main.nocopy,
        main.nocopy *:not(input):not(textarea):not([contenteditable="true"]) {
          user-select: none !important;
          -webkit-user-select: none !important;
          -webkit-touch-callout: none !important;
        }
        main.nocopy img { pointer-events: none; -webkit-user-drag: none; }

        /* Watermark sutil sobre cada "página" A4 (clase wm en el contenedor) */
        .wm::before{
          content:"Paolo Pizarro — Confidencial";
          position:absolute; inset:0; pointer-events:none;
          background:
            repeating-linear-gradient(
              -45deg,
              rgba(50,50,50,.01) 0 30px,
              transparent 30px 120px
            );
          mix-blend-mode:multiply;
        }

        /* DevTools heurístico → desenfocar e impedir interacción */
        body.devtools-open main { filter: blur(6px); pointer-events:none; }

        /* Impresión bloqueada (el hook añade body.no-print-content) */
        @media print {
          body.no-print-content * { visibility: hidden !important; }
          body.no-print-content::before{
            content:"Contenido protegido — solicita acceso a Paolo Pizarro";
            visibility: visible !important;
            position: fixed; inset: 0;
            display:grid; place-items:center;
            font: 700 18px/1.4 system-ui; color:#111; background:#fff;
          }
        }
      `}</style>

      <main className="min-h-screen bg-[#eceff3] py-4">
        <div className="mx-auto max-w-[920px] px-2">
          {/* =================== PÁGINA 1 =================== */}
          <section
            className="relative mx-auto mb-4 overflow-hidden rounded-xl shadow-xl wm"
            style={{ width: "210mm", minHeight: "297mm", background: C.paper }}
            aria-label="Hoja A4 — Resumen profesional"
          >
            {/* Escudo total sobre la página 1 */}
            <Shield>
              {/* Header */}
              <header
                className="grid grid-cols-[auto_1fr_auto] items-center gap-4 text-white p-7 pb-5"
                style={{ background: `linear-gradient(180deg, ${C.ink} 0%, ${C.ink2} 100%)` }}
              >
                {/* FOTO */}
                <div className="relative h-16 w-16 md:h-20 md:w-20 rounded-full overflow-hidden ring-2 ring-white/60">
                  <Image
                    src="/images/paolo.jpg"
                    alt="Paolo Pizarro"
                    fill
                    className="object-cover"
                    sizes="80px"
                    priority
                  />
                </div>

                {/* Nombre + subtítulos */}
                <div className="flex flex-col gap-1.5">
                  <h1 className="text-[28px] md:text-[30px] font-extrabold tracking-tight">Paolo Pizarro</h1>
                  <p className="uppercase text-[13px] md:text-[15px] text-[#e6e9ef] tracking-wider">
                    ANALISTA DE MARKETING · BRANDING & VIDEO
                  </p>
                  <p className="text-[12.5px] text-[#cdd7e3]">
                    Estrategia: contenido + ADS + analítica (GA4) orientada a KPI
                  </p>
                </div>

                {/* Contacto */}
                <div className="text-right flex flex-col items-end justify-center gap-2">
                  <div className="flex flex-wrap justify-end gap-2">
                    <span className="rounded-full border border-white/30 px-3 py-1 text-[12px]">📞 +591 76900608</span>
                    <span className="rounded-full border border-white/30 px-3 py-1 text-[12px]">📍 Cochabamba, BO</span>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <span className="rounded-full border border-white/30 px-3 py-1 text-[12px]">
                      ✉️ paolopizarro685@gmail.com
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-end gap-2">
                    <a
                      className="rounded-full border border-white/30 px-3 py-1 text-[12px] underline-offset-2 hover:underline"
                      href="https://www.paolopizarrostudio.studio"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      🌐 paolopizarrostudio.studio
                    </a>
                  </div>
                </div>
              </header>

              {/* Barra dorada */}
              <div
                className="h-[6px]"
                style={{ background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)` }}
                aria-hidden
              />

              {/* KPIs */}
              <div
                className="grid grid-cols-4 gap-2 px-6 py-3 text-[#f5f7fa]"
                style={{ background: "#0f1f33", borderBottom: "1px solid rgba(255,255,255,.06)" }}
              >
                {[
                  { v: "+50", l: "Clientes atendidos" },
                  { v: "+270", l: "Piezas gráficas entregadas" },
                  { v: "+20", l: "Veces que me estresé" },
                  { v: "★★★★★", l: "Reseñas / NPS" },
                ].map((k) => (
                  <div key={k.l} className="rounded-lg border border-white/20 px-3 py-2 text-center">
                    <div className="text-[18px] font-extrabold" style={{ color: C.gold }}>
                      {k.v}
                    </div>
                    <div className="text-[11px] text-[#cbd5e1]">{k.l}</div>
                  </div>
                ))}
              </div>

              {/* Contenido 2 columnas */}
              <div className="grid grid-cols-[28%_1fr] gap-6 px-7 py-6">
                {/* Sidebar */}
                <aside className="pr-4 border-r border-dashed" style={{ borderColor: "#dde3ea" }}>
                  <Block title="COMPETENCIAS CLAVE" ink={C.ink2}>
                    <UL
                      items={[
                        "Atención al detalle en piezas, copies, segmentación y etiquetado (UTM).",
                        "Orientación al cliente: brief claro, feedback y post–venta.",
                        "Trabajo en equipo con diseñadores, videógrafos y otros.",
                        "Organización y proactividad: propuestas, calendarios y mejoras continuas.",
                        "Bajo presión: campañas con fechas límite, eventos y lanzamientos.",
                      ]}
                    />
                  </Block>

                  <Block title="PLATAFORMAS" ink={C.ink2}>
                    <Pills items={["TikTok", "Facebook", "Trello", "Meta Ads", "Google Analytics", "Business Suite", "Notion"]} />
                  </Block>

                  <Block title="HERRAMIENTAS" ink={C.ink2}>
                    <Pills items={["Photoshop", "Illustrator", "After Effects", "Premiere", "SEO/SEM", "UTM", "Excel", "Embudos", "Blender"]} />
                  </Block>

                  <Block title="FORMACIÓN" ink={C.ink2}>
                    <UL
                      items={[
                        "Ingeniería Comercial (Licenciatura) – Universidad Mayor de San Simón (UMSS).",
                        "Técnico Superior en Sistemas Informáticos – Instituto Técnico Nacional de Comercio Federico Álvarez Plata.",
                        "Formación continua – Udemy.",
                      ]}
                    />
                  </Block>

                  <Block title="CERTIFICACIONES" ink={C.ink2}>
                    <UL
                      items={[
                        "Certificado de Instructor – Diseño gráfico para publicidad.",
                        "Certificado de Instructor – Adobe Illustrator Avanzado.",
                        "Certificados y constancias adicionales disponibles a solicitud.",
                      ]}
                    />
                  </Block>

                  <Block title="IDIOMAS" ink={C.ink2}>
                    <UL items={["Español (nativo)", "Inglés (lectura técnica)"]} />
                  </Block>
                </aside>

                {/* Main */}
                <section>
                  <Section title="Perfil profesional" ink={C.ink2}>
                    <p className="text-[13.5px] leading-relaxed text-slate-800">
                      Ingeniero Comercial y Técnico Superior en sistemas informáticos, con enfoque en creación de
                      contenido visual impactante con crecimiento orgánico + performance ADS. Experiencia en TikTok,
                      Instagram y Facebook; GA4 para análisis de KPI; y Adobe Photoshop/Illustrator. Lidero estrategias
                      360° desde plan de contenido, producción, medición, engagement, CTR y CPA. Alto estándar estético,
                      pensamiento estratégico y ejecución bajo presión.
                    </p>
                  </Section>

                  <Section title="Experiencia relevante" ink={C.ink2}>
                    <Job
                      title='Diseño Gráfico "Animación 2D y 3D" — Digital Harbor'
                      meta="Mar 2025 – Presente (Tiempo Completo)"
                      bullets={[
                        "Creación de materiales visuales animados y estáticos.",
                        "Elaboración de guiones corporativos para videos institucionales y formativos.",
                        "Recolección, análisis de información y comunicación interna.",
                      ]}
                    />

                    <Job
                      title='Analista de Marketing "Redes Sociales" — Grupo San Rafael'
                      meta="Mar 2024 – Ene 2025 (Tiempo Completo)"
                      bullets={[
                        "Análisis de resultados de Marketing de las distintas RRSS.",
                        "Creación de contenido para Redes Sociales.",
                        "Fotografía, grabación y edición de videos con áreas internas.",
                        "Informes mensuales de resultados y Google Analytics.",
                      ]}
                    />

                    <Job
                      title='Diseñador Gráfico "Instructor" — UTI · UMSS'
                      meta="Ene 2022 – Dic 2023 (Medio Tiempo)"
                      bullets={[
                        "Clases de Adobe Photoshop, Illustrator y After Effects.",
                        "Diseño del plan de clases alineado a objetivos.",
                        "Coordinación con la unidad académica y laboratorios.",
                      ]}
                    />

                    <Job
                      title="Founder & Social Media Lead — Paolo Pizarro Studio (PP Studio) · Proyecto propio"
                      meta="Cochabamba · 2019 – Presente"
                      bullets={[
                        "Gestión de campañas ADS (Meta/TikTok).",
                        "Producción de contenidos: fotografía, video, motion graphics y gráficos para redes.",
                        "Branding + narrativa para marcas; alineación visual–verbal y guidelines.",
                        "Atención al cliente y gestión de proyectos con deadlines exigentes.",
                      ]}
                    />
                  </Section>

                  <Section title="Web/Portafolio de marcas / rubros atendidos (muestra)" ink={C.ink2}>
                    <p className="text-[13.5px] leading-relaxed text-slate-800">
                      Retail y exhibición (Store 360), diseño/arquitectura (Mau Madera & Espacio), servicios digitales
                      (Recargas Mexia), marcas personales y PYMES locales. <br />
                      Portafolio:{" "}
                      <a
                        className="text-[#0a6cff] underline"
                        href="https://www.paolopizarrostudio.studio/es/portfolio"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        www.paolopizarrostudio.studio/es/portfolio
                      </a>{" "}
                      — en desarrollo.
                    </p>
                  </Section>

                  <Section title="Referencias de mis puestos de trabajo" ink={C.ink2}>
                    <ul className="ml-4 list-disc text-[13px] text-slate-800">
                      <li>
                        Surimana Ponce — Supervisor directo Digital Harbor — teléfono: 7548xxxx.{" "}
                        <em>“No llamar”</em>
                      </li>
                      <li>Jannet Silez — Supervisora directa en Grupo San Rafael — teléfono: 76920120.</li>
                      <li>Victor Aranibar — Grupo San Rafael — teléfono: 64839763.</li>
                      <li>Juan Flores — Supervisor directo UTI UMSS — teléfono: +1 (571) 292-4171.</li>
                    </ul>
                    <p className="mt-2 text-[12.5px] text-slate-600">
                      Más contactos a solicitud (clientes locales y trabajos).
                    </p>
                  </Section>
                </section>
              </div>

              {/* Footer */}
              <footer
                className="flex items-center justify-between border-t px-7 py-3"
                style={{ borderColor: "#edf2f7" }}
              >
                <span className="text-[11.5px] text-slate-600">
                  “Art that moves. Strategy that connects”
                </span>
                <span
                  className="rounded-full border px-3 py-1 text-[11px]"
                  style={{
                    borderColor: "#e5e7eb",
                    background: "linear-gradient(180deg,#fff,#f6f7f9)",
                    color: "#0f172a",
                  }}
                >
                  Disponible para incorporación inmediata
                </span>
              </footer>
            </Shield>
          </section>

          {/* =================== PÁGINA 2 (teaser piezas) =================== */}
          <PageHeader
            title="Portafolio — Piezas Clave"
            subtitle="Reels · Carruseles · Mockups de campaña · Mini–reportes KPI"
            C={C}
          />
          <A4 C={C}>
            {/* Escudo sobre toda la página 2 */}
            <Shield>
              <div className="grid grid-cols-3 gap-3 p-5">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="overflow-hidden rounded-xl border" style={{ borderColor: "#e8edf3" }}>
                    <div
                      className="aspect-[16/9] grid place-items-center text-sm font-bold text-slate-500"
                      style={{
                        background:
                          "repeating-linear-gradient(45deg,#eef2f7,#eef2f7 10px,#e7ecf3 10px,#e7ecf3 20px)",
                      }}
                      aria-label={i % 3 === 0 ? "Reel" : i % 3 === 1 ? "Carrusel" : "Mockup"}
                    >
                      {i % 3 === 0 ? "Reel" : i % 3 === 1 ? "Carrusel" : "Mockup"}
                    </div>
                    <div className="p-3">
                      <h4 className="mb-1 text-[14px] font-extrabold text-slate-900">Título de pieza</h4>
                      <p className="text-[11.5px] text-slate-600">Objetivo · Rol</p>
                    </div>
                  </div>
                ))}
              </div>
            </Shield>
          </A4>

          {/* =================== PÁGINA 3 (Certificaciones con password) =================== */}
          <PageHeader title="Certificados & Cursos" subtitle="GA4 · Meta Blueprint · TikTok Academy · Otros" C={C} />
          <A4 C={C}>
            {!showCerts ? (
              // SIN Escudo para poder escribir la contraseña
              <div className="grid place-items-center p-10">
                <div className="max-w-sm rounded-2xl border p-5 text-center" style={{ borderColor: "#e5e7eb" }}>
                  <h3 className="text-lg font-semibold" style={{ color: C.ink2 }}>
                    Área protegida
                  </h3>
                  <p className="mx-auto mt-1 max-w-xs text-sm text-slate-600">
                    Ingresa la contraseña para ver certificaciones oficiales.
                  </p>
                  <div className="mt-4">
                    <input
                      type="password"
                      placeholder="Contraseña"
                      value={pwd}
                      onChange={(e) => setPwd(e.target.value)}
                      className="w-full rounded-lg border px-3 py-2 text-sm outline-none"
                      style={{ borderColor: "#d1d5db", background: "#fff", color: "#111" }}
                      onKeyDown={(e) => e.key === "Enter" && setAsk(true)}
                      aria-label="Contraseña para ver certificaciones"
                    />
                    <button
                      onClick={() => setAsk(true)}
                      className="mt-3 w-full rounded-lg px-3 py-2 text-sm font-medium"
                      style={{ background: C.gold, color: "#111" }}
                    >
                      Desbloquear
                    </button>
                    <p className="mt-2 text-xs text-slate-500">Pista: 9 dígitos 😉</p>
                  </div>
                </div>
              </div>
            ) : (
              // CON Escudo + NoSaveImg al estar desbloqueado
              <Shield>
                <div className="grid grid-cols-2 gap-4 p-6">
                  {["/certs/ga4.jpg", "/certs/meta.jpg", "/certs/tiktok.jpg", "/certs/otro.jpg"].map((src, i) => (
                    <div key={src} className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: "#e8edf3" }}>
                      <NoSaveImg src={src} alt={`Certificado ${i + 1}`} ratio="16/9" />
                      <div className="p-3 text-sm text-slate-700">Certificado #{i + 1}</div>
                    </div>
                  ))}
                </div>
              </Shield>
            )}
          </A4>

          {/* Modal confirmación */}
          {ask && (
            <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" role="dialog" aria-modal="true">
              <div className="w-full max-w-sm rounded-2xl bg-white p-5">
                <h4 className="text-base font-semibold" style={{ color: C.ink2 }}>
                  Confirmar acceso
                </h4>
                <p className="mt-1 text-sm text-slate-600">
                  Introdujiste <span className="font-mono">{pwd || "—"}</span>
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      setAsk(false);
                      if (correct) setShowCerts(true);
                    }}
                    className="flex-1 rounded-lg px-3 py-2 text-sm font-medium"
                    style={{ background: correct ? C.gold : "#e5e7eb", color: "#111" }}
                  >
                    {correct ? "Acceder" : "Contraseña incorrecta"}
                  </button>
                  <button
                    onClick={() => setAsk(false)}
                    className="rounded-lg border px-3 py-2 text-sm"
                    style={{ borderColor: "#d1d5db", color: "#374151" }}
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </IntroGate>
  );
}

/* ============ Subcomponentes ============ */

function Block({ title, ink, children }: { title: string; ink: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <h6 className="mb-2 text-[12.5px] font-extrabold uppercase tracking-wider" style={{ color: ink }}>
        {title}
      </h6>
      {children}
    </div>
  );
}

function Section({ title, ink, children }: { title: string; ink: string; children: ReactNode }) {
  return (
    <section className="mb-4">
      <h3 className="mb-2 flex items-center gap-2 text-[16px] font-extrabold" style={{ color: ink }}>
        {title}
      </h3>
      {children}
    </section>
  );
}

function UL({ items }: { items: string[] }) {
  return (
    <ul className="grid list-disc gap-1 pl-5">
      {items.map((t) => (
        <li key={t} className="text-[13px] text-slate-700">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-full border px-2.5 py-1 text-[12px]"
          style={{ borderColor: "#e5e9ef", color: "#334155" }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function Job({ title, meta, bullets }: { title: string; meta: string; bullets: string[] }) {
  return (
    <article className="mt-2 rounded-xl border p-3" style={{ borderColor: "#e8edf3" }}>
      <div className="mb-2 flex flex-wrap gap-2 text-[12px] text-slate-600">
        <span className="font-extrabold text-slate-900">{title}</span>·<span>{meta}</span>
      </div>
      <ul className="ml-4 list-disc">
        {bullets.map((b) => (
          <li key={b} className="my-1 text-[13px] text-slate-800">
            {b}
          </li>
        ))}
      </ul>
    </article>
  );
}

function PageHeader({ title, subtitle, C }: { title: string; subtitle?: string; C: Palette }) {
  return (
    <section
      className="relative mx-auto mb-0 overflow-hidden rounded-t-xl text-white"
      style={{ width: "210mm", background: `linear-gradient(180deg, ${C.ink} 0%, ${C.ink2} 100%)` }}
      aria-label={`${title} — cabecera de sección`}
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-4 px-7 py-5">
        <div>
          <h2 className="text-[24px] font-extrabold">{title}</h2>
          {subtitle ? <p className="text-sm text-[#e5e9f2]">{subtitle}</p> : null}
        </div>
        <div className="text-right">
          <a
            className="rounded-full border border-white/30 px-3 py-1 text-[12px] underline-offset-2 hover:underline"
            href="https://www.paolopizarrostudio.studio"
            target="_blank"
            rel="noopener noreferrer"
          >
            🌐 paolopizarrostudio.studio
          </a>
        </div>
      </div>
      <div className="h-[6px]" style={{ background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)` }} />
    </section>
  );
}

function A4({ C, children }: { C: Palette; children: ReactNode }) {
  return (
    <section
      className="relative mx-auto mb-4 overflow-hidden rounded-b-xl bg-white shadow-xl wm"
      style={{ width: "210mm", minHeight: "297mm" }}
    >
      {children}
      <footer
        className="border-t px-6 py-3 text-right text-[11px] text-slate-600"
        // Usa la paleta (tinta 3 con transparencia) → evita no-used-vars
        style={{ borderColor: `${C.ink3}22` }}
      >
        “Art that moves. Strategy that connects.”
      </footer>
    </section>
  );
}

