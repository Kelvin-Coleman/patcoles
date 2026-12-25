"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { authClient } from "@/lib/auth/client";

const OWNER_EMAIL = "kobinacole07@gmail.com";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function sendCode(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const normalized = email.trim().toLowerCase();
      if (normalized !== OWNER_EMAIL) {
        setMessage("This email is not authorised for the owner dashboard.");
        return;
      }
      const { error } = await authClient.emailOtp.sendVerificationOtp({
        email: normalized,
        type: "sign-in",
      });
      if (error) throw error;
      setSent(true);
      setMessage("A sign-in code has been sent. Check your inbox and spam folder.");
    } catch {
      setMessage("We couldn't send the code. Please check the email and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const normalized = email.trim().toLowerCase();
      if (normalized !== OWNER_EMAIL) {
        setMessage("This email is not authorised for the owner dashboard.");
        return;
      }
      const { error } = await authClient.signIn.emailOtp({
        email: normalized,
        otp: code.trim(),
      });
      if (error) throw error;
      router.replace("/admin");
      router.refresh();
    } catch {
      setMessage("That code is invalid or has expired. Request a new one and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="pc-login-page">
      <section className="pc-login-card">
        <div className="pc-login-brand"><span>PC</span><div><b>PAT COLE'S</b><small>LOCAL BAR & SNACKS</small></div></div>
        <div className="pc-login-icon"><ShieldCheck size={24}/></div>
        <p className="pc-login-kicker">PRIVATE OWNER ACCESS</p>
        <h1>Welcome to your<br/><em>Business Desk.</em></h1>
        <p className="pc-login-intro">Sign in securely with a one-time code sent to your email. No password to remember.</p>
        {!sent ? (
          <form onSubmit={sendCode}>
            <label htmlFor="owner-email">Owner email address</label>
            <div className="pc-login-input"><Mail size={17}/><input id="owner-email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></div>
            <button className="pc-login-submit" disabled={busy}>{busy?"Sending code…":"Send me a sign-in code"}<ArrowRight size={17}/></button>
          </form>
        ) : (
          <form onSubmit={verifyCode}>
            <div className="pc-login-sent"><CheckCircle2 size={18}/><span>Code sent to <b>{email}</b></span></div>
            <label htmlFor="owner-code">6-digit verification code</label>
            <input className="pc-login-code" id="owner-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" value={code} onChange={e=>setCode(e.target.value.replace(/\D/g,"").slice(0,6))} required/>
            <button className="pc-login-submit" disabled={busy||code.length!==6}>{busy?"Checking…":"Open my dashboard"}<ArrowRight size={17}/></button>
            <button type="button" className="pc-login-back" onClick={()=>{setSent(false);setCode("");setMessage("");}}>Use a different email or resend code</button>
          </form>
        )}
        {message&&<p className="pc-login-message" role="status">{message}</p>}
        <div className="pc-login-foot"><ShieldCheck size={14}/> Only the authorised owner can access this workspace.</div>
      </section>
    </main>
  );
}