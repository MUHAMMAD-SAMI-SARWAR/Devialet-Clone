import React from 'react'

import 'remixicon/fonts/remixicon.css'

import BackgroundDesign from '../../assets/BackgroundDesign.jpeg'

import MobileDesign from '../../assets/MobileDes.jpeg'

import Navbar from './Navbar'

const Hero = () => {
  return (
   <section className='h-dvh w-full relative overflow-hidden font-serif'>

    {/* Mobile background */}
    <div 
      className="absolute inset-0 bg-cover bg-center md:hidden"
      style={{ backgroundImage: `url(${MobileDesign})` }}
    />

    {/* Tablet/Desktop background */}
    <div 
      className="absolute inset-0 bg-cover bg-center hidden md:block"
      style={{ backgroundImage: `url(${BackgroundDesign})` }}
    />

    <div className='relative z-10'>

      <Navbar/>

    <div className='relative'>
        <h1 className='md:text-[100px] lg:text-[115px] xl:text-[145px] text-[50px] font-serif text-center md:tracking-[20px] md:-translate-y-2.5'>DEVIALET</h1>
        
        <div className='absolute md:top-[320px] md:left-8 lg:left-10 lg:top-[400px] lg:text-xl xl:left-10 xl:top-[550px] left-4 top-[70px]'>
          <p className='md:font-semibold md:text-[13px] text-sm font-medium lg:text-lg xl:text-lg pl-3 mt-1.5 md:mt-0'>Get Your Sonic Fix:Where Luxury Meets</p>
          <p className='md:font-semibold md:text-[13px] text-sm font-medium lg:text-lg xl:text-lg pl-3'>Acoustical Euphoria with Devialet</p>
          
          <div className='absolute left-0 top-10 md:right-6 md:top-8 lg:right-10 lg:text-xl lg:mt-5 xl:mt-0 xl:left-270 font-medium md:text-2xl pl-3 mt-3'>
            <a href="#"><i class="ri-instagram-line pr-2"></i></a>
            <a href="#"><i class="ri-facebook-line pr-2"></i></a>
            <a href="#"><i class="ri-twitter-x-line pr-2"></i></a>
            <a href="#"><i class="ri-linkedin-fill pr-2"></i></a>
          </div>
        </div>
    </div>

    </div>
   </section>
  )
}

export default Hero


