import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import { ServiceIcon } from '../components/home/ServiceCard';
import EnquiryForm from '../components/forms/EnquiryForm';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function ServiceDetails() {
  const { slug } = useParams();
  const { services, siteContent } = useSiteData();

  const service = services.find((s) => s.slug === slug || s.id === slug);

  usePageTitle(
    service ? service.name : 'Service Not Found',
    service?.shortDescription || 'Service details for MUKSAFAL Agric & Trading.'
  );

  if (!service) {
    return (
      <section className="section">
        <PageContainer>
          <div className="empty-state">
            <h1>Service Not Found</h1>
            <p className="empty-state__text">
              The requested service page could not be found. View all services offered by MUKSAFAL
              Agric &amp; Trading.
            </p>
            <Button to="/services" variant="primary" size="medium">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Our Services
            </Button>
          </div>
        </PageContainer>
      </section>
    );
  }

  const quotePath = `/request-a-quote?commodity=${encodeURIComponent(service.name)}`;
  const whatsappUrl = buildWhatsAppLink(siteContent.contact?.whatsappNumber, {
    type: 'service',
    itemName: service.name,
  });

  return (
    <>
      <section className="border-b border-brand-border bg-white py-4">
        <PageContainer>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-brand-muted">
            <Link to="/" className="hover:text-brand-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/services" className="hover:text-brand-forest">
              Our Services
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-brand-forest">{service.name}</span>
          </nav>
        </PageContainer>
      </section>

      <section className="section">
        <PageContainer>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-16/10 w-full object-cover"
                />
              </div>

              {service.processSteps && service.processSteps.length > 0 ? (
                <div className="mt-6 rounded-2xl border border-brand-border bg-white p-6">
                  <h2 className="mb-4 text-lg font-bold text-brand-forest">Service Process</h2>
                  <ol className="m-0 list-none space-y-4 p-0">
                    {service.processSteps.map((step, idx) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-brand-ink">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-forest text-xs font-bold text-brand-gold">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs md:p-8">
                <div className="mb-3 flex items-center gap-3">
                  <div className="service-detail__icon">
                    <ServiceIcon name={service.icon} size={22} />
                  </div>
                  {service.category ? (
                    <span className="rounded-full bg-brand-subtle px-3 py-1 text-xs font-semibold text-brand-forest">
                      {service.category}
                    </span>
                  ) : null}
                </div>

                <h1 className="mb-3 text-2xl font-bold text-brand-forest md:text-3xl">
                  {service.name}
                </h1>

                <p className="mb-6 whitespace-pre-line text-brand-ink">
                  {service.fullDescription || service.shortDescription}
                </p>

                {service.benefits && service.benefits.length > 0 ? (
                  <div className="mb-6">
                    <h2 className="mb-3 text-base font-bold text-brand-forest">Key Benefits</h2>
                    <ul className="m-0 list-none space-y-2.5 p-0">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5 text-sm text-brand-ink">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-leaf"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {service.coverage ? (
                  <div className="mb-6 rounded-xl border border-brand-border bg-brand-offwhite p-4">
                    <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-leaf">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      <span>Coverage Information</span>
                    </div>
                    <p className="mb-0 text-sm text-brand-ink">{service.coverage}</p>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3">
                  <Button
                    to={quotePath}
                    state={{ commodity: service.name }}
                    variant="primary"
                    size="large"
                  >
                    Request a Quote
                    <ArrowRight size={17} aria-hidden="true" />
                  </Button>
                  <a href="#enquire" className="btn btn--outline btn--large">
                    Enquire About This Service
                  </a>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--large"
                    >
                      <MessageCircle size={17} aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <EnquiryForm
              enquiryType="service"
              itemOfInterest={service.name}
              itemSlug={service.slug}
              heading={`Enquire About ${service.name}`}
            />
          </div>
        </PageContainer>
      </section>
    </>
  );
}
