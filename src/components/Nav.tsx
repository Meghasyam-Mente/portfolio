type Props = { theme: "light" | "dark"; toggle: () => void; showInterests: boolean };

export default function Nav({ theme, toggle, showInterests }: Props) {
  const links = [
    { id: "about", label: "Why data & AI" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    ...(showInterests ? [{ id: "interests", label: "Interests" }] : []),
    { id: "contact", label: "Contact" },
  ];
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <a className="brand" href="#top">Meghasyam Mente</a>
        <nav aria-label="Main">
          {links.map(l => <a key={l.id} href={`#${l.id}`}>{l.label}</a>)}
        </nav>
        <button className="theme-btn" onClick={toggle} aria-label="Toggle light and dark theme">
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </div>
    </header>
  );
}
