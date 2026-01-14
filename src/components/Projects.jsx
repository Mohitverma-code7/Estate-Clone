import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'

const Projects = () => {

const[currentTndex, setcurrentIndex] = useState(0);
const[cardsToShow, setCardsToShow] = useState(1)

useEffect(()=> {
const updateCardsToShow = ()=>{
    if(window.innerWidth >= 1024){
        setCardsToShow(projectsData.length);
    }else{
        setCardsToShow(1)
    }
};
    updateCardsToShow();

    window.addEventListener('resize',updateCardsToShow);
    return()=>  window.removeEventListener('resize',updateCardsToShow);

},[])

const nextProject = ()=> {
    setcurrentIndex((prevIndex) => (prevIndex+1) % projectsData.length)
}
const prevProject = ()=> {
    setcurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1)
}
  return (
    <div className=' container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden ' id='Projects' >
        <h1 className=' text-2xl sm:text-4xl font-bold mb-2 text-center   '>Projects <span className=' underline underline-offset-4 decoration-1 under font-light '>Completed</span></h1>
        <p className=' text-center text-gray-500 mb-8 max-w-80 mx-auto ' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus, veniam.
        </p>
         
         {/* slider button */}
        <div className=' flex justify-end items-center mb-8 '>
        <button onClick={prevProject}
        className=' p-3 bg-gray-200 rounder mr-2' aria-label='previous Project ' > 
            <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button onClick={nextProject}
          className=' p-3 bg-gray-200 rounder mr-2' aria-label='Next Project ' > 
            <img src={assets.right_arrow} alt="Next" />
        </button>
        </div>


{/* project slider container */}
         <div className=' overflow-hidden '>
            <div className=' flex gap-8 transition-transform duration-500 ease-in-out  'style={{transform:`translateX(-${(currentTndex * 100) / cardsToShow}%)`}} >
                {projectsData.map((Project, index)=>(
                    <div key={index} className=' relative flex-shrink-0 w-full sm:w-1/4 '>
                        <img src={Project.image} alt={Project.title} className=' w-full h-auto mb-14 '/>
                        <div className='absolute left-0 right-0 bottom-5 flex justify-center '>
                            <div className=' inline-block bg-white w-3/4 px-4 py-2 shadow-md '>
                            <h2 className=' text-xl font-semibold text-gray-800 ' >
                                {Project.title}
                                </h2>
                                <p className=' text-gray-500 text-sm '>
                                    {Project.price} <span>|</span> {Project.location}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
         </div>

    </div>
  )
}

export default Projects