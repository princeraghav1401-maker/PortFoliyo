import { useState } from "react";
import MobileMenu from "./MobileMenu";

const links = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="navbar">
            <a href="#home" className="logo">
                <span>~</span>    Prince Raghav<span>~</span>
            </a>

            <nav className="navLinks">
                {links.map((link) => (
                    <a key={link} href={`#${link.toLowerCase()}`}>
                        {link}
                    </a>
                ))}
            </nav>

            <button className="menuBtn" onClick={() => setOpen(!open)}>
                {open ? "✕" : "☰"}
            </button>

            <MobileMenu open={open} setOpen={setOpen} links={links} />
        </header>
    );
}