import React from 'react'
import Button from '../../../common/components/elements/button'
import LinkButton from '../../../common/components/elements/linkButton'
import CONSTANTS from '../../../common/utils/constants'

type Props = {
    handleShow: () => void;
}

const RightSidebar = ({ handleShow }: Props) => {
    return (
        <div className='w-full lg:w-4/12 pt-10 lg:pt-14 bg-[#F9FBFF] px-4 mx-auto hidden lg:block'>
            <div className='px-6'>
                <h2 className='font-mono text-default text-lg lg:text-xl'>
                    Checklist before class starts
                </h2>

                <div className='mt-8'>
                    <h4 className='flex items-center font-bold text-primary text-base'>
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.02913 5.29885V2.63218C5.02913 2.45537 5.09937 2.2858 5.2244 2.16078C5.34942 2.03575 5.51899 1.96552 5.6958 1.96552H14.3625C14.5393 1.96552 14.7088 2.03575 14.8339 2.16078C14.9589 2.2858 15.0291 2.45537 15.0291 2.63218V11.2988C15.0291 11.4757 14.9589 11.6452 14.8339 11.7703C14.7088 11.8953 14.5393 11.9655 14.3625 11.9655H11.6958V14.6275C11.6958 14.9982 11.3965 15.2988 11.0245 15.2988H2.36713C2.27895 15.2989 2.19161 15.2816 2.11012 15.2479C2.02863 15.2142 1.95459 15.1648 1.89223 15.1024C1.82988 15.0401 1.78043 14.966 1.74672 14.8845C1.71302 14.803 1.69571 14.7157 1.6958 14.6275L1.6978 5.97018C1.6978 5.59952 1.99713 5.29885 2.36913 5.29885H5.02913ZM6.36247 5.29885H11.0245C11.3951 5.29885 11.6958 5.59818 11.6958 5.97018V10.6322H13.6958V3.29885H6.36247V5.29885Z" fill="#E8B331" />
                        </svg>
                        <span className='pl-4'>Join Community</span>
                    </h4>
                    <p className='mt-4 pr-2 lg:pr-8 w-full lg:w-10/12 text-sm lg:text-sm-15'>
                        Be a part of the community that is ready
                        to help you grow in your quest to transition into tech
                    </p>
                    <div className='mt-10 mb-16 relative block'>
                        <LinkButton buttonStyle='primary' name="JOIN NOW" linkUrl={CONSTANTS.SLACK_LINK} isTarget />
                    </div>
                </div>

                <div className='mt-12'>
                    <h4 className='flex items-center font-bold text-primary text-base'>
                        <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.02913 5.29885V2.63218C5.02913 2.45537 5.09937 2.2858 5.2244 2.16078C5.34942 2.03575 5.51899 1.96552 5.6958 1.96552H14.3625C14.5393 1.96552 14.7088 2.03575 14.8339 2.16078C14.9589 2.2858 15.0291 2.45537 15.0291 2.63218V11.2988C15.0291 11.4757 14.9589 11.6452 14.8339 11.7703C14.7088 11.8953 14.5393 11.9655 14.3625 11.9655H11.6958V14.6275C11.6958 14.9982 11.3965 15.2988 11.0245 15.2988H2.36713C2.27895 15.2989 2.19161 15.2816 2.11012 15.2479C2.02863 15.2142 1.95459 15.1648 1.89223 15.1024C1.82988 15.0401 1.78043 14.966 1.74672 14.8845C1.71302 14.803 1.69571 14.7157 1.6958 14.6275L1.6978 5.97018C1.6978 5.59952 1.99713 5.29885 2.36913 5.29885H5.02913ZM6.36247 5.29885H11.0245C11.3951 5.29885 11.6958 5.59818 11.6958 5.97018V10.6322H13.6958V3.29885H6.36247V5.29885Z" fill="#E8B331" />
                        </svg>
                        <span className='pl-4'>Learn about the Platform</span>
                    </h4>
                    <p className='mt-4 pr-2 lg:pr-8 w-full lg:w-10/12 text-sm lg:text-sm-15'>
                        Learn how to navigate the platform without any issue
                    </p>
                    <div className='mt-6'>
                        <Button buttonStyle='primary' name="LEARN NOW" onClick={handleShow} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightSidebar