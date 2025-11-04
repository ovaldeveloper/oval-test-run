import React, { useEffect, useState } from 'react'
import Button from '../../elements/button'
import store from "store";
import { eventsPerWeek } from '../../../utils/eventsPerWeek';
import moment from 'moment';
import Link from 'next/link';

const NewTownHallMeetingAlert = () => {
    const weekMonitor = store.get("launchP_d_monitor");
    const [weekEvent, setWeekEvent] = useState<any>({})

    useEffect(() => {
        setWeekEvent(eventsPerWeek[weekMonitor?.week - 1]);
    }, [])

    return (
        <Link href={weekEvent?.meetingLink || "/events"}>
            <a>
                <div className='mt-4 bg-[#F4F1EA] rounded-xl flex flex-row flex-wrap items-center py-6 px-6'>
                    <div className='px-3 md:px-4 text-xs py-1 md:py-2 bg-[#E8B331] rounded-3xl font-semibold text-white'>
                        TownHall
                    </div>
                    <div className='mt-4 lg:mt-0 w-full lg:w-7/12 lg:pl-8 pr-6'>
                        <p className='font-semibold text-default'>{weekEvent?.title}</p>
                        <p className='text-sm text-default'>There will be a townhall meeting
                            on {moment(weekEvent?.date).format('dddd, MMMM Do YYYY')}. Time: {weekEvent?.time}
                        </p>

                        <p className='mt-4 font-semibold text-sm text-primary flex items-center lg:hidden'>
                            Join Meeting
                            <svg className='pl-2 h-4' viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.601 7.98925L8.02499 4.41325L8.96766 3.47058L14.153 8.65591L8.96766 13.8412L8.02499 12.8986L11.601 9.32258H3.48633V7.98925H11.601Z" fill="#13529F" />
                            </svg></p>
                    </div>
                    <div className='flex-1 hidden lg:block'>
                        <Button buttonStyle='primary' name={weekMonitor?.week === 2 || weekMonitor?.week === 3 ? "CHECK SLACK" : "JOIN TOWNHALL"} className='text-sm' />
                    </div>

                </div>
            </a>
        </Link>

    )
}

export default NewTownHallMeetingAlert