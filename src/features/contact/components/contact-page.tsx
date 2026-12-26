import { Mail, Phone, MapPin } from 'lucide-react';
import { PageHero } from '@/components/shared/page-hero';
import { InquiryForm } from '@/components/forms/inquiry-form';
import { company } from '@/content/company';
export function ContactPageContent({ quote = false }: { quote?: boolean }) {
  return (
    <>
      <PageHero
        eyebrow={quote ? 'Demander un devis' : 'Contact'}
        title={
          quote
            ? 'Votre projet mérite un accompagnement à sa mesure.'
            : 'Et si nous parlions de votre prochain projet ?'
        }
        description={
          quote
            ? 'Présentez-nous vos enjeux. Nous définirons ensemble les premières étapes de votre démarche.'
            : 'Une question, un besoin ou une ambition à concrétiser ? Notre équipe est à votre écoute.'
        }
        image={
          quote
            ? '/images/photos/devis-rencontre-v2.webp'
            : '/images/photos/contact-telephone-v2.webp'
        }
      />
      <section className="section">
        <div className="contact-layout container">
          <div className="contact-intro">
            <p className="eyebrow">
              <span />
              Un échange, un point de départ
            </p>
            <h2>
              À vos côtés.
              <br />
              Dès le premier contact.
            </h2>
            <p>
              Conseil, audit, formation, conformité : décrivez votre contexte et
              vos objectifs. Nous prendrons le temps de comprendre votre besoin.
            </p>
            <div className="contact-details">
              <div className="contact-detail">
                <span>
                  <Phone size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3>Appelez-nous</h3>
                  <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
                  <a href={`tel:${company.secondPhoneHref}`}>
                    {company.secondPhone}
                  </a>
                </div>
              </div>
              <div className="contact-detail">
                <span>
                  <Mail size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3>Écrivez-nous</h3>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </div>
              <div className="contact-detail">
                <span>
                  <MapPin size={20} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <div>
                  <h3>Retrouvez-nous</h3>
                  <p>{company.address}</p>
                  <p>Interventions au Maroc, selon votre projet.</p>
                </div>
              </div>
            </div>
            <div className="contact-person">
              <span className="person-monogram">HM</span>
              <div>
                <strong>{company.contact}</strong>
                <p>{company.role} · NYXPERTISE HSE</p>
              </div>
            </div>
          </div>
          <InquiryForm mode={quote ? 'devis' : 'contact'} />
        </div>
      </section>
    </>
  );
}
