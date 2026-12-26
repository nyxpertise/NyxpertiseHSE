import Link from 'next/link';
import {
  ChartColumn,
  ClipboardCheck,
  FileText,
  HardHat,
  LayoutDashboard,
  Scale,
  ScrollText,
  SquareCheckBig,
  TriangleAlert,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { FaqList } from '@/components/shared/faq-list';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { env } from '@/config/env';
import { LeganyxMark } from './leganyx-logo';
import styles from './legalnyx-page.module.css';

const DEMO = '/solutions/leganyx/demande-demo';
/** The blocks of the dashboard. */
const blocks = [
  {
    title: 'Conformité globale',
    text: 'Le taux de conformité de l’organisation et son évolution par rapport au mois précédent.',
  },
  {
    title: 'Non-conformités',
    text: 'Le nombre de non-conformités ouvertes, avec la tendance sur un mois.',
  },
  {
    title: 'Actions CAPA',
    text: 'Les actions correctives et préventives en cours, pour suivre leur avancement.',
  },
  {
    title: 'Veille légale',
    text: 'Les nouveaux textes signalés, à rapprocher de vos activités.',
  },
  {
    title: 'Performance projets',
    text: 'La valeur acquise, comparée au planifié et au coût réel.',
  },
  {
    title: 'Tâches prioritaires',
    text: 'Le calendrier des échéances et les tâches à traiter en premier.',
  },
];
/** The menu of the application, as its users see it. */
const modules = [
  {
    title: 'Pilotage',
    items: [
      { label: 'Tableau de bord', icon: LayoutDashboard },
      { label: 'Indicateurs & KPI', icon: ChartColumn },
      { label: 'Plan d’actions', icon: SquareCheckBig },
    ],
  },
  {
    title: 'Conformité & légal',
    items: [
      { label: 'Évaluation légale', icon: Scale },
      { label: 'Veille réglementaire', icon: ScrollText },
      { label: 'Gestion documentaire', icon: FileText },
    ],
  },
  {
    title: 'Opérationnel',
    items: [
      { label: 'Audits & contrôles', icon: ClipboardCheck },
      { label: 'Non-conformités', icon: TriangleAlert },
      { label: 'Inspections terrain', icon: HardHat },
    ],
  },
];

export function LegalnyxPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs
              items={[
                { label: 'Solutions', href: '/solutions' },
                { label: 'LEGANYX' },
              ]}
            />
            <h1>Votre conformité, dans une vision d’ensemble.</h1>
            <p>
              LEGANYX est un espace dédié pour organiser les exigences, suivre
              les obligations et donner de la lisibilité à vos plans d’action.
            </p>
            <div className={styles.actions}>
              <ButtonLink href={DEMO}>Demander une démonstration</ButtonLink>
              {env.LEGALNYX_URL && (
                <a
                  href={env.LEGALNYX_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Accéder à l’application
                </a>
              )}
            </div>
          </div>
          <div className={styles.scene} role="img" aria-label="LEGANYX">
            <LeganyxMark />
            <span aria-hidden="true">LEGANYX</span>
          </div>
        </div>
      </section>

      <section
        className={`container ${styles.section}`}
        aria-labelledby="tour-title"
      >
        <div className={styles.head}>
          <h2 id="tour-title">Centraliser. Comprendre. Piloter.</h2>
          <p>Le tableau de bord de l’application web réunit six blocs.</p>
        </div>
        <dl className={styles.blocks}>
          {blocks.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.modules} aria-labelledby="modules-title">
        <div className="container">
          <div className={styles.head}>
            <h2 id="modules-title">Un menu organisé comme votre travail</h2>
            <p>
              Organiser les exigences identifiées, suivre les obligations et la
              mise à jour des registres, relier les évaluations aux
              actions&nbsp;: ces usages sont à examiner en démonstration.
            </p>
          </div>
          <div className={styles.groups}>
            {modules.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map(({ label, icon: Icon }) => (
                    <li key={label}>
                      <Icon size={22} aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.section} ${styles.scope}`}>
        <div>
          <h2>Un périmètre à confirmer avec votre organisation</h2>
          <p>
            Responsables HSE, conformité et responsables de sites : la
            présentation sert à examiner vos registres actuels, les
            responsabilités de suivi et les informations à centraliser. Les
            usages présentés ne constituent pas une liste de fonctionnalités
            contractuelles disponibles.
          </p>
          <p>
            LEGANYX est une application indépendante du site vitrine NYXPERTISE
            HSE.
          </p>
          <Link href="/services/veille-reglementaire-conformite/evaluation-conformite">
            Évaluer la conformité avec le cabinet
          </Link>
        </div>
        <div>
          <h2>Questions sur LEGANYX</h2>
          <FaqList
            items={[
              {
                question: 'La démonstration crée-t-elle un compte ?',
                answer:
                  'Non. Le formulaire transmet une demande de contact pour organiser une présentation. Aucun compte ni abonnement n’est créé par ce site.',
              },
              {
                question:
                  'Les fonctionnalités présentées sont-elles toutes disponibles ?',
                answer:
                  'Les usages illustrent la finalité de la solution. Le périmètre opérationnel, les conditions d’accès et les éventuelles intégrations sont à confirmer pendant la présentation.',
              },
            ]}
          />
        </div>
      </section>

      <section className={showcase.band} aria-labelledby="demo-title">
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="demo-title">Du besoin à la présentation</h2>
            <p>
              Décrivez vos activités, identifiez vos priorités puis échangez sur
              les fonctionnalités réellement disponibles et les modalités
              d’accès.
            </p>
          </div>
          <ButtonLink href={DEMO} variant="light">
            Demander une démonstration
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
