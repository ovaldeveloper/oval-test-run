import Image from 'next/image';
import React from 'react';
import AboutImage from "../../../../../public/images/png/home/about.webp"

type Props = {
    value: string;
}

const ListItem = ({ value }: Props) => {
    return <div className='flex flex-row text-sm text-white'>
        <p className=''>
            <svg className='w-4 h-5' viewBox="0 0 22 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.6538 8.02197L12.0658 9.43397L20.5318 0.967967L21.9458 2.38197L12.0658 12.262L5.70176 5.89797L7.11576 4.48397L9.24076 6.60897L10.6538 8.02097V8.02197ZM10.6558 5.19397L15.6078 0.240967L17.0178 1.65097L12.0658 6.60397L10.6558 5.19397ZM7.82876 10.849L6.41576 12.262L0.0517578 5.89797L1.46576 4.48397L2.87876 5.89697L2.87776 5.89797L7.82876 10.849Z" fill="#E8B331" />
            </svg>
        </p>
        <p className='pl-3'>
            {value}
        </p>
    </div>
}

const AboutSection = () => {
    return <section className='relative bg-[#083A77] w-full'>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto'>
            <div className='flex flex-row flex-wrap'>
                <div className='w-full lg:w-5/12 hidden lg:block'>
                    <Image src={AboutImage} alt="" />
                </div>
                <div className='w-full lg:w-1/12' />
                <div className='w-full lg:w-5/12'>
                    <div className=''>
                        <p className='text-sm-15 lg:text-base text-secondary'>QUICK INSIGHT</p>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-6 mt-6'>
                            <div className='text-white'>
                                <p className='font-brice text-5xl'>34.5%</p>
                                <p className='text-xs'>2022 African Unemployment rate</p>
                            </div>

                            <div className='text-white'>
                                <p className='font-brice text-5xl'>1.2m+</p>
                                <p className='text-xs'>Tech Job available worldwide</p>
                            </div>
                        </div>

                        <div className='w-full lg:w-11/12 mt-10 lg:mt-10 text-sm leading-6 md:text-sm-15 md:leading-6 lg:text-base lg:leading-7 text-white font-medium'>
                            There has been a massive growth in the demand for tech talents and the unemployment
                            rate in Nigeria. We recognize that people equipped with technical skills are better
                            positioned to attract jobs in tech-enabled industries.
                        </div>

                        <div className='mt-10 mb-12 w-full lg:hidden block'>
                            <Image src={AboutImage} alt="" />
                        </div>

                        <div className='mt-6 lg:mt-10'>
                            <p className='text-sm-15 lg:text-base text-secondary font-bold'>Wondering where you fit in?</p>
                            <p className='mt-3 text-white font-mono font-bold text-base lg:text-lg'>What CS Launch Pad is offering you</p>

                            <div className='w-full lg:w-9/12 mt-5 space-y-3'>
                                <ListItem value={"A track selection course to introduce you to various careers in tech."} />
                                <ListItem value={"An introductory course in the selected track."} />
                                <ListItem value={"A curated guide to help advance your knowledge in your chosen path after the program."} />
                                <ListItem value={"Individual mini-projects."} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
};

export default AboutSection;
