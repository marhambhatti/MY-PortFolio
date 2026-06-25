import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";
import { HiMail } from "react-icons/hi";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-navy-900/50 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="flex items-center gap-1 text-sm text-slate-400">
          © {year} {personalInfo.name}. Built with
          <FaHeart className="text-red-400" size={12} />
          using React &amp; Tailwind
        </p>

        <div className="flex items-center gap-5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-slate-400 transition-colors hover:text-white"
            aria-label="Email"
          >
            <HiMail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
