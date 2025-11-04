import React, { ChangeEventHandler, InputHTMLAttributes } from 'react';

interface InputProps<T> extends InputHTMLAttributes<T> {
  className?: string;
  type?: string;
  label?: string;
  labelColor?: string;
  placeholder?: string;
  name?: string;
  value: string | string[] | number | any;
  onChange?: ChangeEventHandler<T>;
  onBlur?: ChangeEventHandler<T>;
  error?: string;
  placeholderColor?: string;
  borderClassName?: string;
}

const Input2 = ({
  className,
  borderClassName,
  type,
  label,
  labelColor,
  placeholder,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholderColor,
  ...props
}: InputProps<HTMLInputElement>) => {
  return (
    <div className={className || 'mb-4 lg:mb-8'}>
      <label
        htmlFor={name}
        className={`text-sm lg:text-sm-15 font-semibold ${labelColor || 'text-default'}`}
      >
        {label}
      </label>
      <div className="relative w-full mt-4 mb-2">
        <input
          type={type || 'text'}
          className={` text-black block px-5 py-4 text-sm lg:text-sm-15 w-full rounded-lg bg-[#F3F3F3] ${
            placeholderColor || 'placeholder-default'
          }  focus:outline-none ${
            error ? 'border-red-600' : borderClassName || ' '
          }`}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          {...props}
        />
      </div>
      <span className="text-red-600 text-xs lg:text-sm">{error}</span>
    </div>
  );
};

export default Input2;
