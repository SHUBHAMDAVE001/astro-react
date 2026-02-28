import { useApp } from "../context/AppContext";

export default function Notifications({ onNavigate }) {
    const { state, addNotification } = useApp();

    const handleEnableNotifications = async () => {
        if (!("Notification" in window)) {
            addNotification("Notifications are not supported in this browser.");
            return;
        }
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
            addNotification("Push notifications enabled.");
        } else if (permission === "denied") {
            addNotification("Notification permission denied.");
        } else {
            addNotification("Notification permission dismissed.");
        }
    };

    const handleSimulateNotification = () => {
        addNotification(
            "A new transit has an influence on your question history."
        );
        if ("serviceWorker" in navigator && "Notification" in window) {
            if (Notification.permission === "granted") {
                navigator.serviceWorker.ready.then((registration) => {
                    registration.showNotification("AstroGuide", {
                        body: "A new astrological insight is available.",
                        icon: "/icon-192x192.svg",
                    });
                });
            }
        }
    };

    return (
        <section className="screen active" id="screen-notifications">
            <div className="card">
                <h2>Notifications</h2>
                <p className="muted">
                    Manage your notification preferences and see recent alerts.
                </p>
                <div className="stack gap-md">
                    <button
                        className="pill-button primary full-width"
                        id="btn-enable-notifications"
                        onClick={handleEnableNotifications}
                    >
                        Enable Push Notifications
                    </button>
                    <button
                        className="pill-button surface full-width"
                        id="btn-simulate-notification"
                        onClick={handleSimulateNotification}
                    >
                        Simulate New Notification
                    </button>
                </div>
                <ul id="notification-list" className="history-list">
                    {[...state.notifications].reverse().map((n, i) => (
                        <li key={i}>
                            <div>{n.text}</div>
                            <div className="meta">
                                {new Date(n.time).toLocaleTimeString()}
                            </div>
                        </li>
                    ))}
                </ul>
                <button
                    className="pill-button ghost full-width"
                    id="btn-notifications-back"
                    onClick={() => onNavigate("dashboard")}
                >
                    Back
                </button>
            </div>
        </section>
    );
}
