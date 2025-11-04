import React from 'react';

type ActiveDayProps = {
    title: string;
    onClick?: () => void;
    focus: boolean;
    selected?: boolean;
}

const ActiveDay = ({ title, onClick, focus, selected }: ActiveDayProps) => {
    return <button onClick={onClick} className={`text-xs md:text-sm lg:text-sm-15 pl-2 md:pl-4 pr-6 md:pr-12 py-2 focus:outline-none ${focus ?
        "border-b-2 border-b-secondary md:border-none md:rounded-xl md:bg-[#EAF3FE] font-semibold text-primary"
        :
        selected
            ? "bg-white text-primary underline underline-offset-4 font-bold rounded-xl"
            : "bg-white text-default rounded-xl"}
    `}>
        {title}
    </button>
}

type Props = {
    title: string;
}
const LockedDay = ({ title }: Props) => {
    return <button className='text-[#8793A1] text-xs md:text-sm lg:text-sm-15 bg-white pl-2 md:pl-4 pr-6 md:pr-12 py-2 rounded-xl flex items-center focus:outline-none'>
        <div className=''>{title}</div>
        <span className='pl-2 md:pl-4'>
            <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.0833 5.22241H10.6667C10.8214 5.22241 10.9697 5.28826 11.0791 5.40547C11.1885 5.52268 11.25 5.68165 11.25 5.84741V12.0974C11.25 12.2632 11.1885 12.4221 11.0791 12.5394C10.9697 12.6566 10.8214 12.7224 10.6667 12.7224H1.33333C1.17862 12.7224 1.03025 12.6566 0.920854 12.5394C0.811458 12.4221 0.75 12.2632 0.75 12.0974V5.84741C0.75 5.68165 0.811458 5.52268 0.920854 5.40547C1.03025 5.28826 1.17862 5.22241 1.33333 5.22241H1.91667V4.59741C1.91667 4.02288 2.02229 3.45397 2.22749 2.92317C2.4327 2.39237 2.73347 1.91008 3.11265 1.50382C3.49182 1.09756 3.94196 0.775303 4.43738 0.555439C4.93279 0.335575 5.46377 0.222412 6 0.222412C6.53623 0.222412 7.06721 0.335575 7.56262 0.555439C8.05804 0.775303 8.50818 1.09756 8.88735 1.50382C9.26652 1.91008 9.5673 2.39237 9.77251 2.92317C9.97771 3.45397 10.0833 4.02288 10.0833 4.59741V5.22241ZM1.91667 6.47241V11.4724H10.0833V6.47241H1.91667ZM5.41667 7.72241H6.58333V10.2224H5.41667V7.72241ZM8.91667 5.22241V4.59741C8.91667 3.76861 8.60938 2.97375 8.06239 2.3877C7.51541 1.80165 6.77355 1.47241 6 1.47241C5.22645 1.47241 4.48459 1.80165 3.93761 2.3877C3.39062 2.97375 3.08333 3.76861 3.08333 4.59741V5.22241H8.91667Z" fill="#8793A1" />
            </svg>
        </span>
    </button>
}

type MainProps = {
    currentWeek?: number;
    currentDay?: number;
    selectedDay?: number;
    selectedWeek?: number;
    handleClickActiveDay: (w: any, d: any) => void | undefined;
}

const ClassroomSchedule = ({ handleClickActiveDay, currentDay = 1, currentWeek = 1, selectedWeek = 1, selectedDay = 1 }: MainProps) => {
    return <div>
        <h3 className="text-default font-bold text-base md:pl-4">Classroom</h3>
        <div className='mt-6 mb-8 md:mb-0 flex flex-row md:flex-col items-baseline md:items-start space-y-1 md:space-y-3'>
            {
                [1, 2, 3, 4, 5].map(a =>
                    currentWeek === selectedWeek ?
                        a <= currentDay ?
                            <ActiveDay
                                key={a}
                                focus={a === currentDay ? true : false}
                                selected={selectedDay === a ? true : false}
                                onClick={() => handleClickActiveDay(currentWeek, a)}
                                title={"Day " + a}
                            /> :
                            <LockedDay key={a} title={"Day " + a} />
                        : <ActiveDay
                            key={a}
                            focus={false}
                            selected={selectedDay === a ? true : false}
                            onClick={() => handleClickActiveDay(selectedWeek, a)}
                            title={"Day " + a}
                        />
                )
            }
        </div>
    </div>;
};

export default ClassroomSchedule;
