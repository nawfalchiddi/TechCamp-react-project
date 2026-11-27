import React from "react";

export default function Faq() {
  return (
    <section id="faq" className=" w-full  mx-auto px-6 py-20 bg-gradient-to-r from-black to-sky-950">
      <h2 className="text-3xl font-bold text-white mb-8 ml-[25%]">
        Frequently asked questions
      </h2>

      <div className="space-y-4">
        
        {/* question 1  */}
        <details open className="group ml-[25%] rounded-2xl bg-gray-700 w-[50%] border border-white/10 p-3">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>Is this bootcamp good for junior developers?</span>
            <span className="text-3xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 rounded-lg pl-[1%] pb-[1%] pt-[1%] bg-black text-sm text-violet-400">
            yes Basic HTML, CSS, and JavaScript are all you need to start.
          </p>
        </details>

        {/* question 2 */}
        <details className="group ml-[25%] rounded-2xl bg-gray-700 border w-[50%] border-white/10 p-3">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>Can I change my track later?</span>
            <span className="text-3xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 rounded-lg pl-[1%] pb-[1%] pt-[1%] bg-black text-sm text-violet-400">
            Yes, you can switch tracks anytime up to 2 days before the event.
          </p>
        </details>

        {/* question 3 */}
        <details className="group ml-[25%] rounded-2xl bg-gray-700 border w-[50%] border-white/10 p-3">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>What do I need to bring?</span>
            <span className="text-3xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className=" rounded-lg mt-3 pl-[1%] pb-[1%] pt-[1%] text-sm bg-black text-violet-400">
            Just a laptop with VS Code and Node.js installed.
          </p>
        </details>

      </div>
    </section>
  );
}