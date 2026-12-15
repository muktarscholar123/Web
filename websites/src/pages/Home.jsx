import { ArrowRight, CheckCircle2, ClipboardCheck, Layers, Scale } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import HeroSection from '../components/home/HeroSection';
import ServiceCard from '../components/home/ServiceCard';
import FeaturedCommodityCard from '../components/home/FeaturedCommodityCard';
import CallToActionSection from '../components/home/CallToActionSection';
import { COMPANY_INFO } from '../data/company';
import { SERVICES } from '../data/services';
import { COMMODITIES } from '../data/commodities';
import { usePageTitle } from '../utils/usePageTitle';

const CAPABILITY_ICONS = {
  'sourcing-focus': ClipboardCheck,
  'bulk-handling': Layers,
  'clear-communication': Scale,
  'quality-mindset': CheckCircle2,
};

export default function Home() {
  usePageTitle('Home');
  const featuredCommodities = COMMODITIES.filter((item) => item.featured);

  return (
    <>
      <HeroSection
        badge="MUKSAFAL Agric & Trading"
        title="Dependable Agricultural Sourcing and Bulk Commodity Trading"
        subtitle="Supporting commercial buyers, processors, and trade partners with structured agricultural sourcing, bulk commodity trading, supply coordination, and quality-focused handling."
        primaryCta={{ label: 'Explore Commodities', to: '/commodities' }}
        secondaryCta={{ label: 'Request a Quote', to: '/request-a-quote' }}
        imageSrc="/images/hero-agriculture.jpg"
        imageAlt="Sunlit agricultural farmland with thriving green crop rows under golden harvest light"
      />

      {/* Company introduction */}
      <section className="section section--white" aria-labelledby="intro-heading">
        <PageContainer className="split-grid">
          <div>
            <span className="section-eyebrow">About MUKSAFAL</span>
            <h2 id="intro-heading">Structured Agricultural Trade Built on Clarity</h2>
            <p>
              <strong>MUKSAFAL Agric &amp; Trading</strong> focuses on agricultural sourcing,
              bulk commodity trading, supply chain coordination, and quality-focused trade
              operations for commercial buyers and partners.
            </p>
            <p className="section-lead" style={{ marginBottom: '1.5rem' }}>
              Whether you are evaluating raw grains, cash crops, livestock feed ingredients, or
              processed agricultural goods, our website makes it straightforward to review
              illustrative commodity categories and prepare a quote enquiry.
            </p>
            <Button to="/about" variant="outline" size="medium">
              Learn More About Us
              <ArrowRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className="feature-image-frame">
            <img
              src="/images/about-storage.jpg"
              alt="Neatly stacked woven agricultural grain sacks stored on wooden pallets in a bright warehouse"
              loading="lazy"
              width="960"
              height="540"
            />
          </div>
        </PageContainer>
      </section>

      {/* Services overview */}
      <section className="section" aria-labelledby="services-overview-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Our Services</span>
            <h2 id="services-overview-heading">Core Agricultural Trading Capabilities</h2>
            <p className="section-lead">
              Explore the four core service pillars that guide how we approach agricultural
              sourcing and bulk commodity supply.
            </p>
          </div>

          <div className="grid-4">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Featured commodities */}
      <section className="section section--white" aria-labelledby="featured-commodities-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Commodity Catalogue</span>
            <h2 id="featured-commodities-heading">Featured Sample Commodities</h2>
            <p className="section-lead">
              Below is an illustrative selection from our sample commodity catalogue. Final
              specifications, origins, and availability are confirmed directly upon enquiry.
            </p>
          </div>

          <div className="grid-3">
            {featuredCommodities.map((commodity) => (
              <FeaturedCommodityCard key={commodity.id} commodity={commodity} />
            ))}
          </div>

          <div className="section-footer-action">
            <Button to="/commodities" variant="primary" size="large">
              View All Commodities
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </PageContainer>
      </section>

      {/* Why work with us — neutral capability statements per SITE_MAP_AND_PAGE_SPECIFICATIONS.md */}
      <section className="section section--subtle" aria-labelledby="why-us-heading">
        <PageContainer>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Why Work With Us</span>
            <h2 id="why-us-heading">Focused on Practical Commercial Supply</h2>
            <p className="section-lead">
              Straightforward processes designed to help buyers and suppliers align clearly on
              product requirements and logistics.
            </p>
          </div>

          <div className="grid-4">
            {COMPANY_INFO.capabilities.map((item) => {
              const Icon = CAPABILITY_ICONS[item.id] || CheckCircle2;
              return (
                <article key={item.id} className="capability-card">
                  <div className="capability-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="capability-card__text">{item.description}</p>
                </article>
              );
            })}
          </div>
        </PageContainer>
      </section>

      {/* Conversion CTA */}
      <CallToActionSection
        title="Ready to Discuss Sourcing or Bulk Supply?"
        description="Outline your commodity requirements, estimated quantities, and preferred delivery destination using our quote enquiry preview, or reach out via our contact page."
        primaryAction={{ label: 'Request a Quote', to: '/request-a-quote' }}
        secondaryAction={{ label: 'Contact Us', to: '/contact' }}
      />
    </>
  );
}
