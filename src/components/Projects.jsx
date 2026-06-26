import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiStar } from "react-icons/hi";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";
function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      /* 🚀 FIX 1: h-full ensure karta hai ke har card container ke barabar stretch ho */
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-8 transition-all hover:border-cyan/50 hover:bg-white/[0.04]"
    >
      {project.featured && (
        <div className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-cyan/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan">
          <HiStar size={10} />
          Featured
        </div>
      )}

      {/* 🚀 FIX 2: flex-1 content area ko expand karta hai */}
      <div className="flex flex-1 flex-col">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
          {project.year}
        </p>
        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 mb-6 text-sm">{project.subtitle}</p>
        
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-bold uppercase text-slate-400">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* 🚀 FIX 3: mt-auto button ko har haal mein card ke bottom par push kar dega */}
      <div className="mt-auto">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <FaGithub size={18} />
          View on GitHub
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          subtitle="End-to-end systems spanning AI platforms, ERP backends, and desktop applications"
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
