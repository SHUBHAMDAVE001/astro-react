export default function Welcome({ onNavigate }) {
    return (
        <section className="screen active" id="screen-welcome">
            <div className="card hero-card">
                <h1>Welcome, seeker.</h1>
                <p className="lead">
                    Follow a simple flow to register, share your birth details, and start
                    asking free and paid questions about your cosmic path.
                </p>
                <button
                    className="pill-button primary"
                    id="btn-start"
                    onClick={() => onNavigate("registration")}
                >
                    Get Started
                </button>
            </div>
        </section>
    );
}
