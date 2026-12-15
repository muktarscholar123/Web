import { ArrowLeft } from 'lucide-react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/common/Button';
import { usePageTitle } from '../utils/usePageTitle';

export default function NotFound() {
  usePageTitle('Page Not Found');

  return (
    <section className="section">
      <PageContainer>
        <div className="empty-state">
          <span className="section-eyebrow">404</span>
          <h1>Page Not Found</h1>
          <p className="empty-state__text">
            The page you requested could not be found. Return to the home page or browse
            our sample agricultural commodities.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Button to="/" variant="primary" size="medium">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Home
            </Button>
            <Button to="/commodities" variant="outline" size="medium">
              Explore Commodities
            </Button>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
