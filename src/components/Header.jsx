
import { ArrowRight, BrainCircuit, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-container">
        <a href="#" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <BrainCircuit size={23} />
          </span>
          <span>BuildBrief</span>
        </a>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#generator" onClick={closeMenu}>Generator</a>

          <a
            href="#generator"
            className="nav-cta"
            onClick={closeMenu}
          >
            Build your idea <ArrowRight size={16} />
          </a>
        </nav>
      </div>
    </header>
  );
}
