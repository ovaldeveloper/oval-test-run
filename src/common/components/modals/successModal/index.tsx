import { Transition } from '@headlessui/react'
import Image from 'next/image';
import React from 'react'
import SuccessIcon from '../../../../../public/images/svg/successIcon.svg';
import LinkButton from '../../elements/linkButton';

type Props = {
    show: boolean;
    handleClose: () => void;
    linkUrl?: string;
    linkTitle?: string;
    title?: string;
    description?: string;
}

const SuccessModal = ({ show, linkUrl, linkTitle, title, description, handleClose }: Props) => {
    return (
        <div className="fixed z-30 inset-0 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                <Transition
                    show={show}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                        <div className="absolute inset-0 bg-[rgba(19,82,159,0.7)]"></div>
                    </div>
                </Transition>

                <span
                    className="hidden sm:inline-block sm:align-middle sm:h-screen"
                    aria-hidden="true"
                >
                    &#8203;
                </span>

                <div
                    className="inline-block align-center bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full w-full"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-headline"
                >
                    <div className="relative bg-white px-5 py-5 sm:p-12">
                        <div className="relative w-full">
                            <div className="">
                                <div className="mx-auto text-center px-4 mt-10 pb-6">
                                    <div className='mx-auto'>
                                        <Image src={SuccessIcon} alt="Success" />
                                    </div>
                                    <h3 className='w-full lg:w-8/12 mx-auto mt-4 text-xl font-bold text-primary'>
                                        {title || "Completed Successfully"}
                                    </h3>
                                    <p className='mt-4 w-full lg:w-10/12 mx-auto text-default text-sm lg:text-sm-15 lg:leading-7'>
                                       {description || `You have successfully complete today's learning. New videos will be release by
                                        12:00 midnight. You are a step closer to achieving your goals.`} 
                                    </p>

                                    <div className='mt-12'>
                                        <LinkButton
                                            linkUrl={linkUrl || '/classroom'}
                                            buttonStyle='primary'
                                            name={linkTitle || "GO TO CLASSROOM"}
                                            onClick={handleClose}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SuccessModal