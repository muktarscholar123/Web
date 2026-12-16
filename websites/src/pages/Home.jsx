import { ArrowRight, CheckCircle2, ClipboardCheck, Layers, Scale, ShieldCheck } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import HeroSection from '../components/home/HeroSection';
import ServiceCard from '../components/home/ServiceCard';
import FeaturedCommodityCard from '../components/home/FeaturedCommodityCard';
import CallToActionSection from '../components/home/CallToActionSection';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';

const WHY_ICONS = [ClipboardCheck, Layers, Scale, CheckCircle2];

export default function Home() {
  const { products, services, siteContent } = useSiteData();

  usePageTitle(
    'Home',
    'MUKSAFAL Agric & Trading — Official company website showcasing agricultural products, bulk trading, sourcing, logistics, and quality control services.'
  );

  const featuredProducts = products.filter((item) => item.featured).slice(0, 6);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3);
  const displayServices = services.slice(0, 4);

  return (
    <>
      <HeroSection
        badge={siteContent.companyName || 'MUKSAFAL Agric & Trading'}
        title={siteContent.heroHeadline}
        subtitle={siteContent.heroIntro}
        primaryCta={{ label: 'Explore Our Products', to: '/products' }}
        secondaryCta={{ label: 'Contact Us', to: '/contact' }}
        imageSrc="/images/hero-agriculture.jpg"
        imageAlt="Sunlit agricultural farmland with thriving green crop rows under golden harvest light"
      />

      {/* Company Introduction */}
      <section className="section section--white" aria-labelledby="intro-heading">
        <PageContainer className="split-grid">
          <div>
            <span className="section-eyebrow">About MUKSAFAL</span>
            <h2 id="intro-heading">Structured Agricultural Trade Built on Clarity</h2>
            <p>{siteContent.aboutIntro}</p>
            <p className="section-lead" style={{ marginBottom: '1.5rem' }}>
              {siteContent.shortDescription}
            </p>
            <Button to="/about" variant="outline" size="medium">
              Read More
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

      {/* Featured Products */}
      <section className="section" aria-labelledby="featured-products-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Our Products</span>
            <h2 id="featured-products-heading">Featured Agricultural Products</h2>
            <p className="section-lead">
              Explore agricultural products presented by MUKSAFAL Agric &amp; Trading. Select any
              product to inspect specifications or submit an enquiry.
            </p>
          </div>

          <div className="grid-3">
            {displayProducts.map((product) => (
              <FeaturedCommodityCard key={product.id} commodity={product} />
            ))}
          </div>

          <div className="section-footer-action">
            <Button to="/products" variant="primary" size="large">
              View All Products
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>
        </PageContainer>
      </section>

      {/* Our Services */}
      <section className="section section--white" aria-labelledby="services-overview-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Our Services</span>
            <h2 id="services-overview-heading">Agricultural Trading &amp; Supply Services</h2>
            <p className="section-lead">
              Structured services supporting agricultural sourcing, commercial supply, logistics
              coordination, and quality standards.
            </p>
          </div>

          <div className="grid-4">
            {displayServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Why Choose MUKSAFAL */}
      <section className="section section--subtle" aria-labelledby="why-us-heading">
        <PageContainer>
          <div className="section-header section-header--center">
            <span className="section-eyebrow">Why Choose MUKSAFAL</span>
            <h2 id="why-us-heading">Focused on Practical Commercial Supply</h2>
            <p className="section-lead">
              Straightforward processes designed to help buyers and partners align clearly on
              product specifications, volumes, and delivery schedules.
            </p>
          </div>

          <div className="grid-4">
            {(siteContent.whyChooseUs || []).map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <article key={item.id || item.title} className="capability-card">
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

      {/* Business Highlights (editable capabilities, zero invented statistics) */}
      <section className="section section--white" aria-labelledby="highlights-heading">
        <PageContainer>
          <div className="section-header">
            <span className="section-eyebrow">Business Highlights</span>
            <h2 id="highlights-heading">How We Support Agricultural Buyers</h2>
            <p className="section-lead">
              Clear communication, direct company engagement, and structured commercial enquiries.
            </p>
          </div>
          <div className="grid-3">
            {(siteContent.businessHighlights || []).map((item) => (
              <article
                key={item.id || item.title}
                className="rounded-xl border border-brand-border bg-brand-offwhite p-6"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-forest text-brand-gold">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-brand-forest">{item.title}</h3>
                <p className="text-sm text-brand-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Call to Action */}
      <CallToActionSection
        title="Ready to Explore Products or Request a Quotation?"
        description="Browse MUKSAFAL's agricultural products, submit a detailed quotation request, or contact our team directly to discuss your supply requirements."
        primaryAction={{ label: 'Request a Quote', to: '/request-a-quote' }}
        secondaryAction={{ label: 'Contact Us', to: '/contact' }}
      />
    </>
  );
}
