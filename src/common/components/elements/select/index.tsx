import React, { ReactNode } from 'react';
import style from './style.module.css';

type InputProps = {
    className?: string;
    label?: string;
    labelColor?: string;
    name?: string;
    value?: string | number;
    onChange?: (e: string | object | number) => void;
    onBlur?: (e: string | object | number) => void;
    error?: string;
    disabled?: boolean;
    options: ReactNode;
};

const Select = ({
    className,
    label,
    labelColor,
    name,
    value,
    onChange,
    onBlur,
    error,
    disabled,
    options,
    ...props
}: InputProps) => {
    return (
        <div className={className || 'mb-4 lg:mb-8'}>
            <label
                htmlFor={name}
                className={`text-sm lg:text-sm-15 font-semibold ${labelColor || 'text-default'}`}
            >
                {label}
            </label>
            <div className="relative w-full mt-4 mb-2">
                <select
                    className={`${style.customSelect
                        } text-default block px-5 py-4 text-sm lg:text-sm-15 w-full rounded-lg bg-[#F3F3F3] placeholder-default focus:outline-none ${error ? 'border-red-600' : ' border-purple'}`}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onBlur={onBlur}
                    disabled={disabled}
                    {...props}
                >
                    <option className='text-textGray'>Select option...</option>
                    {options}
                </select>
            </div>
            <span className="text-red-600 text-xs lg:text-sm">{error}</span>
        </div>
    );
};

export default Select;
