export default function Button({ children, href = "#", variant = "primary" }) {
    return (
        <a href={href} className={`btn ${variant}`}>
            {children}
        </a>
    );
}