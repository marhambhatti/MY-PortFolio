import { motion } from "framer-motion";
import { HiAcademicCap, HiBookOpen } from "react-icons/hi";
import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section id="education" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-navy-800/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Education"
          title="Academic Background"
          subtitle="Building a strong foundation in software engineering and machine learning"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl"
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-navy-800/50 p-8 card-glow">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent/20">
                <HiAcademicCap className="text-accent-light" size={32} />
              </div>

              <div className="flex-1">
                <div className="mb-1 flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-bold text-white">{education.institution}</h3>
                  <span className="rounded-full bg-accent/20 px-3 py-0.5 text-xs font-semibold text-accent-light">
                    CGPA: {education.cgpa}
                  </span>
                </div>
                <p className="mb-1 text-lg font-medium text-slate-200">{education.degree}</p>
                <p className="mb-6 text-sm text-slate-400">{education.period}</p>

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <HiBookOpen className="text-cyan" size={18} />
                    <h4 className="font-semibold text-white">Relevant Coursework</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-lg border border-white/5 bg-navy-700/50 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
