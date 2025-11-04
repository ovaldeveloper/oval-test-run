import Link from 'next/link';
import React, { LinkHTMLAttributes } from 'react';

interface LinkButtonProps<T> extends LinkHTMLAttributes<T> {
    className?: string;
    buttonStyle?: 'primary' | 'secondary' | 'outlined' | 'none';
    name?: React.ReactNode;
    linkUrl?: string;
    isTarget?: boolean
}

const LinkButton = ({
    name,
    className,
    linkUrl,
    buttonStyle = 'primary',
    isTarget,
}: LinkButtonProps<string>) => {
    return (
        <Link href={linkUrl || "/"}>
            <a
                target={isTarget ? "_blank" : ""}
                className={`${className || 'mb-4 lg:mb-8'} ${buttonStyle === 'outlined'
                    ? 'border border-primary text-primary bg-white'
                    : buttonStyle === 'secondary'
                        ? 'border border-secondary text-white bg-secondary'
                        : buttonStyle === 'none'
                            ? "border border-transparent text-primary bg-white"
                            : 'border border-primary text-white bg-primary'
                    } text-xs lg:text-sm font-mono font-bold focus:outline-none ring-0 focus:ring-0 pt-5 pb-5 px-8 lg:px-10 rounded-lg`}
            >
                {name || 'Submit'}
            </a>
        </Link>

    );
};

export default LinkButton;
