import { useRouter } from "next/router"
import { useEffect, useState } from "react";
import useGetVideoList from "./useGetVideoList"

const useGetSelectedVideo = () => {
    const router = useRouter();
    const [week, setWeek] = useState<string | string[] | undefined>(undefined);
    const [day, setDay] = useState<string | string[] | undefined>(undefined)
    const [selectedVideo, setSelectedVideo] = useState({})

    const videos = useGetVideoList(Number(router?.query?.week), Number(router?.query?.day));

    useEffect(() => {
        const params = router.query;
        const formatTitle = typeof params?.title == "string" ? params?.title?.replaceAll("-", " ") : "";
        setWeek(params?.week);
        setDay(params?.day);

        setSelectedVideo(
            Array.isArray(videos) ?
                videos?.find(video => video?.title.toLowerCase() === formatTitle)
                : {}
        )
    }, [videos, router])

    // console.log(videos, selectedVideo);

    return selectedVideo;
}

export default useGetSelectedVideo;