import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = 'btn-base';
  const variantStyles = `btn-${variant}`;
  const sizeStyles = `btn-${size}`;
  
  return (
    <button 
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className} ${isLoading ? 'loading' : ''}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? <span className="loader"></span> : children}
      
      <style>{`
        .btn-base {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius);
          font-weight: 600;
          transition: all 0.2s;
          gap: 8px;
          cursor: pointer;
        }

        .btn-primary { background: var(--primary); color: white; }
        .btn-primary:hover { background: var(--primary-hover); }
        .btn-primary:disabled { background: #93c5fd; cursor: not-allowed; }

        .btn-danger { background: var(--danger); color: white; }
        .btn-danger:hover { background: #dc2626; }

        .btn-secondary { background: white; border: 1px solid var(--border); color: var(--text-primary); }
        .btn-secondary:hover { background: #f1f5f9; }

        .btn-sm { padding: 6px 12px; font-size: 0.8125rem; }
        .btn-md { padding: 10px 20px; font-size: 0.875rem; }
        .btn-lg { padding: 12px 28px; font-size: 1rem; }

        .loader {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
};

export default Button;
