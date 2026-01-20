"use client";

import Link from "next/link";
import Image from "next/image";
import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MonosGate from "../components/MonosGate";

/** ===== Tipos compartidos ===== */
type Theme = {
  ink: string;
  ink2: string;
  ink3: string;
  gold: string;
  paper: string;
  accent: string;
};

type Piece = {
  kind: string;
  goal: string;
  src: string;
  notes: string;
};

/** ====== Helpers YouTube ====== */
function YouTubeEmbed({ id, title, aspect = "aspect-video" }: { id: string; title?: string; aspect?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-xl shadow ${aspect}`}>
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube.com/embed/${id}`}
        title={title || "YouTube video"}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}

function VideoGrid({
  C,
  verticalIds = ["JW0IqXegaQU",], // Reemplaza con tus IDs //kXYiU_JCYtU
  horizontalId = "0sNlZ-U03wU",
}: {
  C: Theme;
  verticalIds?: string[];
  horizontalId?: string;
}) {
  const vids3 = verticalIds.slice(0, 3);
  return (
    <Sheet C={C}>
      <div className="p-6">
        <HeaderMini title="Reels & Teaser" subtitle="3 verticales (9:16) + 1 horizontal (16:9)" C={C} />
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            {vids3.map((id, i) => (
              <YouTubeEmbed key={id + i} id={id} aspect="aspect-[9/16]" title={`Vertical ${i + 1}`} />
            ))}
          </div>
          <div className="md:col-span-2">
            <YouTubeEmbed id={horizontalId} aspect="aspect-video" title="Horizontal" />
          </div>
        </div>
      </div>
    </Sheet>
  );
}

/** ===== Página ===== */
export default function MonosMerchBook() {
  const C: Theme = {
    ink: "#1f2b73",
    ink2: "#022a55",
    ink3: "#c50909", //400a77
    gold: "#d4af37",
    paper: "#ffffff",
    accent: "#0a6cff",
  };

  const pieces: Piece[] = [
    { kind: "Polera Oversize", goal: "Merch principal para asistentes", src: "/monos/polera-oversize.jpg", notes: "Serigrafía tinta al agua + sello interno; 240 g/m²; talles S–XL." },
    { kind: "Gorra Snapback", goal: "Producto premium / crew", src: "/monos/gorra-snapback.jpg", notes: "Bordado 3D frontal, bordado lateral “Monos”." },
    { kind: "Stickers Pack", goal: "Activación / giveaway", src: "/monos/stickers-pack.jpg", notes: "Vinilo corte beso, laminado mate; 6 piezas / pack." },
    { kind: "Figura 3D (Mini)", goal: "Coleccionable edición limitada", src: "/monos/figura-3d.jpg", notes: "Resina SLA, 9 cm; base magnetizada." },
    { kind: "Poster A3", goal: "Ambientación & venta", src: "/monos/poster-a3.jpg", notes: "Couché 200 g; barniz sectorizado." },
    { kind: "Post RRSS 02", goal: "Photo–op & RRSS 01", src: "/monos/postrrss-01.jpg", notes: "Posteo y Diseño para Impresion y RRSS 01" }, //{ kind: "Packaging & Tag", goal: "Percepción de valor", src: "/monos/packaging.jpg", notes: "Caja microcorrugada + tag con QR." },
    { kind: "Post RRSS 01", goal: "Photo–op & RRSS 02", src: "/monos/postrrss-02.jpg", notes: "Posteo y Diseño para Impresion y RRSS 02" }, //{ kind: "Crew Kit (Staff)", goal: "Identidad de equipo", src: "/monos/crew-kit.jpg", notes: "Polera staff + credencial + gorra crew." },
    { kind: "Post RRSS 03", goal: "Photo–op & RRSS 03", src: "/monos/postrrss-03.jpg", notes: "Posteo y Diseño para Impresion y RRSS 03" }, //{ kind: "Banner / Backdrop", goal: "Photo–op & RRSS", src: "/monos/backdrop.jpg", notes: "Lona 3×2 m; repetición isotipo + lockup." },
    { kind: "Post RRSS 04", goal: "Photo–op & RRSS 04", src: "/monos/postrrss-04.jpg", notes: "Posteo y Diseño para Impresion y RRSS 04" }, //{ kind: "Pulsera Acceso", goal: "Control & recuerdo", src: "/monos/pulsera.jpg", notes: "Tyvek numerado, código por zona." },
  ];

  // ===== Lightbox
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState<number>(0);
  const focus = open ? pieces[index] : null;

  // === Nuevo: metadatos de imagen para aspect-ratio dinámico ===
  const [imgMeta, setImgMeta] = React.useState<{ w: number; h: number; ratio: number; portrait: boolean } | null>(null);
  React.useEffect(() => {
    if (!focus) return;
    const img = new window.Image();
    img.src = focus.src;
    img.onload = () => {
      const w = img.naturalWidth || 1600;
      const h = img.naturalHeight || 900;
      setImgMeta({ w, h, ratio: w / h, portrait: h > w });
    };
  }, [focus]);

  const openModal = (i: number) => {
    setIndex(i);
    setOpen(true);
  };
  const closeModal = () => setOpen(false);

  const prev = React.useCallback(
    () => setIndex((i) => (i - 1 + pieces.length) % pieces.length),
    [pieces.length]
  );
  const next = React.useCallback(
    () => setIndex((i) => (i + 1) % pieces.length),
    [pieces.length]
  );

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, prev, next]);

  // ===== Scroll progress hairline (arriba)
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      {/* Gateway importado (se maneja aparte) */}
      <MonosGate />

      {/* Barra de progreso superior */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 top-0 z-[999] h-[3px] origin-left"
        aria-hidden
      />
      <style jsx global>{`
        .fixed.top-0.h-\\[3px\\] {
          background: linear-gradient(90deg, #d4af37 0%, #f4d06f 100%);
          box-shadow: 0 0 8px rgba(244, 208, 111, 0.35);
        }
      `}</style>

      <main className="min-h-screen bg-[#e9eef5] py-6">
        <div className="mx-auto max-w-[1300px] px-3">
          {/* =================== HERO / ENCABEZADO =================== */}
          <Hero C={C} />

          {/* =================== SHEET 1: RESUMEN =================== */}
          <Sheet C={C}>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[36%_1fr] gap-6 p-6"
            >
              {/* Lado A */}
              <aside>
                <h3 className="mb-2 text-[16px] font-extrabold" style={{ color: C.ink2 }}>
                  Resumen del proyecto
                </h3>
                <p className="text-[13.5px] leading-relaxed text-slate-800">
                  Línea de merchandising oficial para <strong>Team “Monos”</strong>, sub–línea creativa de{" "}
                  <strong>Alianza Libre</strong>. El objetivo fue construir una identidad joven, amigable y coleccionable que
                  conecte con el público mas <em>Juvenil de Cochabamba</em>, integrando productos de alto impacto visual
                  y alta recordación.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Stat label="Productos Realizados" value="5 productos" C={C} />
                  <Stat label="Stock inicial" value="12 unidades" C={C} />
                  <Stat label="Exito de Venta" value="100%" C={C} />
                  <Stat label="Aceptacion promedio" value="≈ 95%" C={C} />
                </div>

                <div className="mt-5">
                  <Hairline C={C} />
                  <h4 className="mb-2 mt-3 text-[13px] font-extrabold uppercase tracking-wider" style={{ color: C.ink3 }}>
                    Paleta & tipografía
                  </h4>
                  <Palette C={C} />
                  <p className="mt-2 text-[12.5px] text-slate-600">
                    Titulares: <strong>Manrope / 800</strong>. Texto: <strong>Inter / 500</strong>.
                  </p>
                </div>

                <div className="mt-5">
                  <Hairline C={C} />
                  <h4 className="mb-2 mt-3 text-[13px] font-extrabold uppercase tracking-wider" style={{ color: C.ink3 }}>
                    Proceso
                  </h4>
                  <ol className="ml-4 list-decimal text-[13px] text-slate-800">
                    <li>Brief & moodboard (referencias urban/street–toy).</li>
                    <li>Exploración de isotipos “mono” (vector + 3D).</li>
                    <li>Guía de aplicaciones: colores, tramas y lockups.</li>
                    <li>Prototipos rápidos (CNC / resin / serigrafía).</li>
                    <li>Batch de producción + QC + empaque.</li>
                  </ol>
                </div>
              </aside>

              {/* Lado B */}
              <section>
                <h3 className="mb-2 text-[16px] font-extrabold" style={{ color: C.ink2 }}>
                  Moodboard & Key Visual
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    "/monos/mood-1.jpg",
                    "/monos/mood-2.jpg",
                    "/monos/mood-3.jpg",
                    "/monos/mood-4.jpg",
                    "/monos/mood-5.jpg",
                    "/monos/mood-6.jpg",
                  ].map((src, i) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, scale: 0.98 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.03 * i }}
                      className="overflow-hidden rounded-xl border bg-white"
                      style={{ borderColor: "#e8edf3" }}
                    >
                      <ImgCover src={src} alt={`Mood ${i + 1}`} ratio="1/1" />
                    </motion.div>
                  ))}
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-3 overflow-hidden rounded-xl border bg-white"
                  style={{ borderColor: "#e8edf3" }}
                >
                  <ImgCover src="/monos/key-visual.jpg" alt="Key Visual Monos" ratio="16/9" />
                </motion.div>
              </section>
            </motion.div>
          </Sheet>

          {/* =================== SHEET 2: GRID DE PIEZAS =================== */}
          <Sheet C={C}>
            <div className="p-6">
              <HeaderMini title="Línea de productos" subtitle="Selección de SKUs y notas de producción" C={C} />
              <div className="mt-3 grid grid-cols-3 gap-3">
                {pieces.map((p, i) => (
                  <CardPiece key={p.kind} p={p} index={i} onClick={() => openModal(i)} C={C} />
                ))}
              </div>
            </div>
          </Sheet>

          {/* =================== SHEET 2B: GRID DE VIDEOS (YouTube) =================== */}
          <VideoGrid C={C} />

          {/* =================== SHEET 3: CAMPAÑA / BACKSTAGE =================== */}
          <Sheet C={C}>
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-[48%_1fr] gap-6 p-6"
            >
              <section>
                <HeaderMini title="Backstage & QC" subtitle="Prototipos, pruebas y control de calidad" C={C} />
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {[
                    "/monos/proto-serigrafia.jpg",
                    "/monos/proto-bordado.jpg",
                    "/monos/qc-packaging.jpg",
                    "/monos/qc-color.jpg",
                  ].map((src, i) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.02 * i }}
                      className="overflow-hidden rounded-xl border bg-white"
                      style={{ borderColor: "#e8edf3" }}
                    >
                      <ImgCover src={src} alt={`Backstage ${i + 1}`} ratio="16/10" />
                    </motion.div>
                  ))}
                </div>
                <ul className="mt-3 ml-4 list-disc text-[13px] text-slate-800">
                  <li>Guía de color Pantone y tolerancias de bordado/serigrafía.</li>
                  <li>Control de costuras, encogimiento y consistencia de estampado.</li>
                  <li>Checklist de empaques y sellado por lote.</li>
                </ul>
              </section>

              <section>
                <HeaderMini title="Activaciones & Ventas" subtitle="Photo–ops · Crew · Puntos de venta" C={C} />
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 grid gap-3"
                >
                  <div className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: "#e8edf3" }}>
                    <ImgCover src="/monos/pdv-stand.jpg" alt="Stand Merch" ratio="16/9" />
                  </div>
                  <div className="overflow-hidden rounded-xl border bg-white" style={{ borderColor: "#e8edf3" }}>
                    <ImgCover src="/monos/photo-op.jpg" alt="Photo–op Backdrop" ratio="21/9" />
                  </div>
                </motion.div>

                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Stat label="Sell–through Día 1" value="≈ 68%" C={C} />
                  <Stat label="Reposts IG/TikTok" value="+120" C={C} />
                </div>
                <p className="mt-2 text-[12.5px] text-slate-600">
                  KPIs estimados con base en conteos POS y media orgánica. Reporte detallado a solicitud.
                </p>
              </section>
            </motion.div>
          </Sheet>

          {/* CTA / navegación */}
          <div className="mx-auto mb-10 mt-2 flex w-[1100px] max-w-full items-center justify-between">
            <Link
              href="/"
              className="rounded-full border px-3 py-1 text-[12px]"
              style={{ borderColor: "#e5e7eb", background: "linear-gradient(180deg,#fff,#f6f7f9)", color: "#0f172a" }}
            >
              ← Volver
            </Link>
            <a
              href="#contacto"
              className="group relative rounded-full border px-3 py-1 text-[12px]"
              style={{ borderColor: "#e5e7eb", background: C.gold, color: "#111" }}
            >
              <span className="relative z-10">Contactar para producción</span>
              <span
                className="pointer-events-none absolute inset-0 -z-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                style={{ boxShadow: "0 10px 30px rgba(212,175,55,.35)" }}
                aria-hidden
              />
            </a>
          </div>
        </div>
      </main>

      {/* LIGHTBOX */}
      {open && focus && (
        <div
          className="fixed inset-0 z-[9999] grid place-items-center bg-black/70 p-4"
          onClick={(e) => e.currentTarget === e.target && closeModal()}
          role="dialog"
          aria-modal="true"
        >
          <div
            className={`relative w-full overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in-95 ${imgMeta?.portrait ? "max-w-md" : "max-w-5xl"}`}
          >
            {/* Botón cerrar */}
            <button
              onClick={closeModal}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 shadow ring-1 ring-slate-200 hover:bg-white"
              aria-label="Cerrar"
              title="Cerrar"
              type="button"
            >
              ✕
            </button>

            {/* Prev / Next */}
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow ring-1 ring-slate-200 hover:bg-white"
              aria-label="Anterior"
              title="Anterior"
              type="button"
            >
              ←
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow ring-1 ring-slate-200 hover:bg-white"
              aria-label="Siguiente"
              title="Siguiente"
              type="button"
            >
              →
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_1fr]">
              {/* Imagen con aspect-ratio dinámico y object-contain */}
              <div className="relative w-full bg-black/2" style={{ aspectRatio: imgMeta ? `${imgMeta.w} / ${imgMeta.h}` : undefined }}>
                <Image
                  src={focus.src}
                  alt={focus.kind}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-contain"
                  priority
                />
              </div>
              {/* Lateral info */}
              <div className="p-5">
                <h4 className="text-lg font-extrabold text-slate-900">{focus.kind}</h4>
                <p className="mt-1 text-sm text-slate-600">{focus.goal}</p>
                <div
                  className="mt-3 h-[1px] w-16 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)` }}
                />
                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-800">{focus.notes}</p>
                <div className="mt-4 text-xs text-slate-500">* Mockups ilustrativos. Archivos listos para producción bajo solicitud.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Anim util global */}
      <style jsx global>{`
        .animate-in { animation-duration: 180ms; animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
        .fade-in { animation-name: fadeIn; }
        .zoom-in-95 { animation-name: zoomIn; }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes zoomIn { from { transform: scale(.95) } to { transform: scale(1) } }
      `}</style>
    </>
  );
}

/* ================== Hero animado (izquierda oscura + glow derecha) ================== */
function Hero({ C }: { C: Theme }) {
  return (
    <section
      className="relative mx-auto mb-0 overflow-hidden rounded-t-xl text-white"
      style={{
        width: "1100px",
        maxWidth: "100%",
        background: `linear-gradient(180deg, ${C.ink} 0%, ${C.ink2} 100%)`,
      }}
      aria-label="Alianza Libre — Team Monos (cabecera)"
    >
      {/* Capas decorativas */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {/* Oscurecido lateral */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0,0,0,.20) 0%, rgba(0,0,0,.20) 26%, rgba(0,0,0,.15) 55%, rgba(0,0,0,0) 75%)",
          }}
        />

        {/* Auroras */}
        <div
          className="absolute top-[-10%] right-[-10%] h-[520px] w-[640px] opacity-45 aurora-drift"
          style={{
            background:
              "radial-gradient(60% 60% at 60% 45%, rgba(106,163,255,.70) 0%, rgba(106,163,255,.35) 40%, transparent 70%)",
            mixBlendMode: "screen",
            filter: "blur(36px)",
          }}
        />
        <div
          className="absolute bottom-[-12%] right-[-6%] h-[420px] w-[520px] opacity-40 aurora-sway"
          style={{
            background:
              "radial-gradient(55% 55% at 50% 50%, rgba(94,234,212,.55) 0%, rgba(94,234,212,.28) 45%, transparent 72%)",
            mixBlendMode: "screen",
            filter: "blur(40px)",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 50% 0%, transparent 50%, rgba(0,0,0,.12) 100%)",
          }}
        />

        {/* Halo inferior */}
        <div
          className="absolute inset-x-0 bottom-0 h-24"
          style={{
            background:
              "linear-gradient(180deg, rgba(59,130,246,.26) 0%, rgba(59,130,246,0) 100%)",
            filter: "blur(10px)",
            opacity: 0.55,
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
          <h1 className="text-[30px] font-extrabold leading-tight">
            Alianza Libre — Team “Monos”
          </h1>
          <p className="mt-1 text-sm text-[#e7eef9]">
            Book de Merchandising · Poleras · Gorras · Stickers · Figuritas 3D · Posters · Packaging
          </p>

          {/* subrayado animado */}
          <div className="relative mt-3 h-[3px] w-44 overflow-hidden rounded-full">
            <span
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)`,
                boxShadow: "0 0 16px rgba(244,208,111,.28)",
                opacity: 0.95,
              }}
            />
            <span
              className="absolute -left-12 top-0 h-full w-12 shine"
              style={{
                background: "linear-gradient(90deg, transparent, #fff, transparent)",
                opacity: 0.55,
              }}
              aria-hidden
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ x: 10, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-right"
        >
          <span className="rounded-full border border-white/30 px-3 py-1 text-[12px] backdrop-blur-[1px]">
            🗓 2025 · Cochabamba, BO
          </span>
        </motion.div>
      </div>

      {/* separador dorado */}
      <div
        className="relative z-10 h-[6px] overflow-hidden"
        style={{
          background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)`,
          boxShadow: "0 0 12px rgba(244,208,111,.22)",
        }}
      >
        <span
          className="absolute -left-10 top-0 h-full w-10 shine-slow opacity-40"
          style={{
            background: "linear-gradient(90deg, transparent, #fff, transparent)",
          }}
          aria-hidden
        />
      </div>

      {/* Keyframes locales */}
      <style jsx>{`
        @keyframes sway { 0% { transform: translate3d(0,0,0) rotate(-4deg) scale(1); } 50% { transform: translate3d(8px,6px,0) rotate(2deg) scale(1.04); } 100% { transform: translate3d(0,0,0) rotate(-4deg) scale(1); } }
        @keyframes drift { 0% { transform: translate3d(0,0,0) rotate(5deg) scale(1.02); } 50% { transform: translate3d(-10px,6px,0) rotate(-3deg) scale(1.06); } 100% { transform: translate3d(0,0,0) rotate(5deg) scale(1.02); } }
        @keyframes shine { 0% { transform: translateX(0) } 100% { transform: translateX(180%) } }
        .aurora-sway { animation: sway 10s ease-in-out infinite; }
        .aurora-drift { animation: drift 12s ease-in-out infinite; }
        .shine { animation: shine 2.1s ease-in-out infinite; }
        .shine-slow { animation: shine 3.2s ease-in-out infinite; }
      `}</style>
    </section>
  );
}

/* ================== Hoja ancha con footer al fondo ================== */
function Sheet({ C, children }: { C: Theme; children: React.ReactNode }) {
  return (
    <section
      className="relative mx-auto mb-6 flex w-[1100px] max-w-full flex-col overflow-hidden rounded-b-xl bg-white shadow-xl"
      style={{ minHeight: 820 }}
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

/* ================== UI bits ================== */

function HeaderMini({ title, subtitle, C }: { title: string; subtitle?: string; C: Theme }) {
  return (
    <div className="flex items-end justify-between">
      <div>
        <h3 className="text-[16px] font-extrabold" style={{ color: C.ink2 }}>
          {title}
        </h3>
        {subtitle ? <p className="text-[12.5px] text-slate-600">{subtitle}</p> : null}
      </div>
      <div className="relative h-[6px] w-28 overflow-hidden rounded-full">
        <span className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)` }} />
        <span
          className="absolute -left-10 top-0 h-full w-10 opacity-40"
          style={{ background: "linear-gradient(90deg, transparent, #fff, transparent)", animation: "shine 2.2s ease-in-out infinite" }}
          aria-hidden
        />
      </div>
      <style jsx>{`
        @keyframes shine { 0% { transform: translateX(0) } 100% { transform: translateX(150%) } }
      `}</style>
    </div>
  );
}

function Hairline({ C }: { C: Theme }) {
  return (
    <div className="h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${C.ink3}22, transparent)` }} />
  );
}

function Palette({ C }: { C: Theme }) {
  const chips = [
    { name: "Ink", hex: C.ink },
    { name: "Ink 2", hex: C.ink2 },
    { name: "Ink 3", hex: C.ink3 },
    { name: "Gold", hex: C.gold },
    { name: "Paper", hex: C.paper },
  ] as const;

  return (
    <div className="grid grid-cols-5 gap-2">
      {chips.map((c) => (
        <motion.div
          key={c.hex}
          initial={{ opacity: 0, y: 4 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="overflow-hidden rounded-lg border"
          style={{ borderColor: "#e8edf3" }}
        >
          <div className="h-10" style={{ background: c.hex }} />
          <div className="px-2 py-1">
            <div className="text-[11px] font-semibold text-slate-900">{c.name}</div>
            <div className="text-[10px] text-slate-600">{c.hex}</div>
          </div>
        </motion.div>
      ))}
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
      className="rounded-lg border px-3 py-2 text-center"
      style={{ borderColor: "#e8edf3" }}
    >
      <div className="text-[18px] font-extrabold" style={{ color: C.gold }}>
        {value}
      </div>
      <div className="text-[11px] text-slate-600">{label}</div>
    </motion.div>
  );
}

/* ===== Card con tilt 3D + glow dorado ===== */
function CardPiece({
  p,
  index,
  onClick,
  C,
}: {
  p: Piece;
  index: number;
  onClick: () => void;
  C: Theme;
}) {
  const ref = React.useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = React.useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const px = (x / r.width) * 2 - 1;   // -1..1
    const py = (y / r.height) * 2 - 1;  // -1..1
    setTilt({ rx: -py * 6, ry: px * 6 });
  };
  const onLeave = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      type="button"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.03 * (index % 6) }}
      className="group relative overflow-hidden rounded-xl border bg-white text-left transition-all hover:shadow-xl focus:outline-none"
      style={{
        borderColor: "#e8edf3",
        transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
      }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={p.src}
          alt={p.kind}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* glow dorado */}
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 80%, rgba(212,175,55,.18), transparent 60%)",
          }}
          aria-hidden
        />
        {/* overlay suave */}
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
        <h4 className="mb-0.5 text-[14px] font-extrabold text-slate-900">{p.kind}</h4>
        <p className="text-[11.5px] text-slate-600">{p.goal}</p>
        <p className="mt-1 line-clamp-2 text-[11.5px] text-slate-600">{p.notes}</p>
      </div>

      {/* hairline dorado inferior */}
      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, ${C.gold} 0%, #f4d06f 100%)` }}
        aria-hidden
      />
    </motion.button>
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
      <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}
