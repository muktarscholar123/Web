import { Link } from 'react-router-dom';
import { Loader2, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PageContainer from '../layout/PageContainer';

export default function AdminRoute({ children }) {
  const { isAuthenticated, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-8 text-brand-muted">
        <Loader2 className="mr-2 h-5 w-5 animate-spin text-brand-forest" aria-hidden="true" />
        <span>Verifying administrator privileges...</span>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <section className="py-16">
        <PageContainer>
          <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="mb-2 text-2xl font-bold text-brand-forest">Administrator Access Required</h1>
            <p className="mb-6 text-sm text-brand-muted">
              This moderation console is restricted to verified MUKSAFAL administrators. Admin
              privileges are verified server-side via Firebase Admin custom claims.
            </p>
            <Link
              to="/marketplace"
              className="inline-flex items-center justify-center rounded-lg bg-brand-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-leaf"
            >
              Return to Marketplace
            </Link>
          </div>
        </PageContainer>
      </section>
    );
  }

  return children;
}
