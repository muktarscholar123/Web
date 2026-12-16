import { useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import FormNotice from './FormNotice';
import { useSiteData } from '../../context/SiteDataContext';
import { companyApi } from '../../services/api';
import { isValidEmail, validatePositiveQuantity } from '../../utils/validation';
import { buildWhatsAppLink } from '../../utils/whatsapp';

const FIELD_ORDER = [
  'fullName',
  'email',
  'phone',
  'itemRequested',
  'quantity',
  'unit',
  'deliveryLocation',
];

const OTHER_OPTION = 'Other agricultural product or service (specify in requirements)';

function createInitialValues(preselected = '') {
  return {
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    itemRequested: preselected || '',
    quantity: '',
    unit: 'Metric Tons',
    deliveryLocation: '',
    preferredTimeframe: '',
    additionalRequirements: '',
  };
}

export default function QuoteRequestForm({ initialCommodity = '' }) {
  const { products, services, siteContent } = useSiteData();
  const [values, setValues] = useState(() => createInitialValues(initialCommodity));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { type: 'saved' | 'offline' | 'error', referenceNumber?, item?, message }

  const fieldRefs = useRef({});
  const statusRef = useRef(null);

  useEffect(() => {
    if (initialCommodity) {
      setValues((prev) => ({ ...prev, itemRequested: initialCommodity }));
      setErrors((prev) => {
        if (!prev.itemRequested) return prev;
        const next = { ...prev };
        delete next.itemRequested;
        return next;
      });
    }
  }, [initialCommodity]);

  const itemOptions = useMemo(() => {
    const productNames = products.map((p) => p.name);
    const serviceNames = services.map((s) => s.name);
    const combined = Array.from(new Set([...productNames, ...serviceNames]));
    if (initialCommodity && !combined.includes(initialCommodity) && initialCommodity !== OTHER_OPTION) {
      return [initialCommodity, ...combined, OTHER_OPTION];
    }
    return [...combined, OTHER_OPTION];
  }, [products, services, initialCommodity]);

  function validate(data) {
    const next = {};
    if (!data.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!isValidEmail(data.email)) {
      next.email = 'Please enter a valid email address (e.g. name@company.com).';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (data.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a phone number with at least 7 digits.';
    }
    if (!data.itemRequested.trim()) {
      next.itemRequested = 'Please select the product or service requested.';
    }
    const qtyError = validatePositiveQuantity(data.quantity);
    if (qtyError) next.quantity = qtyError;
    if (!data.unit.trim()) next.unit = 'Please choose a unit of measurement.';
    if (!data.deliveryLocation.trim()) {
      next.deliveryLocation = 'Please enter your delivery or service location.';
    }
    return next;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setResult(null);
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setResult(null);
      const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field]);
      if (firstInvalid) fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    setResult(null);

    try {
      const response = await companyApi.submitQuote({
        fullName: values.fullName.trim(),
        organization: values.organization.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        itemRequested: values.itemRequested.trim(),
        quantity: Number(values.quantity),
        unit: values.unit.trim(),
        deliveryLocation: values.deliveryLocation.trim(),
        preferredTimeframe: values.preferredTimeframe.trim(),
        additionalRequirements: values.additionalRequirements.trim(),
      });

      const refNum = response.data?.referenceNumber;
      const requestedItem = values.itemRequested.trim();
      setResult({
        type: 'saved',
        referenceNumber: refNum,
        item: requestedItem,
        message: `Your quotation request has been submitted securely to MUKSAFAL Agric & Trading.`,
      });
      setValues(createInitialValues(''));
    } catch (err) {
      if (err.code === 'NETWORK_ERROR' || err.code === 'FIREBASE_NOT_CONFIGURED') {
        setResult({
          type: 'offline',
          message:
            'Your quotation details passed frontend validation, but could not be saved because the Express backend or Firebase credentials are not configured in this local environment yet.',
        });
      } else {
        setResult({
          type: 'error',
          message: err.message || 'Unable to submit your quotation request. Please try again.',
        });
      }
    } finally {
      setSubmitting(false);
      setTimeout(() => statusRef.current?.focus(), 0);
    }
  }

  function handleReset() {
    setValues(createInitialValues(''));
    setErrors({});
    setResult(null);
  }

  const followUpWhatsApp =
    result?.type === 'saved'
      ? buildWhatsAppLink(siteContent.contact?.whatsappNumber, {
          type: 'quote',
          itemName: result.item,
          referenceNumber: result.referenceNumber,
        })
      : null;

  const errorEntries = Object.entries(errors);

  return (
    <div className="form-card">
      {errorEntries.length > 0 ? (
        <FormNotice
          variant="error"
          title={`Please check ${errorEntries.length} required ${
            errorEntries.length === 1 ? 'field' : 'fields'
          } before submitting:`}
        >
          <ul className="form-notice__list">
            {errorEntries.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </FormNotice>
      ) : null}

      {result ? (
        <div ref={statusRef} tabIndex={-1}>
          <FormNotice
            variant={
              result.type === 'saved' ? 'validated' : result.type === 'offline' ? 'demo' : 'error'
            }
            title={
              result.type === 'saved'
                ? 'Quotation Request Received'
                : result.type === 'offline'
                  ? 'Validation Passed — Backend Not Connected'
                  : 'Unable to Submit Quotation Request'
            }
          >
            <p className="mb-1">{result.message}</p>
            {result.referenceNumber ? (
              <p className="mt-2 font-semibold">
                Reference Number:{' '}
                <span className="rounded bg-white px-2 py-0.5 font-mono text-brand-forest">
                  {result.referenceNumber}
                </span>
              </p>
            ) : null}
            {followUpWhatsApp ? (
              <div className="mt-3">
                <a
                  href={followUpWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--small"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Follow up on WhatsApp</span>
                </a>
              </div>
            ) : null}
          </FormNotice>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate aria-label="Request a quotation form">
        <div className="form-grid form-grid--two">
          <FormField id="quote-fullName" label="Full Name" required error={errors.fullName}>
            <input
              ref={(el) => {
                fieldRefs.current.fullName = el;
              }}
              id="quote-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={`form-field__control ${
                errors.fullName ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.fullName)}
            />
          </FormField>

          <FormField id="quote-organization" label="Business / Organisation Name" optional>
            <input
              id="quote-organization"
              name="organization"
              type="text"
              autoComplete="organization"
              value={values.organization}
              onChange={handleChange}
              placeholder="Company or organisation name"
              className="form-field__control"
            />
          </FormField>

          <FormField id="quote-email" label="Email Address" required error={errors.email}>
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id="quote-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              placeholder="name@company.com"
              className={`form-field__control ${errors.email ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.email)}
            />
          </FormField>

          <FormField id="quote-phone" label="Phone Number" required error={errors.phone}>
            <input
              ref={(el) => {
                fieldRefs.current.phone = el;
              }}
              id="quote-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={handleChange}
              placeholder="Include country or area code"
              className={`form-field__control ${errors.phone ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.phone)}
            />
          </FormField>

          <FormField
            id="quote-commodity"
            label="Product or Service Requested"
            required
            fullWidth
            helperText="Automatically selected when opened from a product or service page. You may change it anytime."
            error={errors.itemRequested}
          >
            <select
              ref={(el) => {
                fieldRefs.current.itemRequested = el;
              }}
              id="quote-commodity"
              name="itemRequested"
              value={values.itemRequested}
              onChange={handleChange}
              className={`form-field__control ${
                errors.itemRequested ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.itemRequested)}
            >
              <option value="">Select a MUKSAFAL product or service...</option>
              {itemOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="quote-quantity"
            label="Quantity Required"
            required
            helperText="Enter a positive numeric quantity."
            error={errors.quantity}
          >
            <input
              ref={(el) => {
                fieldRefs.current.quantity = el;
              }}
              id="quote-quantity"
              name="quantity"
              type="text"
              inputMode="decimal"
              value={values.quantity}
              onChange={handleChange}
              placeholder="e.g., 25"
              className={`form-field__control ${
                errors.quantity ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.quantity)}
            />
          </FormField>

          <FormField id="quote-unit" label="Unit of Measurement" required error={errors.unit}>
            <select
              ref={(el) => {
                fieldRefs.current.unit = el;
              }}
              id="quote-unit"
              name="unit"
              value={values.unit}
              onChange={handleChange}
              className={`form-field__control ${errors.unit ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.unit)}
            >
              <option value="Metric Tons">Metric Tons</option>
              <option value="Bags">Bags (50 kg / 100 kg)</option>
              <option value="Kilograms">Kilograms</option>
              <option value="Service / Project">Service / Project</option>
            </select>
          </FormField>

          <FormField
            id="quote-deliveryLocation"
            label="Delivery or Service Location"
            required
            error={errors.deliveryLocation}
          >
            <input
              ref={(el) => {
                fieldRefs.current.deliveryLocation = el;
              }}
              id="quote-deliveryLocation"
              name="deliveryLocation"
              type="text"
              value={values.deliveryLocation}
              onChange={handleChange}
              placeholder="City, state, port, or warehouse"
              className={`form-field__control ${
                errors.deliveryLocation ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.deliveryLocation)}
            />
          </FormField>

          <FormField id="quote-preferredTimeframe" label="Preferred Timeframe" optional>
            <input
              id="quote-preferredTimeframe"
              name="preferredTimeframe"
              type="text"
              value={values.preferredTimeframe}
              onChange={handleChange}
              placeholder="e.g., Within 2 weeks or Next harvest window"
              className="form-field__control"
            />
          </FormField>

          <FormField
            id="quote-notes"
            label="Additional Requirements"
            optional
            fullWidth
            helperText="Include preferred packaging, grade/moisture specifications, or scheduling notes."
          >
            <textarea
              id="quote-notes"
              name="additionalRequirements"
              value={values.additionalRequirements}
              onChange={handleChange}
              placeholder="Share any additional product specifications or service expectations..."
              className="form-field__control"
            />
          </FormField>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" size="large" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Request...</span>
              </>
            ) : (
              'Submit Quotation Request'
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="medium"
            onClick={handleReset}
            disabled={submitting}
          >
            Clear Form
          </Button>
        </div>
      </form>
    </div>
  );
}
