import React from 'react';
import Image from 'next/image';
import OnboardImage from "../../../../public/images/svg/onboarding.svg"
import LinkButton from '../../../common/components/elements/linkButton';
import CONSTANTS from '../../../common/utils/constants';
import Link from 'next/link';
import moment from "moment"

type Props = {
    cohortStartingDate: string;
    userData?: any;
    isStartedBeforeRegisteringAccount?: any;
}
const JoinSlack = ({ userData, cohortStartingDate, isStartedBeforeRegisteringAccount }: Props) => {
    const onboardingDate = moment(CONSTANTS.ONBOARDING_START_DATE).format("MMMM D, YYYY");
    const onboardingLink = CONSTANTS.TOWNHALL_MEETING_LINK;
    const onboardingTime = CONSTANTS.ONBOARDING_START_TIME;


    return <section className='text-center'>
        <div className='w-full bg-[#EAF3FE] text-default font-semibold text-sm lg:text-base py-4 px-6'>
            Join the Onboarding Session on {onboardingDate} ({onboardingTime}) via Google meet. Click <Link href={onboardingLink}>
                <a className='text-primary underline' target={"_blank"} rel="noopener noreferrer">
                    here
                </a>
            </Link> to join
        </div>
        <div className={`mx-auto pt-10 lg:pt-14 w-full md:w-10/12 ${isStartedBeforeRegisteringAccount ? "lg:w-6/12 xl:w-4/12" : "lg:w-5/12 xl:w-3/12"}`}>
            <h1 className='font-mono text-default text-3xl lg:text-4xl'>Hello, <strong>{userData?.firstName}</strong></h1>

            {isStartedBeforeRegisteringAccount ?
                <p className='mt-4 text-primary text-base lg:text-lg px-3 lg:px-0'>
                    Thank you for registrating. The cohort has already started, click the link below to join the slack channel for update on the
                    <span className="font-bold"> next cohort.</span>
                </p> :
                <p className='mt-4 text-primary text-base lg:text-lg px-6 lg:px-0'>
                    Thank you for registrating. The program videos will be available
                    from <span className="font-bold">{cohortStartingDate}</span>
                </p>
            }

            <div className='mt-6'>
                <Image src={OnboardImage} alt="" />
            </div>

            <div className='mt-6'>
                <p className='text-default text-sm-15 leading-6 px-6 lg:px-0'>Be a part of the community that is ready to
                    help you grow in your quest to transition into tech
                </p>
            </div>
        </div>
        <div className='mt-8 lg:mt-12 pb-24 flex justify-center flex-wrap space-x-4 lg:space-x-6'>
                <div className='mb-14 lg:mb-4'>
                    <LinkButton
                        buttonStyle='primary'
                        name="JOIN ON SLACK"
                        linkUrl={isStartedBeforeRegisteringAccount ? CONSTANTS.NEXT_COHORT_SLACK_LINK : CONSTANTS.SLACK_LINK}
                        isTarget
                    />
                </div>
                <div className='mb-14 lg:mb-4'>
                    <LinkButton
                        buttonStyle='secondary'
                        name="WATCH ONBOARDING VIDEO"
                        linkUrl={CONSTANTS.ONBOARDING_VIDEO_LINK}
                        isTarget
                    />
                </div>
            </div>


    </section>
};

export default JoinSlack;
