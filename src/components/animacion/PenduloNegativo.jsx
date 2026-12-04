"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Cabecera partida por un cordón que se balancea (adaptación del "Pendulum Wipe Hero" de 21st.dev).
 * De un punto por encima de la cabecera cuelga la carta de colores de Artedecco. La línea del cordón es un corte
 * limpio entre dos versiones de la misma cabecera: a la izquierda la normal (marino) y a la derecha la misma en negativo.
 * Física de péndulo doble: la carta va con retraso, se pasa y se asienta. Se puede agarrar y lanzar, o moverla
 * con las flechas del teclado. Con "reducir movimiento" se queda quieta en el borde y se ve la cabecera normal.
 * Un botón en la esquina pausa el balanceo automático (pauta WCAG: movimiento de más de 5 s necesita poder pararse).
 *
 * - base: la cabecera normal (va en el flujo y marca la altura)
 * - negativo: la misma cabecera en negativo (se superpone, recortada por el cordón; oculta a lectores de pantalla)
 */

// Constantes del péndulo (las del original)
const F = { g: 4.6, l1: 1, l2: 0.08, m1: 1.5, m2: 1, c1: 0.2, c2: 3, mano: 70, retrasoMax: 1.05, tope: 900, dt: 1 / 240 };

// Aceleraciones del péndulo doble (cordón + carta), con rozamiento
function aceleracionLibre(s, empuje) {
  const { g, l1, l2, m1, m2, c1, c2 } = F;
  const d = s.a1 - s.a2;
  const den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
  const acc1 =
    (-g * (2 * m1 + m2) * Math.sin(s.a1) -
      m2 * g * Math.sin(s.a1 - 2 * s.a2) -
      2 * Math.sin(d) * m2 * (s.w2 * s.w2 * l2 + s.w1 * s.w1 * l1 * Math.cos(d))) /
    (l1 * den);
  const acc2 =
    (2 * Math.sin(d) * (s.w1 * s.w1 * l1 * (m1 + m2) + g * (m1 + m2) * Math.cos(s.a1) + s.w2 * s.w2 * l2 * m2 * Math.cos(d))) /
    (l2 * den);
  return [acc1 - c1 * s.w1 + empuje, acc2 - c2 * (s.w2 - s.w1)];
}

// Aceleración de la carta cuando el cordón lo lleva la mano
function aceleracionCarta(s, acc1) {
  const { g, l1, l2, c2 } = F;
  const ax = l1 * (acc1 * Math.cos(s.a1) - s.w1 * s.w1 * Math.sin(s.a1));
  const ay = l1 * (acc1 * Math.sin(s.a1) + s.w1 * s.w1 * Math.cos(s.a1));
  return -((g + ay) * Math.sin(s.a2) + ax * Math.cos(s.a2)) / l2 - c2 * (s.w2 - s.w1);
}

function paso(s, empuje, objetivo) {
  const h = F.dt;
  let acc1, acc2;
  if (objetivo === null) {
    [acc1, acc2] = aceleracionLibre(s, empuje);
  } else {
    acc1 = F.mano * (objetivo - s.a1) - 2 * Math.sqrt(F.mano) * s.w1;
    acc2 = aceleracionCarta(s, acc1);
  }
  // La carta no puede quedarse demasiado atrás del cordón
  const lag = s.a2 - s.a1;
  const exceso = Math.abs(lag) - F.retrasoMax;
  if (exceso > 0) acc2 -= Math.sign(lag) * (F.tope * exceso + 14 * Math.abs(s.w2 - s.w1));
  s.w1 += acc1 * h;
  s.w2 += acc2 * h;
  const limite = 1.25;
  if (s.a1 > limite && s.w1 > 0) s.w1 *= 0.9;
  if (s.a1 < -limite && s.w1 < 0) s.w1 *= 0.9;
  s.a1 += s.w1 * h;
  s.a2 += s.w2 * h;
}

const amplitud = (s) => {
  const k = F.g / (F.l1 + F.l2);
  const e = (s.w1 * s.w1) / (2 * k) + (1 - Math.cos(s.a1));
  return Math.acos(Math.max(-1, 1 - e));
};

// Empuja en el sentido del movimiento hasta llegar a la amplitud deseada
const bombeo = (s, deseada) => Math.max(-0.7, Math.min(0.9, 9 * (deseada - amplitud(s)))) * (s.w1 / (Math.abs(s.w1) + 0.25));

const anguloDesde = (p, q) => Math.atan2(q[0] - p[0], q[1] - p[1]);

// Polígono del rectángulo w×h que queda a la derecha de la línea del cordón
function aLaDerecha(p, a, w, h) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const lado = (q) => (q[0] - p[0]) * c - (q[1] - p[1]) * s;
  const esquinas = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];
  const puntos = [];
  for (let i = 0; i < 4; i++) {
    const A = esquinas[i];
    const B = esquinas[(i + 1) % 4];
    const la = lado(A);
    const lb = lado(B);
    if (la >= 0) puntos.push(A);
    if (la >= 0 !== lb >= 0) {
      const t = la / (la - lb);
      puntos.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
    }
  }
  return puntos;
}

// Ángulos que abarca una caja vista desde el punto de cuelgue
function abarca(p, x0, y0, x1, y1) {
  const angulos = [anguloDesde(p, [x0, y0]), anguloDesde(p, [x1, y0]), anguloDesde(p, [x1, y1]), anguloDesde(p, [x0, y1])];
  return [Math.min(...angulos), Math.max(...angulos)];
}

// Al entrar, el cordón baja y rebota como un muelle hasta su largo
function caidaInicial(t) {
  const u = Math.max(0, t - 0.15);
  if (u <= 0) return 0.55;
  const k = 1 - Math.exp(-5.2 * u) * Math.cos(7.5 * u);
  return 0.55 + 0.45 * Math.min(1.04, k);
}

// Carta de colores de la marca, colgada de su remache (en 0,0), con las tiras hacia abajo
const TIRAS = ["#0e1b2c", "#39485c", "#9aa0a8", "#d8c7a3", "#b8975a"];
const CAJA_CARTA = { x: -128, y: -34, w: 256, h: 194 };
const PROPORCION = CAJA_CARTA.h / CAJA_CARTA.w;
const REMACHE = -CAJA_CARTA.y / CAJA_CARTA.h; // altura del remache dentro de la caja (0..1)

function CartaColgante() {
  return (
    <svg viewBox={`${CAJA_CARTA.x} ${CAJA_CARTA.y} ${CAJA_CARTA.w} ${CAJA_CARTA.h}`} className="block size-full" aria-hidden="true">
      <g transform="rotate(135) translate(-42 -158)">
        {TIRAS.map((color, i) => (
          <rect
            key={color}
            x="19"
            y="6"
            width="46"
            height="175"
            rx="9"
            fill={color}
            stroke="#f6f4f0"
            strokeWidth="5"
            transform={`rotate(${i * 22.5} 42 158)`}
          />
        ))}
        <circle cx="42" cy="158" r="9" fill="#f6f4f0" />
        <circle cx="42" cy="158" r="3.5" fill="#b8975a" />
      </g>
    </svg>
  );
}

export function PenduloNegativo({ base, negativo }) {
  const raiz = useRef(null);
  const caraNegativa = useRef(null);
  const sombra = useRef(null);
  const cordon = useRef(null);
  const cordonSombra = useRef(null);
  const cordonBrillo = useRef(null);
  const cajaCarta = useRef(null);
  const carta = useRef(null);
  const estado = useRef({
    s: { a1: -0.5, w1: 0, a2: -0.5, w2: 0 },
    w: 0,
    h: 0,
    titulo: null,
    arrastre: null,
    ultimoGesto: -1e9,
    t0: 0,
    reducido: false,
    raton: null,
    pausado: false,
  });
  const [pausado, setPausado] = useState(false);
  const cambiarPausa = () => {
    setPausado((v) => {
      estado.current.pausado = !v;
      estado.current.ultimoGesto = performance.now();
      return !v;
    });
  };

  // Geometría: largo del cordón, punto de cuelgue (por encima de la cabecera) y tamaño de la carta
  const geometria = useCallback((w, h, reducido) => {
    const largo = Math.max(0.72 * h, Math.min(1.9 * h, 1.25 * w));
    const margen = Math.max(16, Math.min(48, w * 0.034));
    // Quieta (reducir movimiento): cuelga en el borde derecho y se ve la cabecera normal
    const px = reducido ? w - margen * 0.5 : w / 2;
    const py = Math.min(0.66 * h - largo, -(w / 2) / Math.tan(0.72));
    const L = 0.66 * h - py;
    const tam = Math.max(56, Math.min(104, h * 0.16, w * 0.17));
    return { L, p: [px, py], tam };
  }, []);

  // Medidas: tamaño de la cabecera y caja del título (el balanceo automático lo recorre entero)
  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const medir = () => {
      const r = el.getBoundingClientRect();
      const t = el.querySelector("[data-pendulo-titulo]")?.getBoundingClientRect();
      estado.current.w = r.width;
      estado.current.h = r.height;
      estado.current.titulo = t
        ? [t.left - r.left, t.top - r.top, t.right - r.left, t.bottom - r.top]
        : [r.width * 0.1, r.height * 0.3, r.width * 0.9, r.height * 0.6];
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    document.fonts?.ready.then(medir);
    return () => ro.disconnect();
  }, []);

  // La cara en negativo es solo visual: sus enlaces no entran en el recorrido del tabulador
  useEffect(() => {
    caraNegativa.current?.querySelectorAll("a, button, input, select, textarea").forEach((n) => n.setAttribute("tabindex", "-1"));
  }, []);

  // Bucle de animación
  useEffect(() => {
    const el = raiz.current;
    if (!el) return;
    const E = estado.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    E.reducido = mq.matches;
    const alCambiar = () => (E.reducido = mq.matches);
    mq.addEventListener("change", alCambiar);
    if (E.reducido) {
      E.s.a1 = 0;
      E.s.a2 = 0;
    }

    let visible = true;
    const io = new IntersectionObserver((e) => (visible = e[0] ? e[0].isIntersecting : true));
    io.observe(el);

    let id = 0;
    let antes = performance.now();
    let acumulado = 0;
    E.t0 = antes;

    const fotograma = (ahora) => {
      id = requestAnimationFrame(fotograma);
      const dt = Math.min(0.05, (ahora - antes) / 1000);
      antes = ahora;
      const { w, h, titulo } = E;
      if (!w || !h || !titulo || !visible) return;
      const { L, p, tam } = geometria(w, h, E.reducido);
      const s = E.s;
      const t = (ahora - E.t0) / 1000;

      // Balanceo automático: si nadie lo toca, se bombea hasta barrer todo el título
      const rango = abarca(p, ...titulo);
      const deseada = Math.max(-rango[0], rango[1]) + 0.06;
      const quieto = ahora - E.ultimoGesto > 3200 && !E.arrastre;
      const empuje =
        !E.reducido && !E.pausado && !E.arrastre && quieto && t > 1.6 ? bombeo(s, Math.min(1.05, deseada + 0.03)) : 0;

      acumulado += dt;
      let n = 0;
      while (acumulado >= F.dt && n < 40) {
        paso(s, empuje, E.arrastre ? E.arrastre.objetivo : null);
        // En pausa, mientras nadie lo agarra, se frena hasta quedarse quieto
        if (E.pausado && !E.arrastre) s.w1 *= 0.994;
        acumulado -= F.dt;
        n++;
      }
      if (n >= 40) acumulado = 0;

      const a = s.a1;
      const largo = L * (E.reducido ? 1 : caidaInicial(t));
      const fx = p[0] + largo * Math.sin(a);
      const fy = p[1] + largo * Math.cos(a);

      // Recorte de la cara en negativo: lo que queda a la derecha del cordón
      const poli = aLaDerecha(p, a, w, h);
      if (caraNegativa.current) {
        caraNegativa.current.style.clipPath = poli.length
          ? "polygon(" + poli.map((q) => q[0].toFixed(2) + "px " + q[1].toFixed(2) + "px").join(",") + ")"
          : "polygon(0 0,0 0,0 0)";
      }
      // Sombra que el corte proyecta sobre la cara normal
      if (sombra.current) {
        sombra.current.style.height = (L + h * 2).toFixed(0) + "px";
        sombra.current.style.transform = `translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px) rotate(${(-a).toFixed(5)}rad) translateX(-100%)`;
      }
      // El cordón: línea principal, sombra y brillo
      const lineas = [
        [cordon.current, 0, 0],
        [cordonSombra.current, 7, 11],
        [cordonBrillo.current, -0.7 * Math.cos(a), 0.7 * Math.sin(a)],
      ];
      for (const [linea, dx, dy] of lineas) {
        if (!linea) continue;
        linea.setAttribute("x1", (p[0] + dx).toFixed(2));
        linea.setAttribute("y1", (p[1] + dy).toFixed(2));
        linea.setAttribute("x2", (fx + dx).toFixed(2));
        linea.setAttribute("y2", (fy + dy).toFixed(2));
      }
      // La carta cuelga del final del cordón por su remache
      if (cajaCarta.current && carta.current) {
        const ancho = tam * 1.3;
        cajaCarta.current.style.width = ancho + "px";
        cajaCarta.current.style.height = ancho * PROPORCION + "px";
        cajaCarta.current.style.transform = `translate(${(fx - ancho / 2).toFixed(2)}px,${(fy - ancho * PROPORCION * REMACHE).toFixed(2)}px)`;
        cajaCarta.current.style.visibility = "visible";
        carta.current.style.transform = `rotate(${(-s.a2).toFixed(5)}rad)`;
      }
    };
    id = requestAnimationFrame(fotograma);
    return () => {
      cancelAnimationFrame(id);
      io.disconnect();
      mq.removeEventListener("change", alCambiar);
    };
  }, [geometria]);

  const local = (e) => {
    const r = raiz.current.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const impulso = (dir, fuerza) => {
    const E = estado.current;
    E.s.w1 += dir * fuerza;
    E.ultimoGesto = performance.now();
  };
  const sentido = () => {
    const s = estado.current.s;
    return s.w1 !== 0 ? Math.sign(s.w1) : -Math.sign(s.a1 || 1);
  };

  const alPulsar = (e) => {
    const E = estado.current;
    if (!E.w) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const { p } = geometria(E.w, E.h, E.reducido);
    const q = local(e);
    const ang = anguloDesde(p, q);
    E.arrastre = { id: e.pointerId, objetivo: ang, historia: [[performance.now(), ang]], movido: 0, x0: q[0], y0: q[1] };
    E.ultimoGesto = performance.now();
  };
  const alMover = (e) => {
    const E = estado.current;
    const A = E.arrastre;
    if (!A || A.id !== e.pointerId) return;
    const { p } = geometria(E.w, E.h, E.reducido);
    const q = local(e);
    const ang = Math.max(-1.2, Math.min(1.2, anguloDesde(p, q)));
    A.objetivo = ang;
    A.movido = Math.max(A.movido, Math.hypot(q[0] - A.x0, q[1] - A.y0));
    const ahora = performance.now();
    A.historia.push([ahora, ang]);
    while (A.historia.length > 2 && ahora - A.historia[0][0] > 90) A.historia.shift();
    E.ultimoGesto = ahora;
  };
  const alSoltar = (e) => {
    const E = estado.current;
    const A = E.arrastre;
    if (!A || A.id !== e.pointerId) return;
    E.arrastre = null;
    E.ultimoGesto = performance.now();
    // Un toque sin arrastrar le da un empujón
    if (A.movido < 6) {
      impulso(sentido(), 0.75);
      return;
    }
    const [t0, a0] = A.historia[0];
    const [t1, a1] = A.historia[A.historia.length - 1];
    const dt = (t1 - t0) / 1000;
    if (dt > 0.008) E.s.w1 = Math.max(-3.2, Math.min(3.2, (a1 - a0) / dt));
  };
  // Al pasar el ratón por el cordón, lo arrastra un poco
  const alPasarRaton = (e) => {
    const E = estado.current;
    if (E.arrastre || e.pointerType !== "mouse" || !E.w) return;
    const { L, p } = geometria(E.w, E.h, E.reducido);
    const q = local(e);
    const antes = E.raton;
    const ahora = performance.now();
    E.raton = [q[0], q[1], ahora];
    if (!antes || ahora - antes[2] > 80) return;
    const a = E.s.a1;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const a_lo_largo = (q[0] - p[0]) * s + (q[1] - p[1]) * c;
    const de_lado = (q[0] - p[0]) * c - (q[1] - p[1]) * s;
    if (a_lo_largo < 0 || a_lo_largo > L * 1.08 || Math.abs(de_lado) > 26) return;
    const mov = (q[0] - antes[0]) * c - (q[1] - antes[1]) * s;
    E.s.w1 += Math.max(-0.12, Math.min(0.12, (mov / L) * 1.6));
    E.ultimoGesto = ahora;
  };
  const alTeclear = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      impulso(e.key === "ArrowLeft" ? -1 : 1, 0.6);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      impulso(sentido(), 0.75);
    }
  };

  return (
    <div ref={raiz} onPointerMove={alPasarRaton} className="relative isolate overflow-hidden">
      {/* Cabecera normal: en el flujo, accesible */}
      <div className="relative z-0">{base}</div>
      {/* Sombra junto al corte */}
      <div ref={sombra} aria-hidden="true" className="pendulo-sombra pointer-events-none absolute top-0 left-0 z-[1] w-[72px] origin-top-left" />
      {/* La misma cabecera en negativo, recortada por el cordón */}
      <div
        ref={caraNegativa}
        aria-hidden="true"
        className="absolute inset-0 z-[2]"
        style={{ clipPath: "polygon(0 0,0 0,0 0)" }}
      >
        {negativo}
      </div>
      {/* El cordón */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] size-full overflow-visible">
        <line ref={cordonSombra} stroke="rgba(0,0,0,.16)" strokeWidth="3" strokeLinecap="round" />
        <line ref={cordon} stroke="#b8975a" strokeWidth="2" strokeLinecap="round" />
        <line ref={cordonBrillo} stroke="rgba(255,255,255,.35)" strokeWidth="0.8" strokeLinecap="round" />
      </svg>
      {/* La carta de colores colgante: se agarra, se lanza o se mueve con las flechas */}
      <div ref={cajaCarta} className="pendulo-carta absolute top-0 left-0 z-[5]">
        <button
          ref={carta}
          type="button"
          aria-label="Balancea la carta de colores para ver la cabecera en negativo"
          onPointerDown={alPulsar}
          onPointerMove={alMover}
          onPointerUp={alSoltar}
          onPointerCancel={alSoltar}
          onKeyDown={alTeclear}
          className="block size-full cursor-grab touch-none active:cursor-grabbing"
          style={{ transformOrigin: `50% ${(REMACHE * 100).toFixed(1)}%` }}
        >
          <CartaColgante />
        </button>
      </div>
      {/* Pausar o reanudar el balanceo automático */}
      <button
        type="button"
        onClick={cambiarPausa}
        aria-pressed={pausado}
        aria-label={pausado ? "Reanudar el balanceo de la carta" : "Pausar el balanceo de la carta"}
        className="absolute right-3 bottom-3 z-[6] inline-flex size-9 items-center justify-center rounded-full border border-white/20 bg-marino-900/70 text-white backdrop-blur-sm transition-colors hover:bg-marino-900 motion-reduce:hidden md:right-5 md:bottom-5"
      >
        {pausado ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
