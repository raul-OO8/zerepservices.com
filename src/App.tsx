import { useEffect, useState } from 'react';
import { ContactForm } from './components/ContactForm';
import { LegalDialog, type LegalTopic } from './components/LegalDialog';
import { ZerepLogo } from './components/ZerepLogo';
import {
  COMPANY,
  DIVISIONS,
  buildWhatsAppUrl,
  describeCombination,
  type DivisionId,
} from './data/zerep';

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.22-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.91-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function ArrowRightIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDivisions, setSelectedDivisions] = useState<DivisionId[]>([
    'construccion',
    'maquinaria',
    'diseno',
  ]);
  const [contactScope, setContactScope] = useState('Proyecto integral (Construcción + Maquinaria + Diseño)');
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.setAttribute('data-reveal', 'visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: 'Construcción', href: '#construccion' },
    { label: 'Maquinaria', href: '#maquinaria' },
    { label: 'Diseño', href: '#diseno' },
    { label: 'Combinar servicios', href: '#configurador' },
    { label: 'Contacto', href: '#contacto' },
  ];

  function toggleDivision(id: DivisionId) {
    setSelectedDivisions((prev) => {
      if (prev.includes(id)) {
        if (prev.length === 1) return prev;
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  }

  function applyScopeToContact(scopeLabel: string) {
    setContactScope(scopeLabel);
    const target = document.getElementById('contacto');
    target?.scrollIntoView({ behavior: 'smooth' });
  }

  const combination = describeCombination(selectedDivisions);
  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Hola Zerep Services, me gustaría solicitar información sobre vuestros servicios en Madrid.'
  );

  return (
    <div id="inicio" className="min-h-screen bg-white text-ink">
      <a
        href="#contenido"
        className="sr-only z-50 bg-ink px-4 py-3 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:rounded-md"
      >
        Saltar al contenido principal
      </a>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
          <a href="#inicio" aria-label="Zerep Services, inicio" className="inline-flex shrink-0 items-center py-1">
            <ZerepLogo className="h-10 w-auto sm:h-11" />
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-ink transition hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappGeneralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-semibold text-[#0c2615] transition hover:bg-[#20bd5a] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink lg:hidden"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            aria-label="Navegación móvil"
            className="bg-surface px-5 py-6 sm:px-8 lg:hidden"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center text-lg font-medium text-ink"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-semibold text-[#0c2615]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Hablar por WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="contenido">
        {/* Hero */}
        <section className="mx-auto max-w-[1380px] px-5 pt-10 pb-16 sm:px-8 lg:px-12 lg:pt-16 lg:pb-24">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <h1 className="reveal-up text-[42px] leading-[1.02] font-medium tracking-[-0.035em] text-ink sm:text-[60px] lg:text-[76px]">
              Construcción, maquinaria y diseño.
            </h1>
            <div className="reveal-up flex flex-col items-start gap-6 lg:pb-2">
              <p className="max-w-[44ch] text-lg leading-relaxed text-ink">
                Zerep Kramer Service S.L. reúne en Madrid tres divisiones complementarias para proyectar, equipar y
                ejecutar tu obra con un único equipo responsable.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contacto"
                  className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 text-base font-medium text-white transition hover:bg-[#2a2d32]"
                >
                  Pedir presupuesto
                  <ArrowRightIcon />
                </a>
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-semibold text-[#0c2615] transition hover:bg-[#20bd5a]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp directo
                </a>
              </div>
            </div>
          </div>

          <figure className="mt-10 overflow-hidden bg-surface lg:mt-14">
            <img
              src="/images/hero-zerep.jpg"
              alt="Equipo técnico de Zerep Services revisando planos en una obra contemporánea en Madrid"
              width={1600}
              height={900}
              fetchPriority="high"
              className="aspect-16/9 max-h-[640px] w-full object-cover"
            />
          </figure>

          {/* Direct division anchors */}
          <nav
            aria-label="Acceso rápido a divisiones"
            data-reveal=""
            className="mt-8 flex flex-col justify-between gap-4 border-y border-surface-alt py-5 sm:flex-row sm:items-center"
          >
            {DIVISIONS.map((div) => (
              <a
                key={div.id}
                href={`#${div.id}`}
                className="group inline-flex items-baseline gap-3 text-lg font-semibold tracking-tight text-ink transition hover:opacity-75"
              >
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: div.accentHex }}
                  aria-hidden="true"
                />
                <span>{div.name}</span>
                <span className="text-sm font-normal text-muted">— {div.tagline}</span>
              </a>
            ))}
          </nav>
        </section>

        {/* Three Divisions — Editorial Showcase with Official Logos */}
        <section aria-labelledby="divisiones-heading" className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12 lg:py-28">
          <div className="max-w-3xl" data-reveal="">
            <h2
              id="divisiones-heading"
              className="text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-ink sm:text-5xl lg:text-[56px]"
            >
              Tres divisiones especializadas.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Cada división cuenta con identidad, medios técnicos y especialistas propios, preparadas para actuar por
              separado o de forma coordinada en Madrid.
            </p>
          </div>

          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
            {DIVISIONS.map((div, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={div.id}
                  id={div.id}
                  className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div data-reveal="" className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <img
                      src={div.image}
                      alt={div.imageAlt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      className="aspect-4/3 w-full object-cover"
                    />
                  </div>

                  <div data-reveal="" className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <div className="mb-7 inline-flex items-center bg-surface px-5 py-3">
                      <img
                        src={div.logo}
                        alt={div.logoAlt}
                        className="h-10 w-auto sm:h-12"
                      />
                    </div>

                    <h3 className="text-2xl leading-[1.12] font-medium tracking-[-0.025em] text-ink sm:text-4xl">
                      {div.tagline}
                    </h3>

                    <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">
                      {div.summary}
                    </p>

                    <ul className="mt-6 space-y-3 text-base text-ink">
                      {div.capabilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${div.accentBgClass}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 text-sm font-medium text-muted">{div.deliverable}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => applyScopeToContact(div.name)}
                        className={`inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-sm font-semibold transition hover:brightness-95 ${div.accentBgClass} ${div.accentTextClass}`}
                      >
                        Consultar sobre {div.name}
                        <ArrowRightIcon />
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hola Zerep Services, necesito información sobre la división de ${div.name} en Madrid.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-surface px-5 text-sm font-semibold text-ink transition hover:bg-surface-alt"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-[#1da851]" />
                        Preguntar por WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Interactive Scope Configurator ("The Live Thing") */}
        <section id="configurador" className="scroll-mt-20 bg-surface py-20 lg:py-28">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5" data-reveal="">
                <h2 className="text-3xl leading-[1.08] font-medium tracking-[-0.03em] text-ink sm:text-5xl">
                  Combina las divisiones de tu obra.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">
                  Activa una, dos o las tres áreas de Zerep Services para ver cómo coordinamos tu proyecto en Madrid
                  y preparar tu consulta con el alcance exacto.
                </p>

                <div className="mt-8 flex flex-col gap-3" role="group" aria-label="Seleccionar divisiones de Zerep">
                  {DIVISIONS.map((div) => {
                    const active = selectedDivisions.includes(div.id);
                    return (
                      <button
                        key={div.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleDivision(div.id)}
                        className={`flex min-h-16 items-center justify-between gap-4 px-5 py-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                          active ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-surface-alt'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={`h-4 w-4 shrink-0 rounded-full ${div.accentBgClass}`}
                            aria-hidden="true"
                          />
                          <div>
                            <span className="block text-base font-semibold">{div.name}</span>
                            <span className={`block text-sm ${active ? 'text-[#d2d5da]' : 'text-muted'}`}>
                              {div.tagline}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                            active ? 'bg-white text-ink' : 'bg-surface text-muted'
                          }`}
                          aria-hidden="true"
                        >
                          {active ? (
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          ) : (
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                            </svg>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div data-reveal="" className="bg-white p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <h3 className="text-2xl leading-tight font-medium tracking-[-0.025em] text-ink sm:text-4xl">
                  {combination.headline}
                </h3>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {selectedDivisions.map((id) => {
                    const div = DIVISIONS.find((d) => d.id === id);
                    if (!div) return null;
                    return (
                      <span
                        key={id}
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold ${div.accentSoftClass} text-ink`}
                      >
                        <span className={`h-2.5 w-2.5 rounded-full ${div.accentBgClass}`} aria-hidden="true" />
                        {div.name}
                      </span>
                    );
                  })}
                </div>

                <p className="mt-5 text-base leading-relaxed text-ink sm:text-lg">
                  {combination.detail}
                </p>

                <ol className="mt-8 space-y-4">
                  {combination.steps.map((step) => (
                    <li key={step} className="flex items-start gap-4 bg-surface p-4 text-base text-ink">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => applyScopeToContact(combination.subjectLabel)}
                    className="inline-flex min-h-12 items-center gap-3 rounded-full bg-ink px-7 text-base font-medium text-white transition hover:bg-[#2a2d32]"
                  >
                    Solicitar presupuesto con este alcance
                    <ArrowRightIcon />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hola Zerep Services, me interesa un proyecto en Madrid de: ${combination.subjectLabel}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-semibold text-[#0c2615] transition hover:bg-[#20bd5a]"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Enviar por WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Zerep in Madrid — High-Contrast Charcoal Field */}
        <section id="nosotros" className="bg-ink py-20 text-white lg:py-28">
          <div className="mx-auto grid max-w-[1380px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
            <div className="lg:col-span-6" data-reveal="">
              <h2 className="text-3xl leading-[1.08] font-medium tracking-[-0.03em] text-white sm:text-5xl">
                Base en Madrid, sin intermediarios.
              </h2>
              <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                <span className="h-3.5 w-3.5 rounded-full bg-brand-yellow" />
                <span className="h-3.5 w-3.5 rounded-full bg-brand-blue" />
                <span className="h-3.5 w-3.5 rounded-full bg-brand-green" />
              </div>
            </div>

            <div data-reveal="" className="space-y-6 text-lg leading-relaxed text-[#e4e6eb] lg:col-span-6">
              <p>
                <strong>{COMPANY.legalName}</strong> nace para resolver un problema habitual en cualquier obra: la
                desconexión entre quien diseña, quien aporta la maquinaria y quien construye.
              </p>
              <p>
                Desde nuestra sede en <strong>{COMPANY.fullAddress}</strong>, trabajamos en proyectos residenciales,
                comerciales e industriales de toda la Comunidad de Madrid con comunicación directa, presupuestos claros
                y compromiso real con cada plazo.
              </p>

              <dl className="grid gap-6 pt-4 sm:grid-cols-2">
                <div className="bg-[#1e2024] p-5">
                  <dt className="text-sm font-medium text-[#a6acb8]">Sede operativa</dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    {COMPANY.street}, {COMPANY.postalCode} {COMPANY.city}
                  </dd>
                </div>
                <div className="bg-[#1e2024] p-5">
                  <dt className="text-sm font-medium text-[#a6acb8]">Ámbito de actuación</dt>
                  <dd className="mt-1 text-base font-semibold text-white">{COMPANY.coverage}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="mx-auto max-w-[1380px] scroll-mt-20 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5" data-reveal="">
              <h2 className="text-4xl leading-[1.06] font-medium tracking-[-0.03em] text-ink sm:text-5xl">
                Hablemos de tu próximo proyecto.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                Cuéntanos qué necesitas en construcción, maquinaria o diseño en Madrid y te respondemos con una
                propuesta clara.
              </p>

              <div className="mt-9 space-y-5 text-base">
                <div>
                  <p className="text-sm font-medium text-muted">Correo corporativo</p>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="mt-1 inline-block text-lg font-semibold text-ink underline decoration-brand-blue decoration-2 underline-offset-4 hover:text-brand-blue"
                  >
                    {COMPANY.email}
                  </a>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted">Dirección</p>
                  <p className="mt-1 font-medium text-ink">{COMPANY.fullAddress}</p>
                </div>

                <div>
                  <p className="text-sm font-medium text-muted">Horario de atención</p>
                  <p className="mt-1 font-medium text-ink">{COMPANY.schedule}</p>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href={whatsappGeneralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center gap-3 rounded-full bg-[#25D366] px-7 text-base font-semibold text-[#0c2615] transition hover:bg-[#20bd5a]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Escribir ahora por WhatsApp
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm selectedScope={contactScope} />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-ink text-white">
        <div className="mx-auto max-w-[1380px] px-5 py-14 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <ZerepLogo inverted className="h-11 w-auto sm:h-12" />
              <p className="mt-4 max-w-md text-sm leading-6 text-[#b8bec9]">
                {COMPANY.legalName} · Construcción, Maquinaria y Diseño.
                <br />
                {COMPANY.fullAddress}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#d2d5da]">
              <button
                type="button"
                onClick={() => setLegalTopic('aviso')}
                className="transition hover:text-white hover:underline underline-offset-4"
              >
                Aviso Legal
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('privacidad')}
                className="transition hover:text-white hover:underline underline-offset-4"
              >
                Política de Privacidad
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('cookies')}
                className="transition hover:text-white hover:underline underline-offset-4"
              >
                Política de Cookies
              </button>
              <a
                href="#inicio"
                className="font-medium text-white transition hover:text-brand-blue"
              >
                Volver arriba ↑
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 pt-6 text-sm text-[#9ca3af] sm:flex-row">
            <p>© {new Date().getFullYear()} {COMPANY.legalName}. Todos los derechos reservados.</p>
            <p>{COMPANY.email} · Madrid, España</p>
          </div>
        </div>
      </footer>

      <LegalDialog topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}
