import React, { ChangeEventHandler, InputHTMLAttributes, useState } from 'react';
import style from "./style.module.css"

interface InputProps<T> extends InputHTMLAttributes<T> {
    label?: string;
    type?: string;
    name: string | undefined,
    value?: string | string[] | number | any;
    onChange?: ChangeEventHandler<T>;
    onBlur?: ChangeEventHandler<T>;
    error?: string;
    isPassword?: boolean;
}

const Input = ({
    type,
    label,
    placeholder,
    name,
    value,
    onChange,
    onBlur,
    error,
    isPassword,
    ...props
}: InputProps<HTMLInputElement>) => {
    const [toggleShow, setToggleShow] = useState(false);
    const handleToggleShow = () => {
      setToggleShow(!toggleShow);
    };

    const toggler = toggleShow ? "text" : "password"

    return <div className="mb-6 lg:mb-8">
        <div className={`relative input w-full mb-2 ${style.inputField}`}>
            <input
                type={type === "password" ? toggler : (type || "text")}
                className={`block px-5 h-16 w-full rounded-xl placeholder-[#D7E9FF] focus:outline-none text-sm md:text-sm-15`}
                placeholder={placeholder}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                {...props}
            />
            <label className={`text-xs lg:text-xs ${style.inputLabel}`}>{label}</label>

            {
                isPassword && <p
                    className="absolute bg-transparent right-1 top-6 w-8 mx-auto text-center cursor-pointer"
                    onClick={handleToggleShow}
                >
                    {toggleShow ?
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_1942_1092)">
                                <path d="M12.0954 12.0877C10.9961 12.7849 9.72081 13.1542 8.4191 13.1521C5.0491 13.1521 2.24535 10.7271 1.65723 7.52708C1.926 6.07128 2.65824 4.74139 3.74473 3.73583L1.7891 1.78208L2.67348 0.897705L15.0479 13.2727L14.1635 14.1565L12.0947 12.0877H12.0954ZM4.62848 4.62083C3.7791 5.39307 3.18742 6.40757 2.93348 7.52708C3.12866 8.38112 3.52052 9.1778 4.07785 9.8537C4.63519 10.5296 5.34262 11.0661 6.14382 11.4204C6.94503 11.7747 7.81788 11.9371 8.69291 11.8947C9.56793 11.8522 10.421 11.6061 11.1841 11.1758L9.9166 9.90833C9.37703 10.2482 8.73798 10.3946 8.10425 10.3236C7.47052 10.2526 6.87975 9.96827 6.42883 9.51735C5.97791 9.06643 5.69362 8.47566 5.62258 7.84193C5.55154 7.20821 5.69797 6.56915 6.03785 6.02958L4.62848 4.62083ZM8.99035 8.98208L6.9641 6.95583C6.85289 7.23891 6.82672 7.5483 6.88879 7.84605C6.95087 8.14379 7.09849 8.41694 7.31355 8.63201C7.52861 8.84707 7.80177 8.99469 8.09951 9.05676C8.39726 9.11884 8.70664 9.09266 8.98973 8.98145L8.99035 8.98208ZM13.9235 10.3971L13.0291 9.50333C13.4469 8.90789 13.7443 8.23657 13.9047 7.52708C13.7349 6.78316 13.4155 6.08155 12.9661 5.46489C12.5166 4.84823 11.9465 4.32941 11.2903 3.93996C10.6341 3.55051 9.90553 3.29856 9.14893 3.19943C8.39234 3.10031 7.62348 3.15607 6.8891 3.36333L5.90285 2.37708C6.68223 2.07083 7.5316 1.90208 8.4191 1.90208C11.7891 1.90208 14.5929 4.32708 15.181 7.52708C14.9895 8.56814 14.559 9.55057 13.9235 10.3971ZM8.24598 4.71958C8.6438 4.69499 9.0423 4.75525 9.41507 4.89634C9.78784 5.03744 10.1264 5.25615 10.4082 5.53799C10.69 5.81982 10.9087 6.15835 11.0498 6.53112C11.1909 6.90388 11.2512 7.30239 11.2266 7.70021L8.24535 4.71958H8.24598Z" fill="#E8B331" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1942_1092">
                                    <rect x="0.918945" y="0.0270996" width="15" height="15" rx="7.5" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>

                        :
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_1968_435)">
                                <path d="M9.41932 2.26477C13.2387 2.26477 16.4162 5.0131 17.0828 8.63977C16.4169 12.2664 13.2387 15.0148 9.41932 15.0148C5.59998 15.0148 2.4224 12.2664 1.75586 8.63977C2.42169 5.0131 5.59998 2.26477 9.41932 2.26477ZM9.41932 13.5981C10.8639 13.5978 12.2657 13.1071 13.3951 12.2063C14.5245 11.3056 15.3147 10.0481 15.6364 8.63977C15.3135 7.23253 14.5228 5.97644 13.3935 5.07687C12.2642 4.1773 10.8631 3.68748 9.41932 3.68748C7.97552 3.68748 6.57443 4.1773 5.44513 5.07687C4.31582 5.97644 3.52511 7.23253 3.20228 8.63977C3.52393 10.0481 4.31413 11.3056 5.44354 12.2063C6.57296 13.1071 7.97469 13.5978 9.41932 13.5981ZM9.41932 11.8273C8.57394 11.8273 7.76319 11.4914 7.16542 10.8937C6.56764 10.2959 6.23182 9.48515 6.23182 8.63977C6.23182 7.79439 6.56764 6.98364 7.16542 6.38587C7.76319 5.7881 8.57394 5.45227 9.41932 5.45227C10.2647 5.45227 11.0754 5.7881 11.6732 6.38587C12.271 6.98364 12.6068 7.79439 12.6068 8.63977C12.6068 9.48515 12.271 10.2959 11.6732 10.8937C11.0754 11.4914 10.2647 11.8273 9.41932 11.8273ZM9.41932 10.4106C9.88897 10.4106 10.3394 10.224 10.6715 9.89194C11.0036 9.55984 11.1902 9.10942 11.1902 8.63977C11.1902 8.17012 11.0036 7.7197 10.6715 7.3876C10.3394 7.05551 9.88897 6.86894 9.41932 6.86894C8.94966 6.86894 8.49925 7.05551 8.16715 7.3876C7.83505 7.7197 7.64848 8.17012 7.64848 8.63977C7.64848 9.10942 7.83505 9.55984 8.16715 9.89194C8.49925 10.224 8.94966 10.4106 9.41932 10.4106Z" fill="#E8B331" />
                            </g>
                            <defs>
                                <clipPath id="clip0_1968_435">
                                    <rect width="17" height="17" fill="white" transform="translate(0.918945 0.139771)" />
                                </clipPath>
                            </defs>
                        </svg>

                    }
                </p>
            }
        </div>
        <span className="text-secondary text-xs lg:text-sm">{error}</span>
    </div>
};

export default Input;
