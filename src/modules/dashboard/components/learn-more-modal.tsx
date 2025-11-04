import React, { ReactNode } from 'react';
import { Transition } from "@headlessui/react";
import DashboardIcon from '../../../common/components/svg/dashboardIcon';
import ClassroomIcon from '../../../common/components/svg/classroomIcon';
import EventIcon from '../../../common/components/svg/eventIcon';
import CertificateIcon from '../../../common/components/svg/certificateIcon';

type SectionProps = {
    title?: string | ReactNode;
    sectionTitle?: string;
    content: string;
    icon?: ReactNode;
}

const Section = ({ title, sectionTitle, content, icon }: SectionProps) => {
    return (
        <div className='w-full'>
            {title && <p className='font-bold text-primary text-sm-15 lg:text-base'>{title}</p>}

            {sectionTitle && <div className='flex items-center mt-6'>
                {icon} <span className='pl-4 font-bold text-default text-sm lg:text-sm-15'>{sectionTitle}</span>
            </div>}
            <p className='mt-4 text-sm lg:text-sm-15 text-default lg:leading-6'>{content} </p>
        </div>
    )
}

type Props = {
    show: boolean;
    handleClose: () => void;
}

const LearnMoreModal = ({ show, handleClose }: Props) => {
    return <div className="fixed z-30 inset-0 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <Transition
                show={show}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
            >
                <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                    <div className="absolute inset-0 bg-[rgba(19,82,159,0.7)]"></div>
                </div>
            </Transition>

            <span
                className="hidden sm:inline-block sm:align-middle sm:h-screen"
                aria-hidden="true"
            >
                &#8203;
            </span>

            <div
                className="inline-block align-center bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full w-full"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-headline"
            >
                <div className="relative bg-white px-5 py-5 sm:p-12">
                    <div className="relative w-full">
                        <div className=" w-full">
                            <button className="absolute -top-2 right-4 focus:outline-none" onClick={handleClose}>
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M6.80248 5.46984L11.7525 0.519836L13.1665 1.93384L8.21648 6.88384L13.1665 11.8338L11.7525 13.2478L6.80248 8.29784L1.85248 13.2478L0.438477 11.8338L5.38848 6.88384L0.438477 1.93384L1.85248 0.519836L6.80248 5.46984Z" fill="#13529F" />
                                </svg>
                            </button>
                        </div>
                        <div className="">
                            <h3
                                className="leading-6 text-xl md:text-2xl font-bold text-primary font-mono"
                                id="modal-headline"
                            >
                                About the Platform
                            </h3>
                            <p className='text-default mt-2 text-sm lg:text-sm-15'>
                                CS launchpad is an E-learning platform that is centered on helping newbies get a
                                foundational knowledge on the Indemand Tech skills across the world.
                            </p>
                            <div className="mt-10 space-y-7 pb-16">
                                <Section
                                    title="GENERAL INFORMATION"
                                    content={`
                                    Every CS launchpad cohort runs for a duration of 4 weeks and the skills that would be taught are 
                                    subject to changes not because some skills are obsolete rather because the in demand tech skills 
                                    are broad and we don't want Tech newbies to be overwhelmed with numerous options as this has 
                                    been proven to help newbies make better decisions.
                                    `}
                                />

                                <Section
                                    title="UNDERSTANDING THE MENU"
                                    icon={<DashboardIcon />}
                                    sectionTitle='The Dashboard'
                                    content={`
                                    This is where you will be able to track all the progress of your 
                                    learning and get notifications on task you are either yet to complete or the ones you have completed.
                                    `}
                                />
                                <Section
                                    icon={<ClassroomIcon />}
                                    sectionTitle='The Classroom'
                                    content={`
                                    All video trainings will be accessible daily as the training unfolds. The next day video can't be accessible 
                                    till the first day video is watched in full and all tasks attached to it are completely done.
                                    `}
                                />
                                <Section
                                    icon={<EventIcon />}
                                    sectionTitle='Event'
                                    content={`
                                    Here you would get all the updates like when your  on boarding session would be, 
                                    your meetings schedule either with your Mentor or a general meeting that involves the host and other participants. 
                                    Also the links you need to access it would also be displayed here.
                                    `}
                                />
                                <Section
                                    icon={<CertificateIcon />}
                                    sectionTitle='Certificate'
                                    content={`
                                    Everyone who has successfully completed the 4 weeks training is entitled to a certificate of Participation 
                                    and here's is only accessible when all task is done correctly and approved by the Mentors. 
                                    `}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

};

export default LearnMoreModal;
