import Image from 'next/image';
import Link from 'next/link';
import React, { ReactNode } from 'react';
import LogoWhite from "../../../public/images/svg/logo-white.svg"
import style from "./style.module.css"

type Props = {
    title: string;
    subtitle: string;
    children: ReactNode
}

const AuthLayout = ({ children, title, subtitle }: Props) => {
    return <main className={`relative w-full min-h-screen h-full ${style.bg}`}>
        <header className='container px-4 mx-auto py-8 lg:py-12'>
            <Link href={"/"}>
                <a className='relative'>
                    <div className=''>
                        <Image src={LogoWhite} alt="CareerLaunchpad" />
                        <span className='sr-only'>CareerLaunchpad</span>
                    </div>
                </a>
            </Link>
        </header>

        <section className='container px-4 mx-auto mt-10 lg:mt-16 pb-72 md:pb-96 lg:pb-20'>
            <div className='w-full lg:w-6/12 xl:w-5/12 text-white lg:pl-14'>
                <h1 className='font-bold text-xl lg:text-2xl xl:text-3xl font-mono'>{title}</h1>
                <p className='mt-2 text-sm md:text-sm-15 lg:text-base font-medium md:font-semibold'>{subtitle}</p>

                {children}
            </div>
        </section>
    </main>
};

export default AuthLayout;
