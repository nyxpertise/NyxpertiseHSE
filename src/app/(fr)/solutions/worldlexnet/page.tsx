import { EditorialPage } from '@/features/content/components/editorial-page';
import { getEditorialPage } from '@/content/extended-pages';
import { createMetadata } from '@/lib/seo/metadata';
const page = getEditorialPage('/solutions/worldlexnet')!;
export const metadata = createMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
});
export default function Page() {
  return <EditorialPage page={page} />;
}
