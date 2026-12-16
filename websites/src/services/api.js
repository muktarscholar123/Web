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

async function getAuthHeaders(requireAuth = false) {
  const user = auth?.currentUser;
  if (!user) {
    if (requireAuth) {
      throw new ApiError('Please sign in to continue.', 401, 'UNAUTHORIZED');
    }
    return {};
  }
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

export async function apiRequest(path, { method = 'GET', body, authRequired = false } = {}) {
  const authHeaders = await getAuthHeaders(authRequired);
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
      'Unable to reach the MUKSAFAL backend API. Ensure the Express server is running.',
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

export const marketplaceApi = {
  // Users
  initProfile: (data) =>
    apiRequest('/users/profile/init', { method: 'POST', body: data, authRequired: true }),
  getMyProfile: () => apiRequest('/users/me', { authRequired: true }),
  updateMyProfile: (data) =>
    apiRequest('/users/me', { method: 'PATCH', body: data, authRequired: true }),

  // Categories
  getCategories: () => apiRequest('/categories'),

  // Listings
  getListings: (params = {}) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        query.set(key, String(value));
      }
    });
    const qs = query.toString();
    return apiRequest(`/listings${qs ? `?${qs}` : ''}`);
  },
  getMyListings: () => apiRequest('/listings/mine', { authRequired: true }),
  getListingById: (id) => apiRequest(`/listings/${encodeURIComponent(id)}`),
  createListing: (data) =>
    apiRequest('/listings', { method: 'POST', body: data, authRequired: true }),
  updateListing: (id, data) =>
    apiRequest(`/listings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),
  updateListingStatus: (id, status) =>
    apiRequest(`/listings/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: { status },
      authRequired: true,
    }),
  deleteListing: (id) =>
    apiRequest(`/listings/${encodeURIComponent(id)}`, { method: 'DELETE', authRequired: true }),

  // Enquiries
  createEnquiry: (data) => apiRequest('/enquiries', { method: 'POST', body: data }),
  getReceivedEnquiries: () => apiRequest('/enquiries/received', { authRequired: true }),
  getSentEnquiries: () => apiRequest('/enquiries/sent', { authRequired: true }),
  updateEnquiryStatus: (id, status) =>
    apiRequest(`/enquiries/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: { status },
      authRequired: true,
    }),

  // Favourites
  getFavourites: () => apiRequest('/favourites', { authRequired: true }),
  addFavourite: (listingId) =>
    apiRequest(`/favourites/${encodeURIComponent(listingId)}`, {
      method: 'POST',
      authRequired: true,
    }),
  removeFavourite: (listingId) =>
    apiRequest(`/favourites/${encodeURIComponent(listingId)}`, {
      method: 'DELETE',
      authRequired: true,
    }),

  // Reports
  createReport: (data) =>
    apiRequest('/reports', { method: 'POST', body: data, authRequired: true }),

  // Notifications
  getNotifications: () => apiRequest('/notifications', { authRequired: true }),
  markNotificationRead: (id) =>
    apiRequest(`/notifications/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
      authRequired: true,
    }),
  markAllNotificationsRead: () =>
    apiRequest('/notifications/read-all', { method: 'PATCH', authRequired: true }),

  // Admin
  getAdminOverview: () => apiRequest('/admin/overview', { authRequired: true }),
  getAdminReports: (status = '') =>
    apiRequest(`/admin/reports${status ? `?status=${encodeURIComponent(status)}` : ''}`, {
      authRequired: true,
    }),
  reviewAdminReport: (id, data) =>
    apiRequest(`/admin/reports/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),
  getAdminListings: (status = '') =>
    apiRequest(`/admin/listings${status ? `?status=${encodeURIComponent(status)}` : ''}`, {
      authRequired: true,
    }),
  moderateListing: (id, data) =>
    apiRequest(`/admin/listings/${encodeURIComponent(id)}/moderate`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),
  getAdminUsers: () => apiRequest('/admin/users', { authRequired: true }),
  updateAdminUserStatus: (uid, data) =>
    apiRequest(`/admin/users/${encodeURIComponent(uid)}/status`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),
  createAdminCategory: (data) =>
    apiRequest('/admin/categories', { method: 'POST', body: data, authRequired: true }),
  updateAdminCategory: (id, data) =>
    apiRequest(`/admin/categories/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: data,
      authRequired: true,
    }),
  getAdminLogs: () => apiRequest('/admin/logs', { authRequired: true }),
};
