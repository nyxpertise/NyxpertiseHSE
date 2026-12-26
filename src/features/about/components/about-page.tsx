import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import showcase from '@/components/shared/showcase.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { company, companyStatistics } from '@/content/company';
import styles from './about-page.module.css';

const PORTRAIT = '/images/team/mohammed-hassani.webp';
const dimensions = [
  {
    title: 'Technique',
    text: 'Comprendre les installations, les équipements et les risques opérationnels pour proposer des actions ancrées dans votre activité.',
  },
  {
    title: 'Humaine',
    text: 'Développer les compétences, sensibiliser les équipes et faire de leur implication une force pour votre projet.',
  },
  {
    title: 'Organisationnelle',
    text: 'Structurer les processus, le management des risques et l’amélioration continue pour faire vivre la démarche.',
  },
];
const fields = [
  { label: 'Expertise industrielle', href: '/secteurs/industrie-metallurgie' },
  { label: 'Activités portuaires', href: '/secteurs/activites-portuaires' },
  {
    label: 'Laboratoires & métrologie',
    href: '/services/expertise-laboratoires',
  },
  { label: 'Excellence organisationnelle', href: '/services/lean-management' },
  {
    label: 'Conformité des produits',
    href: '/services/certification-produits',
  },
  { label: 'Organismes techniques', href: '/secteurs/organismes-techniques' },
  { label: 'Institutions publiques', href: '/secteurs/institutions-publiques' },
];
const more = [
  {
    title: 'Notre équipe',
    text: 'Votre interlocuteur et sa manière de travailler.',
    href: '/notre-equipe',
  },
  {
    title: 'Nos partenaires',
    text: 'LL-C Certification et WORLDLEX à nos côtés.',
    href: '/nos-partenaires',
  },
  {
    title: 'Nos secteurs',
    text: 'Les métiers que nous accompagnons au Maroc.',
    href: '/secteurs',
  },
];

export function AboutPage() {
  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), 'public', PORTRAIT),
  );
  return (
    <>
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Breadcrumbs items={[{ label: 'Le cabinet' }]} />
            <p className={styles.eyebrow}>Le cabinet</p>
            <h1>L’expertise qui prend tout son sens sur le terrain.</h1>
            <p>
              Un partenaire global pour la conformité, la maîtrise des risques
              et l’amélioration de la performance des organisations.
            </p>
            <ButtonLink href="/contact">Rencontrons-nous</ButtonLink>
          </div>
          <div className={styles.collage}>
            <div className={styles.photoMain}>
              <Image
                src="/images/photos/cabinet-terrain-v2.webp"
                alt="Deux professionnels casqués échangent dans un atelier — image d’illustration"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 900px) 80vw, 520px"
              />
            </div>
            <div className={styles.photoSmall}>
              <Image
                src="/images/photos/cabinet-reunion-v2.webp"
                alt=""
                fill
                sizes="(max-width: 900px) 40vw, 240px"
              />
            </div>
            <p className={styles.motto}>
              Comprendre.
              <br />
              Structurer. Agir.
              <span>L’engagement NYXPERTISE HSE</span>
            </p>
          </div>
        </div>
      </section>

      <section
        className={`container ${styles.story}`}
        aria-labelledby="story-title"
      >
        <p className={styles.eyebrow}>Qui sommes-nous ?</p>
        <h2 id="story-title">
          NYXPERTISE HSE est un cabinet de <mark>conseil</mark>,
          d’accompagnement, d’<mark>audit</mark>, de <mark>formation</mark> et
          de solutions de <mark>conformité réglementaire</mark> au Maroc.
        </h2>
        <div className={styles.columns}>
          <p>
            Nous intervenons auprès des entreprises industrielles,
            agroalimentaires, commerciales et de services. Notre ambition : vous
            accompagner depuis le diagnostic initial jusqu’à la mise en
            conformité, la préparation à la certification et le suivi de vos
            performances.
          </p>
          <p>
            Notre différence se construit dans la compréhension de vos
            activités. Nous relions les exigences normatives à vos contraintes
            opérationnelles et à la réalité de vos équipes.
          </p>
        </div>
      </section>

      {companyStatistics.enabled && (
        <section className="container" aria-label="Le cabinet en chiffres">
          <dl className={styles.figures}>
            {companyStatistics.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>{companyStatistics.attribution}.</p>
        </section>
      )}

      <section
        className={`container ${styles.dimensions}`}
        aria-labelledby="dimensions-title"
      >
        <div className={styles.dimensionsHead}>
          <p className={styles.eyebrow}>Notre vision de la performance</p>
          <h2 id="dimensions-title">
            Trois dimensions.
            <br />
            Une seule démarche.
          </h2>
          <p>
            Une organisation progresse lorsque ses enjeux techniques, humains et
            organisationnels sont traités ensemble.
          </p>
        </div>
        <ol>
          {dimensions.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.fields} aria-labelledby="fields-title">
        <div className="container">
          <h2 id="fields-title">
            Une approche qui associe plusieurs expertises.
          </h2>
          <ul>
            {fields.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  {item.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`container ${styles.contact}`}
        aria-labelledby="contact-title"
      >
        {hasPortrait && (
          <div className={styles.portrait}>
            <Image
              src={PORTRAIT}
              alt="Mohammed Hassani, directeur et auditeur de NYXPERTISE HSE"
              fill
              sizes="(max-width: 900px) 70vw, 360px"
            />
          </div>
        )}
        <div>
          <p className={styles.eyebrow}>Un interlocuteur pour votre projet</p>
          <h2 id="contact-title">Échanger avec un professionnel de l’audit.</h2>
          <p>
            Mohammed Hassani, {company.role.toLowerCase()}, est votre contact
            pour comprendre vos besoins et préparer une démarche adaptée à votre
            entreprise.
          </p>
          <p>
            Qualité, environnement, santé-sécurité, formation ou veille
            réglementaire : le premier échange permet de situer votre projet et
            d’identifier les expertises à mobiliser.
          </p>
          <ul className={styles.channels}>
            <li>
              <a href={`mailto:${company.email}`}>
                <Mail size={18} aria-hidden="true" />
                {company.email}
              </a>
            </li>
            <li>
              <a href={`tel:${company.phoneHref}`}>
                <Phone size={18} aria-hidden="true" />
                {company.phone}
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section
        className={`container ${styles.more}`}
        aria-labelledby="more-title"
      >
        <h2 id="more-title">Mieux connaître NYXPERTISE HSE</h2>
        <ul>
          {more.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
                <ArrowRight size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={`${showcase.band} ${showcase.soft}`}
        aria-labelledby="goals-title"
      >
        <div className={`container ${showcase.bandGrid}`}>
          <div>
            <h2 id="goals-title">Parlons de vos objectifs</h2>
            <p>
              Décrivez votre projet : nous préparons avec vous une démarche
              adaptée à votre entreprise.
            </p>
          </div>
          <ButtonLink href="/demande-devis">Demander un devis</ButtonLink>
        </div>
      </section>
    </>
  );
}
