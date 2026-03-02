'use client'

import { EB_Garamond } from "next/font/google"
import Image from "next/image"
import { useState } from "react"

const gara_bold = EB_Garamond({
    subsets:['latin'],
    weight: "600"
})


export default function Navbar(){
    const [buttonState,setButtonState] = useState(false)
    const testfunc =()=>{return !buttonState?"-translate-x-full":"translate-x-0"}
    return (<nav className={"w-full py-8 text-xl tracking-wide text-black-alpha-400 fixed" + gara_bold.className}>
        <div className="w-full z-1 flex justify-between items-center relative md:hidden px-10 mb-2 pb-8 border-b-2">
            <Image src="/logojsa.svg" alt="logo" width={80} height={70} className="p-0"></Image>
            <p onClick={()=>{
                setButtonState(!buttonState)
            }}>Buttton</p>
        </div>
        <ul className={"flex flex-col justify-around items-start z-2 w-full " + testfunc() +" md:relative md:flex-row md:-translate-x-0 md:items-center transition delay-50 duration-300"}>
            <li className="order-1 p-5 transition duration-300 ease-in-out hover:text-black md:py-0">Beranda</li>
            <li className="order-2 p-5 transition duration-300 ease-in-out hover:text-black md:py-0">Katalog</li>
            <Image src="/logojsa.svg" alt="logo" width={80} height={70} className="order-3 hidden md:block"></Image>
            <li className="order-4 p-5 transition duration-300 ease-in-out hover:text-black md:py-0">Tentang Kami</li>
            <li className="order-5 p-5 transition duration-300 ease-in-out hover:text-black md:py-0">Instagram</li>
        </ul>
    </nav>)
}