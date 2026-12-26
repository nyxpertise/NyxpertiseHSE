import Link from 'next/link';
import type { CertificationGuide } from '@/content/certification-guides';
import styles from './certification-guide.module.css';

export function CertificationGuideView({
  guide,
}: {
  guide: CertificationGuide;
}) {
  const { reasons, edition, steps, documents, effort, mistakes } = guide;
  return (
    <div className={`prose ${styles.guide}`}>
      <section>
        <h2>{reasons.title}</h2>
        <p>{reasons.text}</p>
        <List items={reasons.items} />
      </section>
      <section>
        <h2>{edition.title}</h2>
        {edition.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <p>
          <a href={edition.url} target="_blank" rel="noopener noreferrer">
            {edition.source}
          </a>
        </p>
      </section>
      <section>
        <h2>{steps.title}</h2>
        <ol>
          {steps.items.map(({ title, text, href }) => (
            <li key={title}>
              <h3>{href ? <Link href={href}>{title}</Link> : title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2>{documents.title}</h2>
        <p>{documents.text}</p>
        <List items={documents.items} />
      </section>
      <section>
        <h2>{effort.title}</h2>
        <p>{effort.text}</p>
        <List items={effort.items} />
        <p>{effort.note}</p>
      </section>
      <section>
        <h2>{mistakes.title}</h2>
        {mistakes.items.map(({ title, text }) => (
          <p key={title}>
            <strong>{title}</strong> {text}
          </p>
        ))}
      </section>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
