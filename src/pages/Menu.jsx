import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'





function Menu() {
    const navigate = useNavigate()
     const [foodData, setfoodData] = useState([])
            useEffect(()=>{
                fetch("https://dummyjson.com/recipes").then((res)=>{
                    res.json().then((data)=>{
                        setfoodData(data.recipes)
                    })
                })
            },[])
            
  return (
    <div className='min-h-screen bg-white'>
        <h2 className='text-4xl font-bold px-10'>Menu</h2>
        <p className='text-2xl font-semibold px-10'>Enjoy Your Delicious Food</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-5 mt-4">  
  { foodData?.length > 0 ?
    foodData.map((data,i)=>(
        <div key={i} className="p-4 rounded-xl transition flex flex-col">
    <div className="w-\[540px\] h-\[100px\] flex justify-center items-center rounded-xl overflow-hidden">
        <img src={data.image} className="w-full h-full object-contain" />
    </div>
    <div className='p-2 space-y-2'>
        <h2 className="text-lg font-semibold">{data.name}</h2>
        <p className="text-gray-600 text-sm">Fresh & Hot</p>
        <h3 className="font-bold text-[#F2C81D]">₹120</h3>
        <button onClick={()=>navigate('/cart')} className='p-2 bg-[#F2C81D] rounded-xl'>Add to Cart</button>
    </div>
  </div>
    )): <div>No Data</div>}
        </div>
    </div>
  )
}

export default Menu