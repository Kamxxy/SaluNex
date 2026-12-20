import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import Logo from "../components/Logo";
import Button from "../components/Button";

export default function Auth({ role, mode }) {
  const practitioner = role === "practitioner";
  const registering = mode === "register";
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  function submit(e) {
    e.preventDefault();
    // Demo only: connect this form to a secure backend before production.
    navigate(practitioner ? "/practitioner/dashboard" : "/patient/dashboard");
  }
  return (
    <div className="auth-page">
      <div className="auth-side">
        <Logo light/>
        <div className="auth-side-copy"><span className="eyebrow">SALUNEX · {practitioner ? "PRACTITIONER SPACE" : "PATIENT SPACE"}</span><h1>{practitioner ? "Your expertise can make a difference." : "A more informed health journey starts here."}</h1><p>{practitioner ? "Create your professional presence and prepare to connect with people seeking care." : "Find helpful health information and explore pathways to appropriate care."}</p></div>
        <div className="auth-side-foot"><ShieldCheck size={17}/> Your privacy and trust matter.</div>
      </div>
      <div className="auth-main">
        <Link to="/" className="back-home"><ArrowLeft size={16}/> Back to home</Link>
        <div className="auth-form-wrap">
          <div className="auth-mobile-logo"><Logo/></div>
          <span className="eyebrow">{practitioner ? "PRACTITIONER ACCOUNT" : "PATIENT ACCOUNT"}</span>
          <h2>{registering ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-subtitle">{registering ? "Enter your details to get started with SaluNex." : "Sign in to continue to your SaluNex workspace."}</p>
          <form onSubmit={submit}>
            {registering && <label>Full name<input required type="text" placeholder={practitioner ? "Dr. Jane Doe" : "Your full name"} value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}
            <label>Email address<input required type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label>
            <label>Password<div className="password-wrap"><input required minLength="6" type={showPassword ? "text" : "password"} placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button type="button" onClick={()=>setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div></label>
            {!registering && <div className="form-meta"><label className="remember"><input type="checkbox"/> Remember me</label><a href="#forgot">Forgot password?</a></div>}
            <Button className="auth-submit">{registering ? "Create account" : "Sign in"} <ArrowRight size={17}/></Button>
          </form>
          {registering && <p className="auth-legal">By creating an account, you agree to our <a href="#terms">Terms of use</a> and <a href="#privacy">Privacy notice</a>.</p>}
          <p className="auth-switch">{registering ? "Already have an account?" : "New to SaluNex?"} <Link to={`/${role}/${registering ? "login" : "register"}`}>{registering ? "Sign in" : "Create an account"}</Link></p>
          <div className="auth-role-switch"><span>{practitioner ? "Looking for care?" : "Are you a healthcare professional?"}</span><Link to={practitioner ? "/patient/login" : "/practitioner/login"}>{practitioner ? "Patient sign in" : "Practitioner sign in"}</Link></div>
          <p className="demo-note">Prototype preview: authentication is simulated. No account or patient data is saved.</p>
        </div>
      </div>
    </div>
  );
}