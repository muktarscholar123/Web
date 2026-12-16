import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import FormField from '../common/FormField';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import AdminImageUploader from './AdminImageUploader';
import { companyApi } from '../../services/api';

function buildInitial(service, categories) {
  return {
    name: service?.name || '',
    slug: service?.slug || '',
    category: service?.category || categories[0]?.name || 'Agricultural Services',
    icon: service?.icon || 'sprout',
    shortDescription: service?.shortDescription || '',
    fullDescription: service?.fullDescription || '',
    processStepsText: (service?.processSteps || []).join('\n'),
    benefitsText: (service?.benefits || []).join('\n'),
    coverage: service?.coverage || '',
    ctaLabel: service?.ctaLabel || 'Enquire About This Service',
    featured: service ? Boolean(service.featured) : true,
    isPublished: service ? Boolean(service.isPublished) : true,
    sortOrder: service?.sortOrder ?? 10,
    images: service?.images || [],
  };
}

export default function AdminServiceForm({ service = null, categories = [], onSaved, onCancel }) {
  const [form, setForm] = useState(() => buildInitial(service, categories));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const isEdit = Boolean(service?.id);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;
    setError('');

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || undefined,
      category: form.category.trim(),
      icon: form.icon,
      shortDescription: form.shortDescription.trim(),
      fullDescription: form.fullDescription.trim(),
      processSteps: form.processStepsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: form.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      coverage: form.coverage.trim(),
      ctaLabel: form.ctaLabel.trim(),
      featured: form.featured,
      isPublished: form.isPublished,
      sortOrder: Number(form.sortOrder) || 10,
      images: form.images,
    };

    setSaving(true);
    try {
      if (isEdit) {
        await companyApi.updateService(service.id, payload);
      } else {
        await companyApi.createService(payload);
      }
      onSaved();
    } catch (err) {
      setError(err.message || 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="m-0 text-xl font-bold text-brand-forest">
            {isEdit ? `Edit Service: ${service.name}` : 'Add New Service'}
          </h2>
          <p className="mt-1 text-sm text-brand-muted">
            Configure service overview, process steps, benefits, coverage, and photography.
          </p>
        </div>
        {onCancel ? (
          <Button variant="outline" size="small" onClick={onCancel}>
            Cancel
          </Button>
        ) : null}
      </div>

      {error ? (
        <FormNotice variant="error" title="Could not save service">
          {error}
        </FormNotice>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <FormField id="svc-name" label="Service Name" required>
            <input
              id="svc-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="e.g., Agricultural Sourcing"
              className="form-field__control"
            />
          </FormField>

          <FormField id="svc-slug" label="URL Slug" optional>
            <input
              id="svc-slug"
              type="text"
              value={form.slug}
              onChange={(e) => updateField('slug', e.target.value)}
              placeholder="agricultural-sourcing"
              className="form-field__control"
            />
          </FormField>

          <FormField id="svc-category" label="Service Category">
            <select
              id="svc-category"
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

          <FormField id="svc-icon" label="Icon">
            <select
              id="svc-icon"
              value={form.icon}
              onChange={(e) => updateField('icon', e.target.value)}
              className="form-field__control"
            >
              <option value="sprout">Sprout (Sourcing)</option>
              <option value="package">Package (Bulk Trading)</option>
              <option value="truck">Truck (Logistics)</option>
              <option value="shield">Shield (Quality Control)</option>
              <option value="wheat">Wheat (Produce)</option>
              <option value="clipboard">Clipboard (Support)</option>
            </select>
          </FormField>

          <FormField id="svc-coverage" label="Coverage Information" optional fullWidth>
            <input
              id="svc-coverage"
              type="text"
              value={form.coverage}
              onChange={(e) => updateField('coverage', e.target.value)}
              placeholder="e.g., Coverage areas confirmed per enquiry"
              className="form-field__control"
            />
          </FormField>

          <FormField id="svc-short" label="Short Description" required fullWidth>
            <textarea
              id="svc-short"
              required
              rows={2}
              value={form.shortDescription}
              onChange={(e) => updateField('shortDescription', e.target.value)}
              className="form-field__control"
              style={{ minHeight: '76px' }}
            />
          </FormField>

          <FormField id="svc-full" label="Full Description" required fullWidth>
            <textarea
              id="svc-full"
              required
              rows={4}
              value={form.fullDescription}
              onChange={(e) => updateField('fullDescription', e.target.value)}
              className="form-field__control"
            />
          </FormField>

          <FormField
            id="svc-process"
            label="Service Process Steps"
            optional
            helperText="One step per line"
          >
            <textarea
              id="svc-process"
              rows={4}
              value={form.processStepsText}
              onChange={(e) => updateField('processStepsText', e.target.value)}
              className="form-field__control"
            />
          </FormField>

          <FormField id="svc-benefits" label="Key Benefits" optional helperText="One benefit per line">
            <textarea
              id="svc-benefits"
              rows={4}
              value={form.benefitsText}
              onChange={(e) => updateField('benefitsText', e.target.value)}
              className="form-field__control"
            />
          </FormField>
        </div>

        <AdminImageUploader
          folder="services"
          entityId={service?.id || form.slug || 'new'}
          images={form.images}
          maxImages={4}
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
            <span>Published</span>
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
        </div>

        <div className="flex flex-wrap gap-3">
          <Button type="submit" variant="primary" size="large" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Saving...</span>
              </>
            ) : isEdit ? (
              'Update Service'
            ) : (
              'Create Service'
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
