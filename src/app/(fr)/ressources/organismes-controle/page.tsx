import {
  ORGANISMS_DESCRIPTION,
  ORGANISMS_PATH,
  ORGANISMS_TITLE,
  OrganismsPage,
} from '@/features/resources/components/organisms-page';
import { createMetadata } from '@/lib/seo/metadata';

export const metadata = createMetadata({
  title: ORGANISMS_TITLE,
  description: ORGANISMS_DESCRIPTION,
  path: ORGANISMS_PATH,
});

export default function Page() {
  return <OrganismsPage />;
}
