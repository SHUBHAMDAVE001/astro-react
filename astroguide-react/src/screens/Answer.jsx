import { useApp } from "../context/AppContext";

export default function Answer({ onNavigate }) {
    const { state } = useApp();

    return (
        <section className="screen active" id="screen-answer">
            <div className="card">
                <h2>Your reading</h2>
                <p className="muted small">
                    Based on your birth chart and the cosmic patterns at this moment.
                </p>
                <div className="qa-block">
                    <h3>Question</h3>
                    <p id="answer-question">{state.currentQuestion || ""}</p>
                    <h3>Answer</h3>
                    <p id="answer-text">{state.lastAnswer || ""}</p>
                </div>
                <div className="stack gap-sm">
                    <button
                        className="pill-button primary full-width"
                        id="btn-ask-more"
                        onClick={() => onNavigate("question")}
                    >
                        Ask More Questions
                    </button>
                    <button
                        className="pill-button surface full-width"
                        id="btn-answer-dashboard"
                        onClick={() => onNavigate("dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </section>
    );
}
