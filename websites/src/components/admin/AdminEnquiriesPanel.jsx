import { useMemo, useState } from 'react';
import { Loader2, Mail, Phone, Search } from 'lucide-react';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import { companyApi } from '../../services/api';
import { formatDateShort } from '../../utils/whatsapp';

const STATUSES = ['All', 'New', 'In Progress', 'Responded', 'Completed', 'Closed'];

export default function AdminEnquiriesPanel({ enquiries = [], onRefresh }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [statusDraft, setStatusDraft] = useState('New');
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return `${item.customerName} ${item.email} ${item.subject} ${item.itemOfInterest} ${item.message}`
        .toLowerCase()
        .includes(q);
    });
  }, [enquiries, search, statusFilter]);

  function openItem(item) {
    setSelected(item);
    setStatusDraft(item.status || 'New');
    setNotesDraft(item.internalNotes || '');
    setFeedback('');
  }

  async function handleSaveUpdate(event) {
    event.preventDefault();
    if (!selected || saving) return;
    setSaving(true);
    setFeedback('');
    try {
      const res = await companyApi.updateEnquiry(selected.id, {
        status: statusDraft,
        internalNotes: notesDraft,
      });
      setSelected(res.data);
      setFeedback('Enquiry updated successfully.');
      await onRefresh();
    } catch (err) {
      setFeedback(err.message || 'Could not update enquiry.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-border bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name, email, product, or message..."
            className="w-full rounded-lg border border-brand-border bg-brand-offwhite py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          aria-label="Filter enquiries by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-brand-border bg-white px-3 py-2 text-sm font-medium text-brand-forest"
        >
          {STATUSES.map((st) => (
            <option key={st} value={st}>
              {st === 'All' ? 'All Statuses' : st}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-2xl border border-brand-border bg-white shadow-xs lg:col-span-7">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="border-b border-brand-border bg-brand-offwhite text-xs uppercase text-brand-muted">
              <tr>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Subject / Item</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-brand-muted">
                    No customer enquiries found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => openItem(item)}
                    className={`cursor-pointer transition hover:bg-brand-subtle/60 ${
                      selected?.id === item.id ? 'bg-brand-subtle' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="font-semibold text-brand-forest">{item.customerName}</div>
                      <div className="text-xs text-brand-muted">{item.email}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-brand-ink">{item.subject}</div>
                      {item.itemOfInterest ? (
                        <div className="text-xs text-brand-leaf">{item.itemOfInterest}</div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-brand-subtle px-2.5 py-0.5 text-xs font-semibold text-brand-forest">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-brand-muted">
                      {formatDateShort(item.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-brand-border bg-white p-5 shadow-xs lg:col-span-5">
          {!selected ? (
            <p className="py-12 text-center text-sm text-brand-muted">
              Select an enquiry from the list to inspect details and record staff notes.
            </p>
          ) : (
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase text-brand-leaf">
                  {selected.enquiryType} enquiry
                </span>
                <h3 className="mt-1 text-lg font-bold text-brand-forest">{selected.subject}</h3>
                <p className="text-xs text-brand-muted">
                  Received {formatDateShort(selected.createdAt)}
                </p>
              </div>

              <div className="space-y-1 rounded-xl border border-brand-border bg-brand-offwhite p-3.5 text-sm">
                <div>
                  <strong>Customer:</strong> {selected.customerName}
                </div>
                <div>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${selected.email}`} className="text-brand-leaf underline">
                    {selected.email}
                  </a>
                </div>
                {selected.phone ? (
                  <div>
                    <strong>Phone:</strong>{' '}
                    <a href={`tel:${selected.phone}`} className="text-brand-leaf underline">
                      {selected.phone}
                    </a>
                  </div>
                ) : null}
                {selected.itemOfInterest ? (
                  <div>
                    <strong>Product/Service:</strong> {selected.itemOfInterest}
                  </div>
                ) : null}
              </div>

              <div className="rounded-xl border border-brand-border p-3.5 text-sm whitespace-pre-line text-brand-ink">
                {selected.message}
              </div>

              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject}`)}`}
                  className="btn btn--outline btn--small"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Reply by Email</span>
                </a>
                {selected.phone ? (
                  <a href={`tel:${selected.phone}`} className="btn btn--outline btn--small">
                    <Phone size={14} aria-hidden="true" />
                    <span>Call Customer</span>
                  </a>
                ) : null}
              </div>

              {feedback ? (
                <FormNotice variant="validated" title="Status">
                  {feedback}
                </FormNotice>
              ) : null}

              <form onSubmit={handleSaveUpdate} className="space-y-3 border-t border-brand-border pt-4">
                <div>
                  <label htmlFor="enq-status" className="mb-1 block text-xs font-semibold text-brand-forest">
                    Enquiry Status
                  </label>
                  <select
                    id="enq-status"
                    value={statusDraft}
                    onChange={(e) => setStatusDraft(e.target.value)}
                    className="form-field__control"
                  >
                    {STATUSES.filter((s) => s !== 'All').map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="enq-notes" className="mb-1 block text-xs font-semibold text-brand-forest">
                    Private Internal Notes
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Record follow-up actions or staff notes..."
                    className="form-field__control"
                  />
                </div>
                <Button type="submit" variant="primary" size="small" disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  <span>Save Enquiry Update</span>
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
