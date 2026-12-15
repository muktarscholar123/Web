import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function CommodityCard({ commodity }) {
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
        <h2 className="commodity-card__title" style={{ fontSize: '1.2rem' }}>
          {commodity.name}
        </h2>
        <p className="commodity-card__desc">{commodity.shortDescription}</p>

        <ul className="commodity-card__meta" aria-label={`${commodity.name} illustrative details`}>
          <li>
            <strong>Origin:</strong>
            <span>{commodity.origin}</span>
          </li>
          <li>
            <strong>Packaging:</strong>
            <span>{commodity.packaging}</span>
          </li>
          <li>
            <strong>Availability:</strong>
            <span>{commodity.availability}</span>
          </li>
        </ul>

        <div className="commodity-card__footer">
          <Button
            to={quotePath}
            state={{ commodity: commodity.name }}
            variant="primary"
            size="small"
            fullWidth
          >
            Request a Quote
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
          {commodity.isSample ? (
            <span className="commodity-card__sample-note">
              Illustrative sample entry — specifications pending confirmation
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
