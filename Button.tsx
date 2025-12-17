import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'ghost' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "py-3 px-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 active:scale-95";
  
  const variants = {
    primary: "bg-neon-blue text-black hover:bg-[#33EAFF] shadow-[0_0_15px_rgba(0,229,255,0.4)] border-none",
    danger: "bg-neon-red/10 text-neon-red border border-neon-red hover:bg-neon-red/20",
    outline: "bg-transparent border border-neon-blue text-neon-blue hover:bg-neon-blue/10",
    ghost: "bg-transparent text-text-muted hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};