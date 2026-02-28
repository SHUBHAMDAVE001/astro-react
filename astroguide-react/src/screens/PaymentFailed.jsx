export default function PaymentFailed({ onNavigate }) {
    return (
        <section className="screen active" id="screen-payment-failed">
            <div className="card">
                <h2>Payment failed</h2>
                <p className="muted">
                    We couldn&apos;t confirm your payment. You can try again or return to
                    the dashboard.
                </p>
                <div className="button-grid">
                    <button
                        className="pill-button primary"
                        id="btn-retry-payment"
                        onClick={() => onNavigate("payment")}
                    >
                        Try Again
                    </button>
                    <button
                        className="pill-button ghost"
                        id="btn-payment-failed-dashboard"
                        onClick={() => onNavigate("dashboard")}
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </section>
    );
}
