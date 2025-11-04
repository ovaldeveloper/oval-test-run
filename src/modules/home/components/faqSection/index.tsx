import React from 'react';
import { data } from './data';

const FaqSection = () => {
    return <section className='relative bg-[#FEFBF5] w-full'>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto flex flex-wrap flex-row'>
            <div className='w-full lg:w-8/12'>
                <h2 className='text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-primary font-mono font-bold'>Frequently asked questions</h2>

                <div className='mt-8 lg:mt-12 divide-y'>
                    {
                        data?.map(datum => <div key={datum?.id} className='py-6 lg:py-8 text-sm md:text-sm-15 lg:text-base'>
                            <p className='font-bold mb-4'>{datum?.question}</p>
                            <div>{datum?.answer}</div>
                        </div>)
                    }
                </div>
            </div>
        </div>
    </section>
};

export default FaqSection;
