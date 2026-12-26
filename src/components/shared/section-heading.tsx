import type { ReactNode } from 'react';
export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <div>
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children}
    </div>
  );
}
