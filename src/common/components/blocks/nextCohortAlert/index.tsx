import React, { ReactNode } from 'react';

type Props = {
    bgColor?: string;
    textColor?: string;
    startDate?: string | string[] | ReactNode;
}

const NextCohortAlert = ({ startDate, bgColor, textColor }: Props) => {
    return <div className={`tip ${bgColor || "bg-primary"} py-4`}>
        <div className='container px-4 mx-auto flex flex-row justify-center items-center'>
            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M17.7841 10.754C17.7841 14.9573 14.3771 18.3643 10.1738 18.3643C5.97042 18.3643 2.56348 14.9573 2.56348 10.754C2.56348 6.55062 5.97042 3.14368 10.1738 3.14368C14.3771 3.14368 17.7841 6.55062 17.7841 10.754Z"
                    stroke={textColor === "text-primary" ? "#13529F" : "white"} strokeWidth="1.55887" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12.9982 13.1748L9.89648 11.3245V7.33667" stroke={textColor === "text-primary" ? "#13529F" : "white"} strokeWidth="1.55887" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <p className={`${textColor || "text-white"} text-xs md:text-sm lg:text-sm-15 text-center font-bold pl-2`}>Next Cohort starts {startDate}</p>
        </div>
    </div>
};

export default NextCohortAlert;
