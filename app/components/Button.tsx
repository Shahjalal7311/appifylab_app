interface ButtonProps {
  children: React.ReactNode;
  type?: 'submit' | 'button' | 'reset';
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function Button({ children, type = 'submit', disabled = false, className = '', onClick }: ButtonProps) {
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={` ${className} _btn`}>
      {children}
    </button>
  );
}
