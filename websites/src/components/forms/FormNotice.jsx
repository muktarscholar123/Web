import { AlertCircle, CheckCircle2, Info } from 'lucide-react';

export default function FormNotice({ variant = 'demo', title, children, role }) {
  const Icon =
    variant === 'validated'
      ? CheckCircle2
      : variant === 'error'
        ? AlertCircle
        : Info;

  const computedRole =
    role || (variant === 'error' ? 'alert' : variant === 'validated' ? 'status' : undefined);

  return (
    <div className={`form-notice form-notice--${variant}`} role={computedRole}>
      <Icon size={20} className="form-notice__icon" aria-hidden="true" />
      <div>
        {title ? <div className="form-notice__title">{title}</div> : null}
        <div>{children}</div>
      </div>
    </div>
  );
}
