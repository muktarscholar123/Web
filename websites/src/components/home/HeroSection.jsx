import { ArrowRight } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import Button from '../common/Button';

export default function HeroSection({
  badge,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  imageSrc,
  imageAlt,
}) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <PageContainer className="hero__grid">
        <div>
          {badge ? (
            <span className="hero__badge">
              <span className="hero__badge-dot" aria-hidden="true" />
              {badge}
            </span>
          ) : null}
          <h1 id="hero-heading" className="hero__title">
            {title}
          </h1>
          <p className="hero__subtitle">{subtitle}</p>
          <div className="hero__actions">
            {primaryCta ? (
              <Button to={primaryCta.to} variant="primary" size="large">
                {primaryCta.label}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            ) : null}
            {secondaryCta ? (
              <Button to={secondaryCta.to} variant="outline" size="large">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </div>

        {imageSrc ? (
          <div className="hero__media">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="hero__img"
              width="960"
              height="600"
            />
            <div className="hero__accent-bar" aria-hidden="true" />
          </div>
        ) : null}
      </PageContainer>
    </section>
  );
}
