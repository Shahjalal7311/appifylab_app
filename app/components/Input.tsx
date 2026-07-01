import { forwardRef } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: boolean;
  helperText?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, ...rest }, ref) => {
    return (
      <div className="_social_login_form_input _mar_b14">
        <label className="_social_login_label _mar_b8">{label}</label>
        <input
          ref={ref}
          className={`form-control _social_login_input${error ? ' is-invalid' : ''} ${className ?? ''}`}
          {...rest}
        />
        {helperText && (
          <div className={error ? 'invalid-feedback' : 'form-text'}>{helperText}</div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
