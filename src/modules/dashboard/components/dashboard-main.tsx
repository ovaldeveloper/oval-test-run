import React, { useState } from 'react';
import Button from '../../../common/components/elements/button';
import LinkButton from '../../../common/components/elements/linkButton';
import CONSTANTS from '../../../common/utils/constants';
import LearnMoreModal from './learn-more-modal';
import RightSidebar from './right-sidebar';
import style from "./style.module.css"
import PeopleImage from "../../../../public/images/svg/onboarding.svg"
import Image from 'next/image';
import NewVideoAlert from '../../../common/components/blocks/newVideoAlert';
import NewTownHallMeetingAlert from '../../../common/components/blocks/newTownHallMeetingAlert';

type Props = {
    title: string;
    current: any;
    total: any;
    progressStatus?: boolean;
}
const Card = ({ title, current, total, progressStatus }: Props) => {
    return <div className={`${style.card} px-6 lg:px-8 pt-6 md:pt-8 pb-8 lg:pb-10`}>
        <p className='text-base lg:text-lg text-default'>{title}</p>
        <div className='pt-4 md:mt-6'>
            <span className='text-4xl md:text-5xl text-default'>{current}</span><span className='text-[#6D6D6D] text-xl md:text-2xl'>/{total}</span>
        </div>

        {progressStatus ? <div className="w-full bg-[#F4F1EA] rounded-full h-2.5 mt-4 md:mt-6">
            <div className="bg-[#319A70] h-2.5 rounded-full" style={{ width: `${current * 20}%` }}></div>
        </div> : <div className='mt-6' />}
    </div>
}

type DashboardMainProps = {
    userData?: any;
    classRoomStats?: any;
}

const DashboardMain = ({ userData, classRoomStats }: DashboardMainProps) => {
    const [showLearnMore, setShowLearnMore] = useState(false);
    const handleShow = () => {
        setShowLearnMore(!showLearnMore)
    }

    const handleClose = () => {
        setShowLearnMore(false)
    }

    return <section className=''>
        <div className='flex flex-wrap flex-row min-h-screen'>
            <div className='w-full lg:w-8/12 pt-10 lg:pt-14 pl-4 md:pl-16 lg:pl-24 pr-4 md:pr-16 lg:pr-24 px-4'>
                <div className=''>
                    <h1 className='font-mono text-default text-2xl lg:text-3xl'>
                        Hello, <strong>{userData?.firstName}</strong>
                    </h1>
                    <p className='mt-2 text-default text-sm-15 lg:text-base'>
                        Begin your journey into the tech world
                    </p>
                </div>

                <div className='flex flex-col'>
                    <div className='mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 order-2 lg:order-1'>
                        <Card
                            title="Learning Day(s)"
                            current={classRoomStats?.day > 5 ? 5 : classRoomStats?.day || 0}
                            total="5 days"
                            progressStatus={true}
                        />
                        <Card
                            title="Completed Weeks"
                            current={classRoomStats?.week || 0}
                            total="4 weeks"
                        />
                    </div>

                    <div className='mt-8 order-1 lg:order-2'>
                        {classRoomStats?.week >= 4 ? "" : <NewVideoAlert />}

                        <NewTownHallMeetingAlert />
                    </div>


                    {/* Mobile Only */}
                    <div className='mt-12 pb-20 block lg:hidden order-3 lg:order-3'>
                        <h4 className='flex items-center font-mono font-bold text-default text-base'>
                            CS LaunchPad Community
                        </h4>
                        <div className='flex flex-row'>
                            <div className='w-5/12'>
                                <Image src={PeopleImage} alt="" />
                            </div>
                            <div className='w-7/12 pl-4'>
                                <p className='mt-4 w-full lg:w-10/12 text-sm'>
                                    Be a part of the community that is
                                    ready to help you grow in your quest to transition into tech
                                </p>
                                <div className='mt-5 mb-16 relative block w-full'>
                                    <LinkButton buttonStyle='primary' name="JOIN NOW" className='w-10/12 block text-center' linkUrl={CONSTANTS.SLACK_LINK} isTarget />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <RightSidebar handleShow={handleShow} />
        </div>

        {
            showLearnMore && <LearnMoreModal show={showLearnMore} handleClose={handleClose} />
        }
    </section>
};

export default DashboardMain;
