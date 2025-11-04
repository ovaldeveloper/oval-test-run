import Link from 'next/link';
import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import VideoPlayer from '../../common/components/blocks/videoPlayer';
import useGetSelectedVideo from '../../helpers/hooks/useGetSelectedVideo';
import useGetVideoList from '../../helpers/hooks/useGetVideoList';
import DashboardLayout from '../../layouts/dashboardLayout';
import store from "store";
import SuccessModal from '../../common/components/modals/successModal';
import NextVideoLoadingModal from '../../common/components/modals/nextVideoLoadingModal';

const ClassroomVideo = () => {
    const router = useRouter();
    const selectedVideo: any = useGetSelectedVideo();
    const videos = useGetVideoList(Number(router?.query?.week), Number(router?.query?.day));
    const nextVideos = useGetVideoList(Number(router?.query?.week), Number(router?.query?.day) + 1);

    const [showCompleteModal, setShowCompleteModal] = useState(false)
    const [showNextModal, setShowNextModal] = useState(false)
    const [nextLinkValue, setNextLinkValue] = useState("")

    const handleGoToNextVideo = () => {
        const weekDayMonitor = store.get("launchP_d_monitor");
        const day = Number(router?.query?.day)
        const week = Number(router?.query?.week)
        const formatTitle = typeof router?.query?.title == "string" ? router?.query?.title?.replaceAll("-", " ") : "";

        const videoList = Array.isArray(videos) ? videos : [];
        const total = videoList?.length;
        const videoIndex = videoList.findIndex(a => a?.title.toLowerCase() == formatTitle) + 1;
        const nextVideoData = Array.isArray(videos) && videos[videoIndex];

        setShowNextModal(true);

        let nextLink: string;
        for (let i = 1; i <= 4; i++) {
            for (let j = 1; j <= 5; j++) {
                if (week === i) {
                    if (day <= 5 && total > videoIndex) {
                        nextLink = `/classroom/video?week=${week}&day=${day}&title=${nextVideoData?.title?.toLowerCase()?.replaceAll(' ', "-")}`

                        setShowNextModal(true);
                        setTimeout(() => {
                            // Navigate to the next video
                            setShowNextModal(false);
                            router.push(nextLink || "/classroom");
                        }, 3000);
                        break;
                    } else if (day === 5) {
                        nextLink = "/events";
                        setNextLinkValue(nextLink);
                        setShowNextModal(false);

                        setShowCompleteModal(true);
                        break;
                    } else {
                        const nextList = Array.isArray(nextVideos) ? nextVideos : [];
                        nextLink = `/classroom/video?week=${week}&day=${day + 1}&title=${nextList?.[0]?.title?.toLowerCase()?.replaceAll(' ', "-")}`

                        if (day < weekDayMonitor?.day) {
                            router.push(nextLink);
                        } else {
                            setShowCompleteModal(true);
                            updateClassroomStatsInStorage(week, day + 1);
                        }
                        setShowNextModal(false);
                        break;
                    }
                }
            }
        }
    }

    // Update storage and send to Backend
    const updateClassroomStatsInStorage = (week: number, day: number) => {
        store.set("launchP_d_monitor", { week, day })
    }

    return <DashboardLayout showNavigation={false}>
        <section className='pt-10 pb-16 container px-4 mx-auto'>
            <div className='flex flex-row justify-between text-sm md:text-sm-15 lg:text-base'>
                <Link href={"/classroom"}>
                    <a className='flex items-center text-primary'>
                        <svg width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.80261 6.97557L8.75261 11.9256L7.33861 13.3396L0.974609 6.97557L7.33861 0.611572L8.75261 2.02557L3.80261 6.97557Z" fill="#13529F" />
                        </svg>

                        <span className='pl-3'>Back to Videos</span>
                    </a>

                </Link>

                <button onClick={handleGoToNextVideo} className='focus:outline-none flex items-center text-primary'>
                    <span className='pr-3'>Next Videos</span>
                    <svg width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.66956 6.97557L0.719559 11.9256L2.13356 13.3396L8.49756 6.97557L2.13356 0.611572L0.719559 2.02557L5.66956 6.97557Z" fill="#13529F" />
                    </svg>
                </button>
            </div>
            <div className='mt-10 flex flex-row flex-wrap justify-center'>
                <div className='w-full md:w-8/12'>
                    <p className='inline-flex text-primary md:text-xs lg:text-sm bg-[#EAF3FE] pl-6 pr-8 py-2 rounded-lg font-semibold'>
                        Day {router?.query?.day || 1}
                    </p>

                    <div className='mt-8'>
                        <h1 className='font-mono text-2xl lg:text-3xl font-bold text-default'>{selectedVideo?.title || ""}</h1>
                    </div>

                    <div className='mt-6 mb-8'>
                        <VideoPlayer
                            video={selectedVideo || "https://www.loom.com/share/d831f2d556bf4aaeba23f3e78ad29243"}
                            handleGoToNextVideo={handleGoToNextVideo}
                        />
                    </div>


                    <div className='lg:w-10/12'>
                        <p className='text-sm-15 lg:text-base lg:leading-7 text-default'>
                            {selectedVideo?.description || ""}
                        </p>
                    </div>
                </div>
            </div>

            {/* Show Loading to Next Video Modal */}
            {
                showNextModal && <NextVideoLoadingModal show={showNextModal} />
            }

            {/* Show Complete Per Day Modal */}
            {
                showCompleteModal && <SuccessModal
                    show={showCompleteModal}
                    handleClose={() => setShowCompleteModal(false)}
                    linkTitle={Number(router?.query?.day) === 5 ? "VIEW UPCOMING EVENT" : undefined}
                    linkUrl={Number(router?.query?.day) === 5 ? nextLinkValue : undefined}
                    description={Number(router?.query?.day) === 5 ? `You have successfully completed the 
                    videos for the week. Keep it up! You are almost there. 
                    Kindly click on the button below to access the meeting happening this week.`
                        : undefined}
                />
            }
        </section>
    </DashboardLayout>
};

export default ClassroomVideo;
