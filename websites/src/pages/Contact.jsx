import { ArrowRight, Clock, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import ContactForm from '../components/forms/ContactForm';
import { useSiteData } from '../context/SiteDataContext';
import { usePageTitle } from '../utils/usePageTitle';
import { buildWhatsAppLink, isConfirmedContactValue } from '../utils/whatsapp';

export default function Contact() {
  const { siteContent } = useSiteData();
  const contact = siteContent.contact || {};

  usePageTitle(
    'Contact Us',
    'Contact MUKSAFAL Agric & Trading by phone, email, WhatsApp, or online enquiry form.'
  );

  const whatsappUrl = buildWhatsAppLink(contact.whatsappNumber, { type: 'general' });

  return (
    <>
      <PageHeading
        eyebrow="Contact Us"
        title={`Contact ${siteContent.companyName || 'MUKSAFAL Agric & Trading'}`}
        intro="Reach our team directly with questions about agricultural products, services, partnerships, or commercial supply."
      />

      <section className="section" aria-label="Contact information and general enquiry form">
        <PageContainer className="two-col-layout">
          <ContactForm />

          <aside className="side-panel" aria-label="Company contact details">
            <div>
              <span className="section-eyebrow">Company Contact</span>
              <h2 style={{ fontSize: '1.35rem' }}>{siteContent.companyName}</h2>
              <p className="text-sm text-brand-muted">
                Official details below are managed directly by MUKSAFAL staff via Website Content
                settings.
              </p>

              <ul className="contact-detail-list mt-4">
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
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Office Address</span>
                    <span className="contact-detail-item__value">{contact.address}</span>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Business Hours</span>
                    <span className="contact-detail-item__value">{contact.businessHours}</span>
                  </div>
                </li>
              </ul>

              {whatsappUrl ? (
                <div className="mt-5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--medium btn--full"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              ) : null}
            </div>

            {contact.mapEmbedUrl &&
            contact.mapEmbedUrl.startsWith('https://www.google.com/maps/embed') ? (
              <div className="overflow-hidden rounded-xl border border-brand-border">
                <iframe
                  title="MUKSAFAL Agric & Trading Office Map"
                  src={contact.mapEmbedUrl}
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="placeholder-box" role="note">
                <div className="placeholder-box__title">
                  <Info size={16} aria-hidden="true" />
                  <span>Office Location Map</span>
                </div>
                <p style={{ marginBottom: 0 }}>
                  An interactive map will appear here once MUKSAFAL Agric &amp; Trading adds a
                  confirmed office address and map embed link in the Administrator Dashboard.
                </p>
              </div>
            )}

            <div>
              <Button to="/request-a-quote" variant="secondary" size="medium" fullWidth>
                Need a Detailed Quotation?
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
