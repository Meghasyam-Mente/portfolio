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

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  useEffect(() => { document.documentElement.setAttribute("data-bs-theme", theme); }, [theme]);
  return { theme, toggle: () => setTheme(t => (t === "light" ? "dark" : "light")) };
}

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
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
