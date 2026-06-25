import { useState } from "react";
import { motion } from "framer-motion";
import { HiMail, HiLocationMarker, HiPaperAirplane } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { personalInfo } from "../data/portfolio";

const contactLinks = [
  {
    icon: HiMail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "muhammad-arham-b342062a0",
    href: personalInfo.linkedin,
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "marhambhatti",
    href: personalInfo.github,
  },
  {
    icon: HiLocationMarker,
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Contact"
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {contactLinks.map((link) => (
              <div
                key={link.label}
                className="flex items-center gap-4 rounded-xl border border-white/5 bg-navy-800/50 p-4 transition-all hover:border-accent/20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15">
                  <link.icon className="text-accent-light" size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">{link.label}</p>
                  {link.href ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("mailto") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-200 transition-colors hover:text-white"
                    >
                      {link.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-slate-200">{link.value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/5 bg-navy-800/50 p-6 sm:p-8"
          >
            <div className="mb-4">
              <label htmlFor="name" className="mb-1.5 block text-sm text-slate-400">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-navy-900/80 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-accent/50"
                placeholder="Your name"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="mb-1.5 block text-sm text-slate-400">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-navy-900/80 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-accent/50"
                placeholder="you@example.com"
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="mb-1.5 block text-sm text-slate-400">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full resize-none rounded-lg border border-white/10 bg-navy-900/80 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-accent/50"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
            >
              <HiPaperAirplane size={18} />
              {submitted ? "Opening email client..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
