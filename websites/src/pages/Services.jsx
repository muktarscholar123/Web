import { ArrowRight, Info } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import { ServiceIcon } from '../components/home/ServiceCard';
import CallToActionSection from '../components/home/CallToActionSection';
import { SERVICES } from '../data/services';
import { usePageTitle } from '../utils/usePageTitle';

export default function Services() {
  usePageTitle('Our Services');

  return (
    <>
      <PageHeading
        eyebrow="Our Services"
        title="Agricultural Sourcing, Trading & Supply Support"
        intro="An overview of our core service areas across sourcing, bulk commodity trading, supply chain coordination, and quality-focused export preparation."
      />

      <section className="section" aria-label="Service descriptions">
        <PageContainer>
          <div className="sample-banner" role="note">
            <Info size={18} className="sample-banner__icon" aria-hidden="true" />
            <div>
              <strong>Service scope notice:</strong> Specific commercial terms, operational
              coverage, inspection protocols, and export documentation requirements are
              confirmed directly with MUKSAFAL Agric &amp; Trading for each enquiry.
            </div>
          </div>

          <div className="service-detail-list">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`service-detail ${index % 2 === 1 ? 'service-detail--reverse' : ''}`}
              >
                <div className="service-detail__media">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="service-detail__img"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    width="960"
                    height="540"
                  />
                </div>

                <div className="service-detail__body">
                  <div className="service-detail__header">
                    <div className="service-detail__icon">
                      <ServiceIcon name={service.icon} size={22} />
                    </div>
                    <h2 style={{ marginBottom: 0 }}>{service.title}</h2>
                  </div>

                  <p>{service.fullDescription}</p>

                  <ul className="service-detail__points">
                    {service.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div>
                    <Button to="/request-a-quote" variant="primary" size="medium">
                      {service.ctaLabel}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <CallToActionSection
        title="Have Specific Sourcing or Logistics Questions?"
        description="Browse our illustrative commodity categories or prepare a quote enquiry with your target volume and delivery destination."
        primaryAction={{ label: 'Request a Quote', to: '/request-a-quote' }}
        secondaryAction={{ label: 'Browse Commodities', to: '/commodities' }}
      />
    </>
  );
}
