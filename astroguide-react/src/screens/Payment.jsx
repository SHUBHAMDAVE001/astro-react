import { useApp } from "../context/AppContext";

export default function Payment({ onNavigate }) {
    const { state, submitPaidQuestion } = useApp();

    const handlePaymentSuccess = () => {
        submitPaidQuestion();
        onNavigate("answer");
    };

    return (
        <section className="screen active" id="screen-payment">
            <div className="card">
                <h2>Free questions used</h2>
                <p className="muted">
                    To continue, purchase a paid reading for this question.
                </p>
                <div className="payment-summary">
                    <div>
                        <span className="muted small">Question</span>
                        <p id="payment-question-preview">{state.currentQuestion || ""}</p>
                    </div>
                    <div>
                        <span className="muted small">Price</span>
                        <p className="stat-value">₹199</p>
                    </div>
                </div>
                <div className="stack gap-sm">
                    <button
                        className="pill-button primary full-width"
                        id="btn-payment-success"
                        onClick={handlePaymentSuccess}
                    >
                        Simulate Successful Payment
                    </button>
                    <button
                        className="pill-button surface full-width"
                        id="btn-payment-fail"
                        onClick={() => onNavigate("payment-failed")}
                    >
                        Simulate Failed Payment
                    </button>
                    <button
                        className="pill-button ghost full-width"
                        id="btn-payment-cancel"
                        onClick={() => onNavigate("dashboard")}
                    >
                        Cancel &amp; Back to Dashboard
                    </button>
                </div>
            </div>
        </section>
    );
}
