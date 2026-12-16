import { ArrowRight, Info, MapPin } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import { ServiceIcon } from '../components/home/ServiceCard';
import CallToActionSection from '../components/home/CallToActionSection';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';

export default function Services() {
  const { services } = useSiteData();

  usePageTitle(
    'Our Services',
    'Explore agricultural services provided by MUKSAFAL Agric & Trading including sourcing, bulk commodity trading, logistics, and quality control.'
  );

  return (
    <>
      <PageHeading
        eyebrow="Our Services"
        title="Agricultural Sourcing, Trading & Supply Services"
        intro="Explore the agricultural services provided by MUKSAFAL Agric & Trading. Select any service to view full process details or submit an enquiry."
      />

      <section className="section" aria-label="Service descriptions">
        <PageContainer>
          <div className="sample-banner" role="note">
            <Info size={18} className="sample-banner__icon" aria-hidden="true" />
            <div>
              <strong>Service scope notice:</strong> Specific commercial terms, operational
              coverage, inspection protocols, and scheduling details are confirmed directly with
              MUKSAFAL Agric &amp; Trading for each enquiry.
            </div>
          </div>

          <div className="service-detail-list">
            {services.map((service, index) => {
              const benefits = service.benefits || service.highlights || [];
              const quotePath = `/request-a-quote?commodity=${encodeURIComponent(service.name)}`;

              return (
                <article
                  key={service.id}
                  id={service.slug || service.id}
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
                      <h2 style={{ marginBottom: 0 }}>{service.name}</h2>
                    </div>

                    <p>{service.shortDescription}</p>

                    {benefits.length > 0 ? (
                      <ul className="service-detail__points">
                        {benefits.slice(0, 4).map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}

                    {service.coverage ? (
                      <p className="mb-5 flex items-center gap-2 text-xs font-medium text-brand-muted">
                        <MapPin size={14} className="shrink-0 text-brand-leaf" aria-hidden="true" />
                        <span>{service.coverage}</span>
                      </p>
                    ) : null}

                    <div className="flex flex-wrap gap-3">
                      <Button to={`/services/${service.slug}`} variant="outline" size="medium">
                        Learn More
                      </Button>
                      <Button
                        to={quotePath}
                        state={{ commodity: service.name }}
                        variant="primary"
                        size="medium"
                      >
                        Enquire About This Service
                        <ArrowRight size={16} aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      <CallToActionSection
        title="Have Specific Sourcing or Logistics Requirements?"
        description="Browse MUKSAFAL's agricultural products or submit a quotation request with your target volume and delivery location."
        primaryAction={{ label: 'Request a Quote', to: '/request-a-quote' }}
        secondaryAction={{ label: 'Explore Our Products', to: '/products' }}
      />
    </>
  );
}
