import React from "react";

export default function Faq() {
  return (
    <section id="faq" className="max-w-3xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-white mb-8">
        Frequently Asked Questions
      </h2>

      <div className="space-y-4">
        
        {/* Question 1 (starts open because of the word "open") */}
        <details open className="group rounded-2xl bg-zinc-900/60 border border-white/10 p-5">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>Is this bootcamp good for junior developers?</span>
            <span className="text-xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-zinc-400">
            Yes! Basic HTML, CSS, and JavaScript are all you need to start.
          </p>
        </details>

        {/* Question 2 */}
        <details className="group rounded-2xl bg-zinc-900/60 border border-white/10 p-5">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>Can I change my track later?</span>
            <span className="text-xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-zinc-400">
            Yes, you can switch tracks anytime up to 2 days before the event.
          </p>
        </details>

        {/* Question 3 */}
        <details className="group rounded-2xl bg-zinc-900/60 border border-white/10 p-5">
          <summary className="flex items-center justify-between font-medium text-white cursor-pointer list-none">
            <span>What do I need to bring?</span>
            <span className="text-xl text-violet-400 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm text-zinc-400">
            Just a laptop with VS Code and Node.js installed.
          </p>
        </details>

      </div>
    </section>
  );
}