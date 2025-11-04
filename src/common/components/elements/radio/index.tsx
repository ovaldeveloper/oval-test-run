import React, { ReactNode } from 'react'

type InputProps = {
    title?: string;
    className?: string;
    label?: string;
    name?: string;
    value?: string | number;
    onChange?: (e: string | object | number) => void;
    onBlur?: (e: string | object | number) => void;
    error?: string;
    disabled?: boolean;
    options?: string[];
};

const Radio = ({
    className,
    title,
    name,
    label,
    options,
    onChange
}: InputProps) => {
    return (
        <div className={className || 'mb-4 lg:mb-8'}>
            <p
                className={`text-sm lg:text-sm-15 font-semibold text-default`}
            >
                {title}
            </p>
            <div className='mt-4 lg:mt-6 flex flex-row flex-wrap'>
                {
                    options?.map((option, index) => <div key={index} className="flex items-center mb-4 mr-6">
                        <input
                            id={option}
                            type="radio"
                            value={option}
                            name={name}
                            onChange={onChange}
                            className="w-5 h-5 text-primary bg-white border-[#13529F] focus:outline-none"
                        />
                        <label htmlFor={option} className="ml-2 text-sm lg:text-sm-15 font-medium text-default">
                            {option}
                        </label>
                    </div>
                    )
                }


            </div>
        </div>
    )
}

export default Radio