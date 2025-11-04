import Image from 'next/image';
import React from 'react';
import { learningPathData } from '../../../../common/utils/learningPathData';
import LearningImage from "../../../../../public/images/png/home/graphicss.webp"

const LearningSection = () => {
    return <section className='relative bg-[#F4F1EA] w-full'>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto'>
            <div className='w-full md:w-11/12 lg:w-10/12 xl:w-9/12 mx-auto'>
                <Image src={LearningImage} alt="Learning Path" />
            </div>
        </div>
    </section>
};

export default LearningSection;
