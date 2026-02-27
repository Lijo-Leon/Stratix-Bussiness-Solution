import React, { useState } from 'react'
import Time from './Time'

function Header() {
    
    const [menu, SetMenu] = useState(false)
    return (
        <div className='h-20 w-full flex items-center justify-center fixed bg-white/70 z-10'>
            <div className='z-10 w-full h-full flex items-center md:justify-center px-10 justify-between backdrop-blur-[30px] '>
                <h1 className={`font0 h-full text-[20px] font-semibold tracking-[4px] absolute top-0 left-8 md:flex hidden items-center justify-center ${menu ? 'text-white' : 'text-[#58655A]'} transition-all ease-in-out duration-800`}>STRATIX</h1>
                <div onClick={() => SetMenu(!menu)} className={`w-30 h-1 rounded-full ${menu ? 'bg-white':'bg-[#58655A]'} transition-all ease-in-out duration-800`}>
                    <h1 className={`text-center text-[17px] pt-1 font-semibold font2 tracking-wide cursor-pointer ${menu ? 'text-white':'text-[#58655A]'} transition-all ease-in-out duration-800`}>{menu ? 'CLOSE' : 'MENU'} </h1>
                </div>
                <h1 className={` font0 h-full text-[20px] font-semibold tracking-[2px] md:absolute top-0 right-8 flex items-center justify-center ${menu ? 'text-white':'text-[#58655A]'} transition-all ease-in-out duration-800`}><Time/></h1>
            </div>

            <div className={`bg-black/80 font2 tracking-widest w-full h-412 z-9 backdrop-blur-[15px] absolute flex flex-col pt-250 md:px-13 leading-29 ${menu ? 'translate-y-0' : '-translate-y-220'} transition-all ease-in-out duration-800`}>
                <ul className=' text-[white] font-semibold text-[57px] font0 leading-22 text-left pb-20 w-1/4'>
                    <a href="/"><li className='hover:text-white/70 px-10 transition-all ease-in-out duration-100 cursor-pointer'>HOME</li></a>
                    <a href="/about"><li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>ABOUT</li></a>
                    <a href="#services"><li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>SERVICE</li></a>
                    <a href="#contact"><li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>CONTACT</li></a>
                </ul>
                <ul className=' text-[white] font-light text-[20px] font0 leading-12 text-right absolute right-0 top-290 md:block hidden'>
                    <li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>Twitter (X)</li>
                    <li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>Dribbble</li>
                    <li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>Behance</li>
                    <li className='hover:text-white/50 px-10 transition-all ease-in-out duration-100 cursor-pointer'>Linked In</li>
                </ul>

            </div>
        </div>
    )
}

export default Header
