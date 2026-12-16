import { useState } from 'react';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import FormField from '../common/FormField';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import { companyApi } from '../../services/api';

export default function AdminCategoriesPanel({ kind = 'product', categories = [], onRefresh }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const label = kind === 'service' ? 'Service Categories' : 'Product Categories';

  async function handleAdd(event) {
    event.preventDefault();
    if (saving || !name.trim()) return;
    setError('');
    setSaving(true);
    try {
      await companyApi.createCategory({
        kind,
        name: name.trim(),
        description: description.trim(),
      });
      setName('');
      setDescription('');
      await onRefresh();
    } catch (err) {
      setError(err.message || 'Could not add category.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(cat) {
    if (!window.confirm(`Delete category "${cat.name}"?`)) return;
    setError('');
    try {
      await companyApi.deleteCategory(cat.id, kind);
      await onRefresh();
    } catch (err) {
      setError(err.message || 'Could not delete category.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-brand-border bg-white p-6 shadow-xs">
        <h2 className="mb-1 text-xl font-bold text-brand-forest">{label}</h2>
        <p className="mb-5 text-sm text-brand-muted">
          Create or remove editable categories shown on the MUKSAFAL website.
        </p>

        {error ? (
          <FormNotice variant="error" title="Category Error">
            {error}
          </FormNotice>
        ) : null}

        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-4">
            <FormField id={`cat-name-${kind}`} label="Category Name" required>
              <input
                id={`cat-name-${kind}`}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={kind === 'product' ? 'e.g., Grains and Cereals' : 'e.g., Produce Supply'}
                className="form-field__control"
              />
            </FormField>
          </div>
          <div className="md:col-span-5">
            <FormField id={`cat-desc-${kind}`} label="Short Description" optional>
              <input
                id={`cat-desc-${kind}`}
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief category note"
                className="form-field__control"
              />
            </FormField>
          </div>
          <div className="md:col-span-3">
            <Button type="submit" variant="primary" size="medium" fullWidth disabled={saving}>
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Plus className="h-4 w-4" aria-hidden="true" />
              )}
              <span>Add Category</span>
            </Button>
          </div>
        </form>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-xs">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="border-b border-brand-border bg-brand-offwhite text-xs uppercase text-brand-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Slug</th>
              <th className="px-4 py-3 font-semibold">Description</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-brand-muted">
                  No categories configured yet.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-brand-offwhite/60">
                  <td className="px-4 py-3 font-semibold text-brand-forest">{cat.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-brand-muted">{cat.slug || cat.id}</td>
                  <td className="px-4 py-3 text-brand-muted">{cat.description || '—'}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(cat)}
                      className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
