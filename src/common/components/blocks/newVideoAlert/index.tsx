import Link from 'next/link'
import React from 'react'
import Button from '../../elements/button'

const NewVideoAlert = () => {
    return (
        <Link href={"/classroom"}>
            <a>
                <div className='bg-[#EBFAF4] rounded-xl flex flex-row flex-wrap items-center py-5 md:py-6 px-6'>
                    <div className='w-full lg:w-auto flex'>
                        <div className='px-3 md:px-4 text-xs py-1 md:py-2 bg-[#319A70] rounded-3xl font-medium md:font-semibold text-white'>
                            New Videos
                        </div>
                    </div>

                    <div className='flex-1 flex flex-row justify-between items-baseline'>
                        <div className='mt-4 lg:mt-0 w-full lg:w-7/12 lg:pl-8'>
                            <p className='font-semibold text-default text-sm md:text-sm-15 lg:text-base'>New videos has been released today</p>
                        </div>
                        <div className='flex-1 block lg:hidden'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.601 7.98925L8.02499 4.41325L8.96766 3.47058L14.153 8.65591L8.96766 13.8412L8.02499 12.8986L11.601 9.32258H3.48633V7.98925H11.601Z" fill="#13529F" />
                            </svg>
                        </div>
                        <div className='flex-1 hidden lg:flex justify-end'>
                            <Button buttonStyle='primary' name="WATCH VIDEO" className='text-sm' />
                        </div>
                    </div>
                </div>
            </a>
        </Link>

    )
}

export default NewVideoAlert