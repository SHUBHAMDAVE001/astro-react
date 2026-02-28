import { useState } from "react";
import { useApp } from "../context/AppContext";
import { saveBirthData } from "../services/db";

export default function BirthData({ onNavigate }) {
    const { state, setBirthData } = useApp();
    const [date, setDate] = useState(state.birthData?.date || "");
    const [time, setTime] = useState(state.birthData?.time || "");
    const [place, setPlace] = useState(state.birthData?.place || "");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!date || !time || !place.trim()) return;

        const data = { date, time, place: place.trim() };
        setBirthData(data);

        if (state.user?.uid) {
            await saveBirthData(state.user.uid, data);
        }

        onNavigate("dashboard");
    };

    return (
        <section className="screen active" id="screen-birth-data">
            <div className="card">
                <h2>Enter your birth details</h2>
                <p className="muted">
                    Accurate birth data helps tailor your readings.
                </p>
                <form id="birth-form" className="stack gap-md" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="birth-date">Birth date</label>
                        <input
                            id="birth-date"
                            type="date"
                            required
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="birth-time">Birth time</label>
                        <input
                            id="birth-time"
                            type="time"
                            required
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="birth-place">Birth place</label>
                        <input
                            id="birth-place"
                            placeholder="City, Country"
                            required
                            value={place}
                            onChange={(e) => setPlace(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="pill-button primary full-width">
                        Save &amp; Continue
                    </button>
                </form>
            </div>
        </section>
    );
}
