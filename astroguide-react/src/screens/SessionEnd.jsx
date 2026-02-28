import { useApp } from "../context/AppContext";
import { logoutUser } from "../services/auth";

export default function SessionEnd({ onNavigate }) {
    const { resetState } = useApp();

    const handleRestart = async () => {
        try {
            await logoutUser();
        } catch (e) {
            console.error("Error signing out", e);
        }
        resetState();
        onNavigate("welcome");
    };

    return (
        <section className="screen active" id="screen-session-end">
            <div className="card hero-card">
                <h2>Session ended</h2>
                <p className="lead">
                    Thank you for consulting the stars today. You can always start a new
                    session and continue where you left off.
                </p>
                <button
                    className="pill-button primary"
                    id="btn-session-restart"
                    onClick={handleRestart}
                >
                    Start New Session
                </button>
            </div>
        </section>
    );
}
