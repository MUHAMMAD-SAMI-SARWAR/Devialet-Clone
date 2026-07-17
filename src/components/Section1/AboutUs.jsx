import React from 'react'

const AboutUs = () => {
  return (
    <section className='mt-9 font-poppins'>
        <div className='text-center md:pr-8'>
            <h1 className='font-bold text-2xl'>ABOUT US</h1>
            <p className='text-[12px] text-gray-400'>Sound in its purest state.</p>
        </div>
        <div className="flex md:flex-row flex-col justify-between items-center gap-10 p-10">
            <div className="text-center md:w-1/2 md:border-r-4 md:border-gray-400 md:pr-15">
                <p className="leading-8 text-gray-700 text-sm">
                Devialet is a French audio company renowned for delivering unmatched
                sound quality through innovative products like the Phantom Speaker.
                Founded in 2007, Devialet blends advanced technology and elegant
                design to create an exceptional audio experience.
                </p>
            </div>

            <div className="text-center md:w-1/2 md:pl-10">
                <p className="leading-8 text-gray-700 text-sm">
                Devialet is renowned for its luxurious products and captivating
                aesthetics, earning awards for the unique fusion of superior audio
                quality and appealing design. As a leader in the luxury audio industry,the brand
                continues to evolve with beautiful design and tech by
                combine top tier audio technology.
                </p>
            </div>
        </div>

        <div className='p-7 flex flex-row justify-evenly flex-wrap gap-2.5'>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGHSuPRppEpomLO7UhKhdCM_WdVYVaemp687cgateDC_QDMTT88_wGS6Ae&s=10" className='w-[400px] h-[200px]' />
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2gjRxTWUlHmQki3s0Ykq9TnFA5aDDTUKKuNH3GVJG4BKImBhqj5fC-HFq&s=10" className='w-[400px] h-[200px]' />
            <img src="https://www.elsahomeandbeauty.com.au/cdn/shop/articles/how-to-style-your-space-with-black-furniture-596841.jpg?v=1704366679" className='w-[400px] h-[200px]' />
        </div>
    </section>
  )
}

export default AboutUs
