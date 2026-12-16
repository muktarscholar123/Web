import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Loader2, ShieldCheck, Wheat } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import FormField from '../../components/common/FormField';
import FormNotice from '../../components/forms/FormNotice';
import Button from '../../components/common/Button';
import { usePageTitle } from '../../utils/usePageTitle';

export default function AdminLogin() {
  const { isAdmin, isFirebaseConfigured, login, resetPassword } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  usePageTitle('Administrator Login', 'Private staff sign-in portal for MUKSAFAL Agric & Trading.');

  if (isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setError('');
    setInfo('');

    if (!email.trim() || !password) {
      setError('Please enter both your administrator email address and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Sign-in failed. Verify your administrator credentials.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleResetPassword() {
    setError('');
    setInfo('');
    if (!email.trim()) {
      setError('Enter your administrator email address first to receive a password reset link.');
      return;
    }
    try {
      await resetPassword(email.trim());
      setInfo('If an authorised administrator account exists for this email, a password reset email has been sent.');
    } catch (err) {
      setError(err.message || 'Unable to send password reset email.');
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-center bg-brand-offwhite px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-6 text-center">
          <Link to="/" className="inline-flex items-center gap-3 text-brand-forest no-underline">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-forest text-brand-gold">
              <Wheat className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-left leading-tight">
              <span className="block font-heading text-lg font-extrabold tracking-wide text-brand-forest">
                MUKSAFAL
              </span>
              <span className="block text-xs font-semibold uppercase tracking-wider text-brand-leaf">
                Staff Admin Portal
              </span>
            </span>
          </Link>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center gap-2 text-brand-forest">
            <ShieldCheck className="h-5 w-5 text-brand-leaf" aria-hidden="true" />
            <h1 className="m-0 text-xl font-bold text-brand-forest">Administrator Sign In</h1>
          </div>
          <p className="mb-5 text-sm text-brand-muted">
            Restricted to authorised MUKSAFAL Agric &amp; Trading staff. Public registration is
            disabled.
          </p>

          {!isFirebaseConfigured ? (
            <FormNotice variant="demo" title="Firebase Configuration Needed">
              Add your Firebase Web SDK keys to <code>.env</code> and service account credentials
              to <code>backend/.env</code> (see <code>docs/DEPLOYMENT_GUIDE.md</code>) to enable
              live administrator login.
            </FormNotice>
          ) : null}

          {error ? (
            <FormNotice variant="error" title="Sign-in Notice">
              {error}
            </FormNotice>
          ) : null}

          {info ? (
            <FormNotice variant="validated" title="Password Reset">
              {info}
            </FormNotice>
          ) : null}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <FormField id="admin-email" label="Administrator Email" required>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@muksafal.com"
                className="form-field__control"
              />
            </FormField>

            <FormField id="admin-password" label="Password" required>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="form-field__control"
              />
            </FormField>

            <Button type="submit" variant="primary" size="large" fullWidth disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Signing in...</span>
                </>
              ) : (
                'Sign In to Dashboard'
              )}
            </Button>

            <div className="flex items-center justify-between pt-2 text-xs">
              <button
                type="button"
                onClick={handleResetPassword}
                className="inline-flex items-center gap-1 font-semibold text-brand-leaf hover:text-brand-forest hover:underline"
              >
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Forgot password?</span>
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-1 font-semibold text-brand-muted hover:text-brand-forest"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to website</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
