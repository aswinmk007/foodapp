import React, { useEffect, useState } from 'react'
import deliverboy from '../assets/deliveryboy.png'
import Services from '../components/Services'

function Home() {
   
  return (
    <>
    {/* banner */}
        <div className='min-h-screen bg-white flex items-center justify-between px-4 py-3'>
            <div className='max-w-7xl w-full grid md:grid-cols-2 items-center place-items-center'>
                <div className='space-y-10'>
                    <h1 className='text-5xl font-bold'>Enjoy Your <br /> Delicious <span className='text-[#F2C81D]'>Food</span></h1>
                    <p className='max-w-72 font-semibold'>We will fill your tummy with delicious food with fast delivery</p>
                    <button className='bg-[#F2C81D] p-3 text-white rounded-xl'>Order Now</button>
                    <div className='flex gap-5'>
                        <div className='p-3 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
                            <i class="fa-brands fa-x-twitter"></i>
                        </div>
                         <div className='p-3 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
                            <i class="fa-brands fa-instagram"></i>
                        </div>
                         <div className='p-3 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
                            <i class="fa-brands fa-facebook-f"></i>
                        </div>
                    </div>
                </div>
                <div className="bg-[#F2C81D] rounded-[80px] w-[340px] sm:w-[600px] md:w-[400px] lg:w-[520px] mt-20 md:mt-0 aspect-square">
                    <img src={deliverboy} alt="" width={'400px'} className='lg:mx-16 -mt-18 md:-mt-28 lg:-mt-28' />
                </div>
            </div>
        </div>
        <Services/>
    </>
  )
}

export default Home