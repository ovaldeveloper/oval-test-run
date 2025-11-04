import Image from 'next/image';
import React from 'react';
import VideoThumbnail from '../../../common/components/blocks/videoThumbnail';
import LockIcon from '../../../../public/images/svg/lock-content.svg';
import ProjectIcon from '../../../../public/images/png/project.webp';
import useGetVideoList from '../../../helpers/hooks/useGetVideoList';
import LinkButton from '../../../common/components/elements/linkButton';
import Button from '../../../common/components/elements/button';

type Week4ProjectPhaseProps = {
    handleShowProjectCompleteModal?: () => void;
}

const Week4ProjectPhase = ({ handleShowProjectCompleteModal }: Week4ProjectPhaseProps) => {
    return <div className='w-full md:w-10/12 lg:w-8/12'>
        <h3 className='mb-6 font-mono text-default text-xl lg:text-2xl font-bold'>Your Project</h3>
        <div className='w-32 md:w-48 lg:w-52'>
            <Image src={ProjectIcon} alt="" />
        </div>
        <div className='mt-5'>
            <p className='text-sm-15 md:text-base leading-6 md:leading-7'>Hurray! You have made it to the last week of your learning phase. This is the week you will
                build something with the knowledge you have gained in the course of learning through our platform.
                All assigned project is in your specific slack channel. Kindly go to <strong>Slack Channel</strong> to view your project.
                Wish you the best!
            </p>
            <p className='mt-4 lg:mt-6 font-semibold text-sm-15 md:text-base leading-6 md:leading-7'>
                Once you are have submitted the project, click the button below to proceed
            </p>
            <div className='block mt-8'>
                <Button name="YES! PROJECT SUBMITTED" onClick={handleShowProjectCompleteModal} />
            </div>

        </div>
    </div>
}

const WeekLockedPhase = () => {
    return <div className='text-center mx-auto pt-16 pb-12'>
        <Image src={LockIcon} alt="Empty" />
        <h3 className='mt-5 font-mono font-bold text-xl lg:text-2xl text-primary'>New Content is locked</h3>
        <p className='w-10/12 md:w-8/12 lg:w-6/12 mx-auto mt-2 text-sm-15 lg:text-base xl:text-lg text-default'>New videos are locked at the moment.
            Kindly check back in the next <strong>24 - 48hours.</strong> to continue learning. Stay motivated!
        </p>
        <div className='flex justify-center mt-6'>
            <p className='bg-[#EAF3FE] rounded-xl text-primary text-xs lg:text-sm font-semibold py-2 px-6'>You can watch previous videos to keep learning.</p>
        </div>
    </div>
}


type Props = {
    currentWeek?: number;
    currentDay?: number;
    handleShowProjectCompleteModal?: () => void;
}

const ClassroomVideos = ({ currentDay = 1, currentWeek = 1, handleShowProjectCompleteModal }: Props) => {
    const videos = useGetVideoList(currentWeek, currentDay);

    return <div className=''>
        {
            Array.isArray(videos) && videos?.length > 0 ? <>
                {/* Check if the week is week 4 to display the project phase content or display video list if not */}
                {
                    currentWeek === 4 ? <Week4ProjectPhase handleShowProjectCompleteModal={handleShowProjectCompleteModal} /> : <>
                        <p className='text-primary text-sm-15 lg:text-base'>
                            There are {Array.isArray(videos) && videos?.length || 0} videos available for today
                        </p>

                        <div className='mt-8 mb-28 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10'>
                            {
                                Array.isArray(videos) && videos?.map((video) => <VideoThumbnail
                                    currentDay={currentDay}
                                    currentWeek={currentWeek}
                                    key={video?.id}
                                    video={video}
                                />)
                            }
                        </div>

                    </>
                }
            </> : <WeekLockedPhase />
        }

    </div>;
};

export default ClassroomVideos;
