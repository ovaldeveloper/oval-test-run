import { useEffect, useState } from "react"
import store from "store";
import week1Day1 from "../../common/utils/weeks/week1/day1";
import week1Day2 from "../../common/utils/weeks/week1/day2";
import week1Day3 from "../../common/utils/weeks/week1/day3";
import week1Day4 from "../../common/utils/weeks/week1/day4";
import week1Day5 from "../../common/utils/weeks/week1/day5";
import week2Day1 from "../../common/utils/weeks/week2/day1";
import week2Day2 from "../../common/utils/weeks/week2/day2";
import week2Day3 from "../../common/utils/weeks/week2/day3";
import week2Day4 from "../../common/utils/weeks/week2/day4";
import week2Day5 from "../../common/utils/weeks/week2/day5";
import week3Day1 from "../../common/utils/weeks/week3/day1";
import week3Day2 from "../../common/utils/weeks/week3/day2";
import week3Day3 from "../../common/utils/weeks/week3/day3";
import week3Day4 from "../../common/utils/weeks/week3/day4";
import week3Day5 from "../../common/utils/weeks/week3/day5";

const useGetVideoList = (selectedWeek = 1, selectedDay = 1) => {
    const weeks = {
        week1: [week1Day1, week1Day2, week1Day3, week1Day4, week1Day5],
        week2: [week2Day1, week2Day2, week2Day3, week2Day4, week2Day5],
        week3: [week3Day1, week3Day2, week3Day3, week3Day4, week3Day5],
    }

    const [videoList, setVideoList] = useState<unknown>([])

    const indexNumber = typeof selectedDay === "string" ? parseInt(selectedDay) - 1 : selectedDay - 1;

    const handleGetWeekVideos = () => {
        const userData = store.get("launchP_d");
        switch (selectedWeek) {
            case 1:
                setVideoList(weeks?.["week1"]?.[indexNumber])
                break;
            case 2:
                setVideoList(weeks?.["week2"]?.[indexNumber]?.filter(a => a?.careerPath?.toLowerCase() === userData?.bioData?.learningPath?.toLowerCase()))
                break;

            case 3:
                setVideoList(weeks?.["week3"]?.[indexNumber]?.filter(a => a?.careerPath?.toLowerCase() === userData?.bioData?.learningPath?.toLowerCase()))
                break;

            default:
                break;
        }
    }

    useEffect(() => {
        handleGetWeekVideos()
    }, [selectedWeek, selectedDay])

    return videoList;

}

export default useGetVideoList;