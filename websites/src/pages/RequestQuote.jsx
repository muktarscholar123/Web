import { useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, ClipboardList, Mail, Phone } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import Button from '../components/common/Button';
import QuoteRequestForm from '../components/forms/QuoteRequestForm';
import { COMPANY_INFO } from '../data/company';
import { usePageTitle } from '../utils/usePageTitle';

export default function RequestQuote() {
  usePageTitle('Request a Quote');

  const location = useLocation();
  const [searchParams] = useSearchParams();

  const initialCommodity =
    location.state?.commodity || searchParams.get('commodity') || '';

  return (
    <>
      <PageHeading
        eyebrow="Commercial Enquiries"
        title="Request a Quote"
        intro="Prepare your commodity sourcing enquiry by specifying your target commodity, estimated quantity, unit, and delivery location."
      />

      <section className="section" aria-label="Quote enquiry form and guidance">
        <PageContainer className="two-col-layout">
          <QuoteRequestForm initialCommodity={initialCommodity} />

          <aside className="side-panel" aria-label="Quote preparation guidance">
            <div>
              <span className="section-eyebrow">Helpful Details</span>
              <h2 style={{ fontSize: '1.35rem' }}>What to Include in a Quote Enquiry</h2>
              <ul className="info-list">
                <li>Select the target commodity or choose “Other” and describe it in notes.</li>
                <li>Provide your estimated quantity in metric tons or standard bags.</li>
                <li>Specify your preferred delivery destination or receiving port.</li>
                <li>Add any preferred packaging, grade, or delivery window details in notes.</li>
              </ul>
            </div>

            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--color-border)',
              }}
            >
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ClipboardList size={18} aria-hidden="true" />
                <span>Direct Contact Placeholders</span>
              </h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                Because this frontend demo does not transmit enquiries, verified company
                contact details will be published below once confirmed by MUKSAFAL Agric
                &amp; Trading.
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
              </ul>
            </div>

            <div>
              <Button to="/commodities" variant="outline" size="small" fullWidth>
                Browse Sample Commodities
                <ArrowRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </aside>
        </PageContainer>
      </section>
    </>
  );
}
