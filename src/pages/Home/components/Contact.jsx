import React from "react";
import { FaGithub, FaXTwitter, FaLinkedin, FaDiscord } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 bg-[#09090B] text-zinc-400">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Brand */}
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            SYNAPSE <span className="text-violet-400">BOOTCAMP</span>
          </h3>
          <p className="mt-3 text-sm leading-relaxed">
            Three days of hands-on engineering workshops. Nov 14–16, 2026.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
            Sections
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href="#tracks" className="hover:text-white transition">
                Tracks
              </a>
            </li>
            <li>
              <a href="#coaches" className="hover:text-white transition">
                Coaches
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
            Contact
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href="mailto:hello@synapsebootcamp.dev"
                className="hover:text-violet-300 transition"
              >
                hello@molengeek.dev
              </a>
            </li>
            <li>+212 616678511</li>
            <li>Online &amp; Tanger, CA</li>
          </ul>
        </div>

        {/* Column 4: Social Links */}
        <div>
          <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
            Follow Us
          </h4>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="size-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:border-violet-400 hover:text-violet-300 transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="size-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:border-violet-400 hover:text-violet-300 transition"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="size-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:border-violet-400 hover:text-violet-300 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://discord.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Discord"
              className="size-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white hover:border-violet-400 hover:text-violet-300 transition"
            >
              <FaDiscord />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 py-6 text-center text-xs text-zinc-500">
        © 2026 Synapse Bootcamp. All rights reserved.
      </div>
    </footer>
  );
}