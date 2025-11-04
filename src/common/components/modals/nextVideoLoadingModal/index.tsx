import { Transition } from '@headlessui/react'
import React from 'react'
import Spinner from '../../elements/spinner';

type Props = {
    show: boolean;
}

const NextVideoLoadingModal = ({ show }: Props) => {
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
                    className="inline-block align-center bg-transparent rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full w-full"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-headline"
                >
                    <div className='flex flex-col justify-center items-center text-center'>
                        <div className=''>
                            <Spinner />
                        </div>
                        <p className='text-white text-sm-15 lg:text-base mt-6'>Loading Next Video...</p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default NextVideoLoadingModal