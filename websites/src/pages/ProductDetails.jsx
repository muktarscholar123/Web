import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Box, Layers, MessageCircle } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import AvailabilityBadge from '../components/common/AvailabilityBadge';
import EnquiryForm from '../components/forms/EnquiryForm';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';
import { buildWhatsAppLink } from '../utils/whatsapp';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products, siteContent } = useSiteData();

  const product = products.find((p) => p.slug === slug || p.id === slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [slug]);

  usePageTitle(
    product ? product.name : 'Product Not Found',
    product?.shortDescription || 'Product details for MUKSAFAL Agric & Trading.'
  );

  if (!product) {
    return (
      <section className="section">
        <PageContainer>
          <div className="empty-state">
            <h1>Product Not Found</h1>
            <p className="empty-state__text">
              The product you are looking for is not available. Browse our current agricultural
              product catalogue instead.
            </p>
            <Button to="/products" variant="primary" size="medium">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Our Products
            </Button>
          </div>
        </PageContainer>
      </section>
    );
  }

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [{ url: product.image, alt: product.imageAlt }];
  const activeImg = gallery[activeImageIndex] || gallery[0];

  const quotePath = `/request-a-quote?commodity=${encodeURIComponent(product.name)}`;
  const whatsappUrl = buildWhatsAppLink(siteContent.contact?.whatsappNumber, {
    type: 'product',
    itemName: product.name,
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
            <Link to="/products" className="hover:text-brand-forest">
              Our Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-brand-forest">{product.name}</span>
          </nav>
        </PageContainer>
      </section>

      <section className="section">
        <PageContainer>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Image gallery */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-brand-border bg-white shadow-sm">
                <div className="aspect-4/3 bg-brand-subtle">
                  <img
                    src={activeImg.url}
                    alt={activeImg.alt || product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {gallery.length > 1 ? (
                <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
                  {gallery.map((img, idx) => (
                    <button
                      key={`${img.url}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View image ${idx + 1} of ${product.name}`}
                      aria-current={idx === activeImageIndex ? 'true' : undefined}
                      className={`overflow-hidden rounded-lg border-2 transition ${
                        idx === activeImageIndex
                          ? 'border-brand-forest ring-2 ring-brand-gold'
                          : 'border-brand-border opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.url}
                        alt={img.alt || `${product.name} thumbnail ${idx + 1}`}
                        className="aspect-4/3 h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Product information */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs md:p-8">
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-forest px-3 py-1 text-xs font-semibold text-white">
                    {product.category}
                  </span>
                  <AvailabilityBadge
                    status={product.availabilityStatus}
                    text={product.availabilityText}
                  />
                </div>

                <h1 className="mb-3 text-2xl font-bold text-brand-forest md:text-3xl">
                  {product.name}
                </h1>

                <p className="mb-5 whitespace-pre-line text-brand-ink">
                  {product.fullDescription || product.shortDescription}
                </p>

                {/* Packaging & Supply info */}
                <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {product.packaging ? (
                    <div className="rounded-xl border border-brand-border bg-brand-offwhite p-4">
                      <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-leaf">
                        <Box className="h-4 w-4" aria-hidden="true" />
                        <span>Packaging</span>
                      </div>
                      <p className="mb-0 text-sm text-brand-ink">{product.packaging}</p>
                    </div>
                  ) : null}
                  {product.supplyInfo ? (
                    <div className="rounded-xl border border-brand-border bg-brand-offwhite p-4">
                      <div className="mb-1 flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-brand-leaf">
                        <Layers className="h-4 w-4" aria-hidden="true" />
                        <span>Supply Information</span>
                      </div>
                      <p className="mb-0 text-sm text-brand-ink">{product.supplyInfo}</p>
                    </div>
                  ) : null}
                </div>

                {/* Specifications Table */}
                {product.specifications && product.specifications.length > 0 ? (
                  <div className="mb-6">
                    <h2 className="mb-3 text-base font-bold text-brand-forest">
                      Product Specifications
                    </h2>
                    <dl className="divide-y divide-brand-border rounded-xl border border-brand-border">
                      {product.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className="grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-3"
                        >
                          <dt className="font-semibold text-brand-forest">{spec.label}</dt>
                          <dd className="m-0 text-brand-muted sm:col-span-2">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ) : null}

                {product.isSample ? (
                  <p className="mb-5 rounded-lg border border-brand-gold bg-brand-gold-soft px-3 py-2 text-xs text-brand-forest">
                    Illustrative sample entry — final product specifications and availability are
                    confirmed directly by MUKSAFAL Agric &amp; Trading.
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-3">
                  <Button
                    to={quotePath}
                    state={{ commodity: product.name }}
                    variant="primary"
                    size="large"
                  >
                    Request a Quote
                    <ArrowRight size={17} aria-hidden="true" />
                  </Button>
                  <a href="#enquire" className="btn btn--outline btn--large">
                    Enquire About This Product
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

          {/* Inline Product Enquiry Form */}
          <div className="mt-12 max-w-3xl">
            <EnquiryForm
              enquiryType="product"
              itemOfInterest={product.name}
              itemSlug={product.slug}
              heading={`Enquire About ${product.name}`}
            />
          </div>
        </PageContainer>
      </section>
    </>
  );
}
