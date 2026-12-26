'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  GraduationCap,
  LoaderCircle,
  LockKeyhole,
  MonitorCheck,
  Scale,
  ScanLine,
  ShieldCheck,
} from 'lucide-react';
import { sectors } from '@/content/sectors';
import { useInquirySubmit } from '@/hooks/use-inquiry-submit';
import { useFormValidation } from '@/hooks/use-form-validation';
import { FieldError } from '@/components/forms/field-error';
import {
  getHeroQuestions,
  heroAnswers,
  heroJourneys,
  heroServices,
  heroStandard,
} from './hero-project-journeys';
import styles from './hero-project-form.module.css';

const icons = {
  compass: Compass,
  shield: ShieldCheck,
  graduation: GraduationCap,
  inspection: ScanLine,
  scale: Scale,
  digital: MonitorCheck,
};
const initialDetails = {
  sector: '',
  message: '',
  name: '',
  company: '',
  email: '',
  phone: '',
};

function focusHeading(target: HTMLHeadingElement | null) {
  if (!target) return;
  window.requestAnimationFrame(() => {
    if (!target.isConnected) return;
    target.focus({ preventScroll: true });
  });
}

export function HeroProjectForm() {
  const id = useId();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedId, setSelectedId] = useState('');
  const [detailPage, setDetailPage] = useState(0);
  const [details, setDetails] = useState(initialDetails);
  const [answersByService, setAnswersByService] = useState<
    Record<string, Record<string, string>>
  >({});
  const [messagesByService, setMessagesByService] = useState<
    Record<string, string>
  >({});
  const [consent, setConsent] = useState(false);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const { status, message, prepare, send, clearFeedback } =
    useInquirySubmit('devis');
  const { errors, validate, clearError, clearErrors } = useFormValidation({
    scrollToError: false,
  });
  const heading = useRef<HTMLHeadingElement>(null);
  const previousPanel = useRef('1-0');
  const successHeading = useRef<HTMLHeadingElement>(null);
  const selected = heroServices.find((service) => service.id === selectedId);
  const journey = heroJourneys[selectedId];
  const answers = answersByService[selectedId] ?? {};
  const projectMessage = messagesByService[selectedId] ?? '';
  const questions = journey ? getHeroQuestions(journey, answers) : [];
  const combinedDetails = journey?.questions.length === 1;
  const questionPages = combinedDetails ? 0 : Math.ceil(questions.length / 2);
  const contextPage = detailPage >= questionPages;
  const visibleQuestions = combinedDetails
    ? questions
    : questions.slice(detailPage * 2, detailPage * 2 + 2);

  useEffect(() => {
    const panel = `${step}-${detailPage}`;
    if (previousPanel.current !== panel) {
      focusHeading(heading.current);
      previousPanel.current = panel;
    }
  }, [step, detailPage]);
  useEffect(() => {
    if (status === 'success') focusHeading(successHeading.current);
  }, [status]);

  function update(field: keyof typeof initialDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
  }
  function answer(questionId: string, value: string) {
    setAnswersByService((current) => {
      const next = { ...current[selectedId], [questionId]: value };
      for (const question of journey?.questions ?? []) {
        if (
          question.when?.question === questionId &&
          question.when.value !== value
        )
          delete next[question.id];
      }
      return { ...current, [selectedId]: next };
    });
  }
  function goTo(next: 1 | 2 | 3) {
    if (next > 1) prepare();
    clearErrors();
    setDirection(next < step ? 'back' : 'forward');
    clearFeedback();
    setStep(next);
  }
  function restart() {
    setSelectedId('');
    setDetailPage(0);
    setAnswersByService({});
    setMessagesByService({});
    setDetails(initialDetails);
    setConsent(false);
    goTo(1);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    if (!(await validate(event.currentTarget))) return;
    if (step === 2) {
      if (!contextPage) {
        clearErrors();
        setDetailPage((current) => current + 1);
        return;
      }
      goTo(3);
      return;
    }
    if (step !== 3 || !selected) return;
    const data = new FormData();
    for (const [key, value] of Object.entries(details)) data.set(key, value);
    data.set('message', projectMessage);
    data.set('service', selected.value);
    data.set(
      'subservice',
      answers.prestation ??
        answers.theme ??
        answers.domaine ??
        answers.besoin ??
        answers.usage ??
        '',
    );
    data.set('standard', heroStandard(selectedId, answers));
    data.set('source', '/');
    data.set('page', '/');
    data.set(
      'requestType',
      selectedId === 'inspection-controle-reglementaire'
        ? 'information-inspection'
        : 'devis',
    );
    if (consent) data.set('consent', 'on');
    if (await send(data, heroAnswers(selectedId, answers))) {
      setDetails(initialDetails);
      setMessagesByService({});
      setAnswersByService({});
      setConsent(false);
    }
  }

  return (
    <section
      id="demande-express"
      className={styles.card}
      aria-labelledby={`${id}-title`}
    >
      <header className={styles.header}>
        <p className={styles.eyebrow}>VOTRE BESOIN, NOTRE EXPERTISE</p>
        <h2 id={`${id}-title`}>
          Parlons de vos <span>besoins.</span>
        </h2>
        <p className={styles.headerDescription}>
          Des solutions adaptées aux besoins de votre entreprise.
        </p>
      </header>
      {status === 'success' ? (
        <div className={styles.success}>
          <span className={styles.successIcon}>
            <CheckCircle2 size={44} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <h3 ref={successHeading} tabIndex={-1}>
            Votre demande est transmise.
          </h3>
          <p role="status">{message}</p>
          <button type="button" className={styles.primary} onClick={restart}>
            Exprimer un autre besoin
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          <ol
            className={styles.steps}
            aria-label="Étapes de la demande de devis"
          >
            {['Votre besoin', 'Précisions', 'Vos coordonnées'].map(
              (label, index) => (
                <li
                  key={index}
                  aria-current={step === index + 1 ? 'step' : undefined}
                  className={step >= index + 1 ? styles.activeStep : ''}
                >
                  <span className={styles.stepNumber} aria-hidden="true">
                    {step > index + 1 ? <Check size={18} /> : index + 1}
                  </span>
                  <span className={styles.stepLabel}>{label}</span>
                </li>
              ),
            )}
          </ol>
          <form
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
            aria-label="Devis express dans la Hero"
            onFocus={prepare}
            onSubmit={submit}
            className={styles.form}
            aria-busy={status === 'sending'}
          >
            <div
              key={`${step}-${selectedId}-${detailPage}`}
              className={`${styles.stage} ${step === 2 ? styles.detailsStage : step === 3 ? styles.contactStage : ''}`}
              data-direction={direction}
            >
              <div className={styles.questionHeader}>
                {step === 2 && (
                  <p className={styles.stepCounter}>
                    Précisions
                    {!combinedDetails &&
                      ` · ${detailPage + 1} / ${questionPages + 1}`}
                  </p>
                )}
                <h3 ref={heading} tabIndex={-1} className={styles.question}>
                  {step === 1
                    ? 'Quel service recherchez-vous ?'
                    : step === 2
                      ? contextPage && !combinedDetails
                        ? 'Votre contexte et vos objectifs'
                        : journey?.heading
                      : 'Comment vous recontacter ?'}
                </h3>
                <p className={styles.introduction}>
                  {step === 1
                    ? 'Choisissez un service. Les questions suivantes s’adaptent à vos besoins.'
                    : step === 2
                      ? contextPage && !combinedDetails
                        ? 'Quelques précisions pour préparer une réponse adaptée.'
                        : journey?.introduction
                      : 'Ces coordonnées nous permettront d’étudier vos besoins et de vous répondre.'}
                </p>
              </div>
              {step === 1 && (
                <div className={styles.choices}>
                  {heroServices.map((service) => {
                    const Icon = icons[service.icon];
                    const serviceJourney = heroJourneys[service.id];
                    return (
                      <button
                        key={service.id}
                        type="button"
                        className={styles.choice}
                        aria-labelledby={`${id}-${service.id}-label`}
                        aria-describedby={`${id}-${service.id}-summary`}
                        aria-pressed={selectedId === service.id}
                        onClick={() => {
                          setSelectedId(service.id);
                          setDetailPage(0);
                          goTo(2);
                        }}
                      >
                        <span className={styles.choiceTop}>
                          <span className={styles.choiceIcon}>
                            <Icon
                              size={30}
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          </span>
                          <ArrowRight
                            size={17}
                            className={styles.choiceArrow}
                            aria-hidden="true"
                          />
                        </span>
                        <span
                          id={`${id}-${service.id}-label`}
                          className={styles.choiceTitle}
                        >
                          {service.label}
                        </span>
                        <span
                          id={`${id}-${service.id}-summary`}
                          className={styles.choiceDescription}
                        >
                          {serviceJourney?.summary}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
              {step === 2 && journey && (
                <div
                  className={`${styles.fields} ${combinedDetails ? styles.combinedFields : ''}`}
                >
                  {(!contextPage || combinedDetails) &&
                    visibleQuestions.map((question) => (
                      <div key={question.id} className={styles.field}>
                        <label htmlFor={`${id}-${question.id}`}>
                          {question.label}
                          {question.required && <span> *</span>}
                        </label>
                        {question.kind === 'select' ? (
                          <select
                            aria-invalid={!!errors[question.id] || undefined}
                            aria-describedby={
                              errors[question.id]
                                ? `${id}-${question.id}-error`
                                : undefined
                            }
                            id={`${id}-${question.id}`}
                            name={question.id}
                            value={answers[question.id] ?? ''}
                            required={question.required}
                            onChange={(event) =>
                              answer(question.id, event.target.value)
                            }
                          >
                            <option value="">
                              {question.placeholder ??
                                'Sélectionnez une option'}
                            </option>
                            {question.options?.map((option) => (
                              <option value={option} key={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            aria-invalid={!!errors[question.id] || undefined}
                            aria-describedby={
                              errors[question.id]
                                ? `${id}-${question.id}-error`
                                : undefined
                            }
                            id={`${id}-${question.id}`}
                            name={question.id}
                            type={
                              question.kind === 'number' ? 'number' : 'text'
                            }
                            min={question.kind === 'number' ? 1 : undefined}
                            max={question.kind === 'number' ? 10000 : undefined}
                            maxLength={200}
                            value={answers[question.id] ?? ''}
                            required={question.required}
                            placeholder={question.placeholder}
                            onChange={(event) =>
                              answer(question.id, event.target.value)
                            }
                          />
                        )}
                        <FieldError
                          error={errors[question.id]}
                          id={`${id}-${question.id}-error`}
                        />
                      </div>
                    ))}
                  {contextPage && (
                    <>
                      <div className={styles.field}>
                        <label htmlFor={`${id}-sector`}>
                          Votre secteur d’activité <span>*</span>
                        </label>
                        <select
                          aria-invalid={!!errors['sector'] || undefined}
                          aria-describedby={
                            errors['sector']
                              ? `${id}-${'sector'}-error`
                              : undefined
                          }
                          id={`${id}-sector`}
                          name="sector"
                          value={details.sector}
                          required
                          onChange={(event) =>
                            update('sector', event.target.value)
                          }
                        >
                          <option value="">Sélectionnez votre secteur</option>
                          {sectors.map((sector) => (
                            <option value={sector.title} key={sector.slug}>
                              {sector.title}
                            </option>
                          ))}
                          <option value="Autre secteur">Autre secteur</option>
                        </select>
                        <FieldError
                          error={errors['sector']}
                          id={`${id}-${'sector'}-error`}
                        />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor={`${id}-message`}>
                          {journey.messageLabel} <span>*</span>
                        </label>
                        <textarea
                          aria-invalid={!!errors['message'] || undefined}
                          id={`${id}-message`}
                          name="message"
                          value={projectMessage}
                          required
                          minLength={20}
                          maxLength={4500}
                          rows={3}
                          onChange={(event) =>
                            setMessagesByService((current) => ({
                              ...current,
                              [selectedId]: event.target.value,
                            }))
                          }
                          placeholder={journey.messagePlaceholder}
                          aria-describedby={`${id}-message-help${errors.message ? ` ${id}-message-error` : ''}`}
                        />
                        <FieldError
                          error={errors['message']}
                          id={`${id}-${'message'}-error`}
                        />
                        <span id={`${id}-message-help`} className={styles.help}>
                          20 caractères minimum. Les champs marqués * sont
                          obligatoires.
                        </span>
                      </div>
                    </>
                  )}
                </div>
              )}
              {step === 3 && (
                <>
                  <div className={styles.contactFields}>
                    <div className={styles.field}>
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
                        value={details.name}
                        required
                        minLength={2}
                        maxLength={120}
                        autoComplete="name"
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="Votre nom complet"
                      />
                      <FieldError
                        error={errors['name']}
                        id={`${id}-${'name'}-error`}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor={`${id}-company`}>
                        Entreprise <span>*</span>
                      </label>
                      <input
                        aria-invalid={!!errors['company'] || undefined}
                        aria-describedby={
                          errors['company']
                            ? `${id}-${'company'}-error`
                            : undefined
                        }
                        id={`${id}-company`}
                        name="company"
                        value={details.company}
                        required
                        minLength={2}
                        maxLength={160}
                        autoComplete="organization"
                        onChange={(event) =>
                          update('company', event.target.value)
                        }
                        placeholder="Nom de votre entreprise"
                      />
                      <FieldError
                        error={errors['company']}
                        id={`${id}-${'company'}-error`}
                      />
                    </div>
                    <div className={styles.field}>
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
                        value={details.email}
                        required
                        maxLength={254}
                        autoComplete="email"
                        onChange={(event) =>
                          update('email', event.target.value)
                        }
                        placeholder="vous@entreprise.ma"
                      />
                      <FieldError
                        error={errors['email']}
                        id={`${id}-${'email'}-error`}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor={`${id}-phone`}>Téléphone</label>
                      <input
                        aria-invalid={!!errors['phone'] || undefined}
                        aria-describedby={
                          errors['phone'] ? `${id}-${'phone'}-error` : undefined
                        }
                        id={`${id}-phone`}
                        name="phone"
                        type="tel"
                        value={details.phone}
                        maxLength={30}
                        autoComplete="tel"
                        onChange={(event) =>
                          update('phone', event.target.value)
                        }
                        placeholder="+212 6…"
                      />
                      <FieldError
                        error={errors['phone']}
                        id={`${id}-${'phone'}-error`}
                      />
                    </div>
                  </div>
                  <label className={styles.consent} htmlFor={`${id}-consent`}>
                    <input
                      aria-invalid={!!errors['consent'] || undefined}
                      aria-describedby={
                        errors['consent']
                          ? `${id}-${'consent'}-error`
                          : undefined
                      }
                      id={`${id}-consent`}
                      name="consent"
                      type="checkbox"
                      checked={consent}
                      required
                      onChange={(event) => setConsent(event.target.checked)}
                    />
                    <span>
                      J’accepte l’utilisation de mes informations pour répondre
                      à ma demande.{' '}
                      <Link href="/politique-confidentialite">
                        Politique de confidentialité
                      </Link>
                      . *
                    </span>
                  </label>
                  <FieldError
                    error={errors['consent']}
                    id={`${id}-${'consent'}-error`}
                  />
                </>
              )}
              {message && (
                <p role="alert" className={styles.error}>
                  {message}
                </p>
              )}
            </div>
            {step > 1 && (
              <div className={styles.actions}>
                <button
                  type="button"
                  className={styles.back}
                  disabled={status === 'sending'}
                  onClick={() => {
                    if (step === 2 && detailPage > 0) {
                      clearErrors();
                      setDetailPage((current) => current - 1);
                    } else goTo(step === 3 ? 2 : 1);
                  }}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                  Retour
                </button>
                <button
                  type="submit"
                  className={styles.primary}
                  disabled={status === 'sending'}
                >
                  {status === 'sending'
                    ? 'Envoi en cours…'
                    : step === 2
                      ? 'Continuer'
                      : 'Envoyer ma demande'}
                  {status === 'sending' ? (
                    <LoaderCircle
                      size={20}
                      className={styles.spinner}
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowRight size={20} aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </form>
          <p className={styles.privacy}>
            <LockKeyhole size={15} aria-hidden="true" />
            <span>Vos informations restent confidentielles.</span>
          </p>
        </>
      )}
    </section>
  );
}
