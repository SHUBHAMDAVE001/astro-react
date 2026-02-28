import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function QuestionForm({ onNavigate }) {
    const { state, submitFreeQuestion, setCurrentQuestion } = useApp();
    const [question, setQuestion] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        const q = question.trim();
        if (!q) return;

        if (state.freeRemaining > 0) {
            submitFreeQuestion(q);
            onNavigate("answer");
        } else {
            setCurrentQuestion(q);
            onNavigate("payment");
        }
    };

    return (
        <section className="screen active" id="screen-question">
            <div className="card">
                <h2>Ask your question</h2>
                <p className="muted">
                    Your question will be answered using a simulated astrology engine.
                </p>
                <form id="question-form" className="stack gap-md" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="question-text">Question</label>
                        <textarea
                            id="question-text"
                            rows="4"
                            required
                            placeholder="What would you like to know?"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                        />
                    </div>
                    <p className="muted small">
                        Free questions remaining:{" "}
                        <span id="free-remaining-inline">{state.freeRemaining}</span>
                    </p>
                    <button type="submit" className="pill-button primary full-width">
                        Submit Question
                    </button>
                </form>
            </div>
        </section>
    );
}
