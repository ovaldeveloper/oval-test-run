import Image from 'next/image'
import React from 'react'
import BannerImage from "../../../../../public/images/png/ads.webp"
import LinkButton from '../../../../common/components/elements/linkButton'

const AdsSection = () => {
    return (
        <section className='relative bg-[#E8B331] w-full'>
            <div className='container px-4 pt-24 md:pt-28 lg:pt-32 pb-32 xl:pb-40 mx-auto'>
                <div className='flex flex-row flex-wrap'>
                    <div className="w-full lg:w-6/12">
                        <div className='w-11/12 lg:w-10/12 lg:pt-16'>
                            <h2 className='text-4xl lg:text-5xl lg:leading-tight font-bold font-mono text-black'>Getting into Tech made easy!</h2>
                            <p className='mt-6 text-base lg:text-lg'>Join us on this webinar where we share insights on things you should know before saying <strong>&apos;YES&apos;</strong> to TECH.
                                Click the button below to register for the meeting.
                            </p>

                            <div className='mt-12 mb-16'>
                                <LinkButton isTarget linkUrl='https://bit.ly/yestotechwebinar' name="Register Now" />
                            </div>
                        </div>

                    </div>
                    <div className="w-full lg:w-6/12">
                        <Image src={BannerImage} alt="" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default AdsSection