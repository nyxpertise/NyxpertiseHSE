import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { FaqList } from '@/components/shared/faq-list';
import { ButtonLink } from '@/components/ui/button-link';
import {
  mainStandards,
  sectorRecommendations,
  sectorRisks,
  sectorStandards,
} from '@/content/sector-links';
import { sectors } from '@/content/sectors';
import { services } from '@/content/services';
import { standardImages } from '@/content/standard-images';
import { standards, standardServicePath } from '@/content/standards';
import styles from './sector-detail.module.css';

const defaultLinks = [
  {
    label: 'Construire une formation sur mesure',
    href: '/services/formation-professionnelle/sur-mesure',
  },
  {
    label: 'Évaluer vos fournisseurs',
    href: '/services/audit-certification/audit-fournisseur',
  },
  {
    label: 'Découvrir le suivi digital LEGANYX',
    href: '/solutions/leganyx',
  },
];

/** Lower-cases the first letter, but leaves acronyms such as BTP or ISO. */
const inSentence = (text: string) =>
  /^\p{Lu}{2}/u.test(text) ? text : text[0]!.toLowerCase() + text.slice(1);

const findStandards = (slugs: string[]) =>
  slugs.flatMap((slug) => standards.find((item) => item.slug === slug) ?? []);

export function SectorDetail({ sector }: { sector: (typeof sectors)[number] }) {
  const recommendations = sectorRecommendations[sector.slug];
  const links = recommendations?.links ?? defaultLinks;
  const expertises = services.filter(
    (service) =>
      recommendations?.services.includes(service.slug) ??
      (Number(service.number) <= 5 && service.number !== '04'),
  );
  const closest = mainStandards[sector.slug] ?? [];
  const otherStandards = sectorStandards[sector.slug]!.filter(
    (slug) => !closest.includes(slug),
  );
  const position = sectors.indexOf(sector);
  const neighbours = [1, 2, 3].map(
    (step) => sectors[(position + step) % sectors.length]!,
  );
  return (
    <>
      <section className={styles.hero}>
        <Image
          src={sector.image}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          style={{ objectPosition: sector.focus }}
        />
        <div className={`container ${styles.heroText}`}>
          <Breadcrumbs
            items={[
              { label: 'Secteurs', href: '/secteurs' },
              { label: sector.title },
            ]}
          />
          <div>
            <h1>{sector.title}</h1>
            <p>{sector.description}</p>
            <ButtonLink href="#projet" variant="light">
              Échanger sur vos enjeux
            </ButtonLink>
          </div>
        </div>
      </section>
      <section
        className={`container ${styles.needs}`}
        aria-labelledby="needs-title"
      >
        <div>
          <h2 id="needs-title">Vos réalités, nos priorités</h2>
          <ul>
            {sector.needs.map((need) => (
              <li key={need}>{need}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`container ${styles.context}`}
        aria-labelledby="context-title"
      >
        <div>
          <h2 id="context-title">Une démarche qui parle votre métier.</h2>
          <p>
            Nous définissons avec vous le périmètre et les modalités de la
            mission, en tenant compte de vos pratiques, de vos équipes et de vos
            objectifs.
          </p>
        </div>
        <div className={styles.risks}>
          <h2>Risques et interfaces à examiner</h2>
          <p>{sectorRisks[sector.slug]}</p>
          <h3>Conformité et responsabilités</h3>
          <p>
            Le périmètre des textes à examiner est établi à partir des activités
            et des installations réelles. Les responsables identifient les
            preuves disponibles et les actions à suivre ; aucune conformité
            réglementaire globale n’est présumée.
          </p>
        </div>
      </section>

      {sector.slug === 'activites-portuaires' && (
        <div className={`container ${styles.archive}`}>
          <figure className="training-photo">
            <Image
              src="/images/historical/rencontres-terrain.webp"
              width={1400}
              height={933}
              alt="Rencontres professionnelles et activités de terrain — archives du site NYXPERTISE HSE"
              sizes="(max-width: 1000px) 100vw, 860px"
            />
            <figcaption>
              Rencontres et activités de terrain — archives photographiques du
              site NYXPERTISE HSE.
            </figcaption>
          </figure>
        </div>
      )}

      <section className={styles.standards} aria-labelledby="standards-title">
        <div className="container">
          <h2 id="standards-title">
            Référentiels à étudier selon vos activités
          </h2>
          <ul className={styles.closest}>
            {findStandards(closest).map((item) => {
              const image = standardImages[item.slug];
              return (
                <li key={item.slug}>
                  <Link href={standardServicePath(item.slug)}>
                    {image && (
                      <Image
                        src={image.src}
                        width={image.width}
                        height={image.height}
                        alt=""
                        sizes="130px"
                      />
                    )}
                    <span>
                      <strong>{item.code}</strong> {item.title}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <ul className={styles.others}>
            {findStandards(otherStandards).map((item) => (
              <li key={item.slug}>
                <Link href={standardServicePath(item.slug)}>
                  <strong>{item.code}</strong> {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={`container ${styles.expertises}`}
        aria-labelledby="expertises-title"
      >
        <h2 id="expertises-title">
          Les expertises au service de votre secteur.
        </h2>
        <ul>
          {expertises.map((service) => (
            <li key={service.slug}>
              <Link href={`/services/${service.slug}`}>
                <h3>{service.shortTitle}</h3>
                <p>{service.description}</p>
                <ArrowRight size={24} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className={`container ${styles.help}`}>
        <section aria-labelledby="faq-title">
          <h2 id="faq-title">Questions de votre secteur</h2>
          <FaqList
            items={[
              {
                question: `Comment cadrer un projet pour ${inSentence(sector.title)} ?`,
                answer: `Le premier échange porte sur ${sector.needs.map(inSentence).join(', ')}. Les sites, les activités et les interlocuteurs sont ensuite définis pour adapter la mission.`,
              },
              {
                question: 'Quels référentiels retenir ?',
                answer:
                  'Le choix dépend de votre activité, de votre rôle dans la chaîne de valeur et des attentes clients. Les référentiels présentés sont des pistes à étudier, sans présumer leur applicabilité.',
              },
            ]}
          />
        </section>
        <section aria-labelledby="links-title">
          <h2 id="links-title">Compétences et suivi de la conformité</h2>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section
        id="projet"
        className={styles.request}
        aria-labelledby="request-title"
      >
        <div className={`container ${styles.requestGrid}`}>
          <InquiryForm
            mode="devis"
            initialSector={sector.slug}
            source={`/secteurs/${sector.slug}`}
          />
          <div className={styles.requestText}>
            <h2 id="request-title">Un besoin spécifique ?</h2>
            <p>
              Définissons ensemble une démarche adaptée à votre organisation, à
              vos priorités et à vos équipes.
            </p>
          </div>
        </div>
      </section>

      <nav className={styles.more} aria-labelledby="more-title">
        <div className="container">
          <div className={styles.moreHead}>
            <h2 id="more-title">D’autres secteurs</h2>
            <Link href="/secteurs">Tous les secteurs</Link>
          </div>
          <ul>
            {neighbours.map((item) => (
              <li key={item.slug}>
                <Link href={`/secteurs/${item.slug}`}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 80vw, 420px"
                    style={{ objectPosition: item.focus }}
                  />
                  <span>{item.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
