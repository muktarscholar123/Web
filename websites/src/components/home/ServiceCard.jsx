import { Link } from 'react-router-dom';
import { ArrowRight, Package, ShieldCheck, Sprout, Truck } from 'lucide-react';

const ICON_MAP = {
  sprout: Sprout,
  package: Package,
  truck: Truck,
  shield: ShieldCheck,
};

export function ServiceIcon({ name, size = 22 }) {
  const Icon = ICON_MAP[name] || Sprout;
  return <Icon size={size} aria-hidden="true" />;
}

export default function ServiceCard({ service }) {
  return (
    <article className="card service-card">
      <div className="service-card__icon">
        <ServiceIcon name={service.icon} size={22} />
      </div>
      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__desc">{service.shortDescription}</p>
      <Link to={`/services#${service.id}`} className="service-card__link">
        <span>Learn more</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
