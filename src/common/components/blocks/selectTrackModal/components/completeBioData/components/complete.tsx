import React from 'react'
import SuccessIcon from '../../../../../../../../public/images/svg/successIcon.svg';
import Image from 'next/image';
import LinkButton from '../../../../../elements/linkButton';

type Props = {
    handleClose: () => void;
}

const Complete = ({ handleClose }: Props) => {
    return (
        <div className="relative bg-white px-5 py-5 sm:p-12">
            <div className="relative w-full">
                <div className="">
                    <div className="mx-auto text-center px-4 mt-10 pb-6">
                        <div className='mx-auto'>
                            <Image src={SuccessIcon} alt="Success" />
                        </div>
                        <p className='mt-4 w-full lg:w-10/12 mx-auto text-default text-sm lg:text-sm-15 lg:leading-7'>
                            You have successfully set up your track
                        </p>

                        <div className='mt-12'>
                            <LinkButton
                                linkUrl='/dashboard'
                                buttonStyle='primary'
                                name="GO TO DASHBOARD"
                                onClick={handleClose}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Complete