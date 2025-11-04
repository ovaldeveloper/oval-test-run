import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../layouts/dashboardLayout'
import CertificateImaage from "../../../public/images/png/certificate.webp"
import Image from 'next/image';
import LinkButton from '../../common/components/elements/linkButton';
import moment from 'moment';
import useCohortStarted from '../../helpers/hooks/useCohortStarted';
import GenerateCertificate from './components/generate-certificate';

const Certificate = () => {
    const cohortStartDate = useCohortStarted();
    const [isCompleted, setIsCompleted] = useState(false)

    useEffect(() => {
        const initialDate = moment(cohortStartDate.startDate);
        const todayDate = moment(new Date());
        const difference = todayDate.diff(initialDate, 'days');

        // After 28Days
        if (difference >= 28) {
            setIsCompleted(true);
        }
    }, [])

    return (
        <DashboardLayout>
            <section className='pt-24 lg:pt-24 pb-16 container px-4 mx-auto relative'>
                <div className='w-11/12 md:w-8/12 lg:w-6/12 mx-auto flex flex-col justify-center items-center'>
                    <div className='w-32 md:w-48 lg:w-52'>
                        <Image src={CertificateImaage} alt="" />
                    </div>
                    <div className=''>
                        {
                            isCompleted ? <>
                                <p className='w-10/12 mx-auto text-center text-primary font-semibold lg:text-lg'>
                                    Congratulations on completing CS LaunchPad.
                                    Once your certificate is ready, you will get it in your mailbox.
                                </p>
                                <GenerateCertificate />
                            </> : <>
                                <p className='w-full md:w-10/12 mx-auto text-center text-red-500 font-semibold text-base lg:text-lg'>
                                    You need to complete your learning phase and
                                    project phase before getting certificate. Keep Learning!
                                </p>
                                <div className='mt-10 mx-auto text-center'>
                                    <LinkButton name="GO TO CLASSROOM" buttonStyle='primary' linkUrl='/classroom' />
                                </div>
                            </>
                        }

                    </div>
                </div>
            </section>
        </DashboardLayout>
    )
}

export default Certificate