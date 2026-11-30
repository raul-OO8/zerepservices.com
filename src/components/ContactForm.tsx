import { useEffect, useRef, useState } from 'react';
import { COMPANY, buildWhatsAppUrl } from '../data/zerep';

interface ContactFormProps {
  selectedScope: string;
}

const SERVICE_OPTIONS = [
  'Proyecto integral (Construcción + Maquinaria + Diseño)',
  'Construcción',
  'Maquinaria',
  'Diseño',
  'Construcción + Maquinaria',
  'Construcción + Diseño',
  'Maquinaria + Diseño',
  'Otra consulta',
];

export function ContactForm({ selectedScope }: ContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(selectedScope || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (selectedScope) {
      setService(selectedScope);
    }
  }, [selectedScope]);

  // Modern Web Guidance: synchronize aria-invalid & aria-describedby with :user-invalid
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const dirtyState = new WeakMap<HTMLElement, { interacted: boolean; blurred: boolean }>();
    const flagged = new WeakSet<HTMLElement>();
    let announceTimer: number | undefined;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const announceError = (el: HTMLElement) => {
      const errorId = el.dataset.error;
      if (!errorId || !announcerRef.current) return;
      const errorNode = document.getElementById(errorId);
      if (!errorNode) return;
      window.clearTimeout(announceTimer);
      announcerRef.current.textContent = '';
      announceTimer = window.setTimeout(() => {
        if (announcerRef.current) {
          announcerRef.current.textContent = errorNode.textContent?.trim() || '';
        }
      }, 450);
    };

    const syncField = (el: EventTarget | null, announce = false) => {
      if (!(el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement)) {
        return;
      }
      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');

      if (isInvalid) {
        if (announce && !flagged.has(el)) announceError(el);
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((node) => {
      node.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        const st = dirtyState.get(target) || { interacted: false, blurred: false };
        st.blurred = true;
        dirtyState.set(target, st);
        if (st.interacted) {
          target.classList.toggle('user-invalid-fallback', !target.validity.valid);
          target.classList.toggle('user-valid-fallback', target.validity.valid);
        }
      }
      syncField(target, true);
    };

    const onInput = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        const st = dirtyState.get(target) || { interacted: false, blurred: false };
        st.interacted = true;
        dirtyState.set(target, st);
        if (st.blurred) {
          target.classList.toggle('user-invalid-fallback', !target.validity.valid);
          target.classList.toggle('user-valid-fallback', target.validity.valid);
        }
      }
      syncField(target, false);
    };

    const onInvalid = (e: Event) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)) {
        return;
      }
      if (!supportsUserInvalid) {
        dirtyState.set(target, { interacted: true, blurred: true });
        target.classList.add('user-invalid-fallback');
        target.classList.remove('user-valid-fallback');
      }
      syncField(target, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('change', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) {
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          service,
          message,
          website: honeypot,
        }),
      });

      const result = (await response.json().catch(() => null)) as { ok?: boolean; message?: string; error?: string } | null;

      if (!response.ok || !result?.ok) {
        throw new Error(
          result?.error ||
            'No hemos podido enviar tu mensaje en este momento. Puedes escribirnos directamente por WhatsApp o correo.'
        );
      }

      setStatus('success');
      setFeedback(result.message || 'Consulta enviada correctamente. Te responderemos muy pronto.');
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      setPrivacyAccepted(false);
      form.reset();
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? err.message
          : 'No se pudo completar el envío. Inténtalo de nuevo o contáctanos por WhatsApp.'
      );
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl bg-surface p-6 sm:p-8 lg:p-10"
      aria-label="Formulario de contacto de Zerep Services"
    >
      <div ref={announcerRef} aria-live="polite" className="visually-hidden" />

      {/* Honeypot anti-spam oculto */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="contact-website">No rellenar</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
            Nombre y apellidos *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            data-error="contact-name-error"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="field-input mt-2 min-h-12 w-full rounded-lg border border-[#c9ccd1] bg-white px-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
          />
          <div id="contact-name-error" className="field-error">
            <span>Introduce tu nombre para que podamos dirigirnos a ti.</span>
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            Correo electrónico *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            data-error="contact-email-error"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="field-input mt-2 min-h-12 w-full rounded-lg border border-[#c9ccd1] bg-white px-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
          />
          <div id="contact-email-error" className="field-error">
            <span>Introduce un correo válido con formato nombre@dominio.com.</span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">
            Teléfono
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+34 600 000 000"
            className="field-input mt-2 min-h-12 w-full rounded-lg border border-[#c9ccd1] bg-white px-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
          />
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-sm font-medium text-ink">
            Empresa o particular
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Nombre de tu empresa"
            className="field-input mt-2 min-h-12 w-full rounded-lg border border-[#c9ccd1] bg-white px-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="block text-sm font-medium text-ink">
          División o servicio *
        </label>
        <select
          id="contact-service"
          name="service"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="field-input mt-2 min-h-12 w-full rounded-lg border border-[#c9ccd1] bg-white px-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Cuéntanos tu proyecto *
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={10}
          rows={4}
          data-error="contact-message-error"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ubicación en Madrid, tipo de obra, maquinaria necesaria o idea de diseño..."
          className="field-input mt-2 w-full rounded-lg border border-[#c9ccd1] bg-white p-4 text-base text-ink outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/25"
        />
        <div id="contact-message-error" className="field-error">
          <span>Escribe al menos 10 caracteres describiendo tu proyecto o consulta.</span>
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm leading-6 text-muted">
        <input
          type="checkbox"
          required
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-[#c9ccd1] accent-ink"
        />
        <span>
          Acepto que {COMPANY.legalName} trate mis datos únicamente para responder a esta solicitud conforme a la
          Política de Privacidad.
        </span>
      </label>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 rounded-full bg-ink px-7 text-base font-medium text-white transition hover:bg-[#2a2d32] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
        >
          {status === 'submitting' ? 'Enviando consulta…' : 'Enviar solicitud'}
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <a
          href={buildWhatsAppUrl(`Hola Zerep Services, me gustaría consultar sobre: ${service}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 text-base font-medium text-[#0c2615] transition hover:bg-[#20bd5a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
        >
          WhatsApp directo
        </a>
      </div>

      {status === 'success' && (
        <div role="status" className="rounded-xl bg-[#edf7ec] p-4 text-sm font-medium text-[#1b5e20]">
          {feedback}
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="rounded-xl bg-[#fef2f2] p-4 text-sm font-medium text-[#991b1b]">
          {feedback}
        </div>
      )}
    </form>
  );
}
