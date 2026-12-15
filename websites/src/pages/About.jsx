import { Compass, Eye, Handshake, Info, ShieldCheck, Target, Truck } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import CallToActionSection from '../components/home/CallToActionSection';
import { COMPANY_INFO } from '../data/company';
import { usePageTitle } from '../utils/usePageTitle';

const VALUE_ICONS = {
  integrity: Handshake,
  quality: ShieldCheck,
  reliability: Truck,
  partnership: Compass,
};

export default function About() {
  usePageTitle('About Us');

  return (
    <>
      <PageHeading
        eyebrow="About Us"
        title="About MUKSAFAL Agric & Trading"
        intro="Learn about our agricultural trading focus, guiding values, and company profile."
      />

      {/* Company Overview */}
      <section className="section section--white" aria-labelledby="company-background-heading">
        <PageContainer className="split-grid">
          <div>
            <span className="section-eyebrow">Company Overview</span>
            <h2 id="company-background-heading">Agricultural Sourcing &amp; Commodity Trade</h2>
            <p>
              <strong>MUKSAFAL Agric &amp; Trading</strong> operates in the agricultural
              trading sector with a focus on Agricultural Sourcing, Bulk Commodity Trading,
              Supply Chain &amp; Logistics, and Quality Control &amp; Export.
            </p>
            <div className="placeholder-box" role="note" aria-label="Company background placeholder">
              <div className="placeholder-box__title">
                <Info size={18} aria-hidden="true" />
                <span>Company Background — Owner Content Placeholder</span>
              </div>
              <p>{COMPANY_INFO.about.overviewPlaceholder}</p>
            </div>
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

      {/* Mission and Vision */}
      <section className="section" aria-labelledby="mission-vision-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Purpose &amp; Direction</span>
            <h2 id="mission-vision-heading">Mission &amp; Vision</h2>
            <p className="section-lead">
              The statements below are structured placeholders pending final wording approval
              from MUKSAFAL Agric &amp; Trading leadership.
            </p>
          </div>

          <div className="grid-2">
            <article className="mission-card">
              <div className="value-item__icon" aria-hidden="true">
                <Target size={20} />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <span className="placeholder-tag">Pending owner approval</span>
              </div>
              <h3>Our Mission</h3>
              <p>{COMPANY_INFO.about.missionPlaceholder}</p>
            </article>

            <article className="mission-card mission-card--accent">
              <div className="value-item__icon" aria-hidden="true">
                <Eye size={20} />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <span className="placeholder-tag">Pending owner approval</span>
              </div>
              <h3>Our Vision</h3>
              <p>{COMPANY_INFO.about.visionPlaceholder}</p>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* Core Values */}
      <section className="section section--white" aria-labelledby="values-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">How We Work</span>
            <h2 id="values-heading">Guiding Principles</h2>
            <p className="section-lead">
              Practical business principles that underpin our approach to agricultural
              sourcing and commercial partnerships.
            </p>
          </div>

          <div className="grid-4">
            {COMPANY_INFO.values.map((value) => {
              const Icon = VALUE_ICONS[value.id] || ShieldCheck;
              return (
                <article key={value.id} className="value-item">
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

      <CallToActionSection
        title="Explore Our Services and Commodity Categories"
        description="Review our four core agricultural trading services or browse the illustrative commodity catalogue to prepare an enquiry."
        primaryAction={{ label: 'Our Services', to: '/services' }}
        secondaryAction={{ label: 'Explore Commodities', to: '/commodities' }}
      />
    </>
  );
}
