import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Mail, Phone, MapPin, Linkedin, Download, GraduationCap, Code2, Award, Briefcase, Globe, Languages, Github, Instagram } from "lucide-react";
import myPhoto from "./assets/my-photo.jpg";

// ====== Profile Data ======
const PROFILE = {
  name: "Bharathi B",
  role: "Full‑Stack & Android Developer",
  tagline:
    "Passionate about crafting modern, responsive web apps and intuitive Android experiences.",
  location: "Sirkali, Mayiladuthurai, India",
  email: "bharathibalachandhiran@gmail.com",
  phone: "+91 8148967496",
  linkedin: "https://linkedin.com/in/bharathib19",
  github: "https://github.com/bharathibalu19",
  instagram: "https://instagram.com/bharathi_b_19",
  availability: "Open to Internships & 2026 New‑Grad Roles",
};

const EDUCATION = {
  degree: "B.Tech – Information Technology",
  college: "E.G.S Pillay Engineering College, Nagapattinam",
  gpa: "7.6 GPA",
  graduation: "May 2026",
};

const SKILLS = {
  Programming: ["Python", "Java", "JavaScript", "C"],
  Web: ["HTML", "CSS", "Responsive Web Design", "Flask", "Django"],
  Mobile: ["Android", "Android Studio", "Google Maps API"],
  "AI & Data": ["NLP", "Machine Learning Basics", "Feature Engineering"],
  Tools: ["Git", "SQL"],
  "Soft Skills": ["Team Leadership", "Collaboration", "Problem‑Solving"],
  Languages: ["Tamil (Native)", "English (Intermediate)"]
};

const PROJECTS = [
  {
    title: "The Brownie Bar",
    period: "Jul 2025",
    type: "Full‑Stack Web App",
    bullets: [
      "Admin & customer portals for online brownie shop.",
      "Product management with secure Python backend.",
    ],
    stack: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Car Pooling Application",
    period: "Jan 2025",
    type: "Android App",
    bullets: [
      "Connected drivers & riders for cost‑sharing.",
      "Integrated Google Maps API for optimized routes.",
    ],
    stack: ["Java", "Android Studio", "Google Maps API"],
  },
  {
    title: "AI‑Based User Identification",
    period: "Mar 2023",
    type: "AI Project",
    bullets: [
      "NLP pipeline to detect suspicious behavior.",
      "Implemented ML models for anomaly detection.",
    ],
    stack: ["Python", "NLP", "scikit‑learn"],
  },
];

const INTERNSHIPS = [
  {
    org: "Microsoft – AI Concepts (Virtual)",
    period: "Apr–May 2025",
    bullets: [
      "Completed 4‑week internship on AI fundamentals.",
      "Built a working AI project with virtual collaboration.",
    ],
  },
];

const CERTS = [
  "Java Basics – HackerRank (May 2025)",
  "Responsive Web Design – freeCodeCamp (Jan 2025)",
  "Getting Started with AI – IBM SkillsBuild (Feb 2025)",
  "Mobile App Development – Datanetz (Oct 2024)",
  "Full Stack Development using Django – Datanetz (May 2024)",
  "Python Basic – HackerRank (Feb 2024)",
];

// ====== Utilities ======
const useDarkMode = () => {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    const root = window.document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);
  return { dark, setDark };
};

const Section = ({ id, title, icon: Icon, children }) => (
  <section id={id} className="scroll-mt-24 py-20 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
    <div className="max-w-6xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-white">
            <Icon className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        </div>
        {children}
      </motion.div>
    </div>
  </section>
);

const Badge = ({ children }) => (
  <span className="inline-block rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white px-3 py-1 text-xs md:text-sm shadow">
    {children}
  </span>
);

const Card = ({ children }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="rounded-2xl border p-6 shadow-lg bg-white/80 dark:bg-zinc-900/80 backdrop-blur hover:shadow-2xl"
  >
    {children}
  </motion.div>
);

// ====== Main Component ======
export default function Portfolio() {
  const { dark, setDark } = useDarkMode();
  const [open, setOpen] = useState(false);

  const nav = useMemo(
    () => [
      { id: "about", label: "About" },
      { id: "skills", label: "Skills" },
      { id: "projects", label: "Projects" },
      { id: "internships", label: "Internships" },
      { id: "certifications", label: "Certifications" },
      { id: "education", label: "Education" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-zinc-50 to-white dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900 text-zinc-900 dark:text-zinc-100">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b bg-white/70 dark:bg-zinc-950/70 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#home" className="font-bold tracking-tight text-xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
            {PROFILE.name}
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="hover:text-fuchsia-500">
                {n.label}
              </a>
            ))}
            <a href="#resume" className="rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white px-3 py-1 shadow hover:opacity-90">
              Resume
            </a>
            <button
              onClick={() => setDark(!dark)}
              className="rounded-full border px-3 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              aria-label="Toggle theme"
            >
              {dark ? "☀️" : "🌙"}
            </button>
          </nav>
          <button className="md:hidden" onClick={() => setOpen((v) => !v)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-pink-500 text-white py-28">
  <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 items-center gap-10">
    
    {/* LEFT: Text */}
    <div className="space-y-6 text-center md:text-left">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-3xl font-extrabold"
      >
        Hi, I'm {PROFILE.name}
      </motion.h1>
      <p className="text-lg md:text-xl opacity-90">{PROFILE.tagline}</p>
      <div className="flex flex-wrap gap-4 justify-center md:justify-start">
        <a href="#contact" className="rounded-full bg-white text-indigo-600 px-6 py-3 font-semibold shadow hover:scale-105 transition">
          Contact Me
        </a>
        <a href="#resume" className="rounded-full bg-indigo-700 px-6 py-3 font-semibold shadow hover:scale-105 transition">
          <Download className="w-4 h-4 inline mr-2" /> Download CV
        </a>
      </div>
    </div>

    {/* RIGHT: Your Photo */}
    <div className="flex justify-center">
      <img
        src={myPhoto}
        alt="Bharathi B"
        className="rounded-full shadow-2xl w-64 h-64 object-cover border-4 border-white"
      />
    </div>
  </div>
</section>

      {/* <section id="home" className="relative bg-gradient-to-r from-indigo-600 via-fuchsia-500 to-pink-500 text-white py-28">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-extrabold"
          >
            Hi, I'm {PROFILE.name}
          </motion.h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
            {PROFILE.tagline}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#contact" className="rounded-full bg-white text-indigo-600 px-6 py-3 font-semibold shadow hover:scale-105 transition">
              Contact Me
            </a>
            <a href="#resume" className="rounded-full bg-indigo-700 px-6 py-3 font-semibold shadow hover:scale-105 transition">
              <Download className="w-4 h-4 inline mr-2" /> Download CV
            </a>
          </div>
        </div>
      </section> */}

      <main>
        {/* About */}
        <Section id="about" title="About" icon={Globe}>
          <Card>
            <p className="leading-relaxed text-lg">
              I'm a developer passionate about building responsive, user‑friendly web apps and Android applications. I
              focus on clean UIs, secure backends, and smooth user experiences. Recently, I've worked on e‑commerce
              portals, Android ride‑sharing apps, and explored AI through a Microsoft internship.
            </p>
          </Card>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills" icon={Code2}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(SKILLS).map(([cat, items]) => (
              <Card key={cat}>
                <h3 className="font-semibold text-xl mb-3 bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent">
                  {cat}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects" icon={Briefcase}>
          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((p) => (
              <Card key={p.title}>
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <span className="text-xs opacity-60">{p.period} • {p.type}</span>
                <ul className="list-disc pl-5 mt-3 space-y-1">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Internships */}
        <Section id="internships" title="Internships" icon={Briefcase}>
          <div className="grid gap-6">
            {INTERNSHIPS.map((i) => (
              <Card key={i.org}>
                <h3 className="text-xl font-bold mb-2">{i.org}</h3>
                <span className="text-xs opacity-60">{i.period}</span>
                <ul className="list-disc pl-5 mt-3 space-y-1">
                  {i.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section id="certifications" title="Certifications" icon={Award}>
          <Card>
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-2 list-disc pl-5">
              {CERTS.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Card>
        </Section>

        {/* Education */}
        <Section id="education" title="Education" icon={GraduationCap}>
          <Card>
            <h3 className="text-xl font-bold">{EDUCATION.degree}</h3>
            <p className="opacity-80">{EDUCATION.college}</p>
            <p className="mt-2">{EDUCATION.gpa} • {EDUCATION.graduation}</p>
          </Card>
        </Section>

        {/* Resume */}
        <Section id="resume" title="Resume" icon={Download}>
          <Card>
            <p className="mb-4 opacity-90">Download my latest resume (PDF).</p>
            <a href="/Resume_Bharathi_B.pdf" target="_blank" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white px-6 py-3 shadow hover:scale-105 transition">
              <Download className="w-4 h-4" /> Resume_Bharathi_B.pdf
            </a>
          </Card>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact" icon={Mail}>
          <Card>
            <div className="flex flex-wrap gap-6 justify-center">
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-2 hover:text-fuchsia-500"><Mail /> {PROFILE.email}</a>
              <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-2 hover:text-fuchsia-500"><Phone /> {PROFILE.phone}</a>
              <a href={PROFILE.linkedin} target="_blank" className="flex items-center gap-2 hover:text-fuchsia-500"><Linkedin /> LinkedIn</a>
              <a href={PROFILE.github} target="_blank" className="flex items-center gap-2 hover:text-fuchsia-500"><Github /> GitHub</a>
              <a href={PROFILE.instagram} target="_blank" className="flex items-center gap-2 hover:text-fuchsia-500"><Instagram /> Instagram</a>
              <span className="flex items-center gap-2"><MapPin /> {PROFILE.location}</span>
            </div>
          </Card>
        </Section>
      </main>

      {/* Footer */}
      <footer className="py-10 bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white">
        <div className="max-w-6xl mx-auto px-4 text-center space-y-3">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built with ❤️ and React.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">Email</a>
            <a href={PROFILE.linkedin} target="_blank" className="hover:underline">LinkedIn</a>
            <a href={PROFILE.github} target="_blank" className="hover:underline">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
