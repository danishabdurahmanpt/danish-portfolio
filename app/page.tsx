
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail, Menu, X } from "lucide-react";


const skills = [
  { name: "Flutter", logo: "flutter" },
  { name: "Dart", logo: "dart" },
  { name: "React", logo: "react" },
  { name: "Next.js", logo: "nextjs" },
  { name: "Tailwind CSS", logo: "tailwindcss" },
  { name: "Python", logo: "python" },
  { name: "Firebase", logo: "firebase" },
  { name: "Git & GitHub", logo: "git" },
  { name: "VS Code", logo: "vscode" },
  { name: "Figma", logo: "figma" },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);
  const smoothScroll = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

  return (
    <main className="min-h-screen overflow-hidden bg-[#F3F0E8] text-[#171717]">

      {/* PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171717] text-[#F3F0E8]"
          >
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-black tracking-tighter md:text-8xl"
              >
                DANISH<span className="text-orange-600">.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-5 text-xs uppercase tracking-[0.4em] text-gray-400"
              >
                Creative mind. Digital world.
              </motion.p>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.2 }}
                className="mt-8 h-1 bg-orange-600"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

     
{/* NAVIGATION */}
<nav className="relative z-50 flex items-center justify-between px-6 py-7 md:px-16">
  <a href="#top" className="text-xl font-black tracking-tighter">
    DANISH<span className="text-orange-600">.</span>
  </a>

  {/* DESKTOP NAVIGATION */}
  <div className="hidden gap-10 text-sm md:flex">
    {["About", "Skills", "Work", "Contact"].map((item) => (
      <a
        key={item}
        href={`#${item.toLowerCase()}`}
        onClick={(e) => {
          e.preventDefault();
          smoothScroll(item.toLowerCase());
        }}
        className="transition hover:text-orange-600"
      >
        {item}
      </a>
    ))}
  </div>

  {/* DESKTOP CONTACT BUTTON */}
  <a
    href="#contact"
    onClick={(e) => {
      e.preventDefault();
      smoothScroll("contact");
    }}
    className="hidden rounded-full border border-black px-5 py-2 text-sm transition hover:bg-black hover:text-white md:block"
  >
    Let's talk ↗
  </a>

  {/* MOBILE MENU BUTTON */}
  <button
    onClick={() => setMenuOpen(!menuOpen)}
    className="rounded-full border border-black/10 p-3 md:hidden"
    aria-label={menuOpen ? "Close menu" : "Open menu"}
  >
    {menuOpen ? <X size={20} /> : <Menu size={20} />}
  </button>

  {/* MOBILE MENU */}
  <AnimatePresence>
    {menuOpen && (
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.25 }}
        className="absolute left-0 top-full w-full border-b border-black/10 bg-[#F3F0E8] px-6 py-6 shadow-lg md:hidden"
      >
        {["About", "Skills", "Work", "Contact"].map((item, index) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.07 }}
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen(false);
              smoothScroll(item.toLowerCase());
            }}
            className="block border-b border-black/10 py-4 text-2xl font-bold transition hover:text-orange-600"
          >
            {item}
          </motion.a>
        ))}
      </motion.div>
    )}
  </AnimatePresence>
</nav>


      
{/* HERO */}
<section
  id="top"
  className="relative flex min-h-[85vh] flex-col justify-center px-6 py-20 md:px-16"
>
  {/* STATUS */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    className="mb-10 flex w-fit items-center gap-3 rounded-full border border-black/10 bg-[#E9E4D9] px-5 py-3"
  >
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-60" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-600" />
    </span>

    <span className="text-[10px] uppercase tracking-[0.25em] text-gray-600">
      Exploring & Building
    </span>
  </motion.div>

  {/* INTRO */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.1 }}
    className="mb-6 text-xs uppercase tracking-[0.35em] text-gray-500"
  >
    A little corner of the internet
  </motion.p>

  {/* MAIN TITLE */}
  <motion.h1
    initial={{ opacity: 0, y: 60 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, delay: 0.2 }}
    className="text-[16vw] font-black leading-[0.85] tracking-[-0.09em] md:text-[12vw]"
  >
    HELLO,
    <br />
    I'M <span className="text-orange-600">DANISH.</span>
  </motion.h1>

  {/* BOTTOM CONTENT */}
  <div className="mt-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="max-w-md text-lg leading-8 text-gray-600 md:text-xl"
    >
      Exploring technology, experimenting with ideas
      and creating digital experiences along the way.
    </motion.p>

    <motion.a
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.8 }}
      whileHover={{ scale: 1.1, rotate: -45 }}
      whileTap={{ scale: 0.9 }}
      href="#about"
      className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white transition-colors hover:bg-orange-600"
    >
      <ArrowDown size={24} />
    </motion.a>
  </div>

  {/* DECORATIVE ELEMENT */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
    className="absolute right-[12%] top-[18%] hidden text-8xl font-black text-orange-600/20 md:block"
  >
    ✳
  </motion.div>

  <div className="pointer-events-none absolute bottom-10 right-16 hidden text-xs uppercase tracking-[0.3em] text-gray-400 md:block">
    SCROLL TO EXPLORE ↓
  </div>

</section>


      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-black/15 py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex w-max gap-12 whitespace-nowrap text-3xl font-black uppercase tracking-tight md:text-5xl"
        >
          <span>Curiosity ✳ Creativity ✳ Technology ✳ Ideas ✳</span>
          <span>Curiosity ✳ Creativity ✳ Technology ✳ Ideas ✳</span>
        </motion.div>
      </div>

     
{/* ABOUT */}
<section id="about" className="scroll-mt-5 px-6 py-28 md:px-16">

  <div className="mb-14 flex items-center justify-between">
    <p className="text-xs uppercase tracking-[0.3em] text-orange-600">
      01 — A little about me
    </p>

    <span className="hidden text-xs uppercase tracking-widest text-gray-400 md:block">
      The person behind the screen
    </span>
  </div>

  <div className="grid gap-12 md:grid-cols-2 md:gap-20">

    {/* LEFT SIDE */}
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
    >
      <h2 className="text-5xl font-black leading-[1.05] tracking-tighter md:text-7xl">
        NOT HERE
        <br />
        TO FIT IN.
        <br />
        HERE TO
        <br />
        <span className="text-orange-600">CREATE.</span>
      </h2>

      <div className="mt-10 flex items-center gap-3">
        <span className="h-px w-12 bg-orange-600" />
        <span className="text-xs uppercase tracking-[0.25em] text-gray-500">
          Curiosity drives everything
        </span>
      </div>
    </motion.div>

    {/* RIGHT SIDE */}
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="flex flex-col justify-between"
    >
      <div>
        <p className="text-2xl font-semibold leading-relaxed tracking-tight md:text-3xl">
          Hey, I'm Danish.
          <span className="text-orange-600"> A tech enthusiast</span>
          {" "}who loves exploring ideas and turning them into digital experiences.
        </p>

        <p className="mt-7 max-w-lg text-base leading-8 text-gray-500">
          I'm interested in app development, modern web technologies
          and creative problem-solving. I enjoy experimenting with
          new tools, learning by building and bringing ideas to life.
        </p>
      </div>

      {/* INFO CARD */}
      <div className="mt-12 rounded-2xl border border-black/10 bg-[#E9E4D9] p-6">

        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-gray-500">
            A little more
          </span>

          <span className="h-2 w-2 rounded-full bg-orange-600" />
        </div>

        <div className="mt-7 grid grid-cols-2 gap-6">

          <div>
            <p className="text-xs text-gray-500">Location</p>
            <p className="mt-2 font-semibold">Kerala, India</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Focus</p>
            <p className="mt-2 font-semibold">Development</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Currently</p>
            <p className="mt-2 font-semibold">Learning & Building</p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Mindset</p>
            <p className="mt-2 font-semibold">Always Curious</p>
          </div>

        </div>
      </div>
    </motion.div>

  </div>
</section>



      
      
      
      


{/* SKILLS */}
<section id="skills" className="scroll-mt-5 px-6 py-24 md:px-16">

  <div className="mb-12">
    <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-600">
      02 — What I explore
    </p>

    <h2 className="text-5xl font-black tracking-tighter md:text-7xl">
      MY TOOLKIT<span className="text-orange-600">.</span>
    </h2>
  </div>

  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">

    {skills.map((skill, index) => (
      <motion.div
        key={skill.name}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.05 }}
        whileHover={{
          rotateX: 8,
          rotateY: -8,
          y: -8,
          scale: 1.04,
        }}
        style={{ transformStyle: "preserve-3d" }}
        className="group flex min-h-[145px] cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-black/10 bg-[#E9E4D9] p-5 text-center shadow-sm transition-all duration-300 hover:border-orange-600/50 hover:bg-[#DED6C7] hover:shadow-xl"
      >
        <motion.img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.logo}/${skill.logo}-original.svg`}
          alt={`${skill.name} logo`}
          className="h-10 w-10 object-contain"
          whileHover={{ scale: 1.2, rotate: 5 }}
          transition={{ duration: 0.3 }}
        />

        <span className="text-sm font-semibold tracking-tight transition-colors duration-300 group-hover:text-orange-600 md:text-base">
          {skill.name}
        </span>
      </motion.div>
    ))}

  </div>
</section>








      {/* WORK */}
      <section
        id="work"
        className="scroll-mt-5 px-6 py-32 md:px-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-8 text-xs uppercase tracking-[0.3em] text-orange-600">
              03 — Selected work
            </p>

            <h2 className="text-6xl font-black tracking-tighter md:text-8xl">
              THE
              <br />
              WORK<span className="text-orange-600">.</span>
            </h2>
          </div>

          <p className="max-w-xs text-gray-500">
            A space for future experiments, ideas and things worth sharing.
            Something is cooking.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 flex min-h-52 items-center justify-center border border-dashed border-black/25"
        >
          <p className="text-sm uppercase tracking-[0.25em] text-gray-400">
            New work coming soon ✳
          </p>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="scroll-mt-5 px-6 py-32 md:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-10 text-xs uppercase tracking-[0.3em] text-orange-600">
            04 — Get in touch
          </p>

          <h2 className="text-6xl font-black leading-[0.95] tracking-tighter md:text-9xl">
            LET'S
            <br />
            MAKE
            <br />
            <span className="text-orange-600">SOMETHING.</span>
          </h2>

          <div className="mt-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <p className="max-w-sm text-lg leading-8 text-gray-600">
              Have an interesting idea or just want to say hello?
              My inbox is open.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=danishabdurahmanpt@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-4 rounded-full bg-black px-8 py-5 text-white transition hover:bg-orange-600"
            >
              Drop me a message <Mail size={20} />
            </a>
          </div>
        </motion.div>

        {/* SOCIAL BUTTONS */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2">

          <motion.a
            href="https://www.linkedin.com/in/danish-abdurahman-8665a1356/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -7 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm transition-all duration-300 hover:border-blue-500/40 hover:shadow-xl"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0A66C2] text-2xl font-black text-white">
                in
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Professional profile
                </p>
                <h3 className="mt-1 text-xl font-bold">LinkedIn</h3>
                <p className="text-sm text-gray-500">Let's connect</p>
              </div>
            </div>

            <ArrowUpRight
              size={24}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>

          <motion.a
            href="https://www.instagram.com/danishe.y/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -7 }}
            whileTap={{ scale: 0.97 }}
            className="group flex items-center justify-between rounded-2xl border border-black/10 bg-white/60 p-6 shadow-sm transition-all duration-300 hover:border-pink-500/40 hover:shadow-xl"
          >
            <div className="flex items-center gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-3xl text-white">
                ◎
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Personal profile
                </p>
                <h3 className="mt-1 text-xl font-bold">Instagram</h3>
                <p className="text-sm text-gray-500">Follow my journey</p>
              </div>
            </div>

            <ArrowUpRight
              size={24}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="flex flex-col justify-between gap-5 border-t border-black/15 px-6 py-8 text-sm text-gray-500 md:flex-row md:px-16">
        <p>© 2026 Danish Abdurahman</p>

      <a
  href="#top"
  onClick={(e) => {
    e.preventDefault();
    smoothScroll("top");
  }}
  className="transition hover:text-orange-600"
>
  Back to top ↑
</a>

        <p>Made with curiosity.</p>
      </footer>
    </main>
  );
}
