import { useState } from "react";
import { signIn, signUp } from "../lib/supabase";

export default function AuthModal({ onClose, onLogin }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nom, setNom] = useState("");
  const [annee, setAnnee] = useState("L1");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async () => {
    if (!email || !password) { setError("Remplis tous les champs."); return; }
    if (password.length < 6) { setError("Le mot de passe doit faire au moins 6 caractères."); return; }
    setLoading(true);
    setError("");
    try {
      if (mode === "signup") {
        const data = await signUp(email, password, nom || email.split("@")[0], annee);
        if (data.user) {
          setSuccess("Compte créé ! Vérifie ton email pour confirmer, puis connecte-toi.");
          setMode("login");
        }
      } else {
        const data = await signIn(email, password);
        if (data.user) {
          const { getUserProfile } = await import("../lib/supabase");
          const profile = await getUserProfile();
          onLogin(profile || {
            email, nom: email.split("@")[0], annee: "L1",
            abonne: false, plan: "gratuit",
            avatar: email.slice(0, 2).toUpperCase(),
          });
        }
      }
    } catch (err) {
      const msg = err.message || "";
      if (msg.includes("Invalid login")) setError("Email ou mot de passe incorrect.");
      else if (msg.includes("already registered")) setError("Email déjà utilisé. Connecte-toi.");
      else if (msg.includes("Email not confirmed")) setError("Confirme ton email avant de te connecter.");
      else setError(msg || "Une erreur est survenue.");
    }
    setLoading(false);
  };

  return (
    <div style={{
      position:"fixed",inset:0,zIndex:1000,
      background:"rgba(26,24,20,0.55)",backdropFilter:"blur(4px)",
      display:"flex",alignItems:"center",justifyContent:"center",padding:24,
    }} onClick={(e)=>e.target===e.currentTarget&&onClose()}>
      <div className="card" style={{width:"100%",maxWidth:420,padding:"36px",animation:"fadeUp 0.25s ease",position:"relative"}}>
        <div style={{fontFamily:"var(--font-serif)",fontSize:22,marginBottom:8}}>
          <span style={{color:"var(--gold)"}}>Kholle</span>.fr
        </div>
        <div style={{display:"flex",background:"var(--parchment)",borderRadius:"var(--radius-md)",padding:4,marginBottom:28}}>
          {["login","signup"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);setError("");setSuccess("");}} style={{
              flex:1,padding:"8px",border:"none",cursor:"pointer",
              borderRadius:"var(--radius-sm)",fontFamily:"var(--font-sans)",
              fontSize:13,fontWeight:500,transition:"all 0.15s",
              background:mode===m?"white":"transparent",
              color:mode===m?"var(--ink)":"var(--ink-muted)",
              boxShadow:mode===m?"var(--shadow-sm)":"none",
            }}>{m==="login"?"Connexion":"Créer un compte"}</button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {mode==="signup"&&(
            <div>
              <label style={labelStyle}>Prénom</label>
              <input value={nom} onChange={e=>setNom(e.target.value)} placeholder="Marie" style={inputStyle} onKeyDown={e=>e.key==="Enter"&&handleSubmit()}/>
            </div>
          )}
          <div>
            <label style={labelStyle}>Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="prenom@univ.fr" style={inputStyle} onKeyDown={e=>e.key==="Enter"&&handleSubmit()}/>
          </div>
          <div>
            <label style={labelStyle}>Mot de passe</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" style={inputStyle} onKeyDown={e=>e.key==="Enter"&&handleSubmit()}/>
          </div>
          {mode==="signup"&&(
            <div>
              <label style={labelStyle}>Année de licence</label>
              <select value={annee} onChange={e=>setAnnee(e.target.value)} style={inputStyle}>
                <option value="L1">L1 — 1ère année</option>
                <option value="L2">L2 — 2ème année</option>
                <option value="L3">L3 — 3ème année</option>
              </select>
            </div>
          )}
        </div>
        {error&&<div style={{marginTop:14,padding:"10px 14px",background:"var(--crimson-light)",color:"var(--crimson)",borderRadius:"var(--radius-sm)",fontSize:13}}>{error}</div>}
        {success&&<div style={{marginTop:14,padding:"10px 14px",background:"var(--teal-light)",color:"var(--teal)",borderRadius:"var(--radius-sm)",fontSize:13}}>{success}</div>}
        <button style={{
          width:"100%",marginTop:20,fontSize:15,padding:"13px",border:"none",
          borderRadius:"var(--radius-md)",background:loading?"var(--ink-muted)":"var(--gold)",
          color:"white",cursor:loading?"not-allowed":"pointer",
          fontFamily:"var(--font-sans)",fontWeight:500,
        }} onClick={handleSubmit} disabled={loading}>
          {loading?"Chargement...":mode==="login"?"Se connecter →":"Créer mon compte gratuit →"}
        </button>
        {mode==="login"&&(
          <button onClick={async()=>{
            if(!email){setError("Entre ton email d'abord.");return;}
            const{supabase}=await import("../lib/supabase");
            await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});
            setSuccess("Email de réinitialisation envoyé !");
          }} style={{marginTop:12,width:"100%",background:"none",border:"none",color:"var(--ink-muted)",fontSize:12,cursor:"pointer",fontFamily:"var(--font-sans)",textDecoration:"underline"}}>
            Mot de passe oublié ?
          </button>
        )}
        {mode==="signup"&&<p style={{marginTop:14,fontSize:11,color:"var(--ink-faint)",textAlign:"center",lineHeight:1.5}}>Compte gratuit · Certaines fonctionnalités nécessitent un abonnement à 7,99€/mois.</p>}
        <button onClick={onClose} style={{position:"absolute",top:16,right:16,background:"none",border:"none",fontSize:20,cursor:"pointer",color:"var(--ink-muted)"}}>×</button>
      </div>
    </div>
  );
}
const labelStyle={fontSize:12,color:"var(--ink-muted)",display:"block",marginBottom:6};
const inputStyle={width:"100%",padding:"10px 14px",border:"1px solid var(--border-strong)",borderRadius:"var(--radius-sm)",fontFamily:"var(--font-sans)",fontSize:14,background:"white",color:"var(--ink)",outline:"none"};
