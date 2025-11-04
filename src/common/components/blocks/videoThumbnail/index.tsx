import React from 'react';
import Image from 'next/image';
import CourseImage from "../../../../../public/images/png/classroom/programming.webp"
import PlayIcon from "../../../../../public/images/svg/play.svg"
import style from "./style.module.css"
import Link from 'next/link';

type Props = {
    currentDay: number;
    currentWeek: number;
    video: any
}

const VideoThumbnail = ({ video, currentWeek, currentDay }: Props) => {
    return <Link href={`/classroom/video/?week=${currentWeek}&day=${currentDay}&title=${typeof video?.title === "string" && video?.title.toLowerCase().replaceAll(" ", "-")}`}>
        <a className='relative w-full'>

            <div className='relative'>
                <div className={`${style.cardImage}`} style={{ fontSize: 0 }}>
                    <Image
                        src={video ? video?.thumbnail : CourseImage}
                        layout='responsive'
                        width={100}
                        height={75}
                        className="bg-black"
                        alt=""
                    />
                </div>

                <div className='absolute bottom-8 px-6 flex flex-row items-center justify-between w-full'>
                    <p className='bg-[#319A70] px-2 py-1 rounded-3xl text-xs text-white'>{video?.minute || ""}</p>

                    <div className='' style={{ fontSize: 0 }}>
                        <Image src={PlayIcon} alt="" />
                    </div>
                </div>
            </div>

            <div className='mt-6'>
                <h4 className='font-mono text-base lg:text-lg xl:text-xl font-bold'>{video?.title || ""}</h4>
                <p className='mt-3 text-sm text-default leading-6'>{video?.description || ""}</p>
            </div>
        </a>
    </Link>;
};

export default VideoThumbnail;
