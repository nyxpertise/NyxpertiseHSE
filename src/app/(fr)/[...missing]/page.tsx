import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Page introuvable',
  robots: { index: false },
  alternates: null,
};

// Unknown addresses show the "not found" page inside the layout of their language.
export default function MissingPage() {
  notFound();
}
