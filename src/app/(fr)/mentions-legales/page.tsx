import { PageData } from '@/components/seo/page-data';
import { PageHero } from '@/components/shared/page-hero';
import { company } from '@/content/company';
import { photoCredits } from '@/content/photo-credits';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Mentions légales',
  description:
    'Informations d’identification et de contact du site NYXPERTISE HSE.',
  path: '/mentions-legales',
  noIndex: true,
});
export default function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Informations du site"
        title="Mentions légales"
        description="Les informations relatives à l’éditeur et au contenu de ce site."
      />
      <section className="section">
        <div className="legal-layout container">
          <div className="notice notice--warm">
            <p>
              Version préparatoire. Les informations d’identification juridique
              et d’hébergement doivent être complétées et validées avant
              publication du site.
            </p>
          </div>
          <div className="prose">
            <h2>Éditeur et contact</h2>
            <p>
              NYXPERTISE HSE
              <br />
              Contact : {company.contact}, {company.role}
              <br />
              Adresse communiquée : {company.address}
              <br />
              E-mail : <a href={`mailto:${company.email}`}>{company.email}</a>
              <br />
              Téléphone :{' '}
              <a href={`tel:${company.phoneHref}`}>{company.phone}</a>
            </p>
            <h2>Informations à compléter</h2>
            <p>
              La dénomination sociale exacte, la forme juridique, les
              identifiants d’immatriculation, le responsable de publication et
              les coordonnées de l’hébergeur seront précisés après validation
              par l’éditeur.
            </p>
            <h2>Contenus et illustrations</h2>
            <p>
              Les photographies utilisées sont des images d’illustration. Elles
              ne représentent pas nécessairement les équipes, les locaux, les
              équipements ou les clients de NYXPERTISE HSE. L’aperçu de LEGANYX
              est une présentation illustrative et ne constitue pas un accès à
              l’application.
            </p>
            <h2>Crédits photos</h2>
            <p>
              Ces photographies ont été prises au Maroc et proviennent de
              Wikimedia Commons. Elles ont été redimensionnées et recadrées.
              Leur présence n’indique aucun lien entre NYXPERTISE HSE et les
              auteurs, les lieux ou les entreprises visibles.
            </p>
            <ul>
              {photoCredits.map((photo) => (
                <li key={photo.source}>
                  <a href={photo.source} target="_blank" rel="noreferrer">
                    {photo.subject}
                  </a>
                  {' — '}
                  {photo.author},{' '}
                  <a href={photo.licenceUrl} target="_blank" rel="noreferrer">
                    {photo.licence}
                  </a>
                </li>
              ))}
            </ul>
            <h2>Distinction des activités</h2>
            <p>
              NYXPERTISE HSE intervient en conseil, accompagnement, audit et
              formation. Les décisions de certification relèvent de LL-C
              Certification, organisme distinct. Le pôle inspection est en
              développement ; aucune accréditation ISO/IEC 17020 n’est présentée
              comme acquise.
            </p>
          </div>
        </div>
      </section>
      <PageData type="WebPage" metadata={metadata} />
    </>
  );
}
