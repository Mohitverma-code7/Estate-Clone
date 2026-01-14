import React from 'react'
import { assets } from '../assets/assets'
import { motion} from "framer-motion";

const About = () => {
  return (
    <motion.div
    initial={{opacity: 0, y:100}}
        transition={{duration: 1.5}}
        whileInView={{opacity: 1, y:0}}
        viewport={{once: true}}
    className='  flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden' id='About'>
        <div>
            <h1 className=' text-2xl sm:text-4xl font-bold mb-2 flex justify-center items-center  '>About <span className=' underline underline-offset-4 decoration-1 under font-light '>Our Brand</span></h1>
            <p className=' flex justify-center items-center text-gray-500 max-w-full text-center mb-8   '>Passionate About my Properties , Decide to Choice</p>


            <div className=' flex flex-col md:flex-row items-center md:items-start md:gap-20 '>

                <img src={assets.brand_img} alt="" className=' w-full sm:w-1/2 max-w-lg ' />
                <div className=' flex flex-col items-center md:items-start mt-10 text-gray-600 '>
                    <div className=' grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28 '>
                        <div>
                            <p className=' text-4xl font-medium text-gray-800 '>20+</p>
                            <p>Years of experience</p>
                            <p className=' text-4xl font-medium text-gray-800 '>12+</p>
                            <p>Projects Completed</p>
                            <p className=' text-4xl font-medium text-gray-800 '>24+</p>
                            <p>Mn. Sq. Ft. Delevired</p>
                            <p className=' text-4xl font-medium text-gray-800 '>16+</p>
                            <p>Ongoing Projects</p>
                        </div>
                    </div>
                    <p className=' my-10 max-w-lg '> Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis tenetur debitis nisi doloremque vitae, ad iste! Corrupti obcaecati perspiciatis at nihil dolores aliquid sequi magnam eaque voluptate est unde molestias dolorem harum incidunt, soluta vero quam itaque ea suscipit, voluptas asperiores provident minus enim quis. Quo facilis veniam esse pariatur!</p>
                    <button className=' bg-blue-600 text-white px-8 py-2 rounded  '>Learn more</button>
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default About