import { PartnersPage } from '@/features/partners/components/partners-page';
import { getEditorialPage } from '@/content/extended-pages';
import { createMetadata } from '@/lib/seo/metadata';
const page = getEditorialPage('/nos-partenaires')!;
export const metadata = createMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  noIndex: page.noIndex,
});
export default function Page() {
  return <PartnersPage page={page} />;
}
