import Image from 'next/image';
import Link from 'next/link';
import React, { ReactNode, useEffect, useState } from 'react';
import Logo from "../../../public/images/svg/logo.svg"
import Navigation from '../navigation';
import store from "store"
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

const LogoComponent = () => <div className=''>
    <Link href="/dashboard">
        <a>
            <div>
                <Image src={Logo} alt="CareerLaunchpad" />
                <span className='sr-only'>CareerLaunchpad</span>
            </div>
        </a>
    </Link>

</div>

type Props = {
    children?: ReactNode;
    showNavigation?: boolean
}

const DashboardLayout = ({ children, showNavigation = true }: Props) => {
    const router = useRouter()
    const [userData, setUserData] = useState<any>({});
    const [showMenu, setShowMenu] = useState(false)

    useEffect(() => {
        const user = store.get("launchP_d");
        setUserData(user)
    }, [])

    const handleShow = () => {
        setShowMenu(!showMenu)
    }

    const handleLogout = () => {
        setShowMenu(false);
        store.remove("launchP_d")
        store.remove("launchP_d_monitor")
        store.remove("launchp_access_token")

        toast.success("Logout Successful!");

        router.push("/signin");
    }

    return <main className={`relative w-full pb-32`}>
        <header className='container px-4 mx-auto py-6 lg:py-8 flex flex-row justify-between items-center'>
            <LogoComponent />
            <button onClick={handleShow} className='hidden lg:flex relative flex-row items-center focus:outline-none'>
                <div className='w-10 h-10 rounded-full bg-primary flex items-center justify-center'>
                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fillRule="evenodd" clipRule="evenodd" d="M11.9849 15.9637C8.11731 15.9637 4.81445 16.5485 4.81445 18.8904C4.81445 21.2323 8.09636 21.838 11.9849 21.838C15.8525 21.838 19.1545 21.2523 19.1545 18.9114C19.1545 16.5704 15.8735 15.9637 11.9849 15.9637Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path fillRule="evenodd" clipRule="evenodd" d="M11.9849 12.6234C14.523 12.6234 16.5801 10.5653 16.5801 8.02725C16.5801 5.48915 14.523 3.43201 11.9849 3.43201C9.44679 3.43201 7.3887 5.48915 7.3887 8.02725C7.38013 10.5568 9.42394 12.6149 11.9525 12.6234H11.9849Z" stroke="white" strokeWidth="1.42857" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
                <p className='pl-3 font-semibold text-primary text-sm lg:text-sm-15'>{userData?.firstName || ""} </p>

                {
                    showMenu && <div onMouseLeave={() => setShowMenu(false)} className='absolute top-14 left-3 py-5 px-4 w-full menuBox'>
                        <button onClick={handleLogout} className='text-red-600 font-semibold text-sm md:text-sm-15 lg:text-base'>
                            Logout
                        </button>
                    </div>
                }
            </button>

            {/* Mobile Only */}
            <button onClick={handleLogout} className='lg:hidden text-red-600 font-semibold text-sm md:text-sm-15 lg:text-base flex items-center'>
                <svg className='pr-1 w-5 h-5' viewBox="0 0 43 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.8889 0H19.1111V23.8889H23.8889V0ZM35.4272 5.18389L32.035 8.57611C35.8094 11.61 38.2222 16.2683 38.2222 21.5C38.2222 30.745 30.745 38.2222 21.5 38.2222C12.255 38.2222 4.77778 30.745 4.77778 21.5C4.77778 16.2683 7.19056 11.61 10.9411 8.55222L7.57278 5.18389C2.93833 9.12556 0 14.9544 0 21.5C0 33.3728 9.62722 43 21.5 43C33.3728 43 43 33.3728 43 21.5C43 14.9544 40.0617 9.12556 35.4272 5.18389Z" fill="#DC2626" />
                </svg>
                Logout
            </button>
        </header>

        <div className='hidden lg:block'>
            {showNavigation && <Navigation />}
        </div>

        {children}

        <div className='block lg:hidden fixed bottom-0 left-0 w-full'>
            {showNavigation && <Navigation />}
        </div>
    </main>
};

export default DashboardLayout;
