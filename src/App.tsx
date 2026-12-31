import { useEffect, useState } from "react";
import { hobbies } from "./data";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Interests from "./components/Interests";
import Contact from "./components/Contact";
import Entrance from "./components/Entrance";

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  useEffect(() => { document.documentElement.setAttribute("data-bs-theme", theme); }, [theme]);
  return { theme, toggle: () => setTheme(t => (t === "light" ? "dark" : "light")) };
}

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const items = document.querySelectorAll(".section .container, .strip, .hero .stats");
    items.forEach(el => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();
  return (
    <>
      <Entrance />
      <Nav theme={theme} toggle={toggle} showInterests={hobbies.length > 0} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Interests />
        <Contact />
      </main>
      <footer className="footer">Built with React, TypeScript, and Bootstrap.</footer>
    </>
  );
}
