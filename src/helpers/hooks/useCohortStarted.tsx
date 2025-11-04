import moment from "moment";
import CONSTANTS from "../../common/utils/constants";
import store from "store";

const useCohortStarted = () => {
    const todayDate = new Date()
    const cohortStartDate = new Date(CONSTANTS.COHORT_STARTING_DATE);
    const userCreatedAt = store?.get("launchP_d")?.createdAt;

    const differences = moment(todayDate).isSameOrAfter(cohortStartDate, 'days');
    const diffCreatedAtDate = moment(userCreatedAt).isSameOrBefore(cohortStartDate, 'days');

    return {
        isStarted: differences && diffCreatedAtDate,
        isStartedBeforeRegisteringAccount: diffCreatedAtDate,
        startDate: moment(cohortStartDate).format("MMMM D, YYYY")
    };
}

export default useCohortStarted