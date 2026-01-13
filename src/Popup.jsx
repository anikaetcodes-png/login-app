import './App.css'

function Popup({ message, type, onClose }) {
    if (!message) return null

    return (
        <div className="popup-overlay">
            <div className={`popup-content ${type}`}>
                <div className="popup-icon">
                    {type === 'success' ? '✓' : '!'}
                </div>
                <div className="popup-message">{message}</div>
                <button className="popup-close" onClick={onClose}>Close</button>
            </div>
        </div>
    )
}

export default Popup
