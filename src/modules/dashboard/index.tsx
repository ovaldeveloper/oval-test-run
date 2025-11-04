import React, { useEffect, useState } from 'react';
import SelectTrackModal from '../../common/components/blocks/selectTrackModal';
import useCohortStarted from '../../helpers/hooks/useCohortStarted';
import DashboardLayout from '../../layouts/dashboardLayout';
import DashboardMain from './components/dashboard-main';
import JoinSlack from './components/join-slack';
import store from "store";
import useActivateNextDayCourse from '../../helpers/hooks/useActivateNextDayCourse';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';
import { updateUserCourseStatusApi } from '../../redux/actions';
import moment from 'moment';

const Dashboard = () => {
    const dispatch = useDispatch()
    const router = useRouter()
    const cohortStarted = useCohortStarted();
    const activateNextDayCourse = useActivateNextDayCourse();
    const [userData, setUserData] = useState({})
    const [classRoomStats, setClassRoomStats] = useState<object | undefined>(undefined);

    useEffect(() => {
        const user = store.get("launchP_d");
        const classRoomStats = store.get("launchP_d_monitor");

        if (!user?.isPaymentMade) {
            router.push("/welcome");
        }

        setUserData(user)
        setClassRoomStats(classRoomStats);
    }, [])

    // Managing user course status with the start date of cohort
    useEffect(() => {
        const initialDate = moment(cohortStarted.startDate);
        const todayDate = moment(new Date());
        const difference = todayDate.diff(initialDate, 'days');

        if (difference >= 28) {  // After 28Days
            updateCourseStatus("COMPLETED");
        } else if (cohortStarted?.isStarted) {
            updateCourseStatus("STARTED")
        } else {
            updateCourseStatus("NOT_STARTED")
        }
    }, [cohortStarted])


    const updateCourseStatus = async (status: string) => {
        const payload = {
            courseStatus: status
        }
        await dispatch<any>(updateUserCourseStatusApi(payload));
    }

    return <DashboardLayout>
        {
            cohortStarted?.isStarted ?
                <DashboardMain
                    userData={userData}
                    classRoomStats={classRoomStats}
                /> :
                <JoinSlack
                    userData={userData}
                    cohortStartingDate={cohortStarted?.startDate}
                    isStartedBeforeRegisteringAccount={cohortStarted?.isStartedBeforeRegisteringAccount}
                />
        }
    </DashboardLayout>
};

export default Dashboard;
