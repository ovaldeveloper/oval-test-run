import Image, { StaticImageData } from 'next/image';
import React from 'react';
import Button from '../../../../common/components/elements/button';

import Image1 from "../../../../../public/images/png/home/cta/img1.webp"
import Image2 from "../../../../../public/images/png/home/cta/img2.webp"
import Image3 from "../../../../../public/images/png/home/cta/img4.webp"
import Image4 from "../../../../../public/images/png/home/cta/img4.webp"
import Image5 from "../../../../../public/images/png/home/cta/img5.webp"
import Image6 from "../../../../../public/images/png/home/cta/img6.webp"
import LinkButton from '../../../../common/components/elements/linkButton';

type Props = {
    image: StaticImageData
}
const Item = ({ image }: Props) => <div className=''>
    <Image src={image} alt="" />
</div>

const CTASection = () => {
    return <section className='relative bg-white w-full'>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto flex flex-wrap flex-row'>
            <div className='w-full lg:w-6/12'>
                <div className='grid grid-cols-3 gap-2 md:gap-4 lg:gap-6 w-full lg:w-10/12'>
                    <Item image={Image1} />
                    <Item image={Image2} />
                    <Item image={Image3} />
                    <Item image={Image4} />
                    <Item image={Image5} />
                    <Item image={Image6} />
                </div>

            </div>
            <div className='w-full lg:w-6/12 mt-8'>
                <div className='w-full lg:w-10/12'>
                    <h2 className='font-mono text-4xl lg:text-5xl xl:text-6xl xl:leading-tight font-bold text-secondary'>
                        Be the next sort after, <span className='text-primary'>Tech Talent</span>
                    </h2>
                    <div className='mt-8 lg:mt-12'>
                        <LinkButton name='GET STARTED' buttonStyle='primary' linkUrl='/signup' />
                    </div>
                </div>
            </div>
        </div>
    </section>
};

export default CTASection;
