import { ArrowRight } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import Button from '../common/Button';

export default function CallToActionSection({
  title,
  description,
  primaryAction,
  secondaryAction,
}) {
  return (
    <section className="section">
      <PageContainer>
        <div className="cta-band">
          <div className="cta-band__content">
            <h2 className="cta-band__title">{title}</h2>
            <p className="cta-band__text">{description}</p>
          </div>
          <div className="cta-band__actions">
            {primaryAction ? (
              <Button to={primaryAction.to} variant="secondary" size="large">
                {primaryAction.label}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            ) : null}
            {secondaryAction ? (
              <Button to={secondaryAction.to} variant="outline-light" size="large">
                {secondaryAction.label}
              </Button>
            ) : null}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
