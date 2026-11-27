import { Link, Navigate  } from "react-router-dom";
import React from "react";
import { useNavigate } from "react-router-dom";
import Heroimg from "../../../assets/img/hero-bg.png"

function Hero(){

    let navigate = useNavigate()

    return(
        <div style={{backgroundImage:`url(${Heroimg})`}} className=" min-h-[60vh] flex flex-col items-center bg-grey-400 w-[100%] bg-[url('/src/assests/img/hero-bg.png')] bg-center bg-cover bg-no-repeat gap-[1vh] ">
            <button className="text-sm h-4  min-h-[4vh]
             w-[10%] font-mono rounded-xl text-white bg-violet-500 border border-violet-500/30 shadow shadow-[0_5px_28px_rgba(34,211,238,0.35),inset_0_1px_0_rgba(255,255,255,0.15)] animate-fade-in">NOV 14-16, 2026</button>
            <h1 className="text-7xl text-white">SYNAPSE</h1>
            <h1 className="text-7xl text-white">BOOTCAMP</h1>
            <p className="text-sm text-gray-300">Accelerate your tech career.</p>
            <p className="text-gray-300 mb-2">Build the future.</p>
            <button onClick={()=>navigate('/register')}  className="cursor-pointer mt-[1vh] min-h-[6vh] text-white bg-violet-700 w-35 rounded-sm hover:bg-violet-500">Register</button>
        </div>
    )
}

export default Hero