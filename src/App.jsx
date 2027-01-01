import { useState } from "react";
import { translations } from "./translations";
import "./App.css";

function App() {
  const [lang, setLang] = useState("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Navbar */}
      <header className="w-full sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">
          <a href="#" className="text-2xl font-bold text-cyan-400 tracking-tight">
            Abdi.
          </a>

          <div className="flex items-center flex-wrap gap-6 text-sm font-medium text-slate-300">
            <a href="#story" className="hover:text-cyan-400 transition">
              {t.nav.story}
            </a>
            <a href="#achievements" className="hover:text-cyan-400 transition">
              {t.nav.achievements}
            </a>
            <a href="#skills" className="hover:text-cyan-400 transition">
              {t.nav.skills}
            </a>
            <a href="#projects" className="hover:text-cyan-400 transition">
              {t.nav.projects}
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition">
              {t.nav.contact}
            </a>

            {/* Trilingual Switcher */}
            <div className="flex items-center gap-1 ml-2 bg-slate-900 border border-slate-700 rounded-lg p-1 text-xs font-semibold">
              <button
                onClick={() => setLang("en")}
                className={px-2 py-1 rounded transition ${
                  lang === "en"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }}
              >
                EN
              </button>
              <button
                onClick={() => setLang("om")}
                className={px-2 py-1 rounded transition ${
                  lang === "om"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }}
              >
                OM
              </button>
              <button
                onClick={() => setLang("am")}
                className={px-2 py-1 rounded transition ${
                  lang === "am"
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }}
              >
                አማ
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero max-w-6xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div className="flex-1 text-center md:text-left">
          <p className="text-cyan-400 font-medium mb-2">{t.hero.greeting}</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.hero.name}</h1>
          <h2 className="text-xl md:text-2xl text-slate-300 font-semibold mb-6">
            {t.hero.role}
          </h2>
          <p className="text-slate-400 leading-relaxed max-w-xl mb-8 mx-auto md:mx-0">
            {t.hero.bio}
          </p>

          <div className="flex items-center justify-center md:justify-start gap-4 flex-wrap">
            <a
              href="#projects"
              className="px-6 py-3 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition"
            >
              {t.hero.exploreBtn}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:border-cyan-400 hover:text-cyan-400 transition"
            >
              {t.hero.contactBtn}
            </a>
          </div>
        </div>{/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src="/profile.jpg"
            alt="Abdi Abanaim AbaDura"
            className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-cyan-400 shadow-lg shadow-cyan-500/20"
          />
        </div>
      </section>
    </div>
  );
}

export default App;