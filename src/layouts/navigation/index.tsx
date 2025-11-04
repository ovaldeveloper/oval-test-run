import Link from 'next/link';
import { useRouter } from 'next/router';
import React from 'react';
import useCohortStarted from '../../helpers/hooks/useCohortStarted';

const DashboardIcon = () => <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M1.58691 4.49162C1.58691 2.30394 1.61034 1.57495 4.50358 1.57495C7.39682 1.57495 7.42025 2.30394 7.42025 4.49162C7.42025 6.6793 7.42947 7.40828 4.50358 7.40828C1.57769 7.40828 1.58691 6.6793 1.58691 4.49162Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path fillRule="evenodd" clipRule="evenodd" d="M10.7534 4.49162C10.7534 2.30394 10.7768 1.57495 13.6701 1.57495C16.5633 1.57495 16.5868 2.30394 16.5868 4.49162C16.5868 6.6793 16.596 7.40828 13.6701 7.40828C10.7442 7.40828 10.7534 6.6793 10.7534 4.49162Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path fillRule="evenodd" clipRule="evenodd" d="M1.58691 13.6582C1.58691 11.4706 1.61034 10.7416 4.50358 10.7416C7.39682 10.7416 7.42025 11.4706 7.42025 13.6582C7.42025 15.8459 7.42947 16.5749 4.50358 16.5749C1.57769 16.5749 1.58691 15.8459 1.58691 13.6582Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path fillRule="evenodd" clipRule="evenodd" d="M10.7534 13.6582C10.7534 11.4706 10.7768 10.7416 13.6701 10.7416C16.5633 10.7416 16.5868 11.4706 16.5868 13.6582C16.5868 15.8459 16.596 16.5749 13.6701 16.5749C10.7442 16.5749 10.7534 15.8459 10.7534 13.6582Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>

const ClassroomIcon = () => <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M9.59294 1.15833C13.9645 1.15833 17.5096 4.70262 17.5096 9.07499C17.5096 13.4474 13.9645 16.9917 9.59294 16.9917C5.22056 16.9917 1.67627 13.4474 1.67627 9.07499C1.67627 4.70262 5.22056 1.15833 9.59294 1.15833Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.0929 9.0709C12.0929 8.39496 8.62838 6.23255 8.23536 6.62136C7.84235 7.01018 7.80456 11.095 8.23536 11.5204C8.66617 11.9474 12.0929 9.74685 12.0929 9.0709Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>

const EventIcon = () => <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.21582 7.91183H16.0691" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.3406 11.1663H12.3484" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8.64239 11.1663H8.65011" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.93683 11.1663H4.94455" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.3406 14.4051H12.3484" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8.64239 14.4051H8.65011" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4.93683 14.4051H4.94455" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12.0086 1.74158V4.48389" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.27663 1.74158V4.48389" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.1706 3.05762H5.11447C2.66723 3.05762 1.13867 4.4209 1.13867 6.92681V14.4682C1.13867 17.0135 2.66723 18.4083 5.11447 18.4083H12.1628C14.6178 18.4083 16.1386 17.0371 16.1386 14.5312V6.92681C16.1464 4.4209 14.6255 3.05762 12.1706 3.05762Z" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>

const CertificateIcon = () => <svg width="19" height="16" viewBox="0 0 19 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3.35449 10.6998L9.33459 10.6998" stroke="#D4D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M8.58789 4.57442L10.2746 4.57442" stroke="#D4D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14.6054 8.07503L3.35498 8.07503" stroke="#D4D4D4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M17.7643 9.86719V12.0276C17.7643 13.5271 16.5345 14.7417 15.0161 14.7417H3.84588C2.32749 14.7417 1.09766 13.5271 1.09766 12.0276V9.86719M17.7635 9.86719V4.12237C17.7635 2.62287 16.5327 1.40833 15.0152 1.40833H3.84675C2.32923 1.40833 1.09853 2.62287 1.09853 4.12237V9.86719" stroke="#130F26" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>




const Navigation = () => {
    const router = useRouter();
    const isCohortStarted = useCohortStarted();

    const navLinks = [
        {
            id: 1,
            title: "Dashboard",
            url: "/dashboard",
            icon: <DashboardIcon />
        },
        {
            id: 2,
            title: "Classroom",
            url: "/classroom",
            icon: <ClassroomIcon />
        },
        {
            id: 3,
            title: "Events",
            url: "/events",
            icon: <EventIcon />
        },
        {
            id: 4,
            title: "Certificate",
            url: "/certificate",
            icon: <CertificateIcon />
        },
    ]
    return <nav className='bg-[#F9F9F9] pt-4'>
        <div className='flex flex-row justify-center space-x-8 lg:space-x-14 navigation'>
            {
                navLinks?.map(link =>
                    <Link
                        aria-disabled={!isCohortStarted?.isStarted && link.id !== 1 ? true : false}
                        role="link"
                        key={link?.id}
                        href={isCohortStarted?.isStarted ? link?.url : "/dashboard"}
                    >
                        <a
                            className={`text-center flex flex-col items-center justify-center pb-4 
                            ${router.asPath === link.url ? "text-primary font-semibold active" : 
                            isCohortStarted?.isStarted ? "text-default"  : "disabled"}`}
                        >
                            <div className='h-6'>
                                {link?.icon}
                            </div>
                            <div className='mt-2 text-xs md:text-sm lg:text-sm-15'>
                                {link?.title}
                            </div>
                        </a>
                    </Link>
                )
            }
        </div>
    </nav>
};

export default Navigation;
