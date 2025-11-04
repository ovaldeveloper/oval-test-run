import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import Logo from "../../../public/images/svg/logo.svg"
import store from "store";

const MainHeader = () => {
    const [isLogin, setIsLogin] = useState(false)

    useEffect(() => {
        const isUserLogin = store.get("launchp_access_token");
        setIsLogin(isUserLogin)
    }, [])

  return (
    <header className='container py-8 md:py-6 px-4 mx-auto flex flex-row justify-between items-center'>
    <Link href={"/"}>
        <a className='relative'>
            <div className=''>
                <Image src={Logo} alt="CSLaunchpad" />
                <span className='sr-only'>CSLaunchpad</span>
            </div>
        </a>
    </Link>

    {
        isLogin && <Link href={"/dashboard"}>
            <a className='relative flex items-center font-semibold text-primary text-sm md:text-sm-15 lg:text-base'>
                <span>Go to Dashboard</span>
                <svg className='ml-2 w-2.5' viewBox="0 0 6 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.59514 4.5L0.413086 1.38875L1.32206 0.5L5.41309 4.5L1.32206 8.5L0.413086 7.61125L3.59514 4.5Z" fill="#13529F" />
                </svg>
            </a>
        </Link>
    }
</header>
  )
}

export default MainHeader