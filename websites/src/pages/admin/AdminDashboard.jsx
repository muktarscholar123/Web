import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  ExternalLink,
  FileText,
  FolderTree,
  Globe,
  KeyRound,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  Menu,
  Package,
  Pencil,
  PlusCircle,
  Settings,
  Trash2,
  Wheat,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/SiteDataContext';
import { companyApi } from '../../services/api';
import Button from '../../components/common/Button';
import FormNotice from '../../components/forms/FormNotice';
import AdminProductForm from '../../components/admin/AdminProductForm';
import AdminServiceForm from '../../components/admin/AdminServiceForm';
import AdminCategoriesPanel from '../../components/admin/AdminCategoriesPanel';
import AdminEnquiriesPanel from '../../components/admin/AdminEnquiriesPanel';
import AdminQuotesPanel from '../../components/admin/AdminQuotesPanel';
import AdminSiteContentPanel from '../../components/admin/AdminSiteContentPanel';
import { formatDateShort } from '../../utils/whatsapp';
import { usePageTitle } from '../../utils/usePageTitle';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'add-product', label: 'Add Product', icon: PlusCircle },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'add-service', label: 'Add Service', icon: PlusCircle },
  { id: 'product-categories', label: 'Product Categories', icon: FolderTree },
  { id: 'service-categories', label: 'Service Categories', icon: FolderTree },
  { id: 'enquiries', label: 'Customer Enquiries', icon: Mail },
  { id: 'quotes', label: 'Quote Requests', icon: FileText },
  { id: 'website-content', label: 'Website Content', icon: Globe },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboard() {
  const { adminProfile, logout, resetPassword } = useAuth();
  const { siteContent, refreshSiteData } = useSiteData();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [dashboardData, setDashboardData] = useState(null);
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [productCategories, setProductCategories] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingService, setEditingService] = useState(null);
  const [resetNotice, setResetNotice] = useState('');

  usePageTitle('Administrator Dashboard', 'Private MUKSAFAL Agric & Trading staff management console.');

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [dashRes, prodRes, svcRes, catRes, enqRes, quoteRes] = await Promise.all([
        companyApi.getAdminDashboard(),
        companyApi.getProducts({ includeUnpublished: true, limit: 100 }),
        companyApi.getServices({ includeUnpublished: true }),
        companyApi.getCategories(),
        companyApi.getEnquiries(),
        companyApi.getQuotes(),
      ]);
      setDashboardData(dashRes.data);
      setProducts(prodRes.data || []);
      setServices(svcRes.data || []);
      setProductCategories(catRes.data?.productCategories || []);
      setServiceCategories(catRes.data?.serviceCategories || []);
      setEnquiries(enqRes.data || []);
      setQuotes(quoteRes.data || []);
    } catch (err) {
      setError(err.message || 'Unable to load administrator data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  function selectTab(tabId) {
    setActiveTab(tabId);
    setEditingProduct(null);
    setEditingService(null);
    setSidebarOpen(false);
  }

  async function handleToggleProductPublish(prod) {
    try {
      await companyApi.updateProduct(prod.id, { isPublished: !prod.isPublished });
      await Promise.all([loadAll(), refreshSiteData()]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleQuickAvailability(prod, availabilityStatus) {
    const labelMap = {
      available: 'Available',
      seasonal: 'Seasonal Availability',
      upon_enquiry: 'Available Upon Enquiry',
      unavailable: 'Currently Unavailable',
    };
    try {
      await companyApi.updateProduct(prod.id, {
        availabilityStatus,
        availabilityText: labelMap[availabilityStatus],
      });
      await Promise.all([loadAll(), refreshSiteData()]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteProduct(prod) {
    if (!window.confirm(`Delete product "${prod.name}" permanently?`)) return;
    try {
      await companyApi.deleteProduct(prod.id);
      await Promise.all([loadAll(), refreshSiteData()]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleToggleServicePublish(svc) {
    try {
      await companyApi.updateService(svc.id, { isPublished: !svc.isPublished });
      await Promise.all([loadAll(), refreshSiteData()]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteService(svc) {
    if (!window.confirm(`Delete service "${svc.name}" permanently?`)) return;
    try {
      await companyApi.deleteService(svc.id);
      await Promise.all([loadAll(), refreshSiteData()]);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handlePasswordReset() {
    if (!adminProfile?.email) return;
    setResetNotice('');
    try {
      await resetPassword(adminProfile.email);
      setResetNotice(`Password reset email sent to ${adminProfile.email}.`);
    } catch (err) {
      setResetNotice(err.message || 'Unable to send password reset email.');
    }
  }

  const metrics = dashboardData?.metrics || {};
  const recentActivity = dashboardData?.recentActivity || [];

  return (
    <div className="flex min-h-screen bg-brand-offwhite">
      {/* Desktop & Mobile Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-brand-forest text-white transition-transform lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
          <Link to="/" className="flex items-center gap-2.5 text-white no-underline">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-brand-gold">
              <Wheat className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-sm font-extrabold tracking-wide text-white">
                MUKSAFAL
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                Admin Dashboard
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-white/80 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Administrator navigation">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  isActive
                    ? 'bg-brand-gold text-brand-forest font-semibold'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/15 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-white/90 transition hover:bg-red-700/80 hover:text-white"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-brand-border bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-lg border border-brand-border p-2 text-brand-forest lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <div>
              <h1 className="m-0 text-lg font-bold text-brand-forest">
                {SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label || 'Dashboard'}
              </h1>
              <p className="m-0 text-xs text-brand-muted">
                Signed in as {adminProfile?.email || 'MUKSAFAL Administrator'}
              </p>
            </div>
          </div>

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-brand-border px-3 py-1.5 text-xs font-semibold text-brand-forest transition hover:bg-brand-subtle"
          >
            <span>View Public Website</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {error ? (
            <FormNotice variant="error" title="Administrator Notice">
              {error}
            </FormNotice>
          ) : null}

          {loading ? (
            <div className="flex items-center justify-center py-16 text-brand-muted">
              <Loader2 className="mr-2 h-5 w-5 animate-spin text-brand-forest" aria-hidden="true" />
              <span>Loading dashboard data...</span>
            </div>
          ) : null}

          {/* 1. DASHBOARD OVERVIEW */}
          {!loading && activeTab === 'dashboard' ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  { label: 'Total Products', value: metrics.totalProducts ?? 0 },
                  { label: 'Available Products', value: metrics.availableProducts ?? 0 },
                  { label: 'Unavailable Products', value: metrics.unavailableProducts ?? 0 },
                  { label: 'Total Services', value: metrics.totalServices ?? 0 },
                  { label: 'New Enquiries', value: metrics.newEnquiries ?? 0 },
                  { label: 'Pending Quote Requests', value: metrics.pendingQuotes ?? 0 },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-brand-border bg-white p-5 shadow-xs"
                  >
                    <p className="m-0 text-xs font-semibold uppercase tracking-wide text-brand-muted">
                      {stat.label}
                    </p>
                    <p className="mt-2 mb-0 font-heading text-3xl font-extrabold tabular-nums text-brand-forest">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
                <h2 className="mb-4 text-lg font-bold text-brand-forest">Recent Activity</h2>
                {recentActivity.length === 0 ? (
                  <p className="text-sm text-brand-muted">No administrative activity logged yet.</p>
                ) : (
                  <ul className="m-0 list-none divide-y divide-brand-border p-0">
                    {recentActivity.map((log) => (
                      <li key={log.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                        <div>
                          <span className="font-semibold text-brand-forest">{log.summary}</span>
                          <span className="ml-2 text-xs text-brand-muted">({log.adminEmail})</span>
                        </div>
                        <span className="text-xs text-brand-muted">
                          {formatDateShort(log.createdAt)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : null}

          {/* 2. PRODUCTS TABLE */}
          {!loading && activeTab === 'products' && !editingProduct ? (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="primary" size="small" onClick={() => selectTab('add-product')}>
                  Add Product
                </Button>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-xs">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-offwhite text-xs uppercase text-brand-muted">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Availability</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Added</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-8 text-center text-brand-muted">
                          No products added yet.
                        </td>
                      </tr>
                    ) : (
                      products.map((prod) => (
                        <tr key={prod.id} className="hover:bg-brand-offwhite/60">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={prod.images?.[0]?.url || '/images/commodity-maize.jpg'}
                                alt={prod.name}
                                className="h-10 w-12 rounded-md object-cover"
                              />
                              <span className="font-semibold text-brand-forest">{prod.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-brand-muted">{prod.category}</td>
                          <td className="px-4 py-3">
                            <select
                              aria-label={`Availability for ${prod.name}`}
                              value={prod.availabilityStatus || 'upon_enquiry'}
                              onChange={(e) => handleQuickAvailability(prod, e.target.value)}
                              className="rounded-md border border-brand-border bg-white px-2 py-1 text-xs font-medium text-brand-forest"
                            >
                              <option value="available">Available</option>
                              <option value="seasonal">Seasonal</option>
                              <option value="upon_enquiry">Upon Enquiry</option>
                              <option value="unavailable">Unavailable</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleToggleProductPublish(prod)}
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                prod.isPublished
                                  ? 'bg-emerald-50 text-brand-forest'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {prod.isPublished ? 'Published' : 'Draft'}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-xs text-brand-muted">
                            {formatDateShort(prod.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <Link
                                to={`/products/${prod.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-md border border-brand-border px-2 py-1 text-xs font-semibold text-brand-forest hover:bg-brand-subtle"
                              >
                                View
                              </Link>
                              <button
                                type="button"
                                onClick={() => setEditingProduct(prod)}
                                className="inline-flex items-center gap-1 rounded-md border border-brand-border px-2 py-1 text-xs font-semibold text-brand-forest hover:bg-brand-subtle"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(prod)}
                                className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {/* 3. ADD / EDIT PRODUCT */}
          {!loading && (activeTab === 'add-product' || editingProduct) ? (
            <AdminProductForm
              product={editingProduct}
              categories={productCategories}
              onSaved={async () => {
                setEditingProduct(null);
                setActiveTab('products');
                await Promise.all([loadAll(), refreshSiteData()]);
              }}
              onCancel={() => {
                setEditingProduct(null);
                setActiveTab('products');
              }}
            />
          ) : null}

          {/* 4. SERVICES TABLE */}
          {!loading && activeTab === 'services' && !editingService ? (
            <div className="space-y-4">
              <div className="flex justify-end">
                <Button variant="primary" size="small" onClick={() => selectTab('add-service')}>
                  Add Service
                </Button>
              </div>
              <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-xs">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-brand-border bg-brand-offwhite text-xs uppercase text-brand-muted">
                    <tr>
                      <th className="px-4 py-3">Service</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Added</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-border">
                    {services.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-brand-muted">
                          No services added yet.
                        </td>
                      </tr>
                    ) : (
                      services.map((svc) => (
                        <tr key={svc.id} className="hover:bg-brand-offwhite/60">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <img
                                src={svc.images?.[0]?.url || '/images/hero-agriculture.jpg'}
                                alt={svc.name}
                                className="h-10 w-12 rounded-md object-cover"
                              />
                              <span className="font-semibold text-brand-forest">{svc.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-brand-muted">{svc.category || '—'}</td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleToggleServicePublish(svc)}
                              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                svc.isPublished
                                  ? 'bg-emerald-50 text-brand-forest'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {svc.isPublished ? 'Published' : 'Draft'}
                            </button>
                          </td>
                          <td className="px-4 py-3 text-xs text-brand-muted">
                            {formatDateShort(svc.createdAt)}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <Link
                                to={`/services/${svc.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-md border border-brand-border px-2 py-1 text-xs font-semibold text-brand-forest hover:bg-brand-subtle"
                              >
                                View
                              </Link>
                              <button
                                type="button"
                                onClick={() => setEditingService(svc)}
                                className="inline-flex items-center gap-1 rounded-md border border-brand-border px-2 py-1 text-xs font-semibold text-brand-forest hover:bg-brand-subtle"
                              >
                                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteService(svc)}
                                className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {/* 5. ADD / EDIT SERVICE */}
          {!loading && (activeTab === 'add-service' || editingService) ? (
            <AdminServiceForm
              service={editingService}
              categories={serviceCategories}
              onSaved={async () => {
                setEditingService(null);
                setActiveTab('services');
                await Promise.all([loadAll(), refreshSiteData()]);
              }}
              onCancel={() => {
                setEditingService(null);
                setActiveTab('services');
              }}
            />
          ) : null}

          {/* 6 & 7. CATEGORIES */}
          {!loading && activeTab === 'product-categories' ? (
            <AdminCategoriesPanel
              kind="product"
              categories={productCategories}
              onRefresh={async () => {
                await Promise.all([loadAll(), refreshSiteData()]);
              }}
            />
          ) : null}
          {!loading && activeTab === 'service-categories' ? (
            <AdminCategoriesPanel
              kind="service"
              categories={serviceCategories}
              onRefresh={async () => {
                await Promise.all([loadAll(), refreshSiteData()]);
              }}
            />
          ) : null}

          {/* 8. CUSTOMER ENQUIRIES */}
          {!loading && activeTab === 'enquiries' ? (
            <AdminEnquiriesPanel enquiries={enquiries} onRefresh={loadAll} />
          ) : null}

          {/* 9. QUOTE REQUESTS */}
          {!loading && activeTab === 'quotes' ? (
            <AdminQuotesPanel quotes={quotes} onRefresh={loadAll} />
          ) : null}

          {/* 10. WEBSITE CONTENT */}
          {!loading && activeTab === 'website-content' ? (
            <AdminSiteContentPanel siteContent={siteContent} onSaved={refreshSiteData} />
          ) : null}

          {/* 11. SETTINGS */}
          {!loading && activeTab === 'settings' ? (
            <div className="max-w-xl space-y-5 rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
              <h2 className="m-0 text-xl font-bold text-brand-forest">Administrator Settings</h2>
              <div className="space-y-2 rounded-xl border border-brand-border bg-brand-offwhite p-4 text-sm">
                <div>
                  <strong>Name:</strong> {adminProfile?.displayName || 'MUKSAFAL Administrator'}
                </div>
                <div>
                  <strong>Email:</strong> {adminProfile?.email}
                </div>
                <div>
                  <strong>Role:</strong> Verified Administrator (Firebase Custom Claim + Firestore)
                </div>
              </div>
              {resetNotice ? (
                <FormNotice variant="validated" title="Password Reset">
                  {resetNotice}
                </FormNotice>
              ) : null}
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" size="medium" onClick={handlePasswordReset}>
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Send Password Reset Email</span>
                </Button>
                <Button variant="primary" size="medium" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </Button>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
