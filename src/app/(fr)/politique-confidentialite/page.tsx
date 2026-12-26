import { PageData } from '@/components/seo/page-data';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { company } from '@/content/company';
import { createMetadata } from '@/lib/seo/metadata';
export const metadata = createMetadata({
  title: 'Politique de confidentialité',
  description:
    'Informations sur l’utilisation des données transmises via les formulaires de contact et de demande de devis.',
  path: '/politique-confidentialite',
  noIndex: true,
});
export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Vos informations"
        title="Politique de confidentialité"
        description="Comprendre les données utilisées lors de vos échanges avec NYXPERTISE HSE."
      />
      <section className="section">
        <div className="legal-layout container">
          <div className="notice notice--warm">
            <p>
              Version préparatoire à valider avant publication, notamment pour
              les durées de conservation, les prestataires, les transferts et
              les formalités applicables au traitement.
            </p>
          </div>
          <div className="prose">
            <h2>Les informations transmises</h2>
            <p>
              Les formulaires demandent votre nom, votre entreprise, votre
              adresse e-mail, votre besoin et votre message. La fonction, la
              ville, le secteur et la norme peuvent compléter le contexte ; la
              page source, le type de demande et le type d’appareil utilisé
              (téléphone, tablette ou ordinateur, système et navigateur) sont
              transmis. La demande de démonstration ajoute le besoin principal.
              Le téléphone est facultatif. Merci de ne pas transmettre de
              documents confidentiels ni de données sensibles dans ces
              formulaires.
            </p>
            <h2>Pourquoi les utiliser ?</h2>
            <p>
              Ces informations servent à étudier votre demande, vous répondre et
              préparer un éventuel accompagnement. Le formulaire demande votre
              accord à cet usage et n’est pas destiné à l’inscription à des
              communications publicitaires.
            </p>
            <h2>Transmission et protection des demandes</h2>
            <p>
              Lorsque le service d’envoi est activé, votre demande est transmise
              à NYXPERTISE HSE par un prestataire de messagerie (serveur SMTP).
              Le prestataire retenu et les conditions de traitement doivent être
              validés avant la mise en ligne. Aucun envoi n’est confirmé si le
              service n’est pas configuré ou si la transmission échoue.
            </p>
            <p>
              Une empreinte technique de l’adresse réseau peut être utilisée
              temporairement en mémoire pour limiter les envois abusifs. Les
              données des formulaires ne sont pas enregistrées dans une base de
              données du site ni volontairement inscrites dans des journaux
              applicatifs.
            </p>
            <h2>Cookies et mesure d’audience</h2>
            <p>
              Le site n’intègre pas de publicité. Il utilise Ahrefs Web
              Analytics, un outil externe, pour mesurer sa fréquentation : pages
              consultées, provenance des visites, localisation approximative,
              type d’appareil et interactions comme les clics sur les liens ou
              l’envoi d’un formulaire. Selon Ahrefs, cet outil ne dépose pas de
              cookie, ne conserve pas l’adresse IP et ne suit pas un visiteur
              d’un jour à l’autre. Voir la{' '}
              <a href="https://help.ahrefs.com/en/articles/10247870-about-ahrefs-web-analytics">
                présentation d’Ahrefs Web Analytics
              </a>
              .
            </p>
            <h2>Vos demandes concernant les données</h2>
            <p>
              Pour toute question relative à vos informations ou pour demander
              leur correction ou leur suppression, contactez{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>. Les
              modalités, durées et informations juridiques complémentaires
              seront arrêtées avec le responsable du traitement avant
              publication.
            </p>
            <h2>Information et validation avant publication</h2>
            <p>
              Les demandes d’accès, de rectification et d’opposition pour motifs
              légitimes peuvent être adressées au contact ci-dessus. L’identité
              juridique du responsable, les destinataires, la durée de
              conservation, les transferts éventuels et les références des
              formalités CNDP doivent être confirmés avant publication. Aucun
              numéro de récépissé n’est présenté sans justificatif.
            </p>
            <p>
              Référence :{' '}
              <a href="https://www.cndp.ma/conformite-des-sites-web/">
                CNDP — conformité des sites web
              </a>
              . Consultez également la{' '}
              <Link href="/politique-cookies">politique des cookies</Link>.
            </p>
          </div>
        </div>
      </section>
      <PageData type="WebPage" metadata={metadata} />
    </>
  );
}
