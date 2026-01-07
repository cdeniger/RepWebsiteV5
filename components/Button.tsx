import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyle = "font-mono text-sm tracking-wide uppercase py-4 px-8 transition-all duration-300 ease-out disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-signal text-white hover:bg-oxford hover:text-white border border-transparent",
    outline: "border border-oxford text-oxford hover:bg-oxford hover:text-white",
    ghost: "text-oxford hover:text-signal p-0 bg-transparent"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};