import React, { useState } from 'react';
import store from "store"
import Complete from './components/complete';
import Stage1 from './components/stage1';
import Stage2 from './components/stage2';
import Stage3 from './components/stage3';
import Stage4 from './components/stage4';

type Props = {
    show: boolean;
    handleClose: () => void;
}

type InitialProps = {
    step1: { age: string; gender: string; profile: string; };
    step2: { school: string; course: string; level: string; };
    step3: { country: string; state: string; city: string; religion: string; };
    step4: { learningPath: string; };
}

const CompleteBioData = ({ show, handleClose }: Props) => {
    const user = store.get("launchP_d");
    const [progressStatus, setProgressStatus] = useState(10)
    const [currentStep, setCurrentStep] = useState("step1");
    const [initialValues, setInitialValues] = useState<InitialProps>({
        step1: {
            age: "",
            gender: "",
            profile: ""
        },
        step2: {
            school: "",
            course: "",
            level: ""
        },
        step3: {
            country: "",
            state: "",
            city: "",
            religion: ""
        },
        step4: {
            learningPath: ""
        }
    })

    const handleChangeStep = (currentStep: string, nextStep: string, data: object) => {
        setInitialValues({
            ...initialValues,
            [currentStep]: data
        })
        setCurrentStep(nextStep);
        setProgressStatus(prev => prev * 2 > 100 ? 100 : prev * 2)
    }

    const render = () => {
        switch (currentStep) {
            case "step1":
                return <Stage1 handleChangeStep={handleChangeStep} />
            case "step2":
                return <Stage2 data={initialValues} handleChangeStep={handleChangeStep} />
            case "step3":
                return <Stage3 handleChangeStep={handleChangeStep} />
            case "step4":
                return <Stage4 data={initialValues} handleChangeStep={handleChangeStep} />
            case "complete":
                return <Complete handleClose={handleClose} />
            default:
                break;
        }
    }

    return <div className="relative bg-white">
        {currentStep !== "complete" && <>
            <div className="px-8 lg:px-10 pt-5 lg:pt-8 pb-5 bg-[#F4F9FF] relative w-full">
                <h3 className='font-mono mx-auto mt-4 text-xl font-bold text-primary'>
                    Complete your bio data
                </h3>
                <p className='mt-2 w-full lg:w-9/12 text-default text-sm lg:text-sm-15 lg:leading-6'>
                    Hello, {user?.firstName || ""}! Please complete your biodata to be able to select your learning track.
                </p>
            </div>
            <div className="w-full bg-white h-2">
                <div className="bg-[#E8B331] h-2" style={{ width: progressStatus + "%" }}></div>
            </div>
        </>
        }

        <div className='mt-12 px-8 lg:pl-10 lg:pr-16'>
            {render()}
        </div>
    </div>
};

export default CompleteBioData;
