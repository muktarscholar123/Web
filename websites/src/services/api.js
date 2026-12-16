import { auth } from './firebase';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(
  /\/$/,
  ''
);

export class ApiError extends Error {
  constructor(message, status, code, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function getAdminAuthHeaders(requireAuth = false) {
  const user = auth?.currentUser;
  if (!user) {
    if (requireAuth) {
      throw new ApiError('Administrator sign-in is required.', 401, 'UNAUTHORIZED');
    }
    return {};
  }
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

export async function apiRequest(path, { method = 'GET', body, authRequired = false } = {}) {
  const authHeaders = await getAdminAuthHeaders(authRequired);
  const headers = {
    ...authHeaders,
    ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(
      'Unable to connect to the MUKSAFAL backend API. Ensure the Express server and Firebase configuration are active.',
      0,
      'NETWORK_ERROR'
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || payload?.success === false) {
    const errObj = payload?.error || {};
    throw new ApiError(
      errObj.message || `Request failed (${response.status})`,
      response.status,
      errObj.code || 'REQUEST_FAILED',
      errObj.details || null
    );
  }

  return payload;
}

export const companyApi = {
  getHealth: () => apiRequest('/health'),

  // Products
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') query.set(k, String(v));
    });
    const qs = query.toString();
    return apiRequest(`/products${qs ? `?${qs}` : ''}`, {
      authRequired: Boolean(params.includeUnpublished),
    });
  },
  getProductBySlug: (slug) => apiRequest(`/products/${encodeURIComponent(slug)}`),
  createProduct: (data) =>
    apiRequest('/products', { method: 'POST', body: data, authRequired: true }),
  updateProduct: (id, data) =>
    apiRequest(`/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: data,
      authRequired: true,
    }),
  deleteProduct: (id) =>
    apiRequest(`/products/${encodeURIComponent(id)}`, { method: 'DELETE', authRequired: true }),

  // Services
  getServices: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') query.set(k, String(v));
    });
    const qs = query.toString();
    return apiRequest(`/services${qs ? `?${qs}` : ''}`, {
      authRequired: Boolean(params.includeUnpublished),
    });
  },
  getServiceBySlug: (slug) => apiRequest(`/services/${encodeURIComponent(slug)}`),
  createService: (data) =>
    apiRequest('/services', { method: 'POST', body: data, authRequired: true }),
  updateService: (id, data) =>
    apiRequest(`/services/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: data,
      authRequired: true,
    }),
  deleteService: (id) =>
    apiRequest(`/services/${encodeURIComponent(id)}`, { method: 'DELETE', authRequired: true }),

  // Categories
  getCategories: (kind = '') =>
    apiRequest(`/categories${kind ? `?kind=${encodeURIComponent(kind)}` : ''}`),
  createCategory: (data) =>
    apiRequest('/categories', { method: 'POST', body: data, authRequired: true }),
  updateCategory: (id, data) =>
    apiRequest(`/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: data,
      authRequired: true,
    }),
  deleteCategory: (id, kind) =>
    apiRequest(`/categories/${encodeURIComponent(id)}?kind=${encodeURIComponent(kind)}`, {
      method: 'DELETE',
      authRequired: true,
    }),

  // Customer Enquiries
  submitEnquiry: (data) => apiRequest('/enquiries', { method: 'POST', body: data }),
  getEnquiries: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') query.set(k, String(v));
    });
    const qs = query.toString();
    return apiRequest(`/enquiries${qs ? `?${qs}` : ''}`, { authRequired: true });
  },
  updateEnquiry: (id, data) =>
    apiRequest(`/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),

  // Quotation Requests
  submitQuote: (data) => apiRequest('/quotes', { method: 'POST', body: data }),
  getQuotes: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') query.set(k, String(v));
    });
    const qs = query.toString();
    return apiRequest(`/quotes${qs ? `?${qs}` : ''}`, { authRequired: true });
  },
  updateQuote: (id, data) =>
    apiRequest(`/quotes/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),

  // Site Content
  getSiteContent: () => apiRequest('/site-content'),
  updateSiteContent: (data) =>
    apiRequest('/site-content', { method: 'PUT', body: data, authRequired: true }),

  // Admin
  getAdminProfile: () => apiRequest('/admin/profile', { authRequired: true }),
  getAdminDashboard: () => apiRequest('/admin/dashboard', { authRequired: true }),
};
