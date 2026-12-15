import { useEffect, useMemo, useRef, useState } from 'react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import FormNotice from './FormNotice';
import { COMMODITIES } from '../../data/commodities';
import { validateQuoteForm } from '../../utils/validation';

const FIELD_ORDER = [
  'fullName',
  'email',
  'phone',
  'commodity',
  'quantity',
  'unit',
  'deliveryLocation',
];

const OTHER_COMMODITY_OPTION = 'Other agricultural commodity (specify in notes)';

function createInitialValues(preselectedCommodity = '') {
  return {
    fullName: '',
    company: '',
    email: '',
    phone: '',
    commodity: preselectedCommodity || '',
    quantity: '',
    unit: 'Metric Tons',
    deliveryLocation: '',
    notes: '',
  };
}

export default function QuoteRequestForm({ initialCommodity = '' }) {
  const [values, setValues] = useState(() => createInitialValues(initialCommodity));
  const [errors, setErrors] = useState({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const fieldRefs = useRef({});
  const validatedNoticeRef = useRef(null);

  useEffect(() => {
    if (initialCommodity) {
      setValues((prev) => ({ ...prev, commodity: initialCommodity }));
      setErrors((prev) => {
        if (!prev.commodity) return prev;
        const next = { ...prev };
        delete next.commodity;
        return next;
      });
    }
  }, [initialCommodity]);

  const commodityOptions = useMemo(() => {
    const names = COMMODITIES.map((item) => item.name);
    if (
      initialCommodity &&
      !names.includes(initialCommodity) &&
      initialCommodity !== OTHER_COMMODITY_OPTION
    ) {
      return [initialCommodity, ...names, OTHER_COMMODITY_OPTION];
    }
    return [...names, OTHER_COMMODITY_OPTION];
  }, [initialCommodity]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setValidatedDemo(false);

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateQuoteForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setValidatedDemo(false);

      const firstInvalidField = FIELD_ORDER.find((field) => validationErrors[field]);
      if (firstInvalidField && fieldRefs.current[firstInvalidField]) {
        fieldRefs.current[firstInvalidField].focus();
      }
      return;
    }

    setErrors({});
    setValidatedDemo(true);
    setTimeout(() => {
      validatedNoticeRef.current?.focus();
    }, 0);
  }

  function handleReset() {
    setValues(createInitialValues(''));
    setErrors({});
    setValidatedDemo(false);
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="form-card">
      <FormNotice variant="demo" title="Frontend demonstration only">
        This quote form validates your entries in your browser to demonstrate the enquiry
        workflow. It is not connected to an email or backend service, and no information is
        sent or stored.
      </FormNotice>

      {errorEntries.length > 0 ? (
        <FormNotice
          variant="error"
          title={`Please check ${errorEntries.length} required ${
            errorEntries.length === 1 ? 'field' : 'fields'
          } before continuing:`}
        >
          <ul className="form-notice__list">
            {errorEntries.map(([field, message]) => (
              <li key={field}>{message}</li>
            ))}
          </ul>
        </FormNotice>
      ) : null}

      {validatedDemo ? (
        <div ref={validatedNoticeRef} tabIndex={-1}>
          <FormNotice variant="validated" title="Frontend validation passed (Demo only)">
            The form has passed frontend validation in this demo. Your quote enquiry has{' '}
            <strong>not</strong> been sent, emailed, or saved because no submission service
            has been connected yet.
          </FormNotice>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate aria-label="Request a quote form">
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
              aria-describedby={errors.fullName ? 'quote-fullName-error' : undefined}
            />
          </FormField>

          <FormField id="quote-company" label="Company / Organisation" optional>
            <input
              id="quote-company"
              name="company"
              type="text"
              autoComplete="organization"
              value={values.company}
              onChange={handleChange}
              placeholder="Business or organisation name"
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
              className={`form-field__control ${
                errors.email ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'quote-email-error' : undefined}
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
              className={`form-field__control ${
                errors.phone ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
            />
          </FormField>

          <FormField
            id="quote-commodity"
            label="Commodity"
            required
            fullWidth
            helperText="Preselected automatically when opened from a commodity card. You may change this selection at any time."
            error={errors.commodity}
          >
            <select
              ref={(el) => {
                fieldRefs.current.commodity = el;
              }}
              id="quote-commodity"
              name="commodity"
              value={values.commodity}
              onChange={handleChange}
              className={`form-field__control ${
                errors.commodity ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.commodity)}
              aria-describedby={
                errors.commodity
                  ? 'quote-commodity-helper quote-commodity-error'
                  : 'quote-commodity-helper'
              }
            >
              <option value="">Select a commodity...</option>
              {commodityOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="quote-quantity"
            label="Estimated Quantity"
            required
            helperText="Enter a positive number greater than zero."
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
              aria-describedby={
                errors.quantity
                  ? 'quote-quantity-helper quote-quantity-error'
                  : 'quote-quantity-helper'
              }
            />
          </FormField>

          <FormField id="quote-unit" label="Quantity Unit" required error={errors.unit}>
            <select
              ref={(el) => {
                fieldRefs.current.unit = el;
              }}
              id="quote-unit"
              name="unit"
              value={values.unit}
              onChange={handleChange}
              className={`form-field__control ${
                errors.unit ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.unit)}
              aria-describedby={errors.unit ? 'quote-unit-error' : undefined}
            >
              <option value="Metric Tons">Metric Tons</option>
              <option value="Bags">Bags</option>
            </select>
          </FormField>

          <FormField
            id="quote-deliveryLocation"
            label="Delivery Location"
            required
            fullWidth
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
              placeholder="City, state, port, or warehouse destination"
              className={`form-field__control ${
                errors.deliveryLocation ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.deliveryLocation)}
              aria-describedby={
                errors.deliveryLocation ? 'quote-deliveryLocation-error' : undefined
              }
            />
          </FormField>

          <FormField
            id="quote-notes"
            label="Additional Notes"
            optional
            fullWidth
            helperText="Include preferred packaging, target grade/moisture requirements, or desired delivery timeline."
          >
            <textarea
              id="quote-notes"
              name="notes"
              value={values.notes}
              onChange={handleChange}
              placeholder="Share any additional specifications or delivery preferences..."
              className="form-field__control"
              aria-describedby="quote-notes-helper"
            />
          </FormField>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" size="large">
            Check Quote Details (Demo)
          </Button>
          <Button type="button" variant="outline" size="medium" onClick={handleReset}>
            Clear Form
          </Button>
        </div>
      </form>
    </div>
  );
}
