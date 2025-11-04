import React, { HTMLAttributes } from 'react';

interface ButtonProps<T> extends HTMLAttributes<T> {
  className?: string;
  disabled?: boolean;
  type?: 'submit' | 'reset' | 'button';
  buttonStyle?: 'primary' | 'secondary' | 'outlined' | 'none';
  onSubmit?: () => unknown;
  onClick?: () => unknown;
  name?: React.ReactNode;
}

const Button = ({
  type,
  name,
  className,
  disabled,
  buttonStyle = 'primary',
  onSubmit,
  onClick,
}: ButtonProps<string>) => {
  return (
    <button
      type={type}
      className={`${className || 'mb-4 lg:mb-8'} ${
        buttonStyle === 'outlined'
          ? 'border border-primary text-primary bg-white'
          : buttonStyle === 'secondary'
          ? 'border border-secondary text-white bg-secondary'
          : buttonStyle === 'none'
          ? "border border-transparent text-primary bg-white"
          : 'border border-primary text-white bg-primary'
      } text-xs lg:text-sm font-mono font-bold focus:outline-none ring-0 focus:ring-0 py-4 px-8 lg:px-10 rounded-lg  ${
        disabled ? ' opacity-75' : 'opacity-100'
      }`}
      disabled={disabled}
      onSubmit={onSubmit}
      onClick={onClick}
    >
      {name || 'Submit'}
    </button>
  );
};

export default Button;
