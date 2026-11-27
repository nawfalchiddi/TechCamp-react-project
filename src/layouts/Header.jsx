/** ============================ start besmillah ================================*/
import './Header.css'
import { Link } from 'react-router-dom';
import Heroimg from "../assets/img/hero-bg.png"
import { MdWorkspacesFilled } from "react-icons/md";
function PageHeader() {
    return (
        <>
        <div
        //  style={{backgroundImage:`url(${Heroimg})`}}
         className='pb-[2vh] w-[100%] flex justify-around items-center  bg-black bg-gradient-to-r from-black to-violet-900 place-self-center bg-cover bg-no-repeat border  border-b-violet-500'>
            <h1 className='font-bold text-3xl text-blue-100 w-[40%] flex items-center gap-[6px] ml-[2%]'><MdWorkspacesFilled className='text-violet-600'/>SYNAPSE</h1>

            <ul className='flex justify-center justify-around text-white font-normal  w-[20%] items-center  '>
                <li className='flex-1'><Link to='/' className='font-light'>Home</Link></li>
                <li className='flex-1'><Link to='/register' className='font-light'>explore</Link></li>
                <li className='flex-1'><Link className='font-light'>Contact</Link></li>

            </ul>

        <button className=' flex justify-center items-center pb-[1vh] mt-[1vh]   bg-transparent m-1vh text-white border w-[10%] items-center text-xl font-mono relative right-[7%]'><a href="#faq">Discover</a></button>

        </div>
        </>
    )
}
export default PageHeader;
