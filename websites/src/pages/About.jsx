import { CheckCircle2, Compass, Eye, Handshake, Info, ShieldCheck, Target, Truck } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import CallToActionSection from '../components/home/CallToActionSection';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';

const VALUE_ICONS = {
  integrity: Handshake,
  quality: ShieldCheck,
  reliability: Truck,
  partnership: Compass,
};

function isPlaceholder(text) {
  return String(text || '').trim().startsWith('[');
}

export default function About() {
  const { siteContent } = useSiteData();

  usePageTitle(
    'About Us',
    'Learn about MUKSAFAL Agric & Trading, our agricultural trading approach, mission, vision, values, and business objectives.'
  );

  return (
    <>
      <PageHeading
        eyebrow="About Us"
        title={`About ${siteContent.companyName || 'MUKSAFAL Agric & Trading'}`}
        intro="Learn about our agricultural business profile, trading principles, mission, vision, and commitment to customers."
      />

      {/* Company Introduction & Background */}
      <section className="section section--white" aria-labelledby="company-background-heading">
        <PageContainer className="split-grid">
          <div>
            <span className="section-eyebrow">Company Profile</span>
            <h2 id="company-background-heading">Who We Are</h2>
            <p>{siteContent.aboutIntro}</p>

            {isPlaceholder(siteContent.aboutBackground) ? (
              <div className="placeholder-box" role="note" aria-label="Company background placeholder">
                <div className="placeholder-box__title">
                  <Info size={18} aria-hidden="true" />
                  <span>Company Background (Editable Placeholder)</span>
                </div>
                <p>{siteContent.aboutBackground}</p>
              </div>
            ) : (
              <p className="whitespace-pre-line text-brand-muted">{siteContent.aboutBackground}</p>
            )}
          </div>

          <div className="feature-image-frame">
            <img
              src="/images/about-storage.jpg"
              alt="Organised agricultural commodity sacks stacked on wooden pallets in a clean storage facility"
              width="960"
              height="540"
            />
          </div>
        </PageContainer>
      </section>

      {/* Mission & Vision */}
      <section className="section" aria-labelledby="mission-vision-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Purpose &amp; Direction</span>
            <h2 id="mission-vision-heading">Mission &amp; Vision</h2>
            <p className="section-lead">
              Our guiding direction in agricultural supply and commercial trade.
            </p>
          </div>

          <div className="grid-2">
            <article className="mission-card">
              <div className="value-item__icon" aria-hidden="true">
                <Target size={20} />
              </div>
              {isPlaceholder(siteContent.mission) ? (
                <div className="mb-3">
                  <span className="placeholder-tag">Editable via Admin Dashboard</span>
                </div>
              ) : null}
              <h3>Our Mission</h3>
              <p>{siteContent.mission}</p>
            </article>

            <article className="mission-card mission-card--accent">
              <div className="value-item__icon" aria-hidden="true">
                <Eye size={20} />
              </div>
              {isPlaceholder(siteContent.vision) ? (
                <div className="mb-3">
                  <span className="placeholder-tag">Editable via Admin Dashboard</span>
                </div>
              ) : null}
              <h3>Our Vision</h3>
              <p>{siteContent.vision}</p>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* Core Values */}
      <section className="section section--white" aria-labelledby="values-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Core Values</span>
            <h2 id="values-heading">Principles That Guide Our Work</h2>
            <p className="section-lead">
              Practical business values supporting transparent agricultural trading.
            </p>
          </div>

          <div className="grid-4">
            {(siteContent.values || []).map((value) => {
              const Icon = VALUE_ICONS[value.id] || ShieldCheck;
              return (
                <article key={value.id || value.title} className="value-item">
                  <div className="value-item__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{value.title}</h3>
                  <p className="capability-card__text">{value.description}</p>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Business Objectives & Approach to Agricultural Trading */}
      <section className="section section--subtle" aria-labelledby="approach-heading">
        <PageContainer className="split-grid">
          <div className="rounded-2xl border border-brand-border bg-white p-6 md:p-8">
            <span className="section-eyebrow">Business Objectives</span>
            <h2 id="approach-heading">Our Objectives</h2>
            <ul className="mt-4 space-y-3">
              {(siteContent.businessObjectives || []).map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-brand-ink">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-leaf"
                    aria-hidden="true"
                  />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-border bg-white p-6 md:p-8">
            <span className="section-eyebrow">How We Trade</span>
            <h2>Our Approach to Agricultural Trading</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-brand-muted">
              {siteContent.tradingApproach}
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-brand-border">
              <img
                src="/images/service-quality.jpg"
                alt="Quality inspection of harvested agricultural grains"
                loading="lazy"
                className="aspect-16/9 w-full object-cover"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Why Customers Work With MUKSAFAL */}
      <section className="section section--white" aria-labelledby="why-work-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Customer Focus</span>
            <h2 id="why-work-heading">Why Customers Work With MUKSAFAL</h2>
          </div>
          <div className="grid-4">
            {(siteContent.whyChooseUs || []).map((item) => (
              <article key={item.id || item.title} className="capability-card">
                <h3 className="text-base font-bold text-brand-forest">{item.title}</h3>
                <p className="capability-card__text">{item.description}</p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <CallToActionSection
        title="Explore Our Products and Agricultural Services"
        description="Browse MUKSAFAL's agricultural products, review our services, or request a commercial quotation directly."
        primaryAction={{ label: 'Explore Our Products', to: '/products' }}
        secondaryAction={{ label: 'Request a Quote', to: '/request-a-quote' }}
      />
    </>
  );
}
