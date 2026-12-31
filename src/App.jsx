import React from "react";
import {
  Github,
  Facebook,
  Youtube,
  Mail,
  Phone,
  Send,
  Lightbulb,
  Award,
  BookOpen,
  HeartHandshake,
} from "lucide-react";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js / Express",
  "MySQL",
  "Full-Stack Development",
  "Counselling",
  "Advising",
  "Leadership",
  "Communication",
  "Community Engagement",
  "Problem Solving",
];

const achievements = [
  {
    title: "4th Place — Jimma University Open Payments Hackathon",
    date: "Dec 2026",
    description:
      "Competed with team CampusPay & Community, building a trilingual (Afaan Oromoo, Amharic, and English) Interledger payment platform focused on financial inclusion.",
  },
  {
    title: "Open Payments & Interledger Protocol (ILP) Bootcamp Certificate",
    date: "Nov 28 – Dec 2, 2026",
    description:
      "Completed an intensive four-day experiential training bootcamp hosted by JUSCDC and supported by the Interledger Foundation, focusing on open financial architecture, wallet addressing, GNAP user consent, and interoperable digital payment design.",
  },
  {
    title: "Cursor Hackathon Jimma Certificate",
    date: "Nov 21–22, 2026",
    description:
      "Participated in the two-day hackathon held at Jimma University.",
  },
];

const projects = [
  {
    name: "CampusPay & UniPay Ethiopia",
    description:
      "Built and deployed trilingual, voice-guided Open Payments web prototypes designed for low-bandwidth access.",
    tech: "Open Payments • Interledger • Web",
  },
  {
    name: "AMANAH",
    description:
      "A Sharia-compliant digital solution promoting ethical, transparent and responsible financial services and community charity.",
    tech: "Node.js • Express • HTML/CSS/JS",
  },
  {
    name: "Student Registration System",
    description:
      "A full-stack web application designed to simplify student registration and academic information management.",
    tech: "MySQL • Node.js • Express • JS",
  },
  {
    name: "Azee Shop Store",
    description:
      "A trilingual e-commerce web platform deployed on Render and GitHub.",
    tech: "Web Development • Render",
  },
  {
    name: "Future Coders (21-Day C++ Challenge)",
    description:
      "Created and lead a Telegram channel sharing daily C++ lessons and exercises to help fellow students learn programming.",
    tech: "C++ • Teaching • Community",
  },
  {
    name: "Smart Restroom",
    description:
      "An innovative solution focused on improving restroom cleanliness, accessibility and management.",
    tech: "Web Development",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800 px-8 md:px-16 py-5 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold text-white">
          Abdi<span className="text-cyan-400">.</span>
        </a>
        <nav className="flex flex-wrap items-center gap-5 text-sm text-slate-300">
          <a href="#story" className="hover:text-cyan-400 transition">
            My Story
          </a>
          <a href="#achievements" className="hover:text-cyan-400 transition">
            Achievements
          </a>
          <a href="#skills" className="hover:text-cyan-400 transition">
            Skills
          </a>
          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-8 md:px-16 max-w-5xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12"><div className="flex-1 text-center md:text-left">
          <p className="text-cyan-400 text-sm tracking-widest uppercase mb-3">
            Hello, I'm
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Abdi Abanaim AbaDura
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-slate-300 mb-6">
            Second-Year Information Science Student | Jimma University
          </h2>
          <p className="text-slate-400 max-w-2xl leading-7 mb-8 mx-auto md:mx-0">
            I am passionate about full-stack software development, data,
            counselling, and building accessible trilingual (Afaan Oromoo,
            Amharic, and English) digital solutions that solve real-world
            problems.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition"
            >
              Explore My Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-slate-700 text-white hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="shrink-0">
          <img
            src="/profile.png"
            alt="Abdi Abanaim AbaDura"
            className="w-48 h-48 md:w-64 md:h-64 rounded-full object-cover object-top border-4 border-cyan-400/70 shadow-lg shadow-cyan-400/10"
          />
        </div>
      </section>

      {/* My Story Section */}
      <section id="story" className="py-20 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          My Background &amp; Educational Journey
        </h2>
        <div className="space-y-4 text-slate-300 leading-8 max-w-3xl">
          <p>
            I come from a financially disadvantaged family, and from early
            childhood, my life has included challenges that tested my strength
            and determination. Before I reached two years of age, my parents
            separated, and I went with my mother to grow up among her relatives,
            where financial hardship and difficult circumstances were part of
            everyday life. Those experiences taught me early on the value of
            perseverance and the power of education.
          </p>
          <p>
            Despite these difficulties, I remained committed to learning. I
            completed Grade 8 with excellent results, earning an opportunity to
            attend a special boarding school. When my family’s financial
            situation made it impossible to accept that spot, I continued my
            studies at Molee Secondary School and stayed focused on my goals.
          </p>
          <p>
            After completing Grade 12, the required university entrance score
            was 300, and I scored 296. Rather than giving up over a small
            margin, I enrolled in remedial study and kept pushing forward. That
            persistence brought me to Jimma University, where I am now a
            second-year Information Science student.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl">
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <BookOpen className="text-cyan-400 w-6 h-6 shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white">Additional Training</h3>
              <p className="text-sm text-slate-300 mt-1 leading-6">
                Studying Full-Stack Web Development at Radius Training Center,and Full-Stack Web Development &amp; AI at Oumer Community.
              </p>
            </div>
          </div>
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
            <HeartHandshake className="text-cyan-400 w-6 h-6 shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-white">
                Event Coordinator — JIT Charity Club
              </h3>
              <p className="text-sm text-slate-300 mt-1 leading-6">
                Serving in student leadership to coordinate charitable
                initiatives on campus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements & Certifications Section */}
      <section
        id="achievements"
        className="py-20 px-8 md:px-16 max-w-5xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-cyan-400 mb-8">
          Certifications &amp; Hackathon Recognition
        </h2>
        <div className="space-y-5">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/50 transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <div className="flex items-center gap-3">
                  <Award className="text-cyan-400 w-6 h-6 shrink-0" />
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs font-medium text-cyan-400">
                  {item.date}
                </span>
              </div>
              <p className="text-slate-300 text-sm leading-7">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-8">My Skills</h2>
        <div className="flex flex-wrap gap-3">
          {skills.map((skill, index) => (
            <span
              key={index}
              className="px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-slate-200 text-sm hover:border-cyan-400/60 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-400/50 transition flex flex-col justify-between gap-4"
            >
              <div>
                <Lightbulb className="text-cyan-400 w-7 h-7 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.name}
                </h3>
                <p className="text-slate-300 leading-7 text-sm">
                  {project.description}
                </p>
              </div>
              <p className="text-cyan-400 text-sm font-medium">
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-8 md:px-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-cyan-400 mb-4">
          Let's Connect
        </h2><p className="text-slate-300 mb-8 max-w-2xl leading-7">
          My long-term goal is to become a self-reliant software engineer who
          supports my family and contributes to Ethiopia’s tech ecosystem. I
          appreciate any mentorship, opportunity, or encouragement.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="tel:0996282162"
            aria-label="Phone"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Phone className="w-5 h-5" />
          </a>
          <a
            href="mailto:abdi57502126@gmail.com"
            aria-label="Email"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href="https://github.com/mrhope222"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://t.me/MrHope8"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Send className="w-5 h-5" />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61550992381757"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Facebook className="w-5 h-5" />
          </a>
          <a
            href="https://www.youtube.com/@Abdi-o9y3t"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="p-3 rounded-full bg-slate-900 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            <Youtube className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-8 text-center text-sm text-slate-400">
        <p>© 2027 Abdi Abanaim AbaDura. All Rights Reserved.</p>
        <p className="mt-1">Built for a better tomorrow.</p>
      </footer>
    </div>
  );
}

export default App;