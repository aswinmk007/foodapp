import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';


function Header() {
  const [open, setOpen] = useState(false);
  const [userName, setUserName] = useState("");

   useEffect(() => {
    const username = localStorage.getItem("user");
    if (username) {
      const user = JSON.parse(username);
      setUserName(user.username); 
    }
  }, []);
  
  const handleLogout = () => {
  localStorage.removeItem("user");
  setUserName("")
};
  return (
   <nav className='bg-white'>
    <div className='w-full mx-auto px-5 py-4  flex justify-between items-center'>
        <h1 className='text-xl text-[#F2C81D] font-bold'>Foody</h1>
          <button 
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
        <i class="fa-solid fa-bars"></i>
        </button>
        <ul className={`flex-col md:flex-row font-bold space-y-4 md:space-y-0 md:flex md:space-x-6 absolute md:static bg-white left-0 w-full md:w-auto px-5 py-4 md:p-0 transition-all duration-300 
          ${open ? "top-16 opacity-100" : "top-[-300px] opacity-0 md:opacity-100"}`}>
            <li className="relative group p-1">
              Home
             <div className="absolute left-0 bottom-0 h-1 rounded w-0 group-hover:w-full bg-[#F2C81D] transition-all duration-300"></div>
            </li>
            <li className='relative group p-1'>
              Menu
              <div className="absolute left-0 bottom-0 h-1 rounded w-0 group-hover:w-full bg-[#F2C81D] transition-all duration-300"></div>
            </li>
            <li className='relative group p-1'>
              Services
              <div className="absolute left-0 bottom-0 h-1 rounded w-0 group-hover:w-full bg-[#F2C81D] transition-all duration-300"></div>
            </li>
            <li className='relative group p-1'>
              About us
              <div className="absolute left-0 bottom-0 h-1 rounded w-0 group-hover:w-full bg-[#F2C81D] transition-all duration-300"></div>
            </li>
            <li className='relative group p-1'>
              Contact us
              <div className="absolute left-0 bottom-0 h-1 rounded w-0 group-hover:w-full bg-[#F2C81D] transition-all duration-300"></div>
            </li>
            <Link to={'/login'}><button className='bg-[#F2C81D] p-2 rounded-xl w-full md:hidden'>Sign in</button></Link>
        </ul>
        
        <div className='hidden md:block'>
          <div className='flex justify-center items-center gap-4'>
          
              { userName &&
                <h4><span className='text-[#F2C81D] font-bold'>Hello,</span>{userName}</h4>
                }
              { userName ? 
                <button onClick={handleLogout} className='p-2 bg-[#F2C81D] rounded-lg text-white hidden md:block'>Logout</button>
                :
                <Link to={'/login'}><button className='p-2 bg-[#F2C81D] rounded-lg text-white hidden md:block'>Sign In</button></Link>
              }
            </div>
        </div>
        
       
    </div>
   </nav>
  )
}

export default Header