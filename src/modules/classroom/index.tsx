import React, { useEffect, useState } from 'react';
import useCohortStarted from '../../helpers/hooks/useCohortStarted';
import DashboardLayout from '../../layouts/dashboardLayout';
import ClassroomSchedule from './components/classroom-schedule';
import ClassroomVideos from './components/classroom-videos';
import EventIcon from "../../../public/images/svg/event.svg"
import Image from 'next/image';
import store from "store";
import SelectTrackModal from '../../common/components/blocks/selectTrackModal';
import useActivateNextDayCourse from '../../helpers/hooks/useActivateNextDayCourse';
import SelectWeekWithDropdown from './components/select-week-with-dropdown';
import SuccessModal from '../../common/components/modals/successModal';

const Classroom = () => {
    useActivateNextDayCourse();

    const cohortStarted = useCohortStarted();
    const [currentWeek, setCurrentWeek] = useState(undefined)
    const [currentDay, setCurrentDay] = useState(undefined);

    const [selectedDay, setSelectedDay] = useState(undefined);
    const [selectedWeek, setSelectedWeek] = useState(undefined);

    const [showCompleteModal, setShowCompleteModal] = useState(false);
    const [showCompleteProjectModal, setShowCompleteProjectModal] = useState(false)

    const handleShow = () => {
        setShowCompleteModal(true);
    }

    const handleClose = () => {
        setShowCompleteModal(false);
    }

    useEffect(() => {
        const classRoomStats = store.get("launchP_d_monitor");
        const userData = store.get("launchP_d")

        if (cohortStarted.isStarted) {
            setCurrentWeek(classRoomStats?.week)
            setCurrentDay(classRoomStats?.day);

            setSelectedWeek(classRoomStats?.week)
            setSelectedDay(classRoomStats?.day);
        }

        // After week 1 and profile not updated yet
        if ((classRoomStats?.day > 5 && !userData?.bioData?.learningPath)
            ||
            (classRoomStats?.week > 1 && !userData?.bioData?.learningPath)
        ) {
            handleShow();
        }
    }, [])

    const handleClickActiveDay = (week: any, day: any) => {
        setSelectedDay(day);
        setSelectedWeek(week);
    }

    const handleShowProjectCompleteModal = () => {
        setShowCompleteProjectModal(true);
    }

    return <DashboardLayout>
        <section className='pt-8 md:pt-16 pb-16 container px-4 mx-auto relative'>
            {
                cohortStarted.isStarted ? <div className=''>
                    <SelectWeekWithDropdown
                        handleClickActiveDay={handleClickActiveDay}
                        currentWeek={currentWeek}
                        selectedWeek={selectedWeek}
                    />

                    <div className='flex flex-row flex-wrap'>
                        <div className='w-full md:w-2/12'>
                            <ClassroomSchedule
                                handleClickActiveDay={handleClickActiveDay}
                                currentWeek={currentWeek}
                                selectedWeek={selectedWeek}
                                selectedDay={selectedDay}
                                currentDay={currentDay}

                            />
                        </div>
                        <div className='w-full md:w-9/12 lg:pl-8'>
                            <ClassroomVideos
                                currentWeek={selectedWeek}
                                currentDay={selectedDay}
                                handleShowProjectCompleteModal={handleShowProjectCompleteModal}
                            />
                        </div>
                    </div>
                </div> :
                    <div className='text-center mx-auto pt-24 pb-12'>
                        <Image src={EventIcon} alt="Empty" />
                        <p className='mt-5 text-sm-15 lg:text-base text-default'>Cohort not started yet</p>
                    </div>
            }
        </section>


        {
            showCompleteModal && <SelectTrackModal
                show={showCompleteModal}
                handleClose={handleClose}
            />
        }

        {/* Show modal once week 4 project is submitted */}
        {
            showCompleteProjectModal && <SuccessModal
                show={showCompleteProjectModal}
                handleClose={() => setShowCompleteProjectModal(false)}
                linkTitle={"VIEW UPCOMING EVENT"}
                linkUrl={"/events"}
                title="Learning Completed Successfully"
                description={`Congratulations on completing CSLaunchPad Learning Programme. We wish you the 
                    very best as you take a bold step to becoming the best in your chosen career path. Kindly click the button below to attend the final graduation party.`}
            />
        }
    </DashboardLayout>
};

export default Classroom;
