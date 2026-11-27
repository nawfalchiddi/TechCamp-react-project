/** ============================ start besmillah ================================*/
import './Header.css'
import { Link } from 'react-router-dom';
import Heroimg from "../assets/img/hero-bg.png"
import { MdWorkspacesFilled } from "react-icons/md";
function PageHeader() {
    return (
        <>
        <div style={{backgroundImage:`url(${Heroimg})`}} className='pb-[4vh] w-[100%] flex justify-around items-center  bg-transparent place-self-center bg-cover bg-no-repeat '>
            <h1 className='font-bold text-3xl text-blue-100 w-[40%] flex items-center gap-[6px]'><MdWorkspacesFilled className='text-violet-600'/>SYNAPSE</h1>

            <ul className='flex justify-center justify-around text-white font-normal  w-[20%] items-center  '>
                <li className='flex-1'><Link to='/' className='font-light'>Home</Link></li>
                <li className='flex-1'><Link to='/register' className='font-light'>explore</Link></li>
                <li className='flex-1'><Link className='font-light'>Contact</Link></li>

            </ul>

        <button className=' pb-[1vh] mt-[1vh] rounded-lg  bg-transparent m-1vh text-white border w-[10%] items-center text-xl font-mono relative right-[7%]'>Discover</button>

        </div>
        </>
    )
}
export default PageHeader;
