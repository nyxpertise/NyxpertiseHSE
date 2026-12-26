import { PageData } from '@/components/seo/page-data';
import { MapPin } from 'lucide-react';
import { PageHero } from '@/components/shared/page-hero';
import { locations } from '@/content/locations';
import { ButtonLink } from '@/components/ui/button-link';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Zones d’intervention — Un accompagnement au Maroc',
  description:
    'Basé à Casablanca, NYXPERTISE HSE accompagne vos projets au Maroc. Échangeons sur les modalités d’intervention adaptées à vos sites.',
  path: '/zones-intervention',
});
export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Zones d’intervention"
        title="La proximité, au-delà de la distance."
        description="Basé à Casablanca, notre cabinet accompagne les entreprises au Maroc. Chaque mission est organisée selon vos sites, vos équipes et vos besoins."
      />
      <section className="section">
        <div className="container">
          <div className="content-intro">
            <p className="eyebrow">
              <span />
              Vos sites, notre point de rencontre
            </p>
            <h2>Un projet au Maroc ? Parlons-en.</h2>
            <p>
              Les modalités et la disponibilité des déplacements sont définies
              lors du cadrage de la mission. Les villes ci-dessous représentent
              les zones visées pour les interventions ; elles ne correspondent
              pas à des bureaux du cabinet.
            </p>
          </div>
          <div className="location-grid">
            {locations.map(({ name: city, slug }) => (
              <div className="location-card" key={city}>
                <MapPin size={23} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>{city}</h3>
                  <p>
                    {city === 'Casablanca'
                      ? 'Notre cabinet est situé au 123 Mohamed Smiha. Échangeons sur votre besoin.'
                      : 'Intervention envisageable selon la mission. Contactez-nous pour définir les modalités.'}
                  </p>
                  <a className="text-link" href={`/zones-intervention/${slug}`}>
                    Parlons de votre projet ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
          <div className="resource-banner">
            <div>
              <h3>Une autre ville ou plusieurs sites ?</h3>
              <p>
                Présentez-nous votre périmètre : nous étudierons ensemble
                l’organisation de la mission.
              </p>
            </div>
            <ButtonLink href="/contact">Nous contacter</ButtonLink>
          </div>
        </div>
      </section>
      <PageData type="CollectionPage" metadata={metadata} />
    </>
  );
}
