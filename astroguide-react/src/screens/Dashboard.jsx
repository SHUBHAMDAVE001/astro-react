import { useApp } from "../context/AppContext";

export default function Dashboard({ onNavigate }) {
    const { state } = useApp();

    return (
        <section className="screen active" id="screen-dashboard">
            <div className="card">
                <h2>Main dashboard</h2>
                <p className="muted">
                    Ask a new question, revisit past insights, or manage your session.
                </p>
                <div className="stats-row">
                    <div className="stat">
                        <span className="stat-label">Free questions left</span>
                        <span className="stat-value" id="stat-free-remaining">
                            {state.freeRemaining}
                        </span>
                    </div>
                    <div className="stat">
                        <span className="stat-label">Paid questions</span>
                        <span className="stat-value" id="stat-paid-count">
                            {state.paidCount}
                        </span>
                    </div>
                </div>
                <div className="button-grid">
                    <button
                        className="pill-button primary"
                        id="btn-ask-question"
                        onClick={() => onNavigate("question")}
                    >
                        Ask Question
                    </button>
                    <button
                        className="pill-button surface"
                        id="btn-view-history"
                        onClick={() => onNavigate("history")}
                    >
                        View Past Questions
                    </button>
                    <button
                        className="pill-button surface"
                        id="btn-edit-birth"
                        onClick={() => onNavigate("birth-data")}
                    >
                        Edit Birth Data
                    </button>
                    <button
                        className="pill-button ghost"
                        id="btn-end-session"
                        onClick={() => onNavigate("session-end")}
                    >
                        End Session
                    </button>
                </div>
            </div>
        </section>
    );
}
