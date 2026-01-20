"use client";

import * as React from "react";
import { motion, AnimatePresence, easeInOut, easeOut } from "framer-motion";

/**
 * MonosGate — Gateway de proyecto (Alianza Libre · Team "Monos")
 * - Fondo brand noche (estrellas + fugaces), o claro si theme !== night.
 * - Password animada, shake en error, Enter para enviar.
 * - Recuerda sesión con sessionStorage si rememberSession=true.
 */

type MonosGateProps = {
  title?: string;
  subtitle?: string;
  passphrase?: string;
  askPassword?: boolean;
  rememberSession?: boolean;
  minDuration?: number;
  theme?: "night" | "auto" | "light";
  spawnOnClick?: boolean;
};

export default function MonosGate({
  title = "Alianza Libre — Team Monos",
  subtitle = "Línea gráfica y merchandising: joven, urbana y coleccionable para Alianza Libre.",
  passphrase = "123456789",
  askPassword = true,
  rememberSession = true,
  minDuration = 700,
  theme = "night",
  spawnOnClick = true,
}: MonosGateProps) {
  const [show, setShow] = React.useState(true);
  const [ready, setReady] = React.useState(false);
  const [pwd, setPwd] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [revealed, setRevealed] = React.useState(false);

  const reduced = React.useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  }, []);

  // Theme (auto respeta hora)
  const isNight = React.useMemo(() => {
    if (theme === "auto") {
      const h = new Date().getHours();
      return h >= 19 || h < 6;
    }
    return theme === "night";
  }, [theme]);

  // Saltar si ya se validó en la sesión
  React.useEffect(() => {
    if (!rememberSession) return;
    try {
      if (sessionStorage.getItem("monos-gate-ok") === "1") {
        setShow(false);
      }
    } catch {
      // noop
    }
  }, [rememberSession]);

  // Duración mínima antes de permitir cerrar
  React.useEffect(() => {
    const t = setTimeout(() => setReady(true), minDuration);
    return () => clearTimeout(t);
  }, [minDuration]);

  // Pulsos de click y disparador de fugaz
  const [pulses, setPulses] = React.useState<{ id: number; x: number; y: number }[]>([]);
  const [clickShots, setClickShots] = React.useState<number[]>([]);

  const onClickBG = React.useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = Date.now() + Math.random();
      setPulses((p) => [...p, { id, x, y }]);
      setTimeout(() => setPulses((p) => p.filter((it) => it.id !== id)), 800);

      if (spawnOnClick && isNight && !reduced) {
        const sid = Date.now() + Math.random();
        setClickShots((arr) => [...arr, sid]);
        setTimeout(() => setClickShots((arr) => arr.filter((v) => v !== sid)), 2200);
      }
    },
    [spawnOnClick, isNight, reduced]
  );

  const okAndClose = React.useCallback(() => {
    if (rememberSession) {
      try {
        sessionStorage.setItem("monos-gate-ok", "1");
      } catch {
        // noop
      }
    }
    setShow(false);
  }, [rememberSession]);

  // Validación password
  const tryEnter = React.useCallback(() => {
    if (!ready) return;
    if (askPassword) {
      if (pwd.trim() === passphrase) {
        okAndClose();
      } else {
        setError("Contraseña incorrecta");
        setTimeout(() => setError(null), 1200);
      }
    } else {
      okAndClose();
    }
  }, [ready, askPassword, pwd, passphrase, okAndClose]);

  const subtitleId = "monos-subtitle";

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.section
            key="monos-gate"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.5, ease: easeInOut }}
            className="fixed inset-0 z-[9999] grid place-items-center overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="monos-title"
            aria-describedby={subtitleId}
            onClick={onClickBG}
          >
            {/* Fondo brand */}
            {isNight ? (
              <StarsBG clickShots={clickShots} />
            ) : (
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(180deg, #e9eef7 0%, #dfe8f6 40%, #d7e0f0 100%)",
                }}
                aria-hidden
              />
            )}

            {/* Pulsos de clic */}
            <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
              {pulses.map((p) => (
                <span
                  key={p.id}
                  className="absolute rounded-full bg-white/40"
                  style={{
                    left: p.x - 6,
                    top: p.y - 6,
                    width: 12,
                    height: 12,
                    animation: "pulseDot .8s ease-out forwards",
                  }}
                />
              ))}
            </div>

            {/* Panel centrado (no cerrar si clic dentro) */}
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: reduced ? 0 : 0.6, ease: easeOut }}
              className="relative z-20 w-[min(620px,92vw)] select-none"
            >
              <div
                className="overflow-hidden rounded-2xl border backdrop-blur-md"
                style={{
                  borderColor: "rgba(255,255,255,.18)",
                  background: isNight ? "rgba(9,16,28,.55)" : "rgba(255,255,255,.75)",
                }}
              >
                {/* Head */}
                <div className="px-6 pb-3 pt-5 text-center">
                  {/* Lockup marca */}
                  <div className="mb-3 inline-flex items-center gap-2">
                    <Badge brand>ALIANZA LIBRE</Badge>
                    <span className="text-white/60">×</span>
                    <Badge>TEAM MONOS</Badge>
                  </div>

                  <h1
                    id="monos-title"
                    className="bg-clip-text text-2xl font-extrabold tracking-tight text-transparent md:text-4xl"
                    style={{
                      backgroundImage: isNight
                        ? "linear-gradient(180deg,#fff,#dbe4ff)"
                        : "linear-gradient(180deg,#0f172a,#334155)",
                    }}
                  >
                    {title}
                  </h1>
                  <p
                    id={subtitleId}
                    className={`mx-auto mt-2 max-w-xl text-sm ${
                      isNight ? "text-slate-200/90" : "text-slate-700"
                    }`}
                  >
                    {subtitle}
                  </p>
                </div>

                {/* Divider dorado */}
                <div
                  className="h-[6px]"
                  style={{ background: "linear-gradient(90deg,#d4af37 0%, #f4d06f 100%)" }}
                  aria-hidden
                />

                {/* Body: descripción + password */}
                <div className="px-6 py-5">
                  <div
                    className={`mx-auto max-w-md text-center ${
                      isNight ? "text-slate-200/90" : "text-slate-700"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">
                      Acceso a la <strong>línea de merchandising</strong> y piezas clave del
                      proyecto: poleras, gorras, stickers, figuritas 3D, posters y packaging, con
                      procesos y estimaciones de producción.
                    </p>
                  </div>

                  {askPassword && (
                    <motion.div
                      className="mx-auto mt-5 grid max-w-sm grid-cols-[1fr_auto] items-center gap-2"
                      animate={error ? { x: [-6, 6, -4, 4, 0] } : undefined}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                    >
                      <div className="relative">
                        <input
                          type={revealed ? "text" : "password"}
                          value={pwd}
                          onChange={(e) => setPwd(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && tryEnter()}
                          inputMode="numeric"
                          placeholder="Contraseña"
                          aria-label="Contraseña"
                          className="w-full rounded-xl border px-3 py-3 text-sm outline-none transition-shadow"
                          style={{
                            borderColor: error ? "#fca5a5" : "rgba(255,255,255,.2)",
                            background: isNight ? "rgba(7,12,22,.6)" : "rgba(255,255,255,.9)",
                            color: isNight ? "#fff" : "#111",
                            boxShadow: error
                              ? "0 0 0 6px rgba(239,68,68,.12)"
                              : "0 0 0 0 rgba(0,0,0,0)",
                          }}
                        />
                        <button
                          onClick={() => setRevealed((v) => !v)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-white/80 hover:bg-white/10"
                          title={revealed ? "Ocultar" : "Mostrar"}
                          aria-label={revealed ? "Ocultar contraseña" : "Mostrar contraseña"}
                          type="button"
                        >
                          {revealed ? "🙈" : "👁️"}
                        </button>
                        {error && (
                          <div className="mt-1 pl-1 text-left text-[11px] text-rose-300">{error}</div>
                        )}
                      </div>
                      <motion.button
                        onClick={tryEnter}
                        whileHover={reduced ? undefined : { y: -2 }}
                        whileTap={reduced ? undefined : { scale: 0.98 }}
                        className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-slate-200"
                        style={{ background: "linear-gradient(180deg,#fefefe,#f4f6fa)" }}
                        type="button"
                      >
                        Entrar
                      </motion.button>
                    </motion.div>
                  )}

                  {!askPassword && (
                    <div className="mt-5 text-center">
                      <motion.button
                        onClick={tryEnter}
                        whileHover={reduced ? undefined : { y: -2 }}
                        whileTap={reduced ? undefined : { scale: 0.98 }}
                        className="rounded-xl px-5 py-3 text-sm font-semibold text-slate-9 00 shadow-sm ring-1 ring-slate-200"
                        style={{ background: "linear-gradient(180deg,#fff,#f6f7f9)" }}
                        type="button"
                      >
                        Ver proyecto
                      </motion.button>
                    </div>
                  )}
                </div>

                {/* Footer sutil */}
                <div className="px-6 pb-5 text-center text-[11px] text-white/70">
                  Consejo: haz click en el cielo para un destello ✨
                </div>
              </div>
            </motion.div>

            {/* glow superior */}
            {isNight && (
              <div
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-40 bg-gradient-to-b from-indigo-400/10 to-transparent"
                aria-hidden
              />
            )}
          </motion.section>
        )}
      </AnimatePresence>

      {/* Keyframes globales de pulso */}
      <style>{`
        @keyframes pulseDot {
          0% { transform: scale(1); opacity: .9; }
          100% { transform: scale(6); opacity: 0; }
        }
      `}</style>
    </>
  );
}

/* ---------- UI auxiliares ---------- */
function Badge({ children, brand = false }: { children: React.ReactNode; brand?: boolean }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-[11px] font-semibold"
      style={{
        border: "1px solid rgba(255,255,255,.22)",
        color: "#fff",
        background: brand
          ? "linear-gradient(180deg,#0f1f33,#0b1726)"
          : "linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.08))",
        boxShadow: brand ? "inset 0 0 0 1px rgba(212,175,55,.35)" : undefined,
      }}
    >
      {children}
    </span>
  );
}

/* ---------- Cielo noche: estrellas fijas + fugaces y cometas ---------- */

function StarsBG({ clickShots }: { clickShots: number[] }) {
  const starCount = 130;

  // Estrellas fijas (una vez)
  const stars = React.useMemo(
    () =>
      Array.from({ length: starCount }).map(() => ({
        left: Math.random() * 100, // vw
        top: Math.random() * 100, // vh
        size: 0.4 + Math.random() * 0.9, // px
        twinkle: 2 + Math.random() * 2.4, // s
        delay: Math.random() * 2, // s
        opacity: 0.55 + Math.random() * 0.45,
      })),
    []
  );

  type TrailModel = {
    id: number;
    top: number; // vh
    left: number; // vw
    duration: number; // s
    angle: number; // deg
    length: number; // px
    comet?: boolean;
  };

  const [trails, setTrails] = React.useState<TrailModel[]>([]);

  // Spawner principal
  React.useEffect(() => {
    let alive = true;
    let timer: ReturnType<typeof setTimeout>;

    const spawn = () => {
      if (!alive) return;
      const id = Date.now() + Math.random();
      const top = 12 + Math.random() * 56;
      const angle = -16 + (Math.random() * 4 - 2);
      const duration = 1.1 + Math.random() * 0.8; // 1.1–1.9s
      const length = 160 + Math.random() * 100; // 160–260
      const comet = Math.random() < 0.18; // 18%

      setTrails((s) => [
        ...s,
        { id, top, left: -12, duration, angle, length: comet ? length + 160 : length, comet },
      ]);

      setTimeout(() => setTrails((s) => s.filter((t) => t.id !== id)), duration * 1000 + 450);
    };

    const tick = () => {
      spawn();
      const next = 2200 + Math.random() * 1600;
      timer = setTimeout(tick, next);
    };

    timer = setTimeout(tick, 600);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

  // Spawn inmediato por click
  React.useEffect(() => {
    if (!clickShots.length) return;
    const id = clickShots[clickShots.length - 1];
    const top = 20 + Math.random() * 40;
    const angle = -16 + (Math.random() * 4 - 2);
    const duration = 1.2;
    const length = 180 + Math.random() * 80;

    setTrails((s) => [...s, { id, top, left: -12, duration, angle, length }]);
    const tid = setTimeout(() => setTrails((s) => s.filter((t) => t.id !== id)), duration * 1000 + 450);
    return () => clearTimeout(tid);
  }, [clickShots]);

  return (
    <div className="absolute inset-0">
      {/* Degradé base brand */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(1200px 800px at 50% -10%, #1b2a44 0%, #0f1f33 60%, #0b1626 100%)" }}
        aria-hidden
      />
      {/* Grano sutil */}
      <div
        className="absolute inset-0 opacity-[.08]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Ccircle cx='1' cy='1' r='1' fill='%23fff'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />
      {/* Estrellas */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {stars.map((s, i) => (
          <span
            key={i}
            className="pointer-events-none absolute rounded-full bg-white"
            style={{
              left: `${s.left}vw`,
              top: `${s.top}vh`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              opacity: s.opacity,
              animation: `twinkle ${s.twinkle}s ease-in-out ${s.delay}s infinite`,
              boxShadow: "0 0 6px rgba(255,255,255,.6)",
            }}
          />
        ))}
      </div>

      {/* Fulguraciones */}
      <div className="absolute inset-0" aria-hidden>
        {trails.map((t) => (
          <Trail key={t.id} t={t} />
        ))}
      </div>

      {/* Keyframes locales */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { transform: scale(1); opacity: .7; }
          50% { transform: scale(1.6); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

/** Tipado seguro para CSS variables custom */
type CSSVars = React.CSSProperties & Record<"--dur" | "--len", string>;

function Trail({
  t,
}: {
  t: { top: number; left: number; duration: number; angle: number; length: number; comet?: boolean };
}) {
  const comet = !!t.comet;

  const wrapperStyle: CSSVars = {
    top: `${t.top}vh`,
    left: `${t.left}vw`,
    transform: `rotate(${t.angle}deg)`,
    "--dur": `${t.duration}s`,
    "--len": `${t.length}px`,
  };

  const railStyle: React.CSSProperties = {
    animation: "shootMove var(--dur) linear forwards",
    width: "var(--len)",
    height: 2,
  };

  return (
    <div className="pointer-events-none absolute" style={wrapperStyle}>
      <div className="relative" style={railStyle}>
        {/* Cola */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: "100%",
            height: "100%",
            background: comet
              ? "linear-gradient(90deg, rgba(255,255,255,0) 0%, #b2d1ff 65%, #b2d1ff 100%)"
              : "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,.65) 55%, rgba(255,255,255,.95) 85%, #fff 100%)",
            filter: comet
              ? "drop-shadow(0 0 10px rgba(178,209,255,.9))"
              : "drop-shadow(0 0 10px rgba(255,255,255,.7))",
            opacity: 0.98,
          }}
        />
        {/* Cabeza */}
        <div
          style={{
            position: "absolute",
            right: -3,
            top: -3,
            width: comet ? 8 : 6,
            height: comet ? 8 : 6,
            borderRadius: "9999px",
            background: comet ? "#b2d1ff" : "#fff",
            boxShadow: comet
              ? "0 0 10px rgba(180,210,255,.9), 0 0 24px rgba(150,190,255,.6), 0 0 36px rgba(120,160,255,.45)"
              : "0 0 8px rgba(255,255,255,.9), 0 0 18px rgba(180,200,255,.65), 0 0 28px rgba(140,170,255,.45)",
            animation: "headPulse .8s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes shootMove {
          0%   { transform: translateX(0); opacity: 0; }
          10%  { opacity: 1; }
          100% { transform: translateX(160vw); opacity: 0; }
        }
        @keyframes headPulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: .9; }
        }
      `}</style>
    </div>
  );
}
