export default function Modal({ open, onClose, children }) {
    if (!open) return null;

    return (
        <div className="modalOverlay" onClick={onClose}>
            <div className="modalBox" onClick={(e) => e.stopPropagation()}>
                <button className="modalClose" onClick={onClose}>×</button>
                {children}
            </div>
        </div>
    );
}