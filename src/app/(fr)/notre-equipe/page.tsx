import { TeamPage } from '@/features/team/components/team-page';
import { getEditorialPage } from '@/content/extended-pages';
import { createMetadata } from '@/lib/seo/metadata';
const page = getEditorialPage('/notre-equipe')!;
export const metadata = createMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
  noIndex: page.noIndex,
});
export default function Page() {
  return <TeamPage page={page} />;
}
