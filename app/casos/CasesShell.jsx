'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AppProvider, useApp } from '../components/AppProvider';
import { QuoteModal } from '../components/QuoteModal';
import { Navbar } from '../components/sections-top';
import { Footer, FinalCTA } from '../components/sections-bot';
import { GuideModal, AIChat } from '../components/sections-extra';
import { SolarTweaks } from '../components/SolarTweaks';
import { Btn, Em, Reveal, SectionHead } from '../components/ui';
import { I } from '../components/icons';
import { CASES, CLIMATE_FILTERS, COUNTRY_FILTERS } from '../lib/cases';
import { formatMoney } from '../lib/currency';

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`h-9 px-4 rounded-full text-[12.5px] font-semibold tracking-tight transition-colors border ${
        active
          ? 'border-[var(--brand)] bg-[var(--brand)] on-ink'
          : 'border-[var(--rule)] text-[var(--ink)] hover:border-[var(--ink)] bg-[var(--bg)]'
      }`}
    >
      {children}
    </button>
  );
}

function CaseCard({ c, idx }) {
  const { openQuote } = useApp();
  return (
    <Reveal delay={(idx % 4) + 1}>
      <article className="bg-[var(--bg)] border border-[var(--rule)] p-7 sm:p-8 h-full lift flex flex-col" style={{ borderRadius: 'var(--radius-lg)' }}>
        <h3 className="display-md text-[26px] sm:text-[28px] text-[var(--ink)]">{c.city}</h3>
        <p className="mt-1 text-[13px] text-[var(--ink-soft)] font-mono tracking-tight">{c.region}</p>

        <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--rule)]/40 text-[11.5px] text-[var(--ink-soft)] self-start">
          <I.cloudSun size={13} />
          <span className="font-semibold tracking-tight">{c.climate}</span>
        </div>
        <p className="mt-2 text-[12.5px] text-[var(--ink-soft)] leading-relaxed">{c.climateNote}</p>

        <blockquote className="mt-6 text-[15.5px] leading-[1.55] text-[var(--ink)] italic flex-1">
          “{c.quote}”
        </blockquote>
        <div className="mt-3 text-[12.5px] text-[var(--ink-soft)] font-mono tracking-tight">— {c.person}</div>

        <div className="mt-6 pt-5 border-t border-[var(--rule)] grid grid-cols-3 gap-3">
          <div>
            <div className="section-num">Antes</div>
            <div className="mt-1 text-[13.5px] font-semibold tracking-tight text-[var(--ink-soft)] line-through">{formatMoney(c.savingsBefore, c.currency, { decimals: 0 })}</div>
          </div>
          <div>
            <div className="section-num" style={{ color: 'var(--brand)' }}>Después</div>
            <div className="mt-1 display-md text-[18px] text-[var(--ink)]">{formatMoney(c.savingsAfter, c.currency, { decimals: 0 })}</div>
          </div>
          <div>
            <div className="section-num">Tipo</div>
            <div className="mt-1 text-[12.5px] font-medium tracking-tight text-[var(--ink)] leading-tight">{c.type}</div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 border border-[var(--rule)] rounded-lg">
            <div className="section-num">Paneles</div>
            <div className="mt-0.5 display-md text-base text-[var(--ink)]">{c.panelCount}</div>
          </div>
          <div className="p-2.5 border border-[var(--rule)] rounded-lg">
            <div className="section-num">Techo</div>
            <div className="mt-0.5 display-md text-base text-[var(--ink)]">{c.rooftopM2} m²</div>
          </div>
          <div className="p-2.5 border border-[var(--rule)] rounded-lg">
            <div className="section-num">Retorno</div>
            <div className="mt-0.5 display-md text-base text-[var(--ink)]">{c.paybackMonths} m</div>
          </div>
        </div>

        <Btn variant="outlineSoft" size="md" className="mt-6 w-full" onClick={() => openQuote({ ciudad: `${c.city}, ${c.region}` })}>
          Cotizar para una casa similar <I.arrow size={14} />
        </Btn>
      </article>
    </Reveal>
  );
}

function CasesContent() {
  const [country, setCountry] = useState('all');
  const [climate, setClimate] = useState('all');
  const cardsRef = useRef(null);

  const filtered = useMemo(() => {
    let list = CASES;
    if (country !== 'all') list = list.filter((c) => c.flag === country);
    if (climate !== 'all') {
      const f = CLIMATE_FILTERS.find((x) => x.key === climate);
      if (f && f.match) list = list.filter((c) => f.match.some((m) => c.climate.includes(m)));
    }
    return list;
  }, [country, climate]);

  const scrollToCards = () => {
    if (cardsRef.current) cardsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const handleCountry = (k) => { setCountry(k); setTimeout(scrollToCards, 80); };
  const handleClimate = (k) => { setClimate(k); setTimeout(scrollToCards, 80); };

  return (
    <>
      <Navbar />
      <main className="density-standard pt-[88px]">
        <section className="relative bg-[var(--bg)] grain">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-4">
            <Link href="/" className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-tight text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              Volver al inicio
            </Link>
            <div className="mt-8">
              <SectionHead
                number="—"
                eyebrow="Casos de éxito · 9 países · todos los climas"
                title={<>Funciona en <Em>tu ciudad</Em>, sí.</>}
                subtitle="Solvik está instalado desde la garúa de Lima hasta el calor extremo de Mérida. Cada caso muestra el ahorro real, el clima local y el equipo elegido."
                maxW="max-w-3xl"
              />
            </div>

            <Reveal delay={3}>
              <div className="mt-12 flex flex-wrap gap-2 items-center">
                <span className="section-num mr-2">País:</span>
                {COUNTRY_FILTERS.map((c) => (
                  <FilterChip key={c.key} active={country === c.key} onClick={() => handleCountry(c.key)}>
                    {c.flag !== '·' && <span className="font-mono mr-1.5">{c.flag}</span>}
                    {c.label}
                  </FilterChip>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-2 items-center">
                <span className="section-num mr-2">Clima:</span>
                {CLIMATE_FILTERS.map((c) => (
                  <FilterChip key={c.key} active={climate === c.key} onClick={() => handleClimate(c.key)}>
                    {c.label}
                  </FilterChip>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section ref={cardsRef} className="relative bg-[var(--bg)] grain" style={{ paddingTop: '2rem', scrollMarginTop: '88px' }}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mt-2 mb-8 text-[13px] text-[var(--ink-soft)]">
              Mostrando <span className="font-semibold text-[var(--ink)]">{filtered.length}</span> de {CASES.length} casos
            </div>

            {filtered.length === 0 ? (
              <div className="py-20 text-center text-[var(--ink-soft)]">
                No hay casos con esos filtros. Probá con otra combinación.
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((c, i) => <CaseCard key={c.slug} c={c} idx={i} />)}
              </div>
            )}
          </div>
        </section>

        <FinalCTA />
      </main>
      <Footer />
      <QuoteModal />
      <GuideModal />
      <AIChat />
      <SolarTweaks />
    </>
  );
}

export default function CasesShell() {
  return (
    <AppProvider>
      <div data-screen-label="Casos de éxito Solvik">
        <CasesContent />
      </div>
    </AppProvider>
  );
}
