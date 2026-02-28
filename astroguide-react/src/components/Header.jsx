import { useApp } from "../context/AppContext";

export default function Header({ onNavigate }) {
    const { state } = useApp();

    return (
        <header className="app-header">
            <div className="branding">
                <div className="logo-orb"></div>
                <div className="branding-text">
                    <span className="app-title">AstroGuide</span>
                    <span className="app-subtitle">Ask the stars, any time</span>
                </div>
            </div>
            <button
                className="pill-button ghost"
                id="header-notifications-btn"
                onClick={() => onNavigate("notifications")}
            >
                Notifications
                <span className="badge" id="header-notifications-count">
                    {state.notifications.length}
                </span>
            </button>
            <button
                className="icon-button"
                id="header-profile-btn"
                onClick={() => onNavigate("profile")}
            >
                <img
                    id="header-avatar"
                    src={state.user?.picture || "/icon-192x192.svg"}
                    alt="Profile"
                    className="avatar-small"
                />
            </button>
        </header>
    );
}
