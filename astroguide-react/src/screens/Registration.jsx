import { useState } from "react";
import { useApp } from "../context/AppContext";
import { loginWithGoogle } from "../services/auth";

export default function Registration({ onNavigate }) {
    const { setUser } = useApp();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) return;
        setUser({ name: name.trim(), email: email.trim(), provider: "email" });
        onNavigate("birth-data");
    };

    const handleGoogleLogin = async () => {
        try {
            const { user, birthData } = await loginWithGoogle();
            setUser(user);
            if (birthData) {
                // setBirthData is also needed here
                onNavigate("dashboard");
            } else {
                onNavigate("birth-data");
            }
        } catch (error) {
            console.error("Error during Google login", error);
            alert("Login failed: " + error.message);
        }
    };

    return (
        <section className="screen active" id="screen-registration">
            <div className="card">
                <h2>Create your account</h2>
                <p className="muted">
                    Register to sync your questions and see past readings across devices.
                </p>
                <form id="registration-form" className="stack gap-md" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="reg-name">Name</label>
                        <input
                            id="reg-name"
                            name="name"
                            required
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="reg-email">Email</label>
                        <input
                            id="reg-email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="pill-button primary full-width">
                        Continue
                    </button>
                </form>
                <div className="divider">
                    <span>or</span>
                </div>
                <div
                    id="google-login-container"
                    className="full-width"
                    style={{ display: "flex", justifyContent: "center" }}
                >
                    <button
                        className="pill-button surface full-width"
                        onClick={handleGoogleLogin}
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: "8px",
                        }}
                    >
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 18 18"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z"
                                fill="#4285F4"
                            />
                            <path
                                d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.032-3.716H.96v2.332C2.438 15.983 5.482 18 9 18z"
                                fill="#34A853"
                            />
                            <path
                                d="M3.968 10.701c-.172-.51-.274-1.052-.274-1.601s.102-1.091.274-1.601V5.167H.96A8.995 8.995 0 0 0 0 9.1c0 1.494.358 2.895.96 4.195l3.008-2.594z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M9 3.66c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.96 4.965l3.008 2.594c.704-2.132 2.688-3.716 5.032-3.716z"
                                fill="#EA4335"
                            />
                        </svg>
                        Continue with Google
                    </button>
                </div>
            </div>
        </section>
    );
}
