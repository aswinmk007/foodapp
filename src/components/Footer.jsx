import React from 'react'

function Footer() {
  return (
     <div className="w-full bg-[#F2EFBD] mt-5 py-10">
  <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
    <div>
      <h1 className="text-2xl text-[#F2C81D] font-extrabold mb-3">Foody</h1>
      <p className="text-gray-700 text-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Deserunt obcaecati consequuntur eius voluptates officiis
        inventore ex, velit doloribus consectetur reprehenderit expedita!
      </p>
    </div>

    <div>
      <h4 className="text-black font-semibold mb-3 text-lg">Company</h4>
      <ul className="space-y-1 text-gray-700">
        <li>Kozhikode</li>
        <li>99346739</li>
        <li>About us</li>
        <li>FAQ</li>
      </ul>
    </div>

    <div>
      <h4 className="text-black font-semibold mb-3 text-lg">Support</h4>
      <ul className="space-y-1 text-gray-700">
        <li>Home</li>
        <li>Menu</li>
        <li>Customer Care</li>
        <li>Techinical</li>
      </ul>
    </div>

    <div>
      <h4 className="text-black font-semibold mb-3 text-lg">Contact Us</h4>

      <div className="flex">
        <input type="email" 
          className="flex-1 px-3 py-2 rounded shadow bg-white text-sm focus:outline-none"
          placeholder="Email please"
        />
        <button className="p-2 bg-[#F2C81D] rounded ml-2">
          <i className="fa-solid fa-arrow-right text-white"></i>
        </button>
      </div>

      <div className='flex gap-4 mt-2'>
        <div className='p-2 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
          <i class="fa-brands fa-x-twitter"></i>
        </div>
       <div className='p-2 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
          <i class="fa-brands fa-instagram"></i>
        </div>
       <div className='p-2 bg-white rounded-xl flex justify-center items-center hover:bg-[#F2C81D] shadow-[0_0_8px_1px_rgba(0,0,0,0.25)]'>
          <i class="fa-brands fa-facebook-f"></i>
       </div>
    </div>
    </div>

  </div>
</div>

 
  )
}

export default Footer