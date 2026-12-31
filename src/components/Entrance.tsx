import { useEffect, useState } from "react";
import { profile } from "../data";

type Phase = "closed" | "opening" | "open";
const KEY = "entrance-seen";

function skipEntrance() {
  try {
    if (sessionStorage.getItem(KEY) === "1") return true;      // already opened in this visit
  } catch { /* storage can be blocked; show the doors */ }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Two doors swing open to reveal the portfolio. Skipped for reduced-motion visitors and repeat visits. */
export default function Entrance() {
  const [phase, setPhase] = useState<Phase>(() => (skipEntrance() ? "open" : "closed"));

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";      // no scrolling behind closed doors
    document.documentElement.classList.toggle("door-open", phase !== "closed");
    return () => { document.body.style.overflow = ""; };
  }, [phase]);

  const openDoors = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    try { sessionStorage.setItem(KEY, "1"); } catch { /* ignore */ }
    window.setTimeout(() => setPhase("open"), 2100);
  };

  if (phase === "open") return null;
  return (
    <div className={`entrance ${phase}`} role="dialog" aria-label="Welcome">
      <div className="entrance-glow" />
      <div className="door left"><span className="handle" /></div>
      <div className="door right"><span className="handle" /></div>
      <div className="welcome">
        <p className="welcome-eyebrow">Welcome to the portfolio of</p>
        <h1>{profile.name}</h1>
        <p className="welcome-role">{profile.headline}</p>
        <button className="btn-main welcome-btn" onClick={openDoors} autoFocus>Open the door</button>
      </div>
    </div>
  );
}
