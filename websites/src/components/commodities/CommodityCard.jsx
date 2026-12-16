import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import AvailabilityBadge from '../common/AvailabilityBadge';

export default function CommodityCard({ commodity }) {
  const slug = commodity.slug || commodity.id;
  const quotePath = `/request-a-quote?commodity=${encodeURIComponent(commodity.name)}`;

  return (
    <article className="card commodity-card">
      <div className="commodity-card__media">
        <img
          src={commodity.image}
          alt={commodity.imageAlt}
          className="commodity-card__img"
          loading="lazy"
          width="640"
          height="480"
        />
        <span className="commodity-card__category">{commodity.category}</span>
      </div>

      <div className="commodity-card__body">
        <div className="mb-2">
          <AvailabilityBadge
            status={commodity.availabilityStatus}
            text={commodity.availabilityText}
          />
        </div>
        <h2 className="commodity-card__title" style={{ fontSize: '1.2rem' }}>
          {commodity.name}
        </h2>
        <p className="commodity-card__desc">{commodity.shortDescription}</p>

        <div className="commodity-card__footer mt-auto">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Button to={`/products/${slug}`} variant="outline" size="small" fullWidth>
              View Details
            </Button>
            <Button
              to={quotePath}
              state={{ commodity: commodity.name }}
              variant="primary"
              size="small"
              fullWidth
            >
              Enquire
              <ArrowRight size={14} aria-hidden="true" />
            </Button>
          </div>
          {commodity.isSample ? (
            <span className="commodity-card__sample-note">
              Illustrative sample — details editable via Admin Dashboard
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
