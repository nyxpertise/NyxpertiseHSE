import { EditorialPage } from '@/features/content/components/editorial-page';
import { getEditorialPage } from '@/content/extended-pages';
import { createMetadata } from '@/lib/seo/metadata';
const page = getEditorialPage('/certifications/processus-certification')!;
export const metadata = createMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  noIndex: page.noIndex,
});
export default function Page() {
  return <EditorialPage page={page} />;
}
