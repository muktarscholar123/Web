import PageContainer from '../components/layout/PageContainer';
import PageHeading from '../components/common/PageHeading';
import { usePageTitle } from '../utils/usePageTitle';

export default function TermsOfUse() {
  usePageTitle(
    'Terms of Use',
    'Terms of use governing the MUKSAFAL Agric & Trading official company website.'
  );

  return (
    <>
      <PageHeading
        eyebrow="Legal Information"
        title="Terms of Use"
        intro="General terms governing your use of the MUKSAFAL Agric & Trading company website."
      />
      <section className="section">
        <PageContainer>
          <div className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-brand-border bg-white p-6 shadow-xs md:p-10">
            <p className="rounded-lg border border-brand-gold bg-brand-gold-soft px-4 py-3 text-sm text-brand-forest">
              <strong>Terms Notice:</strong> Review and finalise these terms with MUKSAFAL Agric
              &amp; Trading legal/management advisors prior to production launch.
            </p>
            <div>
              <h2>1. Website Purpose</h2>
              <p className="text-sm text-brand-muted">
                This website serves as the official company showcase and enquiry portal for
                MUKSAFAL Agric &amp; Trading. Product descriptions, specifications, and
                availability indicators are informational and do not constitute a binding online
                sale contract.
              </p>
            </div>
            <div>
              <h2>2. Quotations &amp; Commercial Agreements</h2>
              <p className="text-sm text-brand-muted">
                Submitting a quotation request or enquiry generates a reference for communication
                with MUKSAFAL Agric &amp; Trading. Final pricing, volumes, specifications, and
                delivery schedules are confirmed directly in written commercial agreements.
              </p>
            </div>
            <div>
              <h2>3. Acceptable Use</h2>
              <p className="text-sm text-brand-muted">
                Visitors agree not to misuse contact forms, attempt unauthorised access to
                administrative endpoints, or submit misleading or automated spam requests.
              </p>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
