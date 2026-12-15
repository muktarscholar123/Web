import { useRef, useState } from 'react';
import Button from '../common/Button';
import FormField from '../common/FormField';
import FormNotice from './FormNotice';
import { validateContactForm } from '../../utils/validation';

const FIELD_ORDER = ['fullName', 'email', 'subject', 'message'];

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [validatedDemo, setValidatedDemo] = useState(false);

  const fieldRefs = useRef({});
  const validatedNoticeRef = useRef(null);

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
    const validationErrors = validateContactForm(values);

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
    setValues(INITIAL_VALUES);
    setErrors({});
    setValidatedDemo(false);
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="form-card">
      <FormNotice variant="demo" title="Frontend demonstration only">
        This general enquiry form validates fields locally in your browser. It is not
        connected to a backend or email service, so nothing entered here is sent or saved.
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
            The form has passed frontend validation in this demo. Your message has{' '}
            <strong>not</strong> been sent, emailed, or saved because no submission service
            has been connected yet.
          </FormNotice>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate aria-label="General enquiry form">
        <div className="form-grid form-grid--two">
          <FormField id="contact-fullName" label="Full Name" required error={errors.fullName}>
            <input
              ref={(el) => {
                fieldRefs.current.fullName = el;
              }}
              id="contact-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={handleChange}
              placeholder="Enter your name"
              className={`form-field__control ${
                errors.fullName ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
            />
          </FormField>

          <FormField id="contact-email" label="Email Address" required error={errors.email}>
            <input
              ref={(el) => {
                fieldRefs.current.email = el;
              }}
              id="contact-email"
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
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
          </FormField>

          <FormField
            id="contact-subject"
            label="Subject"
            required
            fullWidth
            error={errors.subject}
          >
            <input
              ref={(el) => {
                fieldRefs.current.subject = el;
              }}
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={handleChange}
              placeholder="How can we assist you?"
              className={`form-field__control ${
                errors.subject ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            />
          </FormField>

          <FormField
            id="contact-message"
            label="Message"
            required
            fullWidth
            error={errors.message}
          >
            <textarea
              ref={(el) => {
                fieldRefs.current.message = el;
              }}
              id="contact-message"
              name="message"
              value={values.message}
              onChange={handleChange}
              placeholder="Write your general enquiry here..."
              className={`form-field__control ${
                errors.message ? 'form-field__control--error' : ''
              }`}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
            />
          </FormField>
        </div>

        <div className="form-actions">
          <Button type="submit" variant="primary" size="large">
            Check Message Details (Demo)
          </Button>
          <Button type="button" variant="outline" size="medium" onClick={handleReset}>
            Clear Form
          </Button>
        </div>
      </form>
    </div>
  );
}
