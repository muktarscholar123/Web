import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Package, ShieldCheck, Sprout, Truck, Wheat } from 'lucide-react';

const ICON_MAP = {
  sprout: Sprout,
  package: Package,
  truck: Truck,
  shield: ShieldCheck,
  wheat: Wheat,
  clipboard: ClipboardList,
};

export function ServiceIcon({ name, size = 22 }) {
  const Icon = ICON_MAP[name] || Sprout;
  return <Icon size={size} aria-hidden="true" />;
}

export default function ServiceCard({ service }) {
  const slug = service.slug || service.id;
  const title = service.name || service.title;
  const imgSrc = service.image || service.images?.[0]?.url;
  const imgAlt = service.imageAlt || service.images?.[0]?.alt || title;

  return (
    <article className="card flex h-full flex-col overflow-hidden">
      {imgSrc ? (
        <div className="aspect-16/10 overflow-hidden bg-brand-subtle">
          <img
            src={imgSrc}
            alt={imgAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-200 hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <div className="service-card__icon mb-3">
          <ServiceIcon name={service.icon} size={20} />
        </div>
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__desc">{service.shortDescription}</p>
        <Link to={`/services/${slug}`} className="service-card__link mt-auto">
          <span>Learn More</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
