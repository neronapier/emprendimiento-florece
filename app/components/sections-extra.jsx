'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useApp } from './AppProvider';
import { Btn, Em, Reveal, SectionHead } from './ui';
import { I } from './icons';

// ─── Mantenimiento ──────────────────────────────────────────────────────────
export function Maintenance() {
  const { openQuote } = useApp();
  const blocks = [
    {
      num: '01',
      title: 'Revisión semestral',
      lead: 'Tiempo · 2-3 horas',
      body: 'Un técnico certificado visita tu instalación cada 6 meses. Verifica inversor, conexiones, baterías y estructuras. La IA decide si adelanta o pospone la visita según la salud del sistema.',
      points: ['Inspección eléctrica completa', 'Ajuste de soportes y cables', 'Diagnóstico térmico'],
    },
    {
      num: '02',
      title: 'Limpieza inteligente',
      lead: 'Frecuencia · trimestral / a demanda',
      body: 'Solvik AI detecta cuándo los paneles perdieron eficiencia por polvo, hojas o aves. Te avisa y agenda la limpieza con el técnico más cercano sin que tengas que llamar.',
      points: ['Agua desmineralizada · sin químicos', 'Sin pisar el techo', 'Reporte fotográfico antes/después'],
    },
    {
      num: '03',
      title: 'Mantenimiento predictivo',
      lead: 'Cobertura · 24/7 desde el día uno',
      body: 'Cada panel envía 18 lecturas por minuto. Si algo se sale del patrón normal — micro-grieta, sombra nueva, conector flojo — recibís alerta antes de que afecte la producción.',
      points: ['Notificación push en la app', 'Servicio en 48h hábiles', 'Repuestos certificados Solvik'],
    },
  ];

  const matrix = [
    { feature: 'Visita semestral programada', renta: true, credito: 'Incluida primer año' },
    { feature: 'Limpieza por IA', renta: true, credito: 'A demanda · costo bajo' },
    { feature: 'Repuestos eléctricos', renta: true, credito: 'Garantía 25 años en paneles' },
    { feature: 'Soporte 24/7 en la app', renta: true, credito: true },
    { feature: 'Reemplazo de inversor', renta: true, credito: 'Garantía 10 años' },
    { feature: 'Costo extra al mes', renta: 'Cero', credito: 'Opcional · descuento del 35%' },
  ];

  return (
    <section id="mantenimiento" className="relative" style={{ background: 'color-mix(in oklab, var(--ink) 4%, var(--bg))' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead
          number="07"
          eyebrow="Mantenimiento · tiempos · costos"
          title={<>Tu sistema, <Em>cuidado de por vida</Em>.</>}
          subtitle="No tenés que ser experto ni llamar a nadie. Solvik AI sabe cuándo el sistema necesita atención y un técnico certificado nuestro lo resuelve. Sin sorpresas en tu recibo."
        />

        <div className="mt-20 grid md:grid-cols-3 gap-6">
          {blocks.map((b, i) => (
            <Reveal key={b.num} delay={i + 1}>
              <article className="bg-[var(--bg)] border border-[var(--rule)] p-7 h-full lift flex flex-col" style={{ borderRadius: 'var(--radius-lg)' }}>
                <div className="flex items-baseline justify-between">
                  <span className="display-md text-5xl text-[var(--brand)]">{b.num}</span>
                  <span className="section-num">{b.lead}</span>
                </div>
                <h3 className="mt-8 display-md text-[24px] text-[var(--ink)]">{b.title}</h3>
                <p className="mt-3 text-[15px] text-[var(--ink-soft)] leading-relaxed flex-1">{b.body}</p>
                <ul className="mt-6 space-y-2.5 border-t border-[var(--rule)] pt-5">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-baseline gap-2.5 text-[13.5px] text-[var(--ink)]">
                      <span className="inline-flex h-4 w-4 rounded-full items-center justify-center flex-shrink-0" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}>
                        <I.check size={9} sw={3} />
                      </span>
                      <span className="tracking-tight">{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={4}>
          <div className="mt-16 border border-[var(--rule)] overflow-hidden" style={{ borderRadius: 'var(--radius-lg)' }}>
            <div className="grid grid-cols-12 bg-[var(--bg)] border-b border-[var(--rule)]">
              <div className="col-span-6 sm:col-span-6 p-5 section-num">¿Qué incluye?</div>
              <div className="col-span-3 p-5 section-num text-center" style={{ color: 'var(--brand)' }}>Renta</div>
              <div className="col-span-3 p-5 section-num text-center">Microcrédito</div>
            </div>
            {matrix.map((r, i) => (
              <div key={r.feature} className={`grid grid-cols-12 items-center bg-[var(--bg)] ${i < matrix.length - 1 ? 'border-b border-[var(--rule)]' : ''}`}>
                <div className="col-span-6 p-5 text-[14px] sm:text-[15px] text-[var(--ink)] tracking-tight">{r.feature}</div>
                <div className="col-span-3 p-5 text-center">
                  {r.renta === true
                    ? <span className="inline-flex h-7 w-7 rounded-full items-center justify-center" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}><I.check size={14} sw={3} /></span>
                    : <span className="text-[12px] sm:text-[13px] font-semibold text-[var(--ink)]">{r.renta}</span>}
                </div>
                <div className="col-span-3 p-5 text-center">
                  {r.credito === true
                    ? <span className="inline-flex h-7 w-7 rounded-full items-center justify-center" style={{ background: 'var(--rule)', color: 'var(--ink)' }}><I.check size={14} sw={3} /></span>
                    : <span className="text-[12px] sm:text-[13px] font-medium text-[var(--ink-soft)]">{r.credito}</span>}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={5}>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 sm:p-7 border border-[var(--rule)] bg-[var(--bg)]" style={{ borderRadius: 'var(--radius-lg)' }}>
            <div>
              <div className="section-num">¿Algo falló?</div>
              <div className="mt-1 display-md text-[20px] text-[var(--ink)]">Te respondemos en menos de 48 h hábiles, garantizado.</div>
            </div>
            <Btn variant="ink" size="lg" onClick={() => openQuote()}>Hablar con un asesor <I.arrow size={16} /></Btn>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Trámites con compañía eléctrica ────────────────────────────────────────
export function Tramites() {
  const { currency } = useApp();
  const steps = [
    {
      n: '01',
      title: 'Solicitud de medidor bidireccional',
      time: '2-3 semanas',
      body: `Solvik gestiona ante ${currency.utility.name} el alta del medidor que mide la energía que vendés a la red. Vos firmás una sola autorización.`,
    },
    {
      n: '02',
      title: 'Contrato de interconexión',
      time: '5-7 días hábiles',
      body: 'Convenio bajo Net Metering o Net Billing según el régimen de tu país. Solvik prepara el expediente técnico y lo presenta por vos.',
    },
    {
      n: '03',
      title: 'Cambio físico del medidor',
      time: '1 día · sin interrupción',
      body: `Un técnico de ${currency.utility.name} reemplaza tu medidor. La instalación ya queda lista para inyectar excedentes a la red.`,
    },
    {
      n: '04',
      title: 'Primera factura con crédito',
      time: 'Ciclo siguiente',
      body: 'Tu próxima factura ya refleja el balance de lo consumido vs. lo vendido. La app te muestra el detalle día por día.',
    },
  ];
  return (
    <section id="tramites" className="relative bg-[var(--bg)] grain">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHead
          number="08"
          eyebrow={`Trámites con ${currency.utility.name}`}
          title={<>Nosotros hacemos los <Em>papeleos</Em>.</>}
          subtitle={`Conectar paneles solares a la red de ${currency.utility.country} requiere medidor bidireccional y contrato de interconexión. Solvik gestiona todo el trámite — vos sólo firmás una autorización.`}
        />

        <div className="mt-20 relative">
          <div className="hidden md:block absolute top-[88px] left-[8%] right-[8%] h-px bg-[var(--rule)]" />
          <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 4) + 1}>
                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="relative z-10 h-12 w-12 rounded-full flex items-center justify-center display-md text-lg" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}>{s.n}</span>
                    <span className="section-num">{s.time}</span>
                  </div>
                  <h3 className="mt-6 display-md text-[20px] sm:text-[22px] text-[var(--ink)]">{s.title}</h3>
                  <p className="mt-3 text-[14.5px] text-[var(--ink-soft)] leading-relaxed max-w-xs">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={5}>
          <div className="mt-16 p-6 sm:p-8 on-ink relative overflow-hidden" style={{ background: 'var(--ink)', borderRadius: 'var(--radius-lg)' }}>
            <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(46,104,80,.45), transparent 70%)' }} />
            <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">
              <div className="max-w-xl">
                <div className="section-num on-ink-faint">Costo del trámite</div>
                <h3 className="mt-2 display-md text-[24px] sm:text-[28px]">Gratis · incluido en cualquier plan Solvik.</h3>
                <p className="mt-2 on-ink-soft text-[14.5px]">No cobramos gestión, papeleo ni honorarios técnicos. El único costo eventual es el del medidor, que en muchos casos absorbe la compañía eléctrica.</p>
              </div>
              <div className="flex items-center gap-2 self-stretch md:self-auto">
                <span className="h-14 w-14 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--sun)', color: 'var(--sun-ink)' }}>
                  <I.shield size={26} />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── Guide Modal (Manual / cómo usar Solvik) ────────────────────────────────
export function GuideModal() {
  const { guideOpen, closeGuide, scrollTo, openQuote } = useApp();
  const [step, setStep] = useState(0);
  useEffect(() => { if (!guideOpen) setStep(0); }, [guideOpen]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') closeGuide(); };
    if (guideOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [guideOpen, closeGuide]);

  if (!guideOpen) return null;

  const steps = [
    {
      title: 'Calculá tu ahorro',
      body: 'Movés el deslizador con lo que pagás de luz cada mes. La calculadora te muestra cuánto podrías ahorrar y qué espacio necesitás en tu techo.',
      cta: { t: 'Ir a la calculadora', a: () => { closeGuide(); setTimeout(() => scrollTo('calculadora'), 100); } },
    },
    {
      title: 'Elegí cómo pagar',
      body: 'Dos rutas: Renta mensual (sin enganche, todo incluido) o Microcrédito (el equipo es tuyo desde el día uno, a plazos). Comparalas y decidí.',
      cta: { t: 'Ver planes', a: () => { closeGuide(); setTimeout(() => scrollTo('planes'), 100); } },
    },
    {
      title: 'Solicitá tu cotización',
      body: 'Un asesor te contacta en menos de 24 h con una propuesta a tu medida, considerando tu techo, consumo real y la tarifa de tu compañía eléctrica.',
      cta: { t: 'Cotizar gratis', a: () => { closeGuide(); openQuote(); } },
    },
    {
      title: 'Instalamos y monitoreás desde la app',
      body: 'Instalación profesional + la app Solvik gratis. Ves producción, ahorro, salud del sistema y cuánto vendiste a la red — todo en tu celular, con alertas inteligentes.',
      cta: { t: 'Ver la app', a: () => { closeGuide(); setTimeout(() => scrollTo('app'), 100); } },
    },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-backdrop" onClick={closeGuide}>
      <div className="relative w-full max-w-2xl bg-[var(--bg)] shadow-2xl pop-in overflow-hidden border border-[var(--rule)]" style={{ borderRadius: 'var(--radius-lg)' }} onClick={(e) => e.stopPropagation()}>
        <button onClick={closeGuide} className="absolute top-4 right-4 h-9 w-9 rounded-full bg-[var(--rule)]/40 hover:bg-[var(--rule)] flex items-center justify-center z-10" aria-label="Cerrar">
          <I.close size={18} />
        </button>

        <div className="grid sm:grid-cols-2">
          <div className="relative p-8 sm:p-10 on-ink overflow-hidden min-h-[280px] sm:min-h-[420px]" style={{ background: 'var(--ink)' }}>
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(214,178,100,.45), transparent 70%)' }} />
            <div className="absolute -top-10 -left-10 h-48 w-48 rounded-full" style={{ background: 'radial-gradient(closest-side, rgba(46,104,80,.45), transparent 70%)' }} />
            <div className="relative">
              <div className="section-num on-ink-faint">Guía rápida · Solvik</div>
              <div className="mt-2 display-lg text-5xl">{String(step + 1).padStart(2, '0')}<span className="on-ink-faint">/0{steps.length}</span></div>
              <div className="mt-8 flex flex-col gap-2">
                {steps.map((s, i) => (
                  <button key={i} onClick={() => setStep(i)} className="flex items-baseline gap-3 text-left">
                    <span className={`section-num ${i === step ? '' : 'on-ink-faint'}`} style={i === step ? { color: 'var(--sun)' } : null}>0{i + 1}</span>
                    <span className={`text-[13px] tracking-tight transition-opacity ${i === step ? 'on-ink' : 'on-ink-faint hover:on-ink-soft'}`}>{s.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-8 sm:p-10 flex flex-col">
            <div className="section-num">Paso {step + 1}</div>
            <h3 className="mt-3 display-md text-[26px] sm:text-[30px] text-[var(--ink)]">{current.title}</h3>
            <p className="mt-4 text-[15px] text-[var(--ink-soft)] leading-relaxed flex-1">{current.body}</p>

            <div className="mt-8">
              <Btn variant="brand" size="lg" className="w-full" onClick={current.cta.a}>
                {current.cta.t} <I.arrow size={16} />
              </Btn>
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="text-[13px] font-semibold tracking-tight text-[var(--ink-soft)] hover:text-[var(--ink)] disabled:opacity-30 disabled:cursor-not-allowed"
                >← Anterior</button>
                {isLast
                  ? <button onClick={closeGuide} className="text-[13px] font-semibold tracking-tight text-[var(--brand)] hover:underline">Listo, ya entendí</button>
                  : <button onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} className="text-[13px] font-semibold tracking-tight text-[var(--brand)] hover:underline">Siguiente →</button>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI Chat (rule-based) ───────────────────────────────────────────────────
const CHAT_RESPONSES = [
  {
    keywords: ['plan', 'cuál', 'cual', 'recomien', 'mejor', 'conviene'],
    suggestion: '¿Qué plan me conviene?',
    answer: 'Depende de cómo querés relacionarte con el equipo:\n\n• **Renta mensual**: sin enganche, mantenimiento incluido, podés cambiar el equipo o cancelar cuando quieras. Ideal si querés cero preocupaciones.\n\n• **Microcrédito**: el equipo es tuyo desde el día uno, pagás en cuotas (12 a 48 meses). Ideal si querés capitalizar el activo.\n\n¿Te paso al asesor para una recomendación personalizada?',
  },
  {
    keywords: ['ahorr', 'cuanto', 'cuánto', 'cuesta', 'precio', 'cobr'],
    suggestion: '¿Cuánto puedo ahorrar?',
    answer: 'En promedio, hogares con Solvik ahorran **70-85% del recibo de luz desde el primer mes**. Hacé scroll hasta la sección "Calculadora de ahorro": movés el deslizador con tu pago actual y te muestra el ahorro estimado, el plan que te conviene y hasta los m² que necesitás en el techo.',
  },
  {
    keywords: ['mantenimiento', 'manteni', 'falla', 'reparar', 'tecnico', 'técnico'],
    suggestion: '¿Qué incluye el mantenimiento?',
    answer: 'En el plan **Renta**, todo está incluido: revisión semestral por técnico certificado, limpieza inteligente cuando la IA la pide, reemplazo de repuestos y soporte 24/7 desde la app. En **Microcrédito**, el primer año va incluido y después es opcional con 35% de descuento. Mirá la sección "Mantenimiento" para el detalle completo.',
  },
  {
    keywords: ['contrato', 'tramite', 'trámite', 'papele', 'cfe', 'red', 'compañ'],
    suggestion: '¿Tengo que hacer trámites con la compañía eléctrica?',
    answer: 'No, los hacemos por vos. Solvik gestiona la solicitud del medidor bidireccional, el contrato de interconexión y la coordinación con la compañía eléctrica. Tomá entre 3 y 4 semanas en total y es **gratis**, incluido en cualquier plan. Más detalle en la sección "Trámites".',
  },
  {
    keywords: ['instalar', 'instala', 'tiempo', 'tarda', 'demora'],
    suggestion: '¿Cuánto tarda la instalación?',
    answer: 'Para un sistema residencial promedio: **1 a 3 días hábiles** después de la visita técnica. Coordinamos contigo permisos, alta del medidor bidireccional y la conexión final. Antes de la instalación, hay 1 visita técnica para confirmar la propuesta.',
  },
  {
    keywords: ['mudar', 'mudanz', 'cambio', 'casa nueva'],
    suggestion: '¿Qué pasa si me mudo?',
    answer: 'Dos opciones: (a) te llevamos el sistema a tu nueva dirección con un cargo logístico, o (b) transferimos el contrato al siguiente residente. Si el equipo ya es tuyo por microcrédito, se va contigo adonde decidas instalarlo.',
  },
  {
    keywords: ['espacio', 'techo', 'tamaño', 'cuanto espacio', 'm2', 'metros'],
    suggestion: '¿Cuánto espacio necesito en el techo?',
    answer: 'En la calculadora te lo decimos exacto según tu recibo. Como referencia: un sistema típico de 3 kWp ocupa unos **15-20 m²** (8 a 10 paneles bifaciales). Si tu techo es chico, usamos paneles bifaciales que generan +15% por la misma área.',
  },
  {
    keywords: ['app', 'aplicacion', 'aplicación', 'celular', 'móvil', 'movil'],
    suggestion: '¿La app tiene costo?',
    answer: 'No, la app Solvik es **gratis para clientes y futuros clientes**. Sin anuncios, sin compras dentro. iOS y Android. Te muestra producción, ahorro, salud del equipo y cuánto vendés a la red, todo en tiempo real.',
  },
];

const DEFAULT_REPLY = 'Esa no la tengo respondida acá. Te puedo conectar con un asesor humano en WhatsApp o podés llenar el formulario de cotización y te contacta en menos de 24 h. ¿Te abro el formulario?';

function findReply(text) {
  const t = text.toLowerCase();
  for (const r of CHAT_RESPONSES) {
    if (r.keywords.some((k) => t.includes(k))) return r.answer;
  }
  return DEFAULT_REPLY;
}

function renderMarkdown(text) {
  // Tiny markdown: **bold** and \n line breaks.
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={i} className="font-semibold text-[var(--ink)]">{p.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={i}>{p.split('\n').map((line, j) => (
      <React.Fragment key={j}>{j > 0 && <br />}{line}</React.Fragment>
    ))}</React.Fragment>;
  });
}

export function AIChat() {
  const { openQuote } = useApp();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: '¡Hola! Soy el asistente Solvik. Puedo responderte dudas sobre planes, ahorro, mantenimiento y trámites. ¿En qué te ayudo?' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open]);

  const send = (text) => {
    const t = (text || '').trim();
    if (!t) return;
    setMessages((m) => [...m, { from: 'user', text: t }]);
    setInput('');
    setTimeout(() => {
      const reply = findReply(t);
      setMessages((m) => [...m, { from: 'bot', text: reply }]);
    }, 350);
  };

  const onSubmit = (e) => { e.preventDefault(); send(input); };

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Cerrar asistente' : 'Abrir asistente Solvik'}
        className="fixed bottom-5 right-5 z-[90] h-14 w-14 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-105 active:scale-95"
        style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}
      >
        {open ? <I.close size={22} stroke="currentColor" /> : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a8 8 0 0 1-12.2 6.8L3 21l2.2-5.8A8 8 0 1 1 21 12Z" />
            <circle cx="9" cy="12" r=".8" fill="currentColor" />
            <circle cx="12" cy="12" r=".8" fill="currentColor" />
            <circle cx="15" cy="12" r=".8" fill="currentColor" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-5 z-[95] w-[92vw] sm:w-[380px] max-h-[70vh] bg-[var(--bg)] border border-[var(--rule)] shadow-2xl flex flex-col overflow-hidden" style={{ borderRadius: 'var(--radius-lg)' }}>
          <div className="px-5 py-4 border-b border-[var(--rule)] flex items-center gap-3" style={{ background: 'color-mix(in oklab, var(--brand) 6%, var(--bg))' }}>
            <span className="h-9 w-9 rounded-full flex items-center justify-center" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}>
              <I.spark size={17} />
            </span>
            <div className="flex-1">
              <div className="display-md text-[16px] text-[var(--ink)]">Asistente Solvik</div>
              <div className="text-[11px] text-[var(--ink-soft)] inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                En línea · responde al instante
              </div>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-4 py-2.5 text-[13.5px] leading-[1.5] ${m.from === 'user' ? 'on-ink' : 'text-[var(--ink)] border border-[var(--rule)]'}`}
                  style={{
                    background: m.from === 'user' ? 'var(--ink)' : 'var(--bg)',
                    borderRadius: m.from === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  }}
                >
                  {renderMarkdown(m.text)}
                  {m.from === 'bot' && m.text === DEFAULT_REPLY && (
                    <button onClick={() => { setOpen(false); openQuote(); }} className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-tight px-3 py-1.5 rounded-full" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}>
                      Abrir cotización <I.arrow size={12} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {messages.length <= 2 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {CHAT_RESPONSES.slice(0, 4).map((r) => (
                <button key={r.suggestion} onClick={() => send(r.suggestion)} className="text-[11.5px] font-medium px-3 py-1.5 rounded-full border border-[var(--rule)] hover:border-[var(--brand)] hover:text-[var(--brand)] transition-colors text-[var(--ink-soft)] tracking-tight">
                  {r.suggestion}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={onSubmit} className="border-t border-[var(--rule)] p-3 flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribí tu pregunta..."
              className="flex-1 h-10 px-4 rounded-full border border-[var(--rule)] focus:border-[var(--brand)] outline-none text-[13.5px] bg-[var(--bg)] text-[var(--ink)]"
            />
            <button type="submit" disabled={!input.trim()} className="h-10 w-10 rounded-full flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed transition-opacity" style={{ background: 'var(--brand)', color: 'var(--brand-ink)' }}>
              <I.arrow size={16} stroke="currentColor" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
