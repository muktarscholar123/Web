import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import AdminRoute from '../components/auth/AdminRoute';
import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import ServiceDetails from '../pages/ServiceDetails';
import Commodities from '../pages/Commodities';
import ProductDetails from '../pages/ProductDetails';
import RequestQuote from '../pages/RequestQuote';
import Contact from '../pages/Contact';
import PrivacyPolicy from '../pages/PrivacyPolicy';
import TermsOfUse from '../pages/TermsOfUse';
import NotFound from '../pages/NotFound';

const AdminLogin = lazy(() => import('../pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));

function AdminSuspenseFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-offwhite text-sm text-brand-muted">
      Loading administrator portal...
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public MUKSAFAL Agric & Trading Company Website */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Commodities />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/commodities" element={<Navigate to="/products" replace />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
        <Route path="/request-a-quote" element={<RequestQuote />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Private MUKSAFAL Staff Administrator Portal (code-split) */}
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<AdminSuspenseFallback />}>
            <AdminLogin />
          </Suspense>
        }
      />
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<AdminSuspenseFallback />}>
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          </Suspense>
        }
      />
    </Routes>
  );
}
