import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'

function About() {
    return (
        <div className=''>
            <Header />
            <div className="md:h-150 h-80 w-full pt-20 relative overflow-hidden">
                <img src="https://framerusercontent.com/images/DSvyYwtmoyTg7p6yuwLQ5eY5XY.jpg?scale-down-to=2048&width=4880&height=3160" className="w-full h-full object-cover" />
                <div className="overlay w-full h-full bg-black/75 absolute md:top-0 top-10 flex items-center justify-center">
                    <h1 className='text-white md:text-[90px] text-[50px] uppercase font2 font-bold'>About <span className='ml-1 md:ml-3'>Us</span></h1>
                </div>
            </div>

            <div className='w-full md:py-20 py-10 md:px-20 px-7 bg-white'>
                <h1 className='sub-head font0 font-medium tracking-wider md:text-[20px] text-[15px] text-[#58655A] flex items-center gap-5 uppercase' style={{ wordSpacing: '4px' }}>Our Story</h1>
                <h1 className='md:mt-8 mt-10 font2 font-semibold md:text-[80px] text-[25px] text-[#58655A] flex items-center gap-5 uppercase'>STORY OF STRATIX</h1>
                <p className='font2 text-[15px] md:text-[18px] text-justify mt-2 md:mt-0'>Our journey started as a humble undertaking with colossal aspirations, evolving into a flourishing establishment committed to fortifying businesses. From the outset, our mission centered around devising insightful strategies that address actual challenges and facilitate our clients' triumph. During our progression, we've welcomed innovation and remained unwavering in our principles.</p>
                <p className='font2 text-[15px] md:text-[18px] text-justify mt-5 md:mt-5'>We've forged enduring partnerships that motivate us constantly. Our path is ignited by enthusiasm, propelled by proficiency, and directed by the conviction that victory is a mutual accomplishment. In unison with our clientele, we've converted obstacles into possibilities, one endeavor at a time.  </p>
            </div>

            <div className='w-full md:px-20 py-10 px-7 bg-white flex md:flex-row flex-col items-center gap-10 md:pb-50 pb-20'>
                <div className='md:w-[60%] w-full'>
                    <h1 className='font2 font-medium md:text-[50px] text-[25px] text-black flex items-center gap-5 md:leading-16 tracking-tight'>It started with a simple <br className='hidden md:block' /> but powerful idea.</h1>
                    <p className='font2 text-[15px] md:text-[18px] mt-2 md:mt-6'>Over the years, we have grown from a small team of consultants to a <br className='hidden md:block' /> leading consulting firm, proudly serving clients across various industries <br className='hidden md:block' /> and geographies.</p>
                    <p className='font2 text-[15px] md:text-[18px] mt-2 md:mt-6 bg-[#58655A] text-white py-6 px-5 md:w-170 rounded-[10px] md:text-left text-justify'>Impressive feats are erected on solid confidence, integrated teamwork, and the unyielding quest for superiority which triggers advancement.</p>
                </div>
                <div className='md:w-[40%] w-full'>
                    <div className='md:w-120 w-full md:h-150 lg:h-150 h-80 overflow-hidden rounded-2xl'>
                        <img src="https://framerusercontent.com/images/lpp3qq3LM4IyYaw0s8v4V8FarzY.jpg?scale-down-to=2048&width=3565&height=5347" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>

            <div className='w-full lg:h-90 h-screen bg-black overflow-hidden relative'>
                <img src="https://framerusercontent.com/images/JynRbUndQb11UVKa6BB6DVkmMb0.jpg?scale-down-to=1024&width=6016&height=4000" className="h-full w-full object-cover" />
                <div className='bg-black/80 absolute top-0  h-full w-full backdrop-blur-[2px] flex lg:flex-row flex-col items-center lg:justify-evenly'>
                    <div className='lg:w-1/3 h-full flex flex-col items-center justify-center'>
                        <h1 className='text-white lg:text-[80px] text-[50px] font2'>7+</h1>
                        <h1 className='text-white lg:text-[20px] text-[15px] font2'>Years of Activity</h1>
                    </div>
                    <div className='lg:w-1/3 h-full flex flex-col items-center justify-center'>
                        <h1 className='text-white lg:text-[80px] text-[50px] font2'>12k+</h1>
                        <h1 className='text-white lg:text-[20px] text-[15px] font2'>Happy Customers</h1>
                    </div>
                    <div className='lg:w-1/3 h-full flex flex-col items-center justify-center'>
                        <h1 className='text-white lg:text-[80px] text-[50px] font2'>26</h1>
                        <h1 className='text-white lg:text-[20px] text-[15px] font2'>Employees</h1>
                    </div>
                </div>
            </div>

            <div className='w-full min-h-screen pb-10 md:pt-30 pt-20 flex flex-col items-center justify-center bg-white'>
                <h1 className='lg:text-[120px] text-[40px] text-center font0 font-semibold md:mb-13 mb-7'>MEET OUR EXPERTS</h1>
                <div className='flex lg:flex-row flex-col items-center justify-evenly w-full lg:gap-0 gap-10 '>
                    <div className='h-100 w-65 '>
                        <div className='h-[85%]'>
                            <img src="https://framerusercontent.com/images/xF67o9KL2pdUNFoIyhGVuR7nzI.png?scale-down-to=512&width=2400&height=2400" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>LIAM ALI</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Marketing Strategist</h1>
                        </div>
                    </div>

                    <div className='h-100 w-65 '>
                        <div className='h-[85%]'>
                            <img src="https://framerusercontent.com/images/i1HQmHKuaqVIiFDDbnxu3eSvDM.png?scale-down-to=512&width=2400&height=2400" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>SOFIA</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Growth Analyst</h1>
                        </div>
                    </div>

                    <div className='h-100 w-65 '>
                        <div className='h-[85%] '>
                            <img src="https://framerusercontent.com/images/4XTnLW7JZjeMcl56gnBMDX20k.png?scale-down-to=512&width=640&height=640" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>MORGAN MURPY</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Creative Lead</h1>
                        </div>
                    </div>

                    <div className='h-100 w-65 '>
                        <div className='h-[85%] '>
                            <img src="https://framerusercontent.com/images/t2IinwzJVpnMsudq7WYMD5Q.png?scale-down-to=512&width=640&height=640" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>OLIVIA</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Client Success Manager</h1>
                        </div>
                    </div>

                    <div className='h-100 w-65 '>
                        <div className='h-[85%] '>
                            <img src="https://framerusercontent.com/images/7QzAJUIdfcX0NgIDOeWiBZaU1A.png?scale-down-to=512&width=640&height=640" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>NOAH</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Performance Manager</h1>
                        </div>
                    </div>

                </div>
            </div>

            <div className='w-full py-20 bg-transparent opacity-0 gap-7 md:flex lg:flex flex-col items-center h-100 hidden'></div>
            <Footer />

        </div>
    )
}

export default About
