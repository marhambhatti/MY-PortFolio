import { motion } from "framer-motion";
import { HiAcademicCap, HiCode, HiLightningBolt } from "react-icons/hi";
import SectionHeading from "./SectionHeading";
import { about, activities, certifications, personalInfo } from "../data/portfolio";

const highlights = [
  {
    icon: HiCode,
    title: "Full-Stack Development",
    desc: "MERN stack, REST APIs, JWT auth & production-ready backends",
  },
  {
    icon: HiLightningBolt,
    title: "Machine Learning",
    desc: "TensorFlow, PyTorch, Scikit-learn & Hugging Face Transformers",
  },
  {
    icon: HiAcademicCap,
    title: "Software Engineering",
    desc: "BSSE at UCP with formal methods, OOP & system design focus",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="About Me"
          title="Who I Am"
          subtitle="Software Engineering student passionate about building real-world systems"
        />

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-6 text-lg leading-relaxed text-slate-300">{about}</p>

            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-white/5 bg-navy-800/50 p-4"
                >
                  <item.icon className="mb-2 text-accent-light" size={22} />
                  <h3 className="mb-1 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 text-sm text-slate-400">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
                📍 {personalInfo.location}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5">
                🎓 BSSE @ UCP
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">Certifications</h3>
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start gap-3 rounded-lg border border-accent/20 bg-accent/5 p-4"
                >
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="font-medium text-white">{cert.title}</p>
                    <p className="text-sm text-slate-400">{cert.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/5 bg-navy-800/50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">Activities</h3>
              <ul className="space-y-3">
                {activities.map((activity) => (
                  <li key={activity} className="flex items-start gap-3 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    {activity}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
