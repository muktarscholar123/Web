import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import { usePageTitle } from '../utils/usePageTitle';

export default function PrivacyPolicy() {
  usePageTitle(
    'Privacy Policy',
    'Privacy policy explaining how MUKSAFAL Agric & Trading handles customer enquiry and quotation details.'
  );

  return (
    <>
      <PageHeading
        eyebrow="Legal Information"
        title="Privacy Policy"
        intro="How MUKSAFAL Agric & Trading collects, uses, and protects information submitted through our website."
      />
      <section className="section">
        <PageContainer>
          <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-brand-border bg-white p-6 shadow-xs md:p-10">
            <p className="rounded-lg border border-brand-gold bg-brand-gold-soft px-4 py-3 text-sm text-brand-forest">
              <strong>Policy Notice:</strong> Review and finalise this policy wording with
              MUKSAFAL Agric &amp; Trading management prior to production launch.
            </p>
            <div>
              <h2>1. Information We Collect</h2>
              <p className="text-sm text-brand-muted">
                When you submit a product enquiry, service enquiry, quotation request, or general
                contact message on this website, we collect only the details you provide—such as
                your name, organisation name, email address, phone number, requested product or
                service, quantity, delivery location, and message.
              </p>
            </div>
            <div>
              <h2>2. How We Use Submitted Information</h2>
              <p className="text-sm text-brand-muted">
                Submitted details are used solely by authorised MUKSAFAL Agric &amp; Trading staff
                to respond to your enquiry, prepare commercial quotations, and coordinate
                requested agricultural supply or services.
              </p>
            </div>
            <div>
              <h2>3. Data Protection &amp; Access Control</h2>
              <p className="text-sm text-brand-muted">
                Enquiries and quotation requests are stored securely in Cloud Firestore and are
                restricted strictly to authorised MUKSAFAL administrators. Public visitors cannot
                view submitted enquiries. We do not sell customer contact details to third parties.
              </p>
            </div>
            <div>
              <h2>4. Contact Regarding Privacy</h2>
              <p className="text-sm text-brand-muted">
                To request updates or deletion of an enquiry you submitted, please contact
                MUKSAFAL Agric &amp; Trading through our Contact Us page.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
