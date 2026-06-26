import { motion } from "framer-motion";
import { FaJava } from "react-icons/fa";
import {
  SiJavascript,
  SiPython,
  SiMysql,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiFlask,
  SiFastapi,
  SiTailwindcss,
  SiGithub,
  SiPostman,
  SiFigma,
  SiJsonwebtokens,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiHuggingface,
  SiNumpy,
} from "react-icons/si";
import SectionHeading from "./SectionHeading";
import { skillCategories } from "../data/portfolio";

const iconMap = {
  SiJavascript,
  FaJava,
  SiPython,
  SiMysql,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiFlask,
  SiFastapi,
  SiTailwindcss,
  SiGithub,
  SiPostman,
  SiFigma,
  SiJsonwebtokens,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiHuggingface,
  SiNumpy,
};

function SkillBar({ name, level, icon, delay }) {
  const Icon = iconMap[icon] || SiJavascript;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className="group"
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon
            className="text-accent-light transition-transform group-hover:scale-110"
            size={18}
          />
          <span className="text-sm font-medium text-slate-200">{name}</span>
        </div>
        <span className="text-xs text-slate-500">{level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-navy-700">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-cyan"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Skills"
          title="Tech Stack"
          subtitle="Technologies I work with to build scalable, production-ready software"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
              className="rounded-2xl border border-white/5 bg-navy-800/50 p-6 card-glow transition-all duration-300"
            >
              <h3 className="mb-6 border-b border-white/5 pb-3 text-lg font-semibold text-white">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    delay={catIndex * 0.1 + i * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
