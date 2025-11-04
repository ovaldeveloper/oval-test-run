import moment from "moment";
import { useEffect, useState } from "react";
import CONSTANTS from "../../common/utils/constants";
import useCohortStarted from "./useCohortStarted";
import store from "store";

const useActivateNextDayCourse = () => {
    const [differenceInDate, setDifferenceInDate] = useState(0);
    const cohortStartDate = useCohortStarted();

    useEffect(() => {
        const initialDate = moment(cohortStartDate.startDate);
        const todayDate = moment(new Date());

        const difference = todayDate.diff(initialDate, 'days');
        
        setDifferenceInDate(difference);

        if (difference <= 7) {
            // Week 1
            store.set("launchP_d_monitor", { week: 1, day: difference })
        } else if (difference >= 8 && difference <= 14) {
            // Week 2
            store.set("launchP_d_monitor", { week: 2, day: difference - 7 })
        } else if (difference >= 15 && difference <= 21) {
            // Week 3
            store.set("launchP_d_monitor", { week: 3, day: difference - 14 })
        } else {
            // Week 4
            store.set("launchP_d_monitor", { week: 4, day: difference - 21 })
        }
    }, [differenceInDate])


    return {
        differenceInDate
    };
}

export default useActivateNextDayCourse