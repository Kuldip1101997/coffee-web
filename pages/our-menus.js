import React from 'react'
import { BsClock } from 'react-icons/bs'

function OurMenus() {
    return (
        <div className='w-full bg-white'>
            <div className='bg-white md:min-h-screen'>
                <section className='grid grid-cols-2'>
                    <div className="md:min-h-screen h-96 w-full flex flex-col justify-center items-center object-cover" style={{
                        // backgroundImage: `url("Background.jpg")`,
                        background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%), url(Background.jpg)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center'
                    }}>
                        <div className='flex flex-col justify-center items-center mb-5'>
                            {/* <p className='text-custom-yellow text-xl font-normal bitterRose'>The pure taste of</p> */}
                            <p className='text-custom-yellow md:text-5xl text-xl font-normal btterRose'>The pure taste of</p>
                            {/* <p className='text-white text-8xl font-medium'>London</p> */}
                            <p className='text-white md:text-8xl text-3xl font-medium Chillax'>London</p>
                        </div>

                        <div className='h-14 md:w-auto bg-white rounded-full flex flex-row justify-center items-center p-5'>
                            <BsClock className='text-black' />
                            <p className='text-custom-black text-base font-medium md:ml-8 ml-4 Chillax'>Menu</p>
                            <p className='text-custom-black text-base font-medium md:ml-8 ml-4 Chillax'>Restaurant</p>
                            <p className='text-custom-black text-base font-medium md:ml-8 ml-4 mr-4 Chillax'>Book a Table</p>
                        </div>
                    </div>
                    <div className='bg-custom-darkgray py-[24px] px-[32px] gap-10'>
                        <div className='flex items-center justify-center'>
                            <p className='text-custom-yellow text-base	font-normal'>Starters</p>
                            <p className='text-white text-base	font-normal pl-[48px]'>Lunch</p>
                            <p className='text-white text-base	font-normal pl-[48px]'>Dinner</p>
                            <p className='text-white text-base	font-normal pl-[48px]'>Wine</p>
                            <p className='text-white text-base	font-normal'>Drinks</p>
                        </div>
                        <div className='py-16 px-10'>
                            <div>
                                <p className='text-custom-yellow text-3xl font-normal mb-10'>Starters</p>
                                <div className='grid grid-cols-7 mb-10'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage.jpg' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            <img className='ml-5' src='/ri_leaf-line.svg' />
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className='text-white text-lg font-normal'>$29</p>
                                    </div>
                                </div>

                                <div className='grid grid-cols-7 mb-10'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-1.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex flex-row'>
                                        <p className='text-white text-xl font-normal opacity-[0.6]'>$8.00</p>
                                        <p className='text-white text-xl font-normal  ml-5'>$5.00</p>
                                    </div>
                                </div>

                                <div className='grid grid-cols-7 mb-10 border rounded-lg  p-5 border-custom-yellow relative'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-2.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className='text-white text-lg font-normal'>$5.00</p>
                                    </div>

                                    <button className='text-custom-darkBlack text-sm font-normal bg-custom-yellow w-40 h-10 rounded-md absolute top-[-20px] right-[20px]'>Starter of the Day</button>
                                </div>
                            </div>

                            <div>
                                <p className='text-custom-yellow text-3xl font-normal mb-10 pt-10'>Breakfast</p>

                                <div className='grid grid-cols-7 mb-10'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-3.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex flex-row'>
                                        <p className='text-white text-xl font-normal opacity-[0.6]'>$8.00</p>
                                        <p className='text-white text-xl font-normal  ml-5'>$5.00</p>
                                    </div>
                                </div>

                                <div className='grid grid-cols-7 mb-10'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-4.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className='text-white text-lg font-normal'>$29</p>
                                    </div>
                                </div>



                                <div className='grid grid-cols-7 mb-10 border rounded-lg  p-5 border-custom-yellow relative'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-5.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className='text-white text-lg font-normal'>$5.00</p>
                                    </div>

                                    <button className='text-custom-darkBlack text-sm font-normal bg-custom-yellow w-40 h-10 rounded-md absolute top-[-20px] right-[20px]'>Lunch of the Day</button>
                                </div>

                                <div className='grid grid-cols-7 mb-10'>
                                    <div>
                                        <img className='h-16 w-20 object-cover rounded-lg' src='/coffeeImage-6.png' />
                                    </div>
                                    <div className='col-span-5'>
                                        <div className='flex flex-row  items-center'>
                                            <p className='text-white text-lg font-normal'>Lorem Text</p>
                                            {/* <img className='ml-5' src='/ri_leaf-line.svg' /> */}
                                        </div>
                                        <p className='text-white text-base font-normal opacity-[0.6]'>Lorem ipsum dolor sit amet, consectetur</p>
                                    </div>
                                    <div className='flex justify-end'>
                                        <p className='text-white text-lg font-normal'>$29</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default OurMenus