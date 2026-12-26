import Link from 'next/link';
import {
  ArrowUpRight,
  Compass,
  ShieldCheck,
  GraduationCap,
  ScanLine,
  Scale,
} from 'lucide-react';
import type { Service } from '@/content/services';
const icons = {
  compass: Compass,
  shield: ShieldCheck,
  graduation: GraduationCap,
  inspection: ScanLine,
  scale: Scale,
};
export function ServiceCard({
  service,
  reveal = false,
}: {
  service: Service;
  reveal?: boolean;
}) {
  const Icon = icons[service.icon];
  return (
    <Link href={`/services/${service.slug}`} className="service-card">
      <div className="service-card-top">
        <span className="service-icon">
          <Icon size={27} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="service-number">{service.number}</span>
      </div>
      <h3>{service.shortTitle}</h3>
      <p>{service.description}</p>
      <span className="service-card-bottom">
        {reveal ? (
          <>
            <span className="service-card-cta-label">
              Découvrir notre expertise
            </span>
            <span className="service-card-arrow">
              <ArrowUpRight size={19} aria-hidden="true" />
            </span>
          </>
        ) : (
          <>
            Découvrir notre expertise
            <ArrowUpRight size={19} aria-hidden="true" />
          </>
        )}
      </span>
      {reveal && (
        <span className="service-card-active" aria-hidden="true">
          <Icon size={34} strokeWidth={1.5} />
          <span className="service-card-active-title">
            {service.shortTitle}
          </span>
          <ArrowUpRight size={26} strokeWidth={1.8} />
        </span>
      )}
      {!reveal && service.note && service.number === '04' && (
        <span className="development-label">Pôle en développement</span>
      )}
    </Link>
  );
}
