import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ui/button-link';

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false },
  alternates: null,
};

export default function NotFound() {
  return (
    <section className="empty-state">
      <span>ERREUR 404</span>
      <h1>Un détour imprévu.</h1>
      <p>
        Cette page n’existe pas ou a été déplacée.
        <br />
        Retrouvons le bon chemin.
      </p>
      <ButtonLink href="/">Revenir à l’accueil</ButtonLink>
      <div className="extension-actions">
        <ButtonLink href="/services" variant="outline">
          Explorer les services
        </ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contacter le cabinet
        </ButtonLink>
      </div>
    </section>
  );
}
