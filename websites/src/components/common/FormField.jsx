import { AlertCircle } from 'lucide-react';

export default function FormField({
  id,
  label,
  required = false,
  optional = false,
  helperText,
  error,
  fullWidth = false,
  children,
}) {
  const fieldClasses = ['form-field', fullWidth ? 'form-field--full' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={fieldClasses}>
      <label htmlFor={id} className="form-field__label">
        <span>{label}</span>
        {required ? (
          <span className="form-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
        {optional ? <span className="form-field__optional">(optional)</span> : null}
      </label>
      {children}
      {helperText ? (
        <span id={`${id}-helper`} className="form-field__helper">
          {helperText}
        </span>
      ) : null}
      {error ? (
        <span id={`${id}-error`} className="form-field__error" role="alert">
          <AlertCircle size={15} aria-hidden="true" />
          <span>{error}</span>
        </span>
      ) : null}
    </div>
  );
}
