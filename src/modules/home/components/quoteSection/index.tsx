import Image from 'next/image';
import React from 'react';
import AvatarImage from "../../../../../public/images/png/home/sandberg.webp"
import style from "./style.module.css"

const QuoteSection = () => {
    return <section className={`relative bg-default w-full ${style.quoteSection}`}>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto'>
            <div className='w-11/12 lg:w-6/12 pt-28 lg:pt-36 xl:pt-48'>
                <h2 className='text-4xl md:text-6xl lg:text-7xl text-white font-brice font-bold'>
                    “Build your <span className='text-secondary'>skills,</span> not your resume.”
                </h2>

                <div className='mt-8 lg:mt-12 text-base lg:text-lg flex flex-row items-center text-white font-bold'>
                    <div className='w-12 mr-4'>
                        <Image src={AvatarImage} alt="Sheryl Sandberg" />
                    </div>
                    <div className='mb-2'>- Sheryl Sandberg</div>
                </div>
            </div>
        </div>
    </section>
};

export default QuoteSection;
