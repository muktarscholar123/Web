import { useState } from 'react';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import FormField from '../common/FormField';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import AdminImageUploader from './AdminImageUploader';
import { companyApi } from '../../services/api';

function buildInitialState(product, categories) {
  return {
    name: product?.name || '',
    slug: product?.slug || '',
    category: product?.category || categories[0]?.name || 'Grains',
    shortDescription: product?.shortDescription || '',
    fullDescription: product?.fullDescription || '',
    packaging: product?.packaging || '',
    supplyInfo: product?.supplyInfo || '',
    availabilityStatus: product?.availabilityStatus || 'upon_enquiry',
    availabilityText: product?.availabilityText || 'Available Upon Enquiry',
    featured: Boolean(product?.featured),
    isPublished: product ? Boolean(product.isPublished) : true,
    isSample: Boolean(product?.isSample),
    sortOrder: product?.sortOrder ?? 10,
    images: product?.images || [],
    specifications:
      product?.specifications?.length > 0
        ? product.specifications
        : [{ label: 'Origin', value: '' }],
  };
}

export default function AdminProductForm({ product = null, categories = [], onSaved, onCancel }) {
  const [form, setForm] = useState(() => buildInitialState(product, categories));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEdit = Boolean(product?.id);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  }

  function updateSpec(idx, key, value) {
    setForm((prev) => ({
      ...prev,
      specifications: prev.specifications.map((s, i) => (i === idx ? { ...s, [key]: value } : s)),
    }));
  }

  function addSpecRow() {
    setForm((prev) => ({
      ...prev,
      specifications: [...prev.specifications, { label: '', value: '' }],
    }));
  }

  function removeSpecRow(idx) {
    setForm((prev) => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== idx),
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setError('');

    const cleanSpecs = form.specifications.filter((s) => s.label.trim() && s.value.trim());
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || undefined,
      category: form.category.trim(),
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim(),
      packaging: form.packaging.trim(),
      supplyInfo: form.supplyInfo.trim(),
      availabilityStatus: form.availabilityStatus,
      availabilityText: form.availabilityText.trim(),
      featured: form.featured,
      isPublished: form.isPublished,
      isSample: form.isSample,
      sortOrder: Number(form.sortOrder) || 10,
      images: form.images,
      specifications: cleanSpecs,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await companyApi.updateProduct(product.id, payload);
      } else {
        await companyApi.createProduct(payload);
      }
      onSaved();
    } catch (err) {
      setError(err.message || 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="m-0 text-xl font-bold text-brand-forest">
            {isEdit ? `Edit Product: ${product.name}` : 'Add New Product'}
          </h2>
          <p className="mt-1 text-sm text-brand-muted">
            Manage product descriptions, specifications, availability, and photography.
          </p>
        </div>
        {onCancel ? (
          <Button variant="outline" size="small" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>

      {error ? (
        <FormNotice variant="error" title="Could not save product">
          {error}
        </FormNotice>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField id="prod-name" label="Product Name" required>
            <input
              id="prod-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g., Yellow Maize (Corn)"
              className="form-field__control"
            />
          </FormField>

          <FormField id="prod-slug" label="URL Slug" optional helperText="Auto-generated if left blank">
            <input
              id="prod-slug"
              type="text"
              value={form.slug}
              onChange={(e) => updateField('slug', e.target.value)}
              placeholder="yellow-maize"
              className="form-field__control"
            />
          </FormField>

          <FormField id="prod-category" label="Product Category" required>
            <select
              id="prod-category"
              value={form.category}
              onChange={(e) => updateField('category', e.target.value)}
              className="form-field__control"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
              {!categories.some((c) => c.name === form.category) && form.category ? (
                <option value={form.category}>{form.category}</option>
              ) : null}
            </select>
          </FormField>

          <FormField id="prod-avail" label="Availability Status" required>
            <select
              id="prod-avail"
              value={form.availabilityStatus}
              onChange={(e) => updateField('availabilityStatus', e.target.value)}
              className="form-field__control"
            >
              <option value="available">Available</option>
              <option value="seasonal">Seasonal Availability</option>
              <option value="upon_enquiry">Available Upon Enquiry</option>
              <option value="unavailable">Currently Unavailable</option>
            </select>
          </FormField>

          <FormField id="prod-avail-text" label="Availability Label" optional>
            <input
              id="prod-avail-text"
              type="text"
              value={form.availabilityText}
              onChange={(e) => updateField('availabilityText', e.target.value)}
              placeholder="e.g., Available in 50kg bags"
              className="form-field__control"
            />
          </FormField>

          <FormField id="prod-packaging" label="Packaging Information" optional>
            <input
              id="prod-packaging"
              type="text"
              value={form.packaging}
              onChange={(e) => updateField('packaging', e.target.value)}
              placeholder="e.g., 50 kg / 100 kg woven bags"
              className="form-field__control"
            />
          </FormField>

          <FormField id="prod-supply" label="Supply / Quantity Info" optional fullWidth>
            <input
              id="prod-supply"
              type="text"
              value={form.supplyInfo}
              onChange={(e) => updateField('supplyInfo', e.target.value)}
              placeholder="e.g., Commercial bagged and bulk metric-ton orders supported"
              className="form-field__control"
            />
          </FormField>

          <FormField id="prod-short" label="Short Description" required fullWidth>
            <textarea
              id="prod-short"
              required
              rows={2}
              value={form.shortDescription}
              onChange={(e) => updateField('shortDescription', e.target.value)}
              placeholder="Concise 1–2 sentence summary shown on product cards"
              className="form-field__control"
              style={{ minHeight: '76px' }}
            />
          </FormField>

          <FormField id="prod-full" label="Full Description" required fullWidth>
            <textarea
              id="prod-full"
              required
              rows={4}
              value={form.fullDescription}
              onChange={(e) => updateField('fullDescription', e.target.value)}
              placeholder="Detailed product overview for the Product Details page"
              className="form-field__control"
            />
          </FormField>
        </div>

        {/* Dynamic specifications */}
        <div className="space-y-3 rounded-xl border border-brand-border bg-brand-offwhite p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-brand-forest">Product Specifications</span>
            <button
              type="button"
              onClick={addSpecRow}
              className="inline-flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-brand-forest border border-brand-border hover:bg-brand-subtle"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Row</span>
            </button>
          </div>
          {form.specifications.map((spec, idx) => (
            <div key={idx} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
              <input
                type="text"
                value={spec.label}
                onChange={(e) => updateSpec(idx, 'label', e.target.value)}
                placeholder="Label (e.g., Moisture)"
                className="form-field__control sm:col-span-4"
              />
              <input
                type="text"
                value={spec.value}
                onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                placeholder="Value (e.g., Confirmed per lot)"
                className="form-field__control sm:col-span-7"
              />
              <button
                type="button"
                onClick={() => removeSpecRow(idx)}
                aria-label="Remove specification row"
                className="flex items-center justify-center rounded-lg border border-red-200 bg-white p-2 text-red-700 hover:bg-red-50 sm:col-span-1"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <AdminImageUploader
          folder="products"
          entityId={product?.id || form.slug || 'new'}
          images={form.images}
          maxImages={6}
          onChange={(imgs) => updateField('images', imgs)}
        />

        <div className="flex flex-wrap gap-6 rounded-xl border border-brand-border bg-brand-offwhite p-4 text-sm">
          <label className="inline-flex items-center gap-2 font-medium text-brand-ink">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => updateField('isPublished', e.target.checked)}
              className="h-4 w-4 accent-brand-forest"
            />
            <span>Published (visible on website)</span>
          </label>
          <label className="inline-flex items-center gap-2 font-medium text-brand-ink">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => updateField('featured', e.target.checked)}
              className="h-4 w-4 accent-brand-forest"
            />
            <span>Feature on Homepage</span>
          </label>
          <label className="inline-flex items-center gap-2 font-medium text-brand-ink">
            <input
              type="checkbox"
              checked={form.isSample}
              onChange={(e) => updateField('isSample', e.target.checked)}
              className="h-4 w-4 accent-brand-forest"
            />
            <span>Mark as illustrative sample</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="primary" size="large" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : isEdit ? (
              'Update Product'
            ) : (
              'Create Product'
            )}
          </Button>
          {onCancel ? (
            <Button type="button" variant="outline" size="medium" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
