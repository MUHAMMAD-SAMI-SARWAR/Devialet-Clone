import React from 'react'


const Navbar = () => {
  return (
    <nav className='flex justify-between items-center md:py-[30px] md:px-[50px] px-4 py-5'>
        <h1 className='font-medium md:text-xl text-[12px] pb-1'>
            DEVIALET
        </h1>
        <ul className='flex md:gap-9 gap-5 font-medium text-[11px] md:text-base'>
            <li className='relative cursor-pointer hover:text-gray-400 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-green-400 hover:after:w-full after:transition-all after:duration-300'>HOME</li>
            <li className='relative cursor-pointer hover:text-gray-400 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-green-400 hover:after:w-full after:transition-all after:duration-300'>ABOUT</li>
            <li className='relative cursor-pointer hover:text-gray-400 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-green-400 hover:after:w-full after:transition-all after:duration-300'>COLLECTION</li>
        </ul>
        <button className='border-2 md:text-base text-[11px] rounded-2xl md:px-[25px] px-3 py-1 hover:border-transparent hover:shadow-[0_2px_20px_rgba(0,0,0,0.5)] hover:bg-gray-400 hover:text-white transition-colors transition-shadow duration-200 cursor-pointer'>BUY</button>
    </nav>
  )
}

export default Navbar
