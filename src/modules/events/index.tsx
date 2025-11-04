import React, { useEffect, useState } from 'react';
import DashboardLayout from '../../layouts/dashboardLayout';
import EventIcon from "../../../public/images/svg/event.svg"
import Image from 'next/image';
import store from "store";
import { eventsPerWeek } from '../../common/utils/eventsPerWeek';
import LinkButton from '../../common/components/elements/linkButton';
import moment from 'moment';

type Props = {
    name: string;
    value: string;
}

const Info = ({ name, value }: Props) => {
    return <div className='text-sm-15 lg:text-base flex flex-row items-center'>
        <p className='w-2/12'>{name}</p><p className='font-semibold'>{value}</p>
    </div>
}

const Events = () => {
    const weekMonitor = store.get("launchP_d_monitor");
    const [weekEvent, setWeekEvent] = useState<any>({})

    useEffect(() => {
        setWeekEvent(eventsPerWeek[weekMonitor?.week - 1]);
    }, [])

    return <DashboardLayout>
        <section className='pt-16 pb-16 container px-4 mx-auto'>
            <div className='flex flex-row flex-wrap'>
                <div className='w-full md:w-6/12 lg:w-5/12 mx-auto'>
                    {/* <div className='text-center mx-auto pt-24 pb-12'>
                        <Image src={EventIcon} alt="Empty" />

                        <p className='mt-5 text-sm-15 lg:text-base text-default'>No event available yet</p>
                    </div> */}
                    <div className='mx-auto'>
                        <div className=''>
                            <Image src={EventIcon} alt="Event" />
                        </div>
                        <h1 className='mt-2 text-2xl lg:text-3xl font-semibold font-mono text-primary'>
                            {weekEvent?.title}
                        </h1>
                        <p className='mt-4 text-sm-15 lg:text-base lg:leading-7 text-default'>
                            {weekEvent?.description}
                        </p>

                        <div className='mt-8 space-y-3'>
                            <Info name='Date:' value={moment(weekEvent?.date).format('dddd, MMMM Do YYYY')} />
                            <Info name='Time:' value={weekEvent?.time} />
                        </div>

                        <div className='mt-12'>
                            <LinkButton
                                linkUrl={weekEvent?.meetingLink || "/events"}
                                buttonStyle='primary'
                                name={weekMonitor?.week === 2 || weekMonitor?.week === 3 ? "CHECK SLACK" : "JOIN TOWNHALL"}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </DashboardLayout>
};

export default Events;
