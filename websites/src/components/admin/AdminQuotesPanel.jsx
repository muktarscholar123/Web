import { useMemo, useState } from 'react';
import { Loader2, Mail, Phone, Search } from 'lucide-react';
import Button from '../common/Button';
import FormNotice from '../forms/FormNotice';
import { companyApi } from '../../services/api';
import { formatDateShort } from '../../utils/whatsapp';

const STATUSES = ['All', 'New', 'In Progress', 'Responded', 'Completed', 'Closed'];

export default function AdminQuotesPanel({ quotes = [], onRefresh }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [statusDraft, setStatusDraft] = useState('New');
  const [notesDraft, setNotesDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return quotes.filter((item) => {
      if (statusFilter !== 'All' && item.status !== statusFilter) return false;
      if (!q) return true;
      return `${item.referenceNumber} ${item.fullName} ${item.organization} ${item.email} ${item.itemRequested} ${item.deliveryLocation}`
        .toLowerCase()
        .includes(q);
    });
  }, [quotes, search, statusFilter]);

  function openQuote(item) {
    setSelected(item);
    setStatusDraft(item.status || 'New');
    setNotesDraft(item.followUpNotes || '');
    setFeedback('');
  }

  async function handleSave(event) {
    event.preventDefault();
    if (!selected || saving) return;
    setSaving(true);
    setFeedback('');
    try {
      const res = await companyApi.updateQuote(selected.id, {
        status: statusDraft,
        followUpNotes: notesDraft,
      });
      setSelected(res.data);
      setFeedback('Quotation request updated.');
      await onRefresh();
    } catch (err) {
      setFeedback(err.message || 'Could not update quotation request.');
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
            placeholder="Search reference number, customer, product, or delivery location..."
            className="w-full rounded-lg border border-brand-border bg-brand-offwhite py-2 pl-9 pr-3 text-sm"
          />
        </div>
        <select
          aria-label="Filter quotation requests by status"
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
                <th className="px-4 py-3">Ref #</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Requested</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-brand-muted">
                    No quotation requests found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => openQuote(item)}
                    className={`cursor-pointer transition hover:bg-brand-subtle/60 ${
                      selected?.id === item.id ? 'bg-brand-subtle' : ''
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-xs font-bold text-brand-forest">
                      {item.referenceNumber}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-brand-forest">{item.fullName}</div>
                      {item.organization ? (
                        <div className="text-xs text-brand-muted">{item.organization}</div>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-brand-ink">{item.itemRequested}</div>
                      <div className="text-xs text-brand-muted">
                        {item.quantity} {item.unit} — {item.deliveryLocation}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-brand-gold-soft px-2.5 py-0.5 text-xs font-semibold text-brand-forest border border-brand-gold">
                        {item.status}
                      </span>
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
              Select a quotation request to review quantities, delivery details, and follow-up
              notes.
            </p>
          ) : (
            <div className="space-y-4">
              <div>
                <span className="font-mono text-xs font-bold text-brand-leaf">
                  {selected.referenceNumber}
                </span>
                <h3 className="mt-1 text-lg font-bold text-brand-forest">
                  {selected.itemRequested}
                </h3>
                <p className="text-xs text-brand-muted">
                  Submitted {formatDateShort(selected.createdAt)}
                </p>
              </div>

              <div className="space-y-1.5 rounded-xl border border-brand-border bg-brand-offwhite p-3.5 text-sm">
                <div>
                  <strong>Customer:</strong> {selected.fullName}
                  {selected.organization ? ` (${selected.organization})` : ''}
                </div>
                <div>
                  <strong>Email:</strong>{' '}
                  <a href={`mailto:${selected.email}`} className="text-brand-leaf underline">
                    {selected.email}
                  </a>
                </div>
                <div>
                  <strong>Phone:</strong>{' '}
                  <a href={`tel:${selected.phone}`} className="text-brand-leaf underline">
                    {selected.phone}
                  </a>
                </div>
                <div>
                  <strong>Quantity:</strong> {selected.quantity ?? '—'} {selected.unit}
                </div>
                <div>
                  <strong>Location:</strong> {selected.deliveryLocation}
                </div>
                {selected.preferredTimeframe ? (
                  <div>
                    <strong>Timeframe:</strong> {selected.preferredTimeframe}
                  </div>
                ) : null}
              </div>

              {selected.additionalRequirements ? (
                <div className="rounded-xl border border-brand-border p-3.5 text-sm whitespace-pre-line text-brand-ink">
                  {selected.additionalRequirements}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `MUKSAFAL Quotation ${selected.referenceNumber} — ${selected.itemRequested}`
                  )}`}
                  className="btn btn--outline btn--small"
                >
                  <Mail size={14} aria-hidden="true" />
                  <span>Send Quote Email</span>
                </a>
                <a href={`tel:${selected.phone}`} className="btn btn--outline btn--small">
                  <Phone size={14} aria-hidden="true" />
                  <span>Call</span>
                </a>
              </div>

              {feedback ? (
                <FormNotice variant="validated" title="Status">
                  {feedback}
                </FormNotice>
              ) : null}

              <form onSubmit={handleSave} className="space-y-3 border-t border-brand-border pt-4">
                <div>
                  <label htmlFor="quote-status" className="mb-1 block text-xs font-semibold text-brand-forest">
                    Request Status
                  </label>
                  <select
                    id="quote-status"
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
                  <label htmlFor="quote-followup" className="mb-1 block text-xs font-semibold text-brand-forest">
                    Follow-up Notes (Private)
                  </label>
                  <textarea
                    id="quote-followup"
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Record quotation status, pricing sent, or follow-up dates..."
                    className="form-field__control"
                  />
                </div>
                <Button type="submit" variant="primary" size="small" disabled={saving}>
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
                  <span>Save Quotation Update</span>
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
