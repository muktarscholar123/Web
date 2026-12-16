import { ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function FeaturedCommodityCard({ commodity }) {
  const slug = commodity.slug || commodity.id;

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
          <Button to={`/products/${slug}`} variant="outline" size="small" fullWidth>
            View Details
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
          {commodity.isSample ? (
            <span className="commodity-card__sample-note">
              Illustrative sample — specifications pending confirmation
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
