import { useEffect, useRef } from 'react';
import { COMPANY } from '../data/zerep';

export type LegalTopic = 'aviso' | 'privacidad' | 'cookies' | null;

interface LegalDialogProps {
  topic: LegalTopic;
  onClose: () => void;
}

export function LegalDialog({ topic, onClose }: LegalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (topic) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [topic]);

  // Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);

    const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        dialog.close();
      }
    };

    if (!supportsClosedBy) {
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onClose]);

  const title =
    topic === 'aviso'
      ? 'Aviso Legal'
      : topic === 'privacidad'
        ? 'Política de Privacidad'
        : topic === 'cookies'
          ? 'Política de Cookies'
          : '';

  return (
    <dialog
      ref={dialogRef}
      className="zerep-dialog"
      aria-labelledby="legal-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {topic && (
        <div className="flex max-h-[85vh] flex-col">
          <div className="flex items-center justify-between bg-surface px-6 py-5 sm:px-8">
            <h2 id="legal-dialog-title" className="text-xl font-semibold tracking-tight text-ink">
              {title}
            </h2>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Cerrar ventana legal"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <div className="space-y-4 overflow-y-auto px-6 py-6 text-base leading-relaxed text-ink sm:px-8">
            {topic === 'aviso' && (
              <>
                <p>
                  En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la
                  Información y de Comercio Electrónico (LSSI-CE), se ponen a disposición los datos identificativos del
                  titular de este sitio web:
                </p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Denominación social:</strong> {COMPANY.legalName} (marca comercial {COMPANY.brandName})
                  </li>
                  <li>
                    <strong>Domicilio social:</strong> {COMPANY.fullAddress}
                  </li>
                  <li>
                    <strong>Correo electrónico:</strong> {COMPANY.email}
                  </li>
                  <li>
                    <strong>Sitio web:</strong> https://{COMPANY.domain}
                  </li>
                </ul>
                <p>
                  El acceso y navegación por este sitio web atribuyen la condición de usuario e implican la aceptación
                  de las presentes condiciones. Todos los contenidos, diseños, logotipos e imágenes son titularidad de{' '}
                  {COMPANY.legalName} o cuentan con autorización para su uso, quedando prohibida su reproducción no
                  autorizada.
                </p>
              </>
            )}

            {topic === 'privacidad' && (
              <>
                <p>
                  De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD), te
                  informamos de que los datos personales facilitados a través del formulario de contacto o correo
                  electrónico serán tratados por <strong>{COMPANY.legalName}</strong>, con domicilio en{' '}
                  {COMPANY.fullAddress}.
                </p>
                <p>
                  <strong>Finalidad y legitimación:</strong> atender tus consultas, preparar presupuestos de
                  construcción, maquinaria o diseño y mantener la comunicación comercial solicitada, sobre la base del
                  consentimiento expreso del interesado y la aplicación de medidas precontractuales.
                </p>
                <p>
                  <strong>Conservación y destinatarios:</strong> tus datos se conservarán únicamente durante el tiempo
                  necesario para gestionar tu solicitud y cumplir obligaciones legales. No se cederán a terceros salvo
                  obligación legal.
                </p>
                <p>
                  <strong>Derechos:</strong> puedes ejercer tus derechos de acceso, rectificación, supresión, oposición,
                  limitación y portabilidad escribiendo a{' '}
                  <a href={`mailto:${COMPANY.email}`} className="underline underline-offset-4">
                    {COMPANY.email}
                  </a>
                  .
                </p>
              </>
            )}

            {topic === 'cookies' && (
              <>
                <p>
                  Este sitio web ({COMPANY.domain}) no utiliza cookies publicitarias ni cookies de seguimiento o
                  analítica de terceros.
                </p>
                <p>
                  Únicamente pueden emplearse cookies técnicas estrictamente necesarias para garantizar la seguridad,
                  disponibilidad y correcta entrega del sitio web a través de nuestra infraestructura de alojamiento y
                  red (Hostinger y Cloudflare), las cuales están exentas de consentimiento conforme a la normativa
                  vigente.
                </p>
                <p>
                  Puedes configurar o bloquear las cookies en cualquier momento desde las preferencias de tu navegador.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
