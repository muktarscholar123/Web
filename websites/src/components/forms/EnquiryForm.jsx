import { useEffect, useRef, useState } from 'react';
import { Loader2, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import FormNotice from './FormNotice';
import { companyApi } from '../../services/api';
import { isValidEmail } from '../../utils/validation';
import { useSiteData } from '../../context/SiteDataContext';
import { buildWhatsAppLink } from '../../utils/whatsapp';

const FIELD_ORDER = ['customerName', 'email', 'phone', 'subject', 'message'];

export default function EnquiryForm({
  enquiryType = 'general',
  itemOfInterest = '',
  itemSlug = null,
  heading = 'Send an Enquiry',
}) {
  const { siteContent } = useSiteData();
  const [values, setValues] = useState({
    customerName: '',
    email: '',
    phone: '',
    subject: itemOfInterest ? `Enquiry about ${itemOfInterest}` : '',
    itemOfInterest: itemOfInterest || '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: 'saved' | 'offline' | 'error', message }

  const fieldRefs = useRef({});
  const statusRef = useRef(null);

  useEffect(() => {
    if (itemOfInterest) {
      setValues((prev) => ({
        ...prev,
        itemOfInterest,
        subject: prev.subject || `Enquiry about ${itemOfInterest}`,
      }));
    }
  }, [itemOfInterest]);

  function validate(data) {
    const next = {};
    if (!data.customerName.trim() || data.customerName.trim().length < 2) {
      next.customerName = 'Please enter your full name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!isValidEmail(data.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (data.phone.trim() && data.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number with at least 7 digits.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please enter a subject for your enquiry.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitState(null);
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = FIELD_ORDER.find((k) => validationErrors[k]);
      if (firstKey) fieldRefs.current[firstKey]?.focus();
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitState(null);

    try {
      await companyApi.submitEnquiry({
        enquiryType,
        customerName: values.customerName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        subject: values.subject.trim(),
        itemOfInterest: values.itemOfInterest.trim(),
        itemSlug,
        message: values.message.trim(),
      });

      setSubmitState({
        type: 'saved',
        message:
          'Thank you. Your enquiry has been received and stored securely for MUKSAFAL Agric & Trading to review.',
      });
      setValues({
        customerName: '',
        email: '',
        phone: '',
        subject: itemOfInterest ? `Enquiry about ${itemOfInterest}` : '',
        itemOfInterest: itemOfInterest || '',
        message: '',
      });
    } catch (err) {
      if (err.code === 'NETWORK_ERROR' || err.code === 'FIREBASE_NOT_CONFIGURED') {
        setSubmitState({
          type: 'offline',
          message:
            'Your enquiry passed validation, but could not be sent because the Express backend or Firebase credentials are not configured in this local environment yet.',
        });
      } else {
        setSubmitState({
          type: 'error',
          message: err.message || 'Could not submit your enquiry. Please try again.',
        });
      }
    } finally {
      setSubmitting(false);
      setTimeout(() => statusRef.current?.focus(), 0);
    }
  }

  const whatsappUrl = buildWhatsAppLink(siteContent.contact?.whatsappNumber, {
    type: enquiryType,
    itemName: values.itemOfInterest || itemOfInterest,
  });

  const errorEntries = Object.entries(errors);

  return (
    <div className="form-card" id="enquire">
      <h2 className="mb-1 text-xl font-bold text-brand-forest">{heading}</h2>
      <p className="mb-5 text-sm text-brand-muted">
        Send your questions directly to MUKSAFAL Agric &amp; Trading. Customer contact details are
        kept private for staff follow-up only.
      </p>

      {errorEntries.length > 0 ? (
        <FormNotice
          variant="error"
          title={`Please review ${errorEntries.length} ${
            errorEntries.length === 1 ? 'field' : 'fields'
          }:`}
        >
          <ul className="form-notice__list">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>{msg}</li>
            ))}
          </ul>
        </FormNotice>
      ) : null}

      {submitState ? (
        <div ref={statusRef} tabIndex={-1}>
          <FormNotice
            variant={
              submitState.type === 'saved'
                ? 'validated'
                : submitState.type === 'offline'
                  ? 'demo'
                  : 'error'
            }
            title={
              submitState.type === 'saved'
                ? 'Enquiry Submitted'
                : submitState.type === 'offline'
                  ? 'Validation Passed — Backend Not Connected'
                  : 'Submission Error'
            }
          >
            {submitState.message}
          </FormNotice>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate aria-label={heading}>
        <div className="form-grid form-grid--two">
          <FormField id={`enq-name-${enquiryType}`} label="Full Name" required error={errors.customerName}>
            <input
              ref={(el) => {
                fieldRefs.current.customerName = el;
              }}
              id={`enq-name-${enquiryType}`}
              name="customerName"
              type="text"
              autoComplete="name"
              value={values.customerName}
              onChange={handleChange}
              placeholder="Enter your name"
              className={`form-field__control ${errors.customerName ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.customerName)}
            />
          </FormField>

          <FormField id={`enq-email-${enquiryType}`} label="Email Address" required error={errors.email}>
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id={`enq-email-${enquiryType}`}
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

          <FormField id={`enq-phone-${enquiryType}`} label="Phone Number" optional error={errors.phone}>
            <input
              ref={(el) => {
                fieldRefs.current.phone = el;
              }}
              id={`enq-phone-${enquiryType}`}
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

          <FormField id={`enq-item-${enquiryType}`} label="Product or Service of Interest" optional>
            <input
              id={`enq-item-${enquiryType}`}
              name="itemOfInterest"
              type="text"
              value={values.itemOfInterest}
              onChange={handleChange}
              placeholder="e.g., Yellow Maize or Agricultural Sourcing"
              className="form-field__control"
            />
          </FormField>

          <FormField
            id={`enq-subject-${enquiryType}`}
            label="Subject"
            required
            fullWidth
            error={errors.subject}
          >
            <input
              ref={(el) => {
                fieldRefs.current.subject = el;
              }}
              id={`enq-subject-${enquiryType}`}
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              placeholder="How can MUKSAFAL assist you?"
              className={`form-field__control ${errors.subject ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.subject)}
            />
          </FormField>

          <FormField
            id={`enq-message-${enquiryType}`}
            label="Message"
            required
            fullWidth
            error={errors.message}
          >
            <textarea
              ref={(el) => {
                fieldRefs.current.message = el;
              }}
              id={`enq-message-${enquiryType}`}
              name="message"
              value={values.message}
              onChange={handleChange}
              placeholder="Share details of your enquiry..."
              className={`form-field__control ${errors.message ? 'form-field__control--error' : ''}`}
              aria-invalid={Boolean(errors.message)}
            />
          </FormField>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" size="large" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting...</span>
              </>
            ) : (
              'Submit Enquiry'
            )}
          </Button>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline btn--medium"
            >
              <MessageCircle size={17} aria-hidden="true" />
              <span>Enquire via WhatsApp</span>
            </a>
          ) : null}
        </div>
      </form>
    </div>
  );
}
