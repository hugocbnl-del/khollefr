import { useState, useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import JurisprudencePage from "./pages/JurisprudencePage";
import QuizPage from "./pages/QuizPage";
import BibliothequePage from "./pages/BibliothequePage";
import MethodologiePage from "./pages/MethodologiePage";
import AuthModal from "./components/AuthModal";
import { PremiumBanner } from "./components/PremiumGate";
import { ProfilGamification } from "./components/GamificationUI";
import { useGamification } from "./hooks/useGamification";
import { getUserProfile, onAuthChange } from "./lib/supabase";
import "./index.css";

export default function App() {
  const [page, setPage] = useState("landing");
  const [user, setUser] = useState(null);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedArret, setSelectedArret] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const gamification = useGamification(user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserProfile().then(profile => {
      if (profile) {
        setUser(profile);
        const params = new URLSearchParams(window.location.search);
        if (params.get("paiement") === "success") window.history.replaceState({}, "", "/");
        setPage("dashboard");
      }
      setLoading(false);
    });
    const { data: { subscription } } = onAuthChange(async (session) => {
      if (session) {
        const profile = await getUserProfile();
        setUser(profile);
      } else { setUser(null); setPage("landing"); }
    });
    return () => subscription?.unsubscribe();
  }, []);

  useEffect(() => {
    if (user && !user.abonne) {
      const t = setTimeout(() => setShowBanner(true), 45000);
      return () => clearTimeout(t);
    }
  }, [user]);

  const navigate = (p, data = null) => {
    setPage(p);
    if (data) setSelectedArret(data);
    window.scrollTo(0, 0);
  };

  const login = (userData) => { setUser(userData); setShowAuth(false); navigate("dashboard"); };

  const logout = async () => {
    const { signOut } = await import("./lib/supabase");
    await signOut();
    setUser(null);
    navigate("landing");
  };

  if (loading) return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--ivory)",fontFamily:"var(--font-serif)",fontSize:22,color:"var(--ink-muted)"}}>
      <span style={{color:"var(--gold)"}}>Kholle</span>.fr
    </div>
  );

  return (
    <div className="app-root">
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={login} />}
      {showBanner && user && !user.abonne && <PremiumBanner userEmail={user.email} onDismiss={() => setShowBanner(false)} />}
      {page === "landing" && <LandingPage onSubscribe={() => setShowAuth(true)} onLogin={() => setShowAuth(true)} />}
      {page === "dashboard" && user && <Dashboard user={user} onNavigate={navigate} onLogout={logout} />}
      {page === "jurisprudence" && user && <JurisprudencePage arret={selectedArret} user={user} onBack={() => navigate("dashboard")} gagnerXP={gamification.gagnerXP} />}
      {page === "quiz" && user && <QuizPage user={user} onBack={() => navigate("dashboard")} />}
      {page === "bibliotheque" && user && <BibliothequePage user={user} onBack={() => navigate("dashboard")} />}
      {page === "methodologie" && user && <MethodologiePage user={user} onBack={() => navigate("dashboard")} />}
      {page === "profil" && user && gamification.stats && (
        <ProfilGamification
          user={user}
          stats={gamification.stats}
          niveau={gamification.niveau}
          progression={gamification.progression}
          onBack={() => navigate("dashboard")}
        />
      )}
    </div>
  );
}
// Note: ProfilGamification is rendered inline via navigate("profil")
// Add this import at top of file manually if needed:
// import { ProfilGamification } from "./components/GamificationUI";
