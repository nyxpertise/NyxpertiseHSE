'use client';
import {
  useEffect,
  useId,
  useRef,
  useSyncExternalStore,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, LoaderCircle, CheckCircle2 } from 'lucide-react';
import { services } from '@/content/services';
import { sectors } from '@/content/sectors';
import { standards } from '@/content/standards';
import { locations } from '@/content/locations';
import { useInquirySubmit } from '@/hooks/use-inquiry-submit';
import { useFormValidation } from '@/hooks/use-form-validation';
import { FieldError } from './field-error';
type InquiryFormProps = {
  mode?: 'contact' | 'devis' | 'demande-demo';
  initialService?: string;
  initialStandard?: string;
  initialSector?: string;
  initialCity?: string;
  source?: string;
  requestType?: string;
};

/**
 * The choices carried by a link: '/contact#service=…&source=…'. After '#', they
 * do not create another address of the page for search engines. The former
 * '?service=…' links still work.
 */
const subscribe = (listener: () => void) => {
  window.addEventListener('hashchange', listener);
  window.addEventListener('popstate', listener);
  return () => {
    window.removeEventListener('hashchange', listener);
    window.removeEventListener('popstate', listener);
  };
};
const linkChoices = () =>
  `${location.search.slice(1)}&${location.hash.slice(1)}`;

/** WebMCP: lets an assistant in the browser fill the form. There is no
 * `toolautosubmit`, so the visitor always checks it, consents and sends it. */
const agentTools = {
  contact: {
    toolname: 'contact_nyxpertise_hse',
    tooldescription:
      'Préparer un message pour le cabinet NYXPERTISE HSE. L’utilisateur vérifie et envoie lui-même le formulaire.',
  },
  devis: {
    toolname: 'request_quote',
    tooldescription:
      'Préparer une demande de devis (conseil, audit, formation, conformité). L’utilisateur vérifie et envoie lui-même le formulaire.',
  },
  'demande-demo': {
    toolname: 'request_leganyx_demo',
    tooldescription:
      'Préparer une demande de démonstration de LEGANYX. L’utilisateur vérifie et envoie lui-même le formulaire.',
  },
};

export function InquiryForm({
  mode = 'contact',
  initialService = '',
  initialStandard = '',
  initialSector = '',
  initialCity = '',
  source,
  requestType,
}: InquiryFormProps) {
  const params = new URLSearchParams(
    useSyncExternalStore(subscribe, linkChoices, () => ''),
  );
  const pathname = usePathname();
  const requestedService = params.get('service') ?? '';
  const serviceOptions = services
    .flatMap((item) => [
      item.title,
      item.slug,
      ...item.offerings.map((offering) => offering.title),
    ])
    .concat(['LEGANYX', 'WORLDLEX', 'WORLDLEXNET', 'Documentation']);
  const selection =
    initialService ||
    (serviceOptions.includes(requestedService)
      ? (services.find((item) => item.slug === requestedService)?.title ??
        requestedService)
      : '');
  const standard =
    initialStandard ||
    (standards.some((item) => item.slug === params.get('norme'))
      ? params.get('norme')!
      : '');
  const sector =
    initialSector ||
    (sectors.some((item) => item.slug === params.get('secteur'))
      ? params.get('secteur')!
      : '');
  const city =
    initialCity ||
    (locations.some((item) => item.slug === params.get('ville'))
      ? locations.find((item) => item.slug === params.get('ville'))!.name
      : '');
  const querySource = params.get('source') ?? '';
  const pageSource =
    source ||
    (/^\/(?!\/)[a-z0-9/-]*$/.test(querySource) ? querySource : pathname);
  const id = useId();
  const { status, message, prepare, send } = useInquirySubmit(mode);
  const { errors, validate, clearError, clearErrors } = useFormValidation();
  const feedback = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (status === 'success' || status === 'error') feedback.current?.focus();
  }, [status]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === 'sending') return;
    if (!(await validate(form))) return;
    if (await send(new FormData(form))) {
      form.reset();
      clearErrors();
    }
  }

  return (
    <form
      // The fields take the choices of the link when they first appear.
      key={[selection, standard, sector, city].join('|')}
      {...agentTools[mode]}
      method="post"
      noValidate
      onInput={(event) => {
        if (
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLSelectElement ||
          event.target instanceof HTMLTextAreaElement
        )
          clearError(event.target.name);
      }}
      aria-busy={status === 'sending'}
      onFocus={prepare}
      onSubmit={submit}
      className="inquiry-form"
      aria-label={
        mode === 'demande-demo'
          ? 'Demande de démonstration'
          : mode === 'devis'
            ? 'Demande de devis'
            : 'Formulaire de contact'
      }
    >
      <input type="hidden" name="source" value={pageSource} />
      <input type="hidden" name="page" value={pathname} />
      <input
        type="hidden"
        name="requestType"
        value={requestType ?? (mode === 'demande-demo' ? 'demo' : mode)}
      />
      <h2>
        {mode === 'demande-demo'
          ? 'Demander une démonstration LEGANYX'
          : mode === 'devis'
            ? 'Parlez-nous de votre projet.'
            : 'Écrivez-nous.'}
      </h2>
      <p className="form-intro">
        Quelques informations pour mieux comprendre vos besoins.
        <br />
        Les champs marqués d’un * sont obligatoires.
      </p>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={`${id}-name`}>
            Nom et prénom <span>*</span>
          </label>
          <input
            aria-invalid={!!errors['name'] || undefined}
            aria-describedby={
              errors['name'] ? `${id}-${'name'}-error` : undefined
            }
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            placeholder="Votre nom complet"
          />
          <FieldError error={errors['name']} id={`${id}-${'name'}-error`} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-company`}>
            Entreprise <span>*</span>
          </label>
          <input
            aria-invalid={!!errors['company'] || undefined}
            aria-describedby={
              errors['company'] ? `${id}-${'company'}-error` : undefined
            }
            id={`${id}-company`}
            name="company"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={160}
            placeholder="Nom de votre entreprise"
          />
          <FieldError
            error={errors['company']}
            id={`${id}-${'company'}-error`}
          />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-email`}>
            E-mail professionnel <span>*</span>
          </label>
          <input
            aria-invalid={!!errors['email'] || undefined}
            aria-describedby={
              errors['email'] ? `${id}-${'email'}-error` : undefined
            }
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="vous@entreprise.ma"
          />
          <FieldError error={errors['email']} id={`${id}-${'email'}-error`} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-phone`}>Téléphone</label>
          <input
            aria-invalid={!!errors['phone'] || undefined}
            aria-describedby={
              errors['phone'] ? `${id}-${'phone'}-error` : undefined
            }
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            title="Indiquez un numéro de téléphone marocain ou international valide."
            maxLength={30}
            placeholder="+212 6 ..."
          />
          <FieldError error={errors['phone']} id={`${id}-${'phone'}-error`} />
        </div>
        <div className="form-field form-field--full">
          <label htmlFor={`${id}-service`}>Votre besoin</label>
          <select
            aria-invalid={!!errors['service'] || undefined}
            aria-describedby={
              errors['service'] ? `${id}-${'service'}-error` : undefined
            }
            id={`${id}-service`}
            name="service"
            defaultValue={mode === 'demande-demo' ? 'LEGANYX' : selection}
          >
            <option value="">Sélectionnez un domaine d’expertise</option>
            {selection &&
              selection !== 'LEGANYX' &&
              !services.some((service) => service.title === selection) && (
                <option value={selection}>{selection}</option>
              )}
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
            <option value="LEGANYX">Découvrir LEGANYX</option>
            <option value="Autre">Autre besoin</option>
          </select>
          <FieldError
            error={errors['service']}
            id={`${id}-${'service'}-error`}
          />
        </div>
        {mode === 'demande-demo' && (
          <div className="form-field form-field--full">
            <label htmlFor={`${id}-need`}>
              Besoin principal <span>*</span>
            </label>
            <select
              aria-invalid={!!errors['need'] || undefined}
              aria-describedby={
                errors['need'] ? `${id}-${'need'}-error` : undefined
              }
              id={`${id}-need`}
              name="need"
              required
              defaultValue=""
            >
              <option value="">Sélectionnez votre priorité</option>
              <option>Gestion des exigences légales</option>
              <option>Suivi des obligations</option>
              <option>Registres de conformité</option>
              <option>Pilotage de la conformité</option>
            </select>
            <FieldError error={errors['need']} id={`${id}-${'need'}-error`} />
          </div>
        )}
        <div className="form-field">
          <label htmlFor={`${id}-role`}>Fonction</label>
          <input
            aria-invalid={!!errors['role'] || undefined}
            aria-describedby={
              errors['role'] ? `${id}-${'role'}-error` : undefined
            }
            id={`${id}-role`}
            name="role"
            autoComplete="organization-title"
            maxLength={120}
          />
          <FieldError error={errors['role']} id={`${id}-${'role'}-error`} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-city`}>Ville</label>
          <select
            aria-invalid={!!errors['city'] || undefined}
            aria-describedby={
              errors['city'] ? `${id}-${'city'}-error` : undefined
            }
            id={`${id}-city`}
            name="city"
            defaultValue={city}
          >
            <option value="">Sélectionnez une ville</option>
            {locations.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
            <option value="Autre">Autre ville</option>
          </select>
          <FieldError error={errors['city']} id={`${id}-${'city'}-error`} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-sector`}>Secteur d’activité</label>
          <select
            aria-invalid={!!errors['sector'] || undefined}
            aria-describedby={
              errors['sector'] ? `${id}-${'sector'}-error` : undefined
            }
            id={`${id}-sector`}
            name="sector"
            defaultValue={sector}
          >
            <option value="">Sélectionnez un secteur</option>
            {sectors.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
          <FieldError error={errors['sector']} id={`${id}-${'sector'}-error`} />
        </div>
        <div className="form-field">
          <label htmlFor={`${id}-standard`}>Norme concernée</label>
          <select
            aria-invalid={!!errors['standard'] || undefined}
            aria-describedby={
              errors['standard'] ? `${id}-${'standard'}-error` : undefined
            }
            id={`${id}-standard`}
            name="standard"
            defaultValue={standard}
          >
            <option value="">Non précisée</option>
            {standards.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.code}
              </option>
            ))}
          </select>
          <FieldError
            error={errors['standard']}
            id={`${id}-${'standard'}-error`}
          />
        </div>
        <div className="form-field form-field--full">
          <label htmlFor={`${id}-message`}>
            Votre projet <span>*</span>
          </label>
          <textarea
            aria-invalid={!!errors['message'] || undefined}
            aria-describedby={
              errors['message'] ? `${id}-${'message'}-error` : undefined
            }
            id={`${id}-message`}
            name="message"
            required
            minLength={20}
            maxLength={6000}
            rows={5}
            placeholder="Décrivez vos enjeux, votre activité et l’accompagnement souhaité (20 caractères minimum)…"
          />
          <FieldError
            error={errors['message']}
            id={`${id}-${'message'}-error`}
          />
        </div>
      </div>
      <label className="form-consent" htmlFor={`${id}-consent`}>
        <input
          aria-invalid={!!errors['consent'] || undefined}
          aria-describedby={
            errors['consent'] ? `${id}-${'consent'}-error` : undefined
          }
          id={`${id}-consent`}
          name="consent"
          type="checkbox"
          required
        />
        <span>
          J’accepte que mes informations soient utilisées pour répondre à ma
          demande, conformément à la{' '}
          <Link href="/politique-confidentialite">
            politique de confidentialité
          </Link>
          . *
        </span>
      </label>
      <FieldError error={errors['consent']} id={`${id}-${'consent'}-error`} />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="button button--primary form-submit"
      >
        {status === 'sending'
          ? 'Envoi en cours…'
          : mode === 'demande-demo'
            ? 'Envoyer ma demande de démonstration'
            : mode === 'devis'
              ? 'Envoyer ma demande de devis'
              : 'Envoyer mon message'}
        {status === 'sending' ? (
          <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
        ) : (
          <ArrowUpRight size={18} aria-hidden="true" />
        )}
      </button>
      <p className="form-privacy-note">
        Vos informations restent confidentielles. Aucun usage publicitaire.
      </p>
      {message && (
        <p
          ref={feedback}
          tabIndex={-1}
          role={status === 'error' ? 'alert' : 'status'}
          className={`form-status ${status === 'success' ? 'form-status--success' : ''}`}
        >
          {status === 'success' && (
            <CheckCircle2
              size={16}
              className="mr-2 inline"
              aria-hidden="true"
            />
          )}
          {message}
        </p>
      )}
    </form>
  );
}
