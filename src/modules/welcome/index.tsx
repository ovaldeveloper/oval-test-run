import Image from 'next/image';
import React, { ReactNode, useEffect, useState } from 'react';
import Logo from "../../../public/images/svg/logo.svg"
import HandImage from "../../../public/images/svg/hand.svg";
import NextCohortAlert from '../../common/components/blocks/nextCohortAlert';
import useCohortStarted from '../../helpers/hooks/useCohortStarted';
import { useDispatch } from 'react-redux';
import { updatePaymentStatusApi } from '../../redux/actions';
import { useRouter } from 'next/router';
import store from "store";
import { PayPalButton } from "react-paypal-button-v2";
import Spinner from '../../common/components/elements/spinner';
import DashboardLayout from '../../layouts/dashboardLayout';
import { PaystackButton } from 'react-paystack';
import PaystackImage from "../../../public/images/svg/paystack.svg";

export const Welcome = () => {
    const user = store.get("launchP_d");
    const dispatch = useDispatch();
    const router = useRouter();
    const cohortStarted = useCohortStarted();

    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (!user) {
            router.push("/signin");
        }
        if (user?.isPaymentMade) {
            router.push("/dashboard");
        }
    }, []);


    const handleUpdatePaymentStatus = async () => {
        setLoading(true)
        await dispatch<any>(updatePaymentStatusApi(router));
        setLoading(false);
    }

    const componentProps = {
        reference: (new Date()).getTime().toString(),
        email: user?.email,
        phone: user?.phone,
        amount: 10000 * 100,
        publicKey: process.env.NEXT_PUBLIC_PAYSTACK_API_KEY || "",
        onSuccess: (response: any) => {
            handleUpdatePaymentStatus();
        },
        onClose: () => {
            setLoading(false);
        }
    };


    return <DashboardLayout showNavigation={false}>

        <NextCohortAlert startDate={cohortStarted.startDate} bgColor='bg-[#EAF3FE]' textColor="text-primary" />

        <section className='container px-4 mx-auto pt-12 lg:pt-16 pb-24'>
            <div className='w-full md:w-10/12 lg:w-7/12 mx-auto'>
                <div className=''>
                    <Image src={HandImage} alt="Welcome" />
                </div>

                <div className='mt-6 mb-6'>
                    <h1 className='text-3xl font-mono font-bold text-primary'>Welcome to Career Starters (CS) Launchpad</h1>
                    <p className='mt-2 text-default text-sm lg:text-base'>Begin your journey into the tech world</p>
                </div>

                <hr className='w-full lg:w-10/12' />

                <p className='w-full lg:w-10/12 mt-8 text-default text-sm lg:text-base lg:leading-7'>
                    To equip people with employ-ability skills, we are set to train over 5,000 students through tech introductory courses within 2 years across different IT roles.
                </p>

                <p className='w-full lg:w-10/12 mt-6 text-primary text-sm lg:text-base lg:leading-7'>
                    This is a FREE programme but you are required to pay registration fee in any of the currencies below to get started.
                </p>

                <div className='mt-6 grid grid-cols-3 gap-2 md:gap-4 lg:gap-6'>
                    <div className='bg-[#DDECFF] border border-dashed border-[#A5C2E6] rounded-xl px-4 lg:px-6 pt-4 pb-6'>
                        <div className='text-2xl md:text-3xl lg:text-4xl'>
                            🇳🇬
                        </div>
                        <p className='mt-2 text-base md:text-xl lg:text-2xl font-semibold'>₦ 10,000</p>
                    </div>
                    <div className='bg-[#DDECFF] border border-dashed border-[#A5C2E6] rounded-xl px-4 lg:px-6 pt-4 pb-6'>
                        <div className='text-2xl md:text-3xl lg:text-4xl'>
                            🇬🇧
                        </div>
                        <p className='mt-2 text-base md:text-xl lg:text-2xl font-semibold'>£ 20.00</p>
                    </div>
                    <div className='bg-[#DDECFF] border border-dashed border-[#A5C2E6] rounded-xl px-4 lg:px-6 pt-4 pb-6'>
                        <div className='text-2xl md:text-3xl lg:text-4xl'>
                            🇺🇸
                        </div>
                        <p className='mt-2 text-base md:text-xl lg:text-2xl font-semibold'>$ 25.00</p>
                    </div>
                </div>

                <div className='mt-10'>
                    {
                        loading ?
                            <div className='mx-auto py-5 flex justify-center'>
                                <Spinner className='inline mr-2 w-8 lg:w-12 h-8 lg:h-12 text-gray-300 animate-spin  fill-secondary' />
                            </div>
                            :
                            <>

                                <div className='mb-4 md:mb-5'>
                                    <PaystackButton
                                        className="paystack-button bg-primary text-white text-base md:text-lg lg:text-xl font-semibold mt-3 lg:mt-0 px-9 rounded-md h-14 lg:h-14 w-full  font-sans"
                                        text={`${loading ? "VERIFYING PAYMENT..." : `PAY IN NAIRA (₦10,000)`}`}
                                        {...componentProps}
                                    />
                                </div>

                                <PayPalButton
                                    style={{
                                        layout: 'vertical',
                                        color: 'blue',
                                        shape: 'rect',
                                        label: 'pay',
                                        tagline: 'false'
                                    }}
                                    amount="25.0"
                                    shippingPreference="NO_SHIPPING"
                                    currency="USD"
                                    options={{
                                        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID,
                                    }}
                                    onSuccess={(details: any, data: any) => {
                                        handleUpdatePaymentStatus();
                                    }}
                                />
                            </>

                    }

                </div>
            </div>
        </section>
    </DashboardLayout>
};
