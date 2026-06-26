import { motion } from "framer-motion";
import { HiArrowDown, HiDownload, HiMail } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

export default function Hero() {
  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black pt-24 pb-10">
      {/* 🚀 Animated Background Glowing Orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[10%] top-[20%] h-[30rem] w-[30rem] rounded-full bg-blue-600/20 blur-[120px]"
      />

      <motion.div
        animate={{ scale: [1, 1.5, 1], x: [0, -60, 0], y: [0, 50, 0] }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="pointer-events-none absolute bottom-[10%] right-[10%] h-[25rem] w-[25rem] rounded-full bg-purple-600/20 blur-[120px]"
      />

      {/* High-Tech Grid Pattern */}
      <div className="tech-grid pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 text-center">
        {/* 🚀 Profile Picture with Glowing Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="relative h-32 w-32 md:h-40 md:w-40 rounded-full p-1 bg-gradient-to-tr from-cyan to-purple-600 shadow-[0_0_30px_rgba(6,182,212,0.4)]">
            <img
              src="/profile.jpeg"
              alt="Profile"
              className="h-full w-full rounded-full object-cover border-4 border-black"
            />
            {/* Inner glow effect */}
            <div className="absolute inset-0 rounded-full border border-white/20"></div>
          </div>
        </motion.div>

        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="glass-panel flex items-center gap-3 rounded-full px-5 py-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan"></span>
            </span>
            Available For Hire
          </div>
        </motion.div>

        {/* Massive Animated Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mb-6 text-5xl font-extrabold tracking-tighter text-white sm:text-7xl lg:text-8xl"
        >
          Hi, I&apos;m{" "}
          <span className="animate-gradient-text">
            {personalInfo.name.split(" ")[1]}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mb-6 text-2xl font-semibold text-slate-200 sm:text-3xl"
        >
          {personalInfo.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mx-auto mb-10 max-w-2xl text-lg text-slate-400 leading-relaxed"
        >
          {personalInfo.location} · Engineering high-performance software,
          scalable backend architectures, and intelligent ML integrations.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="mb-12 flex flex-wrap items-center justify-center gap-6"
        >
          <button
            onClick={() => scrollTo("#projects")}
            className="group relative overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
          >
            <span className="relative z-10">Explore My Work</span>
            <div className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-black/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="Muhammad-Arham-Resume.pdf"
            className="glass-panel flex items-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95"
          >
            <HiDownload size={20} className="text-cyan" />
            Download Resume
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-8"
        >
          {[
            { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
            {
              icon: FaLinkedin,
              href: personalInfo.linkedin,
              label: "LinkedIn",
            },
            {
              icon: HiMail,
              href: `mailto:${personalInfo.email}`,
              label: "Email",
            },
          ].map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition-all hover:border-cyan/50 hover:bg-cyan/10 hover:text-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              aria-label={social.label}
            >
              <social.icon
                size={24}
                className="transition-transform group-hover:scale-110"
              />
            </a>
          ))}
        </motion.div>

        {/* Scroll Down */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex justify-center"
        >
          <button
            onClick={() => scrollTo("#about")}
            className="animate-bounce text-slate-500 transition-colors hover:text-white"
          >
            <HiArrowDown size={28} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
