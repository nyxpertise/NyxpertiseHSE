import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Compass,
  ShieldCheck,
  Users,
  MapPin,
  Plus,
} from 'lucide-react';
import { HeroProjectForm } from './hero-project-form';
import heroStyles from './hero-layout.module.css';
import { ButtonLink } from '@/components/ui/button-link';
import { SectionHeading } from '@/components/shared/section-heading';
import { ServiceCard } from '@/components/shared/service-card';
import { ArticleCard } from '@/components/shared/article-card';
import type { ReactNode } from 'react';
import { services } from '@/content/services';
import { articles } from '@/content/articles';
import { companyStatistics } from '@/content/company';
import { PartnersStrip } from './partners-strip';
import { ClientsMarquee } from './clients-marquee';
import { CertificationOrbit } from './certification-orbit';
import { ClientReviews } from './client-reviews';
import statisticsStyles from './company-statistics.module.css';
import paletteStyles from './home-palette.module.css';
import serviceInteractions from './service-interactions.module.css';
export function HomePageContent({
  solutionPreview,
}: {
  solutionPreview: ReactNode;
}) {
  return (
    <div className={paletteStyles.home}>
      <section className="home-hero">
        <Image
          src="/images/photos/port-tanger-med.webp"
          alt="Porte-conteneurs et portiques au port Tanger Med — photographie d’illustration"
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="home-hero-image"
        />
        <div className="home-hero-overlay" />
        <div className="hero-slash hero-slash--one" aria-hidden="true" />
        <div className="hero-slash hero-slash--two" aria-hidden="true" />
        <div className={`hero-container container ${heroStyles.layout}`}>
          <div className="hero-content">
            <p className="eyebrow">
              <span />
              Cabinet de conseil QHSE au Maroc
            </p>
            <h1>
              Conseil, audit et formation QHSE.
              <br />
              <span>Prêts pour vos certifications ISO.</span>
            </h1>
            <p className="hero-description">
              NYXPERTISE HSE accompagne les entreprises pour structurer leur
              système de management, préparer leurs certifications ISO, conduire
              leurs audits, former leurs équipes et suivre leur conformité
              réglementaire.
            </p>
            {companyStatistics.enabled && (
              <ul
                className={statisticsStyles.grid}
                aria-label="NYXPERTISE HSE en chiffres"
              >
                {companyStatistics.items.map((item) => (
                  <li key={item.label}>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="hero-buttons">
              <ButtonLink href="#demande-express">
                Parlons de vos besoins
              </ButtonLink>
              <Link href="/services" className="hero-secondary">
                Découvrir nos expertises
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
            <div className="hero-local">
              <MapPin size={15} aria-hidden="true" />
              Un partenaire de proximité. Partout au Maroc.
            </div>
          </div>
          <div className={heroStyles.aside}>
            <HeroProjectForm />
          </div>
          <div className="hero-bottom">
            <span>L’EXPERTISE QUI PREND TOUT SON SENS SUR LE TERRAIN.</span>
            <a
              href="#expertises"
              aria-label="Découvrir nos expertises plus bas"
            >
              Explorer
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <ClientsMarquee />
      <section className="section" id="expertises">
        <div className="container">
          <SectionHeading
            eyebrow="Nos domaines d’expertise"
            title={
              <>
                Une vision globale.
                <br />
                Des expertises complémentaires.
              </>
            }
          >
            <ButtonLink href="/services" variant="outline">
              Toutes nos expertises
            </ButtonLink>
          </SectionHeading>
          <div className={`services-grid ${serviceInteractions.grid}`}>
            {services
              .filter((service) => service.number !== '05')
              .map((service) => (
                <ServiceCard key={service.slug} service={service} reveal />
              ))}
          </div>
        </div>
      </section>
      <section className="section about-section">
        <div className="about-grid container">
          <div className="about-visual">
            <div className="about-image">
              <Image
                src="/images/photos/terrain-echange-v2.webp"
                alt="Deux professionnels casqués examinent un plan sur un chantier — image d’illustration"
                fill
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="about-visual-line" aria-hidden="true" />
            <div className="about-image-note">
              <span className="small-cross">✳</span>
              <div>
                <strong>
                  Penser global.
                  <br />
                  Agir sur le terrain.
                </strong>
                <span>L’APPROCHE NYXPERTISE HSE</span>
              </div>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">
              <span />
              Le cabinet NYXPERTISE HSE
            </p>
            <h2>
              L’exigence des normes.
              <br />
              <span>La réalité du terrain.</span>
            </h2>
            <div className="approach-points">
              {[
                {
                  icon: Compass,
                  title: 'Une expertise multisectorielle de terrain',
                  text: 'Une connaissance des environnements industriels et portuaires, reliée aux contraintes de vos activités.',
                },
                {
                  icon: Users,
                  title: 'Vos équipes au cœur de la démarche',
                  text: 'Un accompagnement adapté aux TPE, PME et grandes entreprises, avec des compétences renforcées et une implication durable.',
                },
                {
                  icon: ShieldCheck,
                  title: 'De la méthode, jusqu’à l’action',
                  text: 'La maîtrise des référentiels internationaux au service d’une approche opérationnelle orientée résultats.',
                },
                {
                  icon: Compass,
                  title: 'Une expérience au Maroc et en Afrique',
                  text: 'Des interventions pensées selon les contextes locaux, les sites et les réalités de l’organisation.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Des partenariats internationaux',
                  text: 'Des rôles distincts avec LL-C Certification et WORLDLEX pour relier accompagnement, évaluation et solutions de conformité.',
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <span>
                    <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <ButtonLink href="/a-propos" variant="outline">
              Découvrir notre approche
            </ButtonLink>
          </div>
        </div>
      </section>
      <CertificationOrbit />
      <section className="section sectors-section">
        <div className="container">
          <SectionHeading
            eyebrow="Nos secteurs d’intervention"
            title={
              <>
                Chaque secteur a ses défis.
                <br />
                Nous parlons votre métier.
              </>
            }
          >
            <ButtonLink href="/secteurs" variant="outline">
              Tous nos secteurs
            </ButtonLink>
          </SectionHeading>
          <div className="sector-home-grid">
            {[
              {
                title: 'Industrie & métallurgie',
                slug: 'industrie-metallurgie',
                image: '/images/sectors/industrie-metallurgie-v2.webp',
                label: 'Maîtriser les risques. Fiabiliser les processus.',
              },
              {
                title: 'BTP & construction',
                slug: 'btp-construction',
                image: '/images/photos/chantier-pont-settat.webp',
                label: 'Bâtir la sécurité, à chaque étape.',
              },
              {
                title: 'Services & activités tertiaires',
                slug: 'services-tertiaire',
                image: '/images/photos/casablanca-finance-city.webp',
                label: 'Structurer la qualité. Renforcer la confiance.',
              },
            ].map((sector, index) => (
              <Link
                href={`/secteurs/${sector.slug}`}
                className="sector-tile"
                key={sector.slug}
              >
                <Image
                  src={sector.image}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                />
                <div className="sector-tile-shade" />
                <span className="sector-index">0{index + 1}</span>
                <div className="sector-tile-text">
                  <h3>{sector.title}</h3>
                  <p>{sector.label}</p>
                </div>
                <span className="sector-tile-arrow">
                  <ArrowUpRight size={21} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section legalnyx-section">
        <div className="legalnyx-grid container">
          <div className="legalnyx-copy">
            <p className="eyebrow">
              <span />
              La conformité, plus simplement
            </p>
            <p className="product-wordmark">
              LEGA<span>NYX</span>
            </p>
            <h2>
              La clarté dont votre
              <br />
              conformité a besoin.
            </h2>
            <ul className="check-list">
              <li>
                <Check size={16} aria-hidden="true" />
                Vos exigences réunies au même endroit
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                Un suivi structuré de votre conformité
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                Des plans d’action plus lisibles
              </li>
            </ul>
            <ButtonLink href="/solutions/leganyx">Découvrir LEGANYX</ButtonLink>
          </div>
          {solutionPreview}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Regards & ressources"
            title={
              <>
                Des repères pour
                <br />
                éclairer vos décisions.
              </>
            }
          >
            <ButtonLink href="/ressources" variant="outline">
              Toutes les ressources
            </ButtonLink>
          </SectionHeading>
          <div className="articles-grid">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
      <PartnersStrip />
      <ClientReviews />
      <section className="section faq-section">
        <div className="faq-grid container">
          <div>
            <p className="eyebrow">
              <span />
              Vos questions, nos repères
            </p>
            <h2>
              Avançons avec
              <br />
              les idées claires.
            </h2>
            <Link href="/contact" className="text-link">
              Échanger avec nous
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-list">
            {[
              {
                q: 'À quelles entreprises vous adressez-vous ?',
                a: 'Nous accompagnons les entreprises industrielles, agroalimentaires, commerciales et de services au Maroc. La démarche est adaptée à votre taille, à votre secteur et au niveau de maturité de votre organisation.',
              },
              {
                q: 'Quelle différence entre accompagnement et certification ?',
                a: 'NYXPERTISE HSE intervient dans le conseil, la préparation et l’audit interne. La certification est évaluée et décidée par LL-C Certification, organisme distinct du cabinet.',
              },
              {
                q: 'Proposez-vous des formations sur mesure ?',
                a: 'Oui. Les formations peuvent être proposées en intra-entreprise, en interentreprises ou sous forme de programmes adaptés aux besoins spécifiques de vos équipes.',
              },
              {
                q: 'Intervenez-vous en dehors de Casablanca ?',
                a: 'Notre cabinet est basé à Casablanca et accompagne les entreprises au Maroc. Les modalités d’intervention sont définies selon votre localisation, vos activités et le périmètre de la mission.',
              },
            ].map(({ q, a }) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={18} aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
