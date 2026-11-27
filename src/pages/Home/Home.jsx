/** ============================ start besmillah ================================*/
import './Home.css';
import Hero from './components/Hero';
import { IoTerminalOutline } from "react-icons/io5";
import { FaAngleRight } from "react-icons/fa6";
import Faq from './components/FAQ';
import Personal from './components/Coaches';
import Footer from './components/Contact';
function HomePage() {
return (
        <>
        <Hero/>





        <div className='grid grid-cols-3 w-[90%] justify-self-center justify-items-center justify-around'>

            {/* the first card */}
      <div className="flex flex-col w-[80%] justify-between p-6 rounded-2xl bg-gradient-to-b from-[rgb(24,52,64)] to-[rgb(14,29,37)] border border-cyan-400/25 hover:border-cyan-400/60 transition">
    <div>
      <div className="w-full flex items-center justify-between mb-6">
        <div className="size-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-cyan-400 to-teal-500 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
          <IoTerminalOutline className="text-2xl text-white" />
        </div>
        <span className="font-mono text-sm font-semibold text-cyan-200/50">A</span>
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">Frontend Architecture</h3>
      <p className="text-sm text-cyan-100/70 leading-relaxed">
        Master modern React patterns, accessible UI systems, state management, and performance optimization.
      </p>
    </div>

    <button
      type="button"
      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 w-fit cursor-pointer"
    >
      <span>Learn more</span>
      <FaAngleRight className="text-xs" />
    </button>
  </div>
            {/* the end first card */}

            {/* the second card */}
      <div className="flex flex-col w-[80%] justify-between p-6 rounded-2xl bg-gradient-to-b from-[rgb(35,31,72)] to-[rgb(19,17,40)] border border-cyan-400/25 hover:border-cyan-400/60 transition">
    <div>
      <div className="w-full flex items-center justify-between mb-6">
        <div className="size-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-red-400 to-pink-800 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
          <IoTerminalOutline className="text-2xl text-white" />
        </div>
        <span className="font-mono text-sm font-semibold text-cyan-200/50">A</span>
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">Frontend Architecture</h3>
      <p className="text-sm text-cyan-100/70 leading-relaxed">
        Master modern React patterns, accessible UI systems, state management, and performance optimization.
      </p>
    </div>

    <button
      type="button"
      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 w-fit cursor-pointer"
    >
      <span>Learn more</span>
      <FaAngleRight className="text-xs" />
    </button>
  </div>
            {/* the end second card */}

            {/* the third card */}
      <div className="flex flex-col w-[80%] justify-between p-6 rounded-2xl bg-gradient-to-b from-[rgb(56,28,64)] to-[rgb(31,16,36)] border border-cyan-400/25 hover:border-cyan-400/60 transition">
    <div>
      <div className="w-full flex items-center justify-between mb-6">
        <div className="size-13 rounded-xl flex items-center justify-center bg-gradient-to-br from-orange-400 to-yellow-800 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
          <IoTerminalOutline className="text-2xl text-white" />
        </div>
        <span className="font-mono text-sm font-semibold text-cyan-200/50">A</span>
      </div>

      <h3 className="text-xl font-semibold text-white mb-2">Frontend Architecture</h3>
      <p className="text-sm text-cyan-100/70 leading-relaxed">
        Master modern React patterns, accessible UI systems, state management, and performance optimization.
      </p>
    </div>

    <button
      type="button"
      className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 w-fit cursor-pointer"
    >
      <span>Learn more</span>
      <FaAngleRight className="text-xs" />
    </button>
  </div>
            {/* the end third card */}

        </div>










        {/* the personal part */}
        <div className='pt-[5vh] w-[80%] pl-[10%] '>
                    <h3 className='font-bold font-mono'>LEARN FROM THE BEST</h3>
            <p className='text-sky-400'>Diverse tech mentors with reanisiors.</p>

        </div>

{/* the personal cards */}
<Personal/>
       

<Faq/>

<Footer/>

        </>
    )
}
export default HomePage;
