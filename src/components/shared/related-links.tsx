import Link from 'next/link';
export function RelatedLinks({
  links,
  title = 'Pour poursuivre votre démarche',
}: {
  links: { label: string; href: string }[];
  title?: string;
}) {
  return (
    <section className="extension-related">
      <h2>{title}</h2>
      <div className="extension-link-grid">
        {links.map((link) => (
          <Link className="extension-link" key={link.href} href={link.href}>
            {link.label}
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
