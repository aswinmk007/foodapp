import React, { useEffect, useState } from 'react'
import girl from '../assets/gir.png'
import bike from '../assets/bike.png'
import { Link, useNavigate } from 'react-router-dom'



function Services() {
     const [foodData, setfoodData] = useState([])
     const [searchTerm, setSearchTerm] = useState('')
     const navigate = useNavigate()
        useEffect(()=>{
            fetch("https://dummyjson.com/recipes").then((res)=>{
                res.json().then((data)=>{
                    setfoodData(data.recipes)
                })
            })
        },[])

        const filteredData = foodData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  return (
    <div className='min-h-screen bg-white'>
        <h3 className='text-[#F2C81D] font-bold text-center text-xl'>OUR SERVICES</h3>
        <h1 className='text-black font-bold text-2xl md:text-4xl  text-center mt-2'>How Does It Work?</h1>
        <div className='flex justify-center items-center'>
            <div className='block md:flex md:space-x-48'>
                <div className='flex justify-center items-center flex-col'>
                    <img src={girl} alt="" width={'200px'} />
                    <span className='text-xl text-black font-bold'>Easy To Order</span>  
                </div>  
                 <div className='flex justify-center items-center flex-col'>
                    <img src={bike} alt="" width={'200px'} />
                    <span className='text-xl text-black font-bold'>Fastest Delivery</span>  
                </div>
                <div className='flex justify-center items-center flex-col'>
                    <img src={girl} alt="" width={'200px'} />
                    <span className='text-xl text-black font-bold'>Best Quality</span>  
                </div>   
            </div>
        </div>
        <h3 className='text-[#F2C81D] font-bold text-center text-xl mt-10'>OUR MENU</h3>
        <h1 className='text-black font-bold text-2xl md:text-4xl  text-center mt-2'>The Most Popular</h1>

        <div className="px-10 py-4 flex justify-center items-center">
                <input
                    type="text"
                    placeholder="Search food..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className= "w-full sm:w-1/2 mb-4 px-4 py-2 border rounded-lg focus:outline-none  bg-gray-100"
                />
            </div>

<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5 mt-4">  
  { filteredData?.length > 0 ?
    foodData.slice(0,8).map((data,i)=>(
        <div onClick={()=>navigate('/menu')} key={i} className="p-4 rounded-xl transition flex flex-col">
    <div className="w-\[540px\] h-\[100px\] flex justify-center items-center rounded-xl overflow-hidden">
        <img src={data.image} className="w-full h-full object-contain" />
    </div>
    <div className='p-2 space-y-2'>
        <h2 className="text-lg font-semibold">{data.name}</h2>
        <p className="text-gray-600 text-sm">{data.cuisine}</p>
        <h3 className="font-bold text-[#F2C81D]">₹ {data.caloriesPerServing}</h3>
    </div>
  </div>
  
    )): <div> no data</div>
  }

        </div>
    <Link to={'/menu'}><h2 className='text-center'>View more...</h2></Link>
    </div>
  )
}

export default Services