import React from 'react';
import SuccessIcon from '../../../../../../../public/images/svg/successIcon.svg';
import Image from 'next/image';
import Button from '../../../../elements/button';

type Props = {
    handleChangeStep: (val: string) => void;
}

const FirstScreen = ({ handleChangeStep }: Props) => {
    return <div className="relative bg-white px-5 py-5 sm:p-12">
        <div className="relative w-full">
            <div className="">
                <h3
                    className="leading-6 text-xl md:text-2xl font-bold text-default font-mono"
                    id="modal-headline"
                >
                    What next?
                </h3>

                <div className="mx-auto text-center px-4 mt-10 pb-6">
                    <div className='mx-auto'>
                        <Image src={SuccessIcon} alt="Success" />
                    </div>
                    <h3 className='w-full lg:w-8/12 mx-auto mt-4 text-xl font-bold text-primary'>
                        Congratulations on completing week one of your learning.
                    </h3>
                    <p className='mt-4 w-full lg:w-10/12 mx-auto text-default text-sm lg:text-sm-15 lg:leading-7'>
                        To move on to the next phase of this learning process,
                        it is time for you to select the learning path you are most interested in.
                    </p>

                    <div className='mt-12'>
                        <Button
                            buttonStyle='primary'
                            name="SELECT TRACK"
                            onClick={() => handleChangeStep("step2")}
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
};

export default FirstScreen;
