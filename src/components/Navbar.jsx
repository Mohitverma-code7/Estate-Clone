import React, { useEffect, useState } from 'react'
import {assets} from '../assets/assets'


const Navbar = () => {
  const[ShowMobileMenu, setShowMobileMenu] = useState(false)

useEffect(()=>{
  if(ShowMobileMenu){
    document.body.style.overflow ='hidden'
  }
  else{ 
    document.body.style.overflow ='auto'
  }
  return()=>{
    document.body.style.overflow ='auto'
  };
} ,[ShowMobileMenu] )

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
        <div className=' container mx-auto flex justify-between          items-center py-4 px-6 md:px-20 lg:px-32 bg-transparent '>
            <img src={assets.logo} alt="" />
            <ul className='hidden md:flex gap-7 text-white  '>
                <a href="#Header" className='cursor-pointer hover:text-gray-500'>Home</a>

                <a href="#About" className='cursor-pointer hover:text-gray-500'>About</a>

                <a href="#Projects" className='cursor-pointer hover:text-gray-500'>Projects</a>

                <a href="#Testimonials" className='cursor-pointer hover:text-gray-500'>Testimonials</a>

            </ul>
            <button className='hidden md:block bg-white px-8 py-2 rounded-full text-black '>Sign up</button>
            <img onClick={()=> setShowMobileMenu(true)}  src={assets.menu_icon} className='md:hidden w-7 cursor-pointer ' alt="" />
        </div>
      { /* ------mobile menu---------- */}
      <div className={` md:hidden ${ShowMobileMenu ? 'fixe w-full' : ' h-0 w-0 ' }  right-0 top-0 bottom-0 overflow-hidden bg-white transition-all rounded-2xl ` }>
        <div className=' flex justify-end p-6 cursor-pointer '>
          <img onClick={()=> setShowMobileMenu(false)}  src={assets.cross_icon}className='w-6 ' alt="" />

        </div>
        


        <ul className=' flex flex-col items-center gap-2 mt-5 mx-5 text-lg font-medium  '>
          <a onClick={()=> setShowMobileMenu(false)} href="#Header" className=' px-4 py-2 rounded-full inline-block hover:text-sky-500  '>Home</a>
          <a onClick={()=> setShowMobileMenu(false)} href="#About" className=' px-4 py-2 rounded-full inline-block hover:text-sky-500  '>About</a>
          <a onClick={()=> setShowMobileMenu(false)} href="#Projects" className=' px-4 py-2 rounded-full inline-block hover:text-sky-500  '>Projects</a>
          <a onClick={()=> setShowMobileMenu(false)} href="#Testimonials" className=' px-4 py-2 rounded-full inline-block pb-2 hover:text-sky-500  '>Testimonials</a>
            <button className=' bg-sky-400 px-2 py-2 border-2 border-black mb-10 rounded-2xl '>
            <a onClick={()=> setShowMobileMenu(false)} href="#Sign Up" className=' px-4 py-2 rounded-full inline-block pb-2 hover:text-sky-500  '>Sign Up</a>
            </button>
        </ul>
      </div>
    </div>
  )
}

export default Navbar