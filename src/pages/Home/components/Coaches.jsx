import React from "react";
import { FaGithub } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaTwitterSquare } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";

function Personal(){
    return(
       <div className="border-t border-gray-600 backdrop-blur-xs mt-[4vh]">
             {/* the personal part */}
        <div className='pt-[5vh] w-[80%] pl-[10%] '>
                    <h3 className='font-bold font-mono text-white'>LEARN FROM THE BEST</h3>
            <p className='text-sky-400'>Diverse tech mentors with reanisiors.</p>

        </div>
          <div className=' pt-[5vh] w-[100%] grid grid-cols-4 justify-items-center justify-self-center  pb-[5vh]'>

{/* first person */}
<div className=' rounded-lg text-white w-[70%] bg-gradient-to-b from-gray-500 to-gray-900 py-[2%] pr-[3%] pl-[3%] pb-[3%]'>
           <div className='overflow-hidden w-[98%] rounded-lg'>
        <img className='object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Ur4Uynl8kWdtAqU8Xrtzp7yOkKWTDUajQ7aavO543w&s=10" alt="" />
          </div>

      <h2 className='font-bold font-mono mt-[1vh]'>Sarah Lin</h2><br />
      <p>Senior Staff Enigineer</p>

      <div className=' mt-[1vh] flex justify-between w-[90%]'>
                   <div className='flex w-[30%]  justify-between  justify-center items-center gap-[10%]'><FaGithub/><RiTwitterXLine/>  </div>
                   <div className='flex w-[30%] justify-between justify-center items-center gap-[10%]'><FaTwitterSquare/><ImLinkedin/></div>
      </div>

</div>
{/* the end of the first info */}




{/* --------------------- */}
{/* second person */}
<div className=' rounded-lg text-white w-[70%] bg-gradient-to-b from-gray-500 to-gray-900 py-[2%] pr-[3%] pl-[3%] pb-[3%]'>
           <div className='overflow-hidden w-[98%] rounded-lg'>
        <img className='object-cover' src="https://www.headshotphoto.io/images/blogs/background-selection.jpg" alt="" />
          </div>

      <h2 className='font-bold font-mono mt-[1vh]'>Rokki hamilton</h2><br />
      <p>AI researcher</p>

      <div className=' mt-[1vh] flex justify-between w-[90%]'>
                   <div className='flex w-[30%]  justify-between  justify-center items-center gap-[10%]'><FaGithub/><RiTwitterXLine/>  </div>
                   <div className='flex w-[30%] justify-between justify-center items-center gap-[10%]'><FaTwitterSquare/><ImLinkedin/></div>
      </div>

</div>
{/* the end of the second info */}
{/* --------------------------------------- */}
{/* third person */}
<div className=' rounded-lg text-white w-[70%] bg-gradient-to-b from-gray-500 to-gray-900 py-[2%] pr-[3%] pl-[3%] pb-[3%]'>
           <div className='overflow-hidden w-[98%] rounded-lg'>
        <img className='object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-l0vieZL88gk0yNMnCoXGIirbaa0yF9ohQerefFjBG4K2CGduHlPn8HP9&s=10" alt="" />
          </div>

      <h2 className='font-bold font-mono mt-[1vh]'>Marcus vance</h2><br />
      <p>Frontend lead</p>

      <div className=' mt-[1vh] flex justify-between w-[90%]'>
                   <div className='flex w-[30%]  justify-between  justify-center items-center gap-[10%]'><FaGithub/><RiTwitterXLine/>  </div>
                   <div className='flex w-[30%] justify-between justify-center items-center gap-[10%]'><FaTwitterSquare/><ImLinkedin/></div>
      </div>

</div>
{/* the end of the third info */}
{/* -------------------------- */}
{/* fourth person */}
<div className=' rounded-lg text-white w-[70%] bg-gradient-to-b from-gray-500 to-gray-900 py-[2%] pr-[3%] pl-[3%] pb-[3%]'>
           <div className='overflow-hidden w-[98%] rounded-lg'>
        <img className='object-cover' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMFLd7X2UgWBjQnnxGawEjN96wij83WSt05dln64brQRp6-jw8yV67WRU&s=10" alt="" />
          </div>

      <h2 className='font-bold font-mono mt-[1vh]'>Leo Dubios</h2><br />
      <p>Cloud Architect</p>

      <div className=' mt-[1vh] flex justify-between w-[90%]'>
                   <div className='flex w-[30%]  justify-between  justify-center items-center gap-[10%]'><FaGithub/><RiTwitterXLine/>  </div>
                   <div className='flex w-[30%] justify-between justify-center items-center gap-[10%]'><FaTwitterSquare/><ImLinkedin/></div>
      </div>

</div>
{/* the end of the fourth info */}

        </div>
       </div> 
       
    )
}

export default Personal;