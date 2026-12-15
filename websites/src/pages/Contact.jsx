import { ArrowRight, Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import ContactForm from '../components/forms/ContactForm';
import { COMPANY_INFO } from '../data/company';
import { usePageTitle } from '../utils/usePageTitle';

export default function Contact() {
  usePageTitle('Contact Us');

  return (
    <>
      <PageHeading
        eyebrow="Contact Us"
        title="Get in Touch With MUKSAFAL Agric & Trading"
        intro="View company contact placeholders and test our locally validated general enquiry form."
      />

      <section className="section" aria-label="Contact information and general enquiry form">
        <PageContainer className="two-col-layout">
          <ContactForm />

          <aside className="side-panel" aria-label="Company contact details">
            <div>
              <span className="section-eyebrow">Contact Details</span>
              <h2 style={{ fontSize: '1.35rem' }}>Official Information</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                Verified phone numbers, email addresses, physical office details, and
                business hours will replace the placeholders below before launch.
              </p>

              <ul className="contact-detail-list">
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Phone</span>
                    <span className="contact-detail-item__value">
                      {COMPANY_INFO.contact.phone}
                    </span>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Email</span>
                    <span className="contact-detail-item__value">
                      {COMPANY_INFO.contact.email}
                    </span>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Office Address</span>
                    <span className="contact-detail-item__value">
                      {COMPANY_INFO.contact.address}
                    </span>
                  </div>
                </li>
                <li className="contact-detail-item">
                  <span className="contact-detail-item__icon" aria-hidden="true">
                    <Clock size={18} />
                  </span>
                  <div>
                    <span className="contact-detail-item__label">Business Hours</span>
                    <span className="contact-detail-item__value">
                      {COMPANY_INFO.contact.businessHours}
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="placeholder-box" role="note">
              <div className="placeholder-box__title">
                <Info size={16} aria-hidden="true" />
                <span>Office Location Map</span>
              </div>
              <p style={{ marginBottom: 0 }}>
                A location map is omitted in this preview until MUKSAFAL Agric &amp; Trading
                supplies a verified office address.
              </p>
            </div>

            <div>
              <Button to="/request-a-quote" variant="secondary" size="medium" fullWidth>
                Looking for a Commodity Quote?
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
