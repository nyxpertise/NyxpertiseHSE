import { GuidesPage } from '@/features/resources/components/guides-page';
import { getEditorialPage } from '@/content/extended-pages';
import { createMetadata } from '@/lib/seo/metadata';
const page = getEditorialPage('/ressources/guides')!;
export const metadata = createMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  noIndex: page.noIndex,
});
export default function Page() {
  return <GuidesPage page={page} />;
}
