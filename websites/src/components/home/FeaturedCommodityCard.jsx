import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function FeaturedCommodityCard({ commodity }) {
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
        <h3 className="commodity-card__title">{commodity.name}</h3>
        <p className="commodity-card__desc">{commodity.shortDescription}</p>
        <div className="commodity-card__footer">
          <Button
            to={quotePath}
            state={{ commodity: commodity.name }}
            variant="outline"
            size="small"
            fullWidth
          >
            Request a Quote
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
          {commodity.isSample ? (
            <span className="commodity-card__sample-note">
              Illustrative sample — details to be confirmed
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
