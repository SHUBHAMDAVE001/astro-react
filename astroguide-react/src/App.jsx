import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./services/firebase-config";
import { getUserProfile } from "./services/db";
import { useApp } from "./context/AppContext";

import Header from "./components/Header";
import Welcome from "./screens/Welcome";
import Registration from "./screens/Registration";
import BirthData from "./screens/BirthData";
import Dashboard from "./screens/Dashboard";
import QuestionForm from "./screens/QuestionForm";
import Answer from "./screens/Answer";
import Payment from "./screens/Payment";
import PaymentFailed from "./screens/PaymentFailed";
import History from "./screens/History";
import Notifications from "./screens/Notifications";
import Profile from "./screens/Profile";
import SessionEnd from "./screens/SessionEnd";

import "./index.css";

function App() {
  const [screen, setScreen] = useState("welcome");
  const { state, setUser, setBirthData } = useApp();

  // Listen for Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Auth state changed: User is signed in", user.uid);

        if (!state.user) {
          setUser({
            uid: user.uid,
            name: user.displayName,
            email: user.email,
            picture: user.photoURL,
            provider: "google",
          });

          // Load birth data from Firestore
          const profile = await getUserProfile(user.uid);
          if (profile?.birthData) {
            setBirthData(profile.birthData);
            console.log("Loaded birth data from Firestore (auth listener)");
          }
        }
      } else {
        console.log("Auth state changed: User is signed out");
        if (state.user) {
          setUser(null);
          setScreen("welcome");
        }
      }
    });

    return () => unsubscribe();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const navigateTo = (screenName) => {
    setScreen(screenName);
  };

  const renderScreen = () => {
    switch (screen) {
      case "welcome":
        return <Welcome onNavigate={navigateTo} />;
      case "registration":
        return <Registration onNavigate={navigateTo} />;
      case "birth-data":
        return <BirthData onNavigate={navigateTo} />;
      case "dashboard":
        return <Dashboard onNavigate={navigateTo} />;
      case "question":
        return <QuestionForm onNavigate={navigateTo} />;
      case "answer":
        return <Answer onNavigate={navigateTo} />;
      case "payment":
        return <Payment onNavigate={navigateTo} />;
      case "payment-failed":
        return <PaymentFailed onNavigate={navigateTo} />;
      case "history":
        return <History onNavigate={navigateTo} />;
      case "notifications":
        return <Notifications onNavigate={navigateTo} />;
      case "profile":
        return <Profile onNavigate={navigateTo} />;
      case "session-end":
        return <SessionEnd onNavigate={navigateTo} />;
      default:
        return <Welcome onNavigate={navigateTo} />;
    }
  };

  return (
    <div id="app">
      <Header onNavigate={navigateTo} />
      <main className="app-main">{renderScreen()}</main>
    </div>
  );
}

export default App;
