import React, { ReactNode, useState } from 'react';
import { Transition } from "@headlessui/react";
import SuccessIcon from '../../../../../public/images/svg/successIcon.svg';
import Image from 'next/image';
import Button from '../../elements/button';
import FirstScreen from './components/firstScreen';
import CompleteBioData from './components/completeBioData';

type Props = {
    show: boolean;
    handleClose: () => void;
}

const SelectTrackModal = ({ show, handleClose }: Props) => {
    const [step, setStep] = useState("step1");

    const handleChangeStep = (stepValue: string) => {
        setStep(stepValue);
    }

    const renderStep = () => {
        switch (step) {
            case "step1":
                return <FirstScreen
                    handleChangeStep={handleChangeStep}
                />
            case "step2":
                return <CompleteBioData show={show} handleClose={handleClose} />
            default:
                break;
        }
    }

    return <div className="fixed z-30 inset-0 overflow-y-auto">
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
                {renderStep()}
            </div>
        </div>
    </div>

};

export default SelectTrackModal;
