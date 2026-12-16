import { useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, ClipboardList, Mail, MessageCircle, Phone } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import QuoteRequestForm from '../components/forms/QuoteRequestForm';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';
import { buildWhatsAppLink, isConfirmedContactValue } from '../utils/whatsapp';

export default function RequestQuote() {
  const { siteContent } = useSiteData();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  usePageTitle(
    'Request a Quote',
    'Submit a quotation request to MUKSAFAL Agric & Trading specifying your agricultural product or service, quantity, unit, and delivery location.'
  );

  const initialCommodity =
    location.state?.commodity ||
    searchParams.get('commodity') ||
    searchParams.get('item') ||
    '';

  const contact = siteContent.contact || {};
  const whatsappUrl = buildWhatsAppLink(contact.whatsappNumber, {
    type: 'quote',
    itemName: initialCommodity,
  });

  return (
    <>
      <PageHeading
        eyebrow="Commercial Quotations"
        title="Request a Quote"
        intro="Provide your product or service requirements, estimated quantity, delivery destination, and preferred timeframe to receive a direct quotation from MUKSAFAL Agric & Trading."
      />

      <section className="section" aria-label="Quotation request form and guidance">
        <PageContainer className="two-col-layout">
          <QuoteRequestForm initialCommodity={initialCommodity} />

          <aside className="side-panel" aria-label="Quotation guidance">
            <div>
              <span className="section-eyebrow">Helpful Details</span>
              <h2 style={{ fontSize: '1.35rem' }}>What to Include</h2>
              <ul className="info-list">
                <li>Select the MUKSAFAL product or service you require.</li>
                <li>Specify your estimated quantity and unit of measurement.</li>
                <li>Include your delivery location and preferred timeframe.</li>
                <li>Add packaging, moisture, or grading notes in additional requirements.</li>
              </ul>
            </div>

            <div className="border-t border-brand-border pt-5">
              <h3 className="flex items-center gap-2 text-base font-bold text-brand-forest">
                <ClipboardList size={18} aria-hidden="true" />
                <span>Direct Company Contact</span>
              </h3>
              <ul className="contact-detail-list mt-3">
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Phone</span>
                    {isConfirmedContactValue(contact.phone) ? (
                      <a href={`tel:${contact.phone}`} className="contact-detail-item__value">
                        {contact.phone}
                      </a>
                    ) : (
                      <span className="contact-detail-item__value">{contact.phone}</span>
                    )}
                  </div>
                </li>
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Email</span>
                    {isConfirmedContactValue(contact.email) ? (
                      <a href={`mailto:${contact.email}`} className="contact-detail-item__value">
                        {contact.email}
                      </a>
                    ) : (
                      <span className="contact-detail-item__value">{contact.email}</span>
                    )}
                  </div>
                </li>
              </ul>
              {whatsappUrl ? (
                <div className="mt-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--secondary btn--small btn--full"
                  >
                    <MessageCircle size={15} aria-hidden="true" />
                    <span>Discuss via WhatsApp</span>
                  </a>
                </div>
              ) : null}
            </div>

            <div>
              <Button to="/products" variant="outline" size="small" fullWidth>
                Browse Our Products
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
