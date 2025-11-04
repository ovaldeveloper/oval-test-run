import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import NextCohortAlert from '../../../../common/components/blocks/nextCohortAlert';
import Button from '../../../../common/components/elements/button';
import LinkButton from '../../../../common/components/elements/linkButton';
import VideoModal from '../../../../common/components/modals/videoModal';
import useCohortStarted from '../../../../helpers/hooks/useCohortStarted';
import { data } from './data';
import style from "./style.module.css"
import store from "store";
import MainHeader from '../../../../layouts/mainHeader';

const TopSection = () => {
    const cohortStarted = useCohortStarted();

    const [selected, setSelected] = useState(data[0]);
    const [showVideo, setShowVideo] = useState(false)

    return <div className='relative'>
        {
            !cohortStarted?.isStarted && <NextCohortAlert startDate={cohortStarted?.startDate} />
        }

        <MainHeader />
        <div className='pt-14 lg:pt-20 pb-24 lg:pb-32 xl:pb-48 container px-4 mx-auto w-full'>
            <div className='flex flex-wrap flex-row justify-between'>
                <div className='w-full lg:w-6/12'>
                    <p className='text-default font-bold text-sm-15 lg:text-base mb-3'>Confused about getting into tech?</p>
                    <h1 className='w-10/12 md:w-7/12 lg:w-full font-mono font-bold text-4xl leading-tight md:text-5xl lg:text-6xl xl:text-7xl text-primary xl:leading-tight'>
                        <span className='text-secondary'>With ease, </span>find your career path in technology
                    </h1>
                    <p className='mt-8 md:mt-6 md:font-semibold text-sm leading-6 lg:text-base lg:leading-7 w-full md:w-8/12 lg:w-10/12'>
                        The Career Starters (CS) Launchpad is a joint initiative of tech4Christ and Testify to provide subsidized introductory virtual training to people who are unsure about the right  career in technology.
                    </p>


                    <div className='mt-12 lg:mt-12 flex flex-row items-center'>
                        <LinkButton name='GET STARTED' buttonStyle='primary' linkUrl='/signin' />
                        <Button
                            onClick={() => setShowVideo(true)}
                            name={<p className='flex flex-row items-center justify-center'>
                                <svg width="28" height="29" viewBox="0 0 28 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.9496 28.469C6.32993 28.469 0.15332 22.2924 0.15332 14.6727C0.15332 7.05295 6.32993 0.876343 13.9496 0.876343C21.5693 0.876343 27.7459 7.05295 27.7459 14.6727C27.7459 22.2924 21.5693 28.469 13.9496 28.469ZM12.0485 9.72668C11.9655 9.67128 11.869 9.63944 11.7693 9.63455C11.6696 9.62965 11.5704 9.65189 11.4824 9.69889C11.3943 9.74589 11.3206 9.8159 11.2692 9.90145C11.2178 9.987 11.1906 10.0849 11.1904 10.1847V19.1606C11.1906 19.2604 11.2178 19.3583 11.2692 19.4439C11.3206 19.5294 11.3943 19.5994 11.4824 19.6464C11.5704 19.6934 11.6696 19.7157 11.7693 19.7108C11.869 19.7059 11.9655 19.674 12.0485 19.6186L18.7797 15.1321C18.8554 15.0817 18.9175 15.0134 18.9604 14.9332C19.0034 14.8531 19.0258 14.7636 19.0258 14.6727C19.0258 14.5817 19.0034 14.4922 18.9604 14.4121C18.9175 14.3319 18.8554 14.2636 18.7797 14.2132L12.0471 9.72668H12.0485Z" fill="#E8B331" />
                                </svg>
                                <span className='pl-2 text-default'>WATCH VIDEO</span></p>} buttonStyle='none'
                        />
                    </div>
                </div>
                <div className={`mt-20 lg:-mt-8 w-full lg:w-6/12 relative flex justify-center ${style.topMessagesSection}`}>
                    <div className='w-11/12 lg:w-9/12 mx-auto'>
                        <div className='hidden lg:block'>
                            <Image src={selected?.image} alt='' />
                        </div>

                        <div className={`relative lg:absolute -bottom-4 left-0 px-6 pt-6 pb-14 w-full md:w-72 ${style.topMessage}`}>
                            <div className='lg:hidden block mb-3 w-20 h-20 rounded-lg'>
                                <Image src={selected?.image} alt='' className='rounded-lg' objectFit='cover' />
                            </div>

                            <p className='text-primary text-sm font-bold'>{selected?.name}</p>
                            <p className='text-xs text-default'>{selected?.cohortNumber} . {selected?.cohortTrack}</p>

                            <p className='mt-4 font-medium text-xs leading-5 text-default'>
                                {selected?.message}
                            </p>
                        </div>

                        <div className='mt-12 lg:mt-12 flex flex-row justify-start lg:justify-end'>
                            {
                                data?.map((a, index) => <div
                                    key={index}
                                    className={`w-16 h-16 lg:w-16 lg:h-16 ml-3 cursor-pointer p-[3px] ${selected?.id === a?.id ? "border border-secondary rounded-xl" : ""}`}
                                    onClick={() => setSelected(a)}
                                >
                                    <Image src={a?.image} alt='' objectFit='cover' className='rounded-lg' />
                                </div>)
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
        {
            showVideo && <VideoModal
                show={showVideo}
                handleModalClose={() => setShowVideo(false)}
                link="https://www.youtube.com/embed/12MxegFF1O8"
            />
        }
    </div>
};

export default TopSection;