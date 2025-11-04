import React, { useState } from 'react';
import { data } from './data';

type Props = {
    value: string;
}

const ListItem = ({ value }: Props) => {
    return <div className='flex flex-row text-sm leading-6 md:text-sm-15 lg:text-base lg:leading-7 text-white'>
        <p className=''>
            <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1.28125" y="1.18091" width="16.692" height="16.692" fill="#00224F" stroke="#13529F" />
            </svg>

        </p>
        <p className='pl-3 lg:pl-6 -mt-1'>
            {value}
        </p>
    </div>
}

const NoteSection = () => {
    const [selectedData, setSelectedData] = useState(data[0]);

    return <section className='relative bg-[#00224F] w-full'>
        <div className='container px-4 pt-32 pb-32 xl:pb-40 mx-auto'>
            <div className='w-full md:w-10/12 lg:w-7/12 xl:w-6/12 mx-auto'>
                <h2 className='text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[#A5C2E6] font-mono font-bold text-center'>Things you should note</h2>

                <div className='mt-8 lg:mt-12 mb-8 rounded-full py-4 px-4 bg-[#023D85] text-white font-bold text-[9px] md:text-sm lg:text-sm-15 grid grid-cols-3 gap-x-1 lg:gap-x-4'>
                    {
                        data?.map(d => <div
                            key={d?.id}
                            className={`py-4 cursor-pointer text-center rounded-full uppercase ${selectedData?.id === d?.id ? "bg-secondary" : ""}`}
                            onClick={() => setSelectedData(d)}
                        >
                            {d?.title}
                        </div>)
                    }
                </div>


                <div className='relative pt-8 pl-2 lg:pl-6'>
                    <p className='text-white text-sm-15 md:text-base lg:text-xl font-bold'>{selectedData?.title} Checklist</p>

                    <div className='mt-6 lg:mt-8 space-y-5'>
                        {
                            selectedData?.checklist?.map((item, index) => <ListItem key={index} value={item} />)
                        }
                    </div>
                </div>
            </div>
        </div>
    </section>
};

export default NoteSection;
