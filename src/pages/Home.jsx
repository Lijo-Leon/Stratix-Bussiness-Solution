import React, { useState } from 'react'
import Header from '../components/Header'
import { AiFillCheckCircle, AiFillInstagram } from "react-icons/ai";
import { AudioWaveform, Check, FingerprintPattern, RussianRuble } from "lucide-react";
import Footer from '../components/Footer';


function Home() {
    const [first, setFirst] = useState(true)
    const [second, setSecond] = useState(false)
    const [third, setThird] = useState(false)
    return (
        <div className=''>
            <Header />
            <div className='w-full lg:h-screen h-200 md:pt-20 pt-25 flex flex-col md:flex-row bg-white md:gap-0 gap-6'>
                <div className="left md:w-[60%] h-full flex flex-col md:ml-20 md:px-0 px-10 justify-center items-start gap-2">
                    {/* <h1 className='bg-[#000000] text-[14px] w-55 text-center py-2 rounded-full text-white font2 font-medium'>BUSSINESS & SOLUTIONS</h1> */}
                    <h1 className='md:text-[75px] text-[32px] font-semibold font0 leading-8 md:leading-20' style={{ wordSpacing: '8px' }}>Flexible Solutions <br className='md:hidden flex ' /> for <br className='md:flex hidden' /> Modern Business </h1>
                    <h1 className='md:text-[17px] font-medium text-[#58655A] font2 mt-3'>Delivering bespoke, outcome-focused solutions that enhance workflows, <br /> augment productivity and expedite corporate expansion.</h1>
                    <a href="#contact"><button className='md:mt-8 mt-4 bg-[#4f5b51] text-white px-6 py-3 rounded font-semibold tracking-wide'>
                        LET'S CONNECT
                    </button></a>
                </div>
                <div className="right md:w-[40%] px-10 md:px-0 h-full flex lg:items-center justify-center relative">
                    <div className='overflow-hidden md:w-100 md:h-130 rounded-br-[25px] rounded-tl-[25px] bg-red-300 relative'>
                        <img src="https://framerusercontent.com/images/Ks478GmT2s9Ewl2BhCGGJWDqdKo.jpg?scale-down-to=1024&width=4213&height=2809" className='h-full w-full object-cover hover:scale-104 transition-all ease-in-out duration-600' alt="" />
                        <div className='absolute lg:top-0 lg:right-0 -top-3 -right-3 h-17 w-17 rounded-bl-[20px] bg-white md:scale-100 scale-75'>
                            <a href="https://www.instagram.com/?hl=en"><div className="instagram flex items-center justify-center h-full">
                                <AiFillInstagram size={60} strokeWidth={1.25} className='text-[#4f5b51]' />
                            </div></a>
                        </div>
                        <div className='absolute lg:bottom-0 lg:left-0 -left-11 -bottom-5 h-25 w-55 rounded-tr-[20px] bg-white flex flex-col items-center justify-center md:scale-100 scale-60'>
                            <div className='h-full w-full rounded-tr-[20px] bg-white flex items-center justify-center'>
                                <div className=' h-13 w-13 rounded-full border-2 border-white mt-1 overflow-hidden'>
                                    <img src="https://framerusercontent.com/images/eWSFN4vEE5WYVdCDBVEtEV2oX0.png?width=461&height=514" className='w-full h-full object-cover' alt="" />
                                </div>
                                <div className='h-13 w-13 rounded-full border-2 border-white mt-1 -ml-4 overflow-hidden'>
                                    <img src="https://framerusercontent.com/images/9Eojl9xKz48ZbfN2wukMx7GvI.jpg?scale-down-to=1024" className='w-full h-full object-cover' alt="" />
                                </div>
                                <div className='h-13 w-13 rounded-full border-2 border-white mt-1 -ml-4 overflow-hidden'>
                                    <img src="https://framerusercontent.com/images/muPZCrML4kWDHgdZz284LoRPNY.png?scale-down-to=512&width=533&height=533" className='w-full h-full object-cover' alt="" />
                                </div>
                                <div className='h-13 w-13 rounded-full border-2 border-white mt-1 -ml-4 overflow-hidden'>
                                    <img src="https://framerusercontent.com/images/8Qamiprljd6whc05RWjpupi8fY.png?width=527&height=647" className='w-full h-full object-cover' alt="" />
                                </div>
                                <div className='h-13 w-13 rounded-full border-2 border-white mt-1 -ml-4 overflow-hidden'>
                                    <img src="https://framerusercontent.com/images/Es96vC5U35Q8bITPI8n4QUuyw2k.png?width=527&height=647" className='w-full h-full object-cover' alt="" />
                                </div>
                            </div>
                            <h1 className='font0 font-medium'>+120 Happy Customers</h1>
                        </div>

                    </div>
                </div>
            </div>


            <div className='w-full md:px-20 px-10 py-20 bg-white' id='services'>
                <h1 className='sub-head font0 font-medium tracking-wider md:text-[20px] text-[15px] text-[#58655A] flex items-center gap-5' style={{ wordSpacing: '4px' }}>OUR SERVICE</h1>
                <div className='flex md:flex-row flex-col md:mt-10 mt-5 md:items-end md:gap-0 gap-7'>
                    <h1 className='md:text-[50px] text-[30px] md:w-1/2 font0 font-medium md:leading-15 leading-8' style={{ wordSpacing: '4px' }}>Overcoming These <br className='md:flex hidden' /> Key Barriers <br /> Starts Here Today</h1>
                    <h1 className='text-[17px] md:w-1/2 font2 leading-7'>Identify the barriers that prevent your business from reaching its full potential. Addressing these issues can transform your path to success.</h1>
                </div>
                <div className='flex flex-col md:flex-row mt-10 items-center'>
                    <div className='md:w-1/2 flex'>
                        <div className='md:w-120 md:h-70 rounded-2xl overflow-hidden'>
                            <img src="https://framerusercontent.com/images/zTN763RqqgJAjH4qtwjuKBx3jt8.jpg?scale-down-to=1024&width=8037&height=5358" className='hover:scale-105 transition-all ease-in-out duration-600' alt="" />
                        </div>
                    </div>
                    <div className='w-1/2 md:block hidden'>
                        <ul className='font-medium font0 text-[19px] flex flex-col gap-8'>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Inefficient Processes - <span className='text-[18px] font-normal'>Wasting valuable time and resources.</span></li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Inconsistent Growth - <span className='text-[18px] font-normal'>Struggling to reach new milestones.</span></li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Limited Support - <span className='text-[18px] font-normal'>Wasting valuable time and resources.</span></li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Lack of Clarity – <span className='text-[18px] font-normal'>Unclear direction slowing decision-making.</span></li>
                        </ul>
                    </div>
                    <div className='w-full mt-10 md:hidden'>
                        <ul className='font-medium font0 text-[19px] flex  flex-col md:gap-8 gap-4'>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Inefficient Processes</li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Inconsistent Growth</li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Limited Support</li>
                            <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Lack of Clarity</li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className='w-full md:px-20 px-10 md:py-10 bg-white'>
                <div className="bar w-full px-20 h-39 flex items-center justify-center md:gap-10">
                    <button onClick={() => { setFirst(true); setSecond(false); setThird(false); }} className={`md:text-[16px] text-[13px] px-5 py-3 border border-[#58655A]  ${first ? 'bg-[#58655A] text-white' : 'bg-[white] text-[#58655A]'} font2 font-semibold tracking-wider transition-all duration-300 ease-in-out cursor-pointer`} style={{ wordSpacing: '5px' }}>BUSSINESS CONSULTING</button>
                    <button onClick={() => { setFirst(false); setSecond(true); setThird(false); }} className={`md:text-[16px] text-[13px] px-5 py-3 border border-[#58655A] ${second ? 'bg-[#58655A] text-white' : 'bg-[white] text-[#58655A]'} font2 font-semibold tracking-wider transition-all duration-300 ease-in-out cursor-pointer`} style={{ wordSpacing: '5px' }}>GROWTH STRATEGY</button>
                    <button onClick={() => { { setFirst(false); setSecond(false); setThird(true); } }} className={`md:text-[16px] text-[13px] px-5 py-3 border border-[#58655A] ${third ? 'bg-[#58655A] text-white' : 'bg-[white] text-[#58655A]'} font2 font-semibold tracking-wider transition-all duration-300 ease-in-out cursor-pointer`} style={{ wordSpacing: '5px' }}>MARKETING STRATEGY</button>
                </div>

                {first && <div className='state-news w-full mt-3 md:pb-0 pb-15 flex md:flex-row flex-col items-center justify-center gap-6'>
                    <div className='md:w-110 md:h-110 rounded-2xl shadow-xl inset-shadow-sm overflow-hidden'>
                        <img src="https://framerusercontent.com/images/R8gxZoLunVxfFAUNkxMZhYBWg.png" className='h-full object-cover object-left' alt="" />
                    </div>
                    <div className='md:w-180 md:h-110 border-2 border-[#cccccca2] shadow-xl/20 inset-shadow-sm rounded-2xl md:p-10 p-5'>
                        <h1 className='md:text-[16px] text-[14px] text-justify font2 font-normal' style={{ wordSpacing: '1px' }}>We specialize in creating marketing strategies that go beyond the ordinary. By combining in-depth audience insights, innovative campaign ideas, and cutting-edge analytics, we craft approaches that not only capture attention but also deliver measurable results. Whether you’re launching a new product or looking to enhance your brand’s presence, our team ensures every step of your strategy is tailored to achieve success.</h1>
                        <ul className='mt-9 ml-10 flex flex-col gap-2 font2 font-normal list-disc md:text-[16px] text-[14px]'>
                            <li>Audience Research – Understand your market deeply.</li>
                            <li>Campaign Design – Build impactful, targeted campaigns.</li>
                            <li>Performance Tracking – Ensure results with continuous optimization.</li>
                        </ul>
                    </div>
                </div>
                }

                {second && <div className='state-news w-full mt-3 md:pb-0 pb-15 flex md:flex-row flex-col items-center justify-center gap-6'>
                    <div className='md:w-110 md:h-110 rounded-2xl shadow-xl inset-shadow-sm overflow-hidden'>
                        <img src="https://framerusercontent.com/images/b9ELbfDT5kcphXutNcyv2CLCDSQ.png" className='h-full object-cover object-left' alt="" />
                    </div>
                    <div className='md:w-180 md:h-110 border-2 border-[#cccccca2] shadow-xl/20 inset-shadow-sm rounded-2xl md:p-10 p-5'>
                        <h1 className='md:text-[16px] text-[14px] text-justify font2 font-normal' style={{ wordSpacing: '1px' }}>Our growth strategy approach focuses on building sustainable momentum rather than short-term wins. We analyze your current performance, identify scalable opportunities, and implement data-driven systems that support long-term expansion. By aligning business goals with execution frameworks, we help you grow consistently while maintaining efficiency and control across every stage of development.</h1>
                        <ul className='mt-9 ml-10 flex flex-col gap-2 font2 font-normal list-disc md:text-[16px] text-[14px]'>
                            <li>Scalable Planning – Create systems that grow with your business.</li>
                            <li>Market Expansion – Identify and enter new growth channels.</li>
                            <li>Optimization Loops – Improve performance by continuous refinement.</li>
                        </ul>
                    </div>
                </div>
                }

                {third && <div className='state-news w-full mt-3 md:pb-0 pb-15 flex md:flex-row flex-col items-center justify-center gap-6'>
                    <div className='md:w-110 md:h-110 rounded-2xl shadow-xl inset-shadow-sm overflow-hidden'>
                        <img src="https://framerusercontent.com/images/DSM43FoamJ3WOY4EAFxMEVGeKTY.png" className='h-full object-cover object-center' alt="" />
                    </div>
                    <div className='md:w-180 md:h-110 border-2 border-[#cccccca2] shadow-xl/20 inset-shadow-sm rounded-2xl md:p-10 p-5'>
                        <h1 className='md:text-[16px] text-[14px] text-justify font2 font-normal' style={{ wordSpacing: '1px' }}>Our marketing strategy is designed to position your brand clearly and communicate value with impact. We focus on understanding customer behavior, defining strong messaging, and selecting the right platforms to reach your audience effectively. By blending creativity with analytics, we ensure your campaigns not only attract attention but also convert interest into meaningful engagement.</h1>
                        <ul className='mt-9 ml-10 flex flex-col gap-2 font2 font-normal list-disc md:text-[16px] text-[14px]'>
                            <li>Brand Positioning – Establish a strong and consistent identity.</li>
                            <li>Channel Strategy – Reach the right audience on the right platforms.</li>
                            <li>Campaign Analytics – Measure impact and optimize performance.</li>
                        </ul>
                    </div>
                </div>
                }
            </div>

            <div className='flex md:flex-row flex-col gap-16 w-full md:pt-30 md:px-20 px-10 relative bg-white'>
                <div className="left md:w-[65%] h-137.5 md:sticky top-35 flex flex-col justify-center">
                    <h1 className='md:text-[50px] text-[26px] font-semibold font0'>A Strategy That Delivers</h1>
                    <h1 className='md:text-[18px] font2 font-normal text-justify mt-4'>Our marketing strategies are a blend of creativity, precision, and innovation. We focus on crafting solutions that help your brand stand out in competitive markets. By leveraging data insights, we continuously refine our approach to ensure every campaign drives value and aligns with your business goals. The result? Increased visibility, stronger connections with your audience, and measurable growth for your brand.</h1>
                    <ul className='font-medium font0 text-[19px] flex flex-col gap-4 mt-10 ml-5'>
                        <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Proven track record.</li>
                        <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Collaborative approach.</li>
                        <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Innovative solutions.</li>
                        <li className='flex items-center gap-3'><Check strokeWidth={1.5} size={24} className='bg-[#58655A] text-white p-1 rounded-full' />Discovery & Monitoring.</li>
                    </ul>

                </div>
                <div className="right md:w-[35%] overflow-scroll flex flex-col items-center bg-white">
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/OnRuTXzMSYEVsrU03JrNbfjE.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Optimization</h1>
                    </div>
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/33vC5eSeQi1p4LbgTbas3dRdyuM.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Enhancement</h1>
                    </div>
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/d8RP0Uc73ogLRDB1NiiRvhBm7k.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Efficiency Boost</h1>
                    </div>
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/PS339iSy26CgbSSXUc4xfDBVdI.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Personalization</h1>
                    </div>
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/w9nvXiPXOe6CiiQCI4bO0sKe2Y.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Risk Management</h1>
                    </div>
                    <div className='h-120 w-70'>
                        <div className='h-[80%] '>
                            <img src="https://framerusercontent.com/images/MN6RgkhfIaKGqwrPJVmgcoQ4zJ4.jpg" className='w-full h-full object-cover' alt="" />
                        </div>
                        <h1 className='mt-1 font2 font-black text-[20px] uppercase tracking-wide'>Approvals</h1>
                    </div>
                </div>
            </div>

            <div className='flex flex-col gap-10 w-full min-h-screen md:px-20 items-center justify-center relative bg-white'>
                <h1 className='md:text-[150px] text-[100px] text-center font-semibold font0 sticky md:top-0 top-7 h-screen w-full flex items-center justify-center'>MEET OUR TEAM</h1>
                <div className=' w-full md:h-700 h-620 mt-40 md:mt-0 lg:mt-0 pt-10 md:pt-0 lg:pt-0 z-5 flex flex-col items-center md:justify-center md:bg-transparent bg-white'>
                    <div className='h-120 w-70 md:absolute top-320 left-30'>
                        <div className='h-[85%]'>
                            <img src="https://framerusercontent.com/images/xF67o9KL2pdUNFoIyhGVuR7nzI.png?scale-down-to=512&width=2400&height=2400" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>LIAM ALI</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Marketing Strategist</h1>
                        </div>
                    </div>

                    <div className='h-120 w-70 md:absolute top-320 right-30'>
                        <div className='h-[85%]'>
                            <img src="https://framerusercontent.com/images/i1HQmHKuaqVIiFDDbnxu3eSvDM.png?scale-down-to=512&width=2400&height=2400" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>SOFIA</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Growth Analyst</h1>
                        </div>
                    </div>

                    <div className='h-120 w-70 md:absolute top-460 left-[41%]'>
                        <div className='h-[85%] '>
                            <img src="https://framerusercontent.com/images/4XTnLW7JZjeMcl56gnBMDX20k.png?scale-down-to=512&width=640&height=640" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>MORGAN MURPY</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Creative Lead</h1>
                        </div>
                    </div>

                    <div className='h-120 w-70 md:absolute top-600 left-30'>
                        <div className='h-[85%] '>
                            <img src="https://framerusercontent.com/images/t2IinwzJVpnMsudq7WYMD5Q.png?scale-down-to=512&width=640&height=640" className='w-full h-full object-cover' alt="" />
                        </div>
                        <div className='bg-white/70 backdrop-blur-[20px] px-1 py-2 h-[15%]'>
                            <h1 className=' font-black text-[20px] uppercase tracking-wide'>OLIVIA</h1>
                            <h1 className='font2  text-black/80 font-medium text-[16px] uppercase tracking-wide'>Client Success Manager</h1>
                        </div>
                    </div>

                    <div className='h-120 w-70 md:absolute top-600 right-30 '>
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

            <div className='w-full md:py-20 md:px-20 px-5 bg-white'>
                <h1 className='sub-head font0 font-medium px-5 md:px-0 tracking-wider md:text-[20px] text-[15px] text-[#58655A] flex items-center gap-5' style={{ wordSpacing: '4px' }}>TESTIMONIALS</h1>
                <h1 className='font2 mt-5 px-5 md:px-0 font-bold uppercase tracking-tighter md:text-[70px] text-[25px] text-[black] flex items-center gap-5' style={{ wordSpacing: '7px' }}>What Our Clients Say?</h1>

                <div className='bg-white w-full flex flex-col items-center justify-center mt-10 relative overflow-hidden'>
                    <div className='md:w-[70%] w-full md:h-120 h-60 flex p-7 bg-black absolute top-0'></div>
                    <div className='test-one md:w-[70%] w-full md:h-120 h-60 flex md:p-7 p-1 bg-black'>
                        <div className="left w-[60%] relative ">
                            <h1 className='text-[#555] md:text-[650px] text-[150px] px-4 font6 absolute md:-top-95 -top-20 md:-left-10 -left-4'>"</h1>
                            <h1 className='text-white md:text-[20px] text-[11px] text-justify px-4 md:pr-20 font2 md:leading-10 md:mt-30 mt-10'>The impact of Consulting's work on our organization has been transformative. Their dedication to our success have helped us achieve remarkable growth.</h1>
                            <div className='mt-7 ml-4 md:pl-4 pl-3 tesimonial-head md:border-l-3 border-l-2 border-[#555] flex flex-col justify-center'>
                                <h1 className='text-white tracking-wide uppercase md:text-[20px] text-[13px]'>Alexa Adam</h1>
                                <h1 className='text-white/70 mt-1 tracking-wide uppercase md:text-[16px] text-[10px]'>Bussiness Analyst</h1>
                            </div>
                        </div>
                        <div className="right w-[40%] h-full overflow-hidden">
                            <img src="https://framerusercontent.com/images/ke9CeY7i1PDUXLQ3ZM8CJczVmJc.webp?scale-down-to=512&width=2400&height=2400" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className='test-two md:w-[70%] w-full md:h-120 h-60 flex md:p-7 p-1 bg-black absolute top-0'>
                        <div className="left w-[60%] relative ">
                            <h1 className='text-[#555] md:text-[650px] text-[150px] px-4 font6 absolute md:-top-95 -top-20 md:-left-10 -left-4'>"</h1>
                            <h1 className='text-white md:text-[20px] text-[11px] text-justify px-4 md:pr-20 font2 md:leading-10 md:mt-30 mt-10'>Their team's depth of knowledge, strategic thinking, and commitment to excellence have been instrumental in helping us navigate complex challenges.</h1>
                            <div className='mt-7 ml-4 md:pl-4 pl-3 tesimonial-head md:border-l-3 border-l-2 border-[#555] flex flex-col justify-center'>
                                <h1 className='text-white tracking-wide uppercase md:text-[20px] text-[13px]'>Angela Jhon </h1>
                                <h1 className='text-white/70 mt-1 tracking-wide uppercase md:text-[16px] text-[10px]'>Bussiness Analyst</h1>
                            </div>
                        </div>
                        <div className="right w-[40%] h-full overflow-hidden">
                            <img src="https://framerusercontent.com/images/dA7huQOzkQvvkX9G3UCmOainQ8.webp?scale-down-to=512&width=2400&height=2400" className="w-full h-full object-cover saturate-0" />
                        </div>
                    </div>
                </div>
            </div>

            <div className='min-h-screen w-full bg-white pt-20'>
                <div className='w-full h-screen sticky md:top-20 top-10 z-0 overflow-hidden'>
                    <img src="https://framerusercontent.com/images/G6uXFBOzh6vAiHkQIbFMIYuCAc.jpg?width=1920&height=1080" className='w-full h-full object-cover hover:scale-110 transition-all ease-in-out duration-3000' alt="" />
                </div>

                <div className='w-full lg:h-screen bg-white relative z-9 md:p-20 flex lg:flex-row md:flex-col flex-col gap-1 items-center'>
                    <div className='md:w-[60%] p-10 md:p-0'>
                        <h1 className='sub-head font0 font-medium tracking-wider md:text-[20px] text-[15px] text-[#58655A] flex items-center gap-5' style={{ wordSpacing: '4px' }}>Financial Strategy</h1>
                        <h1 className='md:text-[50px] text-[20px] mt-10 font-bold font1'>Transforming Financial Strategy <br /> for Sustainable Growth</h1>
                        <h1 className='text-[16px] md:mt-15 mt-10 font-medium font1'>We help businesses redesign their financial approach by aligning smart planning, <br /> data-driven insights, and long-term vision.</h1>
                        <button className="mt-8 px-8 py-3 bg-black text-white font-semibold rounded-3xl transition-all duration-300 ">
                            Explore Our Strategy
                        </button>
                    </div>
                    <div className=' relative md:w-[40%] flex flex-col items-center gap-4 md:pr-20 md:mt-20 pb-20 md:pb-0 bg-white'>
                        <div className='flex gap-4'>
                            <div className='md:w-42 w-35 md:h-50 h-30 rounded-[10px] overflow-hidden'>
                                <img src="https://framerusercontent.com/images/xb2JbTj2ums3dbBvHNW9F26gag.jpg?scale-down-to=1024&width=1000&height=1400" className="h-full w-full object-cover" />
                            </div>
                            <div className='md:w-42 w-35 md:h-50 h-30 rounded-[10px] overflow-hidden'>
                                <img src="https://framerusercontent.com/images/vzW2PVLC3eQG6oVbtRS4y9Yo94.jpg?scale-down-to=1024&width=1200&height=980" className="h-full w-full object-cover" />
                            </div>
                        </div>

                        <div className='flex gap-4'>
                            <div className='md:w-62 w-35 md:h-40 h-30 rounded-[10px] overflow-hidden md:flex hidden'>
                                <img src="https://framerusercontent.com/images/BhVWlFgwPdWIrWlLzplA8UXvE.jpg?scale-down-to=2048&width=4096&height=2731" className="h-full w-full object-cover" />
                            </div>
                            <div className='md:w-42 md:h-55 w-35 h-30 rounded-[10px] overflow-hidden '>
                                <img src="https://framerusercontent.com/images/lo8POtE9hwH742XCZ4JJ81a9eo.jpg?scale-down-to=1024&width=1060&height=1200" className="h-full w-full object-cover" />
                            </div>
                            <div className='md:w-62 w-35 md:h-40 h-30 rounded-[10px] overflow-hidden'>
                                <img src="https://framerusercontent.com/images/siWaAhPnSDbchj9dhpYXUvRkv44.png?width=4096&height=2160" className="h-full w-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className='w-full md:py-20 py-10 px-5 md:pb-30 bg-black gap-7 flex flex-col items-center justify-center border-b-2 border-[#55555583]' id='contact'>

                <h1 className='text-black bg-white/80 rounded-2xl mt-4 py-1 w-50 uppercase font2 font-semibold text-center' style={{ wordSpacing: '2px' }}>Ready to elevate?</h1>
                <h1 className='text-white md:text-[60px] text-[25px] uppercase font0 font-semibold text-center md:leading-17' style={{ wordSpacing: '6px' }}>Proceed Toward Your <br className='md:flex hidden' /> Next Achievement</h1>
                <div className='flex items-center justify-center gap-5 md:mt-5'>
                    <button className='bg-[#4f5b51] text-white px-6 py-3 rounded-full font-semibold tracking-wide'>
                        LET'S CONNECT
                    </button>
                    <button className='bg-[#4f5b51] text-white px-6 py-3 rounded-full font-semibold tracking-wide'>
                        LEARN MORE
                    </button>
                </div>
            </div>

            <div className='w-full py-20 bg-transparent opacity-0 gap-7 md:flex lg:flex flex-col items-center h-100 hidden'></div>
            <Footer />

        </div>
    )
}

export default Home
