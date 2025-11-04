import React, { useEffect, useState } from 'react';
import * as loom from '@loomhq/loom-embed';
import Spinner from '../../elements/spinner';
import Button from '../../elements/button';



type Props = {
    video: any;
    handleGoToNextVideo: () => unknown;
}

const VideoPlayer = ({ video, handleGoToNextVideo }: Props) => {
    const [loading, setLoading] = useState(false)
    const [videoHtml, setVideoHtml] = useState("");

    useEffect(() => {
        if (video?.video) {
            fetch(video?.video)
        }

    }, [video])

    const fetch = async(video: string) => {
            setLoading(true)
            const resp = await loom.oembed(video, { hideOwner: true })

            let responseHtml = resp.html;

            setVideoHtml(responseHtml);
            setLoading(false);
    }

    const handleNextVideo = () => {
        const media = document.querySelector("video");
        handleGoToNextVideo();
    }

    return <div className='relative'>
        {
            loading ?
                <div className='py-32 flex justify-center items-center mx-auto'><Spinner /></div> :
                <>
                    <div id="video" dangerouslySetInnerHTML={{ __html: videoHtml }} />

                    <div className='mt-8'>
                        <Button onClick={handleNextVideo} name="PLAY NEXT VIDEO &nbsp; >>" buttonStyle='primary' />
                    </div>
                </>
        }
    </div>
};

export default VideoPlayer;
