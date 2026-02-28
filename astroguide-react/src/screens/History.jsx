import { useApp } from "../context/AppContext";

export default function History({ onNavigate }) {
    const { state } = useApp();

    return (
        <section className="screen active" id="screen-history">
            <div className="card">
                <h2>Past questions</h2>
                <p className="muted">
                    Browse all the questions you&apos;ve asked in this session.
                </p>
                <ul id="history-list" className="history-list">
                    {[...state.history].reverse().map((entry, i) => (
                        <li key={i}>
                            <div className="meta">
                                <span>{new Date(entry.time).toLocaleTimeString()}</span>
                                <span className={`pill ${entry.type}`}>
                                    {entry.type === "free" ? "Free" : "Paid"}
                                </span>
                            </div>
                            <div>
                                <strong>Q:</strong> {entry.question}
                            </div>
                            <div>
                                <strong>A:</strong> {entry.answer}
                            </div>
                        </li>
                    ))}
                </ul>
                <button
                    className="pill-button ghost full-width"
                    id="btn-history-back"
                    onClick={() => onNavigate("dashboard")}
                >
                    Back to Dashboard
                </button>
            </div>
        </section>
    );
}
