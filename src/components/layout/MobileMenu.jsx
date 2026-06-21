export default function MobileMenu({ open, setOpen, links }) {
    return (
        <div className={`mobileMenu ${open ? "show" : ""}`}>
            {links.map((link) => (
                <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setOpen(false)}
                >
                    {link}
                </a>
            ))}
        </div>
    );
}