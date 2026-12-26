import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import { company } from '@/content/company';
import { services } from '@/content/services';
import styles from './site-footer.module.css';
export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" aria-label="NYXPERTISE HSE — Accueil">
              <Image
                src="/images/brand/nyxpertise-logo.jpeg"
                alt="NYXPERTISE"
                width={270}
                height={90}
              />
            </Link>
            <p>
              Relier l’expertise au terrain.
              <br />
              Faire de la conformité un levier de performance.
            </p>
            <span className={styles.tagline}>
              Your Compliance, Our responsibility.
            </span>
          </div>
          <div>
            <h2>Explorer</h2>
            <Link href="/a-propos">Le cabinet</Link>
            <Link href="/notre-equipe">Notre équipe</Link>
            <Link href="/nos-partenaires">Nos partenaires</Link>
            <Link href="/services">Nos expertises</Link>
            <Link href="/certifications">Les certifications ISO</Link>
            <Link href="/secteurs">Nos secteurs</Link>
            <Link href="/zones-intervention">Zones d’intervention</Link>
          </div>
          <div>
            <h2>Solutions & ressources</h2>
            <Link href="/solutions/leganyx">
              LEGANYX
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
            <Link href="/ressources/guides">Guides pratiques</Link>
            <Link href="/ressources/documents">Documents</Link>
            <Link href="/ressources/organismes-controle">Organismes</Link>
            <Link href="/ressources/faq">FAQ</Link>
            <Link href="/actualites">Nos éclairages</Link>
          </div>
          <div className={styles.contact}>
            <h2>Échangeons</h2>
            <Link href="/demande-devis" className={styles.quote}>
              Demander un devis <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact">Contacter le cabinet</Link>
            <a href={`tel:${company.phoneHref}`}>
              <Phone size={15} aria-hidden="true" />
              {company.phone}
            </a>
            <a href={`tel:${company.secondPhoneHref}`}>
              <Phone size={15} aria-hidden="true" />
              {company.secondPhone}
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={15} aria-hidden="true" />
              {company.email}
            </a>
            <p>
              <MapPin size={16} aria-hidden="true" />
              {company.address}
            </p>
            <span>
              {company.contact} · {company.role}
            </span>
          </div>
        </div>
        <div className={styles.services}>
          <h2>Nos services</h2>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.shortTitle}
            </Link>
          ))}
        </div>
        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} NYXPERTISE HSE. Tous droits réservés.
          </p>
          <div>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/politique-confidentialite">Confidentialité</Link>
            <Link href="/politique-cookies">Cookies</Link>
            <Link href="/plan-du-site">Plan du site</Link>
            <span className={styles.country}>
              <span />
              Pensé pour les entreprises au Maroc
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
