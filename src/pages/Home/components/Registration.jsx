import React, { useState } from "react";
import { FaCheck, FaArrowRight, FaArrowLeft } from "react-icons/fa6";

export default function Registration() {
  // 1. Simple states for current step, form inputs, and error messages
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [track, setTrack] = useState("Full-stack systems");
  const [error, setError] = useState("");

  // Validate Step 1 before moving to Step 2
  const handleStep1Submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStep(2);
  };

  // Reset form if user wants to register again
  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setTrack("Full-Stack Systems");
    setError("");
    setStep(1);
  };

  return (
    <section id="register" className="max-w-xl mx-auto px-6 py-20">
      {/* Section Header */}
      <div className="text-center mb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-violet-400">
          Reserve Your Seat
        </span>
        <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-white">
          Bootcamp Registration
        </h2>
      </div>

      {/* Main Glass Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/70 backdrop-blur-md border border-white/10 shadow-[0_0_40px_rgba(124,58,237,0.15)]">
        
        {/* 3-Step Progress Bar (Hidden on Success Screen) */}
        {step <= 3 && (
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
              <span>Step {step} of 3</span>
              <span className="text-violet-300">
                {step === 1 && "Personal Info"}
                {step === 2 && "Choose a Track"}
                {step === 3 && "Summary & Confirm"}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className={`h-1.5 rounded-full ${step >= 1 ? "bg-violet-500" : "bg-white/10"}`} />
              <div className={`h-1.5 rounded-full ${step >= 2 ? "bg-violet-500" : "bg-white/10"}`} />
              <div className={`h-1.5 rounded-full ${step >= 3 ? "bg-violet-500" : "bg-white/10"}`} />
            </div>
          </div>
        )}

        {/* ================= STEP 1: PERSONAL INFO ================= */}
        {step === 1 && (
          <form onSubmit={handleStep1Submit} className="space-y-5">
            <h3 className="text-xl font-semibold text-white">Step 1: Personal Info</h3>

            {/* Validation Error Feedback */}
            {error && (
              <p
                role="alert"
                className="p-3 rounded-xl text-sm text-rose-300 bg-rose-300/10 border border-rose-500/30"
              >
                {error}
              </p>
            )}

            <div>
              <label htmlFor="full-name" className="block text-sm text-zinc-300 mb-1.5">
                Full Name
              </label>
              <input
                id="full-name"
                type="text"
                placeholder="Alex Mercer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-zinc-300 mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm text-zinc-300 mb-1.5">
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+212 555-0199"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-white/10 text-white placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold inline-flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.4)] transition cursor-pointer"
            >
              <span>Continue</span>
              <FaArrowRight className="text-xs" />
            </button>
          </form>
        )}

        {/* ================= STEP 2: CHOOSE A TRACK ================= */}
        {step === 2 && (
          <div className="space-y-5">
            <h3 className="text-xl font-semibold text-white">Step 2: Choose a Track</h3>

            <div className="space-y-3">
              {/* Option A */}
              <label
                className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${
                  track === "Frontend Architecture"
                    ? "border-violet-500 bg-violet-500/15 text-white"
                    : "border-white/10 bg-zinc-950/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                <div>
                  <span className="font-medium block">Frontend Architecture</span>
                  <span className="text-xs text-zinc-400">React, UI systems &amp; web performance</span>
                </div>
                <input
                  type="radio"
                  name="track"
                  value="Frontend Architecture"
                  checked={track === "Frontend Architecture"}
                  onChange={(e) => setTrack(e.target.value)}
                  className="accent-violet-500 size-4"
                />
              </label>

              {/* Option B */}
              <label
                className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${
                  track === "Full-Stack Systems"
                    ? "border-violet-500 bg-violet-500/15 text-white"
                    : "border-white/10 bg-zinc-950/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                <div>
                  <span className="font-medium block">Full-Stack Systems</span>
                  <span className="text-xs text-zinc-400">APIs, databases &amp; authentication</span>
                </div>
                <input
                  type="radio"
                  name="track"
                  value="Full-Stack Systems"
                  checked={track === "Full-Stack Systems"}
                  onChange={(e) => setTrack(e.target.value)}
                  className="accent-violet-500 size-4"
                />
              </label>

              {/* Option C */}
              <label
                className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition ${
                  track === "AI & Cloud Engineering"
                    ? "border-violet-500 bg-violet-500/15 text-white"
                    : "border-white/10 bg-zinc-950/60 text-zinc-300 hover:border-white/25"
                }`}
              >
                <div>
                  <span className="font-medium block">AI &amp; Cloud Engineering</span>
                  <span className="text-xs text-zinc-400">LLM pipelines, Docker &amp; CI/CD</span>
                </div>
                <input
                  type="radio"
                  name="track"
                  value="AI & Cloud Engineering"
                  checked={track === "AI & Cloud Engineering"}
                  onChange={(e) => setTrack(e.target.value)}
                  className="accent-violet-500 size-4"
                />
              </label>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full sm:w-1/3 py-3 px-4 rounded-xl border border-white/15 text-zinc-300 hover:bg-white/5 inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <FaArrowLeft className="text-xs" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-full sm:w-2/3 py-3 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold inline-flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.4)] transition cursor-pointer"
              >
                <span>Continue</span>
                <FaArrowRight className="text-xs" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: SUMMARY & CONFIRM ================= */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Step 3: Summary &amp; Confirm</h3>

            <div className="p-5 rounded-xl bg-zinc-950/80 border border-white/10 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Name</span>
                <span className="text-white font-medium">{name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Email</span>
                <span className="text-white font-medium">{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Phone</span>
                <span className="text-white font-medium">{phone}</span>
              </div>
              <div className="border-t border-white/10 pt-3 flex justify-between">
                <span className="text-zinc-400">Selected Track</span>
                <span className="text-violet-300 font-semibold">{track}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Date</span>
                <span className="text-white">NOV 14–16, 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Total Fee</span>
                <span className="text-emerald-400 font-semibold">Free</span>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full sm:w-1/3 py-3 px-4 rounded-xl border border-white/15 text-zinc-300 hover:bg-white/5 inline-flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <FaArrowLeft className="text-xs" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(4)}
                className="w-full sm:w-2/3 py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold shadow-[0_0_25px_rgba(124,58,237,0.45)] transition cursor-pointer"
              >
                Confirm Registration
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4: SUCCESS SCREEN ================= */}
        {step === 4 && (
          <div className="text-center py-4 space-y-5">
            <div className="size-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center text-2xl shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <FaCheck />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">Registration Confirmed!</h3>
              <p className="mt-2 text-sm text-zinc-400">
                You&apos;re in, <span className="text-white font-medium">{name}</span>. We sent your bootcamp pass to{" "}
                <span className="text-violet-300">{email}</span>.
              </p>
            </div>

            {/* Digital Event Pass */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-violet-950/70 to-indigo-950/70 border border-violet-400/30 text-left">
              <p className="text-xs font-mono text-violet-300">SYNAPSE BOOTCAMP • NOV 14–16, 2026</p>
              <p className="mt-1 text-base font-semibold text-white">{track}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Attendee: {name}</p>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="mt-2 px-6 py-2.5 rounded-xl border border-white/15 text-sm text-zinc-300 hover:bg-white/5 transition cursor-pointer"
            >
              Register Another Person
            </button>
          </div>
        )}

      </div>
    </section>
  );
}