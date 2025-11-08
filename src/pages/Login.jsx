import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'



function Login({reg}) {
    const [userinput,setuserinput] = useState({username:"",email:"",password:""})
    console.log(userinput);
    const navigate = useNavigate()
   const handleSubmit = (e) => {
  e.preventDefault();

  if (reg) {
    localStorage.setItem("user", JSON.stringify(userinput));
    alert("Account Created Successfully");
    navigate("/login");

  } else {
    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      alert("No account found. Please sign up first!");
      return;
    }

    const user = JSON.parse(storedUser);

    if (user.email === userinput.email && user.password === userinput.password) {
      alert("Login Successful");
      navigate("/");
    } else {
      alert("Invalid Email or Password");
    }
  }
};

    
  return (
       <>
         
           <div className="min-h-screen flex items-center justify-center">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg w-full max-w-sm">
            <Link to={'/'} className=''><span>Back</span></Link>
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
              Sign {reg? 'up':'in'}
            </h2>
    
            {  reg && <input
              type="text"
              placeholder="User Name"
              className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none  bg-gray-100"
              required
              value={userinput.username}
              onChange={e=>setuserinput({...userinput,username:e.target.value})}
            />}
    
            <input
              type="email"
              placeholder="Email"
              className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none  bg-gray-100"
              required
              value={userinput.email}
              onChange={e=>setuserinput({...userinput,email:e.target.value})}
            />
    
            <input
              type="password"
              placeholder="Password"
              className="w-full mb-6 px-4 py-2 border rounded-lg focus:outline-none  bg-gray-100"
              required
              value={userinput.password}
              onChange={e=>setuserinput({...userinput,password:e.target.value})}
            />
    
            { reg ? 
            <div className='mt-2'>
                <button className="w-full bg-[#F2C81D] text-white py-2 rounded-lg font-semibold transition">
                  Sign up
                </button>
                <p>Already have an Account? Click here to <Link to={'/login'} className='text-blue-700'>Login</Link></p>
            </div>
            :
    
            <div className='mt-2'>
                <button className="w-full bg-[#F2C81D] text-white py-2 rounded-lg font-semibold transition">
                  Sign In
                </button>
                <p>New User? Click here to <Link to={'/reg'} className='text-blue-700'>Register</Link></p>
            </div>
            }
          </form>
        </div>
       </>
  )
}

export default Login