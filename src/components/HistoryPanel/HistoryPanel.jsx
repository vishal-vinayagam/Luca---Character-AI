import "./HistoryPanel.css";

export default function HistoryPanel({ open, onClose }) {
  return (
    <div className={`history ${open ? "open" : ""}`}>
      <div className="history-header">
        <span>History</span>
        <button onClick={onClose}>✕</button>
      </div>

      <div className="history-body">
        <p>Chat 1</p>
      </div>
    </div>
  );
}
