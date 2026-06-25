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
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-navy-800/50 transition-all duration-300 card-glow hover:border-accent/30 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      {project.featured && (
        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-accent/20 px-3 py-1 text-xs font-medium text-accent-light">
          <HiStar size={12} />
          Featured
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wider text-cyan">
              {project.year}
            </p>
            <h3 className="text-xl font-bold text-white sm:text-2xl">{project.title}</h3>
            <p className="mt-1 text-sm text-slate-400">{project.subtitle}</p>
          </div>
        </div>

        <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <ul className="mb-6 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-xs text-slate-400">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mb-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-white/5 bg-navy-700/50 px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
          >
            <FaGithub size={16} />
            View on GitHub
          </a>
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition-all group-hover:bg-accent/10" />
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
