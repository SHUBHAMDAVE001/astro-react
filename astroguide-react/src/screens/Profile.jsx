import { useState } from "react";
import { useApp } from "../context/AppContext";
import { saveBirthData } from "../services/db";

export default function Profile({ onNavigate }) {
    const { state, setBirthData } = useApp();

    const [date, setDate] = useState(state.birthData?.date || "");
    const [time, setTime] = useState(state.birthData?.time || "");
    const [place, setPlace] = useState(state.birthData?.place || "");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!date || !time || !place.trim()) return;

        const birthData = { date, time, place: place.trim() };
        setBirthData(birthData);

        try {
            if (state.user?.uid) {
                await saveBirthData(state.user.uid, birthData);
            }
            alert("Profile updated successfully!");
        } catch (err) {
            console.error("Error saving profile", err);
            alert("Error saving profile changes.");
        }
    };

    return (
        <section className="screen active" id="screen-profile">
            <div className="card">
                <h2>Your Profile</h2>
                <p className="muted">Manage your personal details.</p>
                <div
                    className="profile-header"
                    style={{ textAlign: "center", marginBottom: "1rem" }}
                >
                    <img
                        id="profile-avatar"
                        src={state.user?.picture || "/icon-192x192.svg"}
                        alt="Profile"
                        className="avatar-large"
                        style={{ width: 80, height: 80, borderRadius: "50%" }}
                    />
                    <h3 id="profile-name">{state.user?.name || "User Name"}</h3>
                    <p id="profile-email" className="muted">
                        {state.user?.email || "user@example.com"}
                    </p>
                </div>
                <form id="profile-form" className="stack gap-md" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="profile-birth-date">Birth date</label>
                        <input
                            id="profile-birth-date"
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="profile-birth-time">Birth time</label>
                        <input
                            id="profile-birth-time"
                            type="time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="profile-birth-place">Birth place</label>
                        <input
                            id="profile-birth-place"
                            placeholder="City, Country"
                            required
                            value={place}
                            onChange={(e) => setPlace(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="pill-button primary full-width">
                        Update Profile
                    </button>
                </form>
                <button
                    className="pill-button ghost full-width"
                    id="btn-profile-back"
                    onClick={() => onNavigate("dashboard")}
                >
                    Back
                </button>
            </div>
        </section>
    );
}
