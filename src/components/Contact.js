import React, { useState } from "react";
import { Send, Youtube, MapPin, AtSign, Github, Linkedin, Code2 } from "lucide-react";
import { PROFILE } from "../data";
import { db, firebaseEnabled } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: "err", msg: "> ERROR: All fields required." });
      return;
    }
    if (!validEmail(form.email)) {
      setStatus({ state: "err", msg: "> ERROR: Invalid email signature." });
      return;
    }
    setSending(true);
    setStatus({ state: "idle", msg: "" });
    try {
      if (firebaseEnabled && db) {
        await addDoc(collection(db, "contact_messages"), {
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          created_at: serverTimestamp(),
          source: "portfolio",
        });
        setStatus({ state: "ok", msg: "> TRANSMISSION COMPLETE // Message received." });
        setForm({ name: "", email: "", message: "" });
      } else {
        const body = `${form.message}\n\n— ${form.name} (${form.email})`;
        await navigator.clipboard.writeText(body);
        setStatus({ state: "ok", msg: "> Draft copied. Paste it into a LinkedIn message to send." });
      }
    } catch {
      setStatus({ state: "err", msg: firebaseEnabled ? "> Transmission failed. Please contact me on LinkedIn." : "> Could not copy. Select your draft and paste it into LinkedIn." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section tabIndex={-1} id="contact" className="section" data-testid="section-contact">
      <div className="container-wide">
        <div className="section-label">{"// 07_TRANSMISSION"}</div>
        <h2 className="section-title">OPEN A CHANNEL</h2>
        <p className="section-sub">
          Recruiter, engineer, or fellow explorer? Ping the deck — I read every signal.
        </p>

        <div className="contact-grid">
          <div className="contact-side">
            <h3>Ready to build something worth deploying?</h3>
            <p>
              Actively seeking software engineering internships and graduate roles. Comfortable
              across React, Node, and container-based deployments. Happy to jump on a call or
              collaborate on your next launch window.
            </p>
            <div className="contact-info">
              <a href={PROFILE.socials.x}><AtSign size={16} /> X · @_atharva_ingale</a>
              <a href={PROFILE.socials.youtube}><Youtube size={16} /> YouTube · FrBeyondOrdinary</a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${PROFILE.location} ${PROFILE.coordinates}`)}`}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-location"
              >
                <MapPin size={16} /> {PROFILE.location} · {PROFILE.coordinates}
              </a>
              <a href={PROFILE.socials.github} target="_blank" rel="noreferrer" data-testid="contact-github-link">
                <Github size={16} /> github.com/Atharvingale
              </a>
              <a href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer" data-testid="contact-linkedin-link">
                <Linkedin size={16} /> linkedin.com/in/atharva-ingale2005
              </a>
              <a href={PROFILE.socials.leetcode} target="_blank" rel="noreferrer" data-testid="contact-leetcode-link">
                <Code2 size={16} /> leetcode.com/u/atharva_ingale
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit} data-testid="contact-form">
            <div className="section-label" style={{ marginBottom: 18 }}>▹ compose_transmission --to=atharva</div>
            <div className="field">
              <label htmlFor="name">▸ IDENTIFIER</label>
              <input
                id="name" name="name" type="text"
                placeholder="> enter your name_"
                value={form.name} onChange={onChange}
                data-testid="contact-input-name"
                autoComplete="name"
              />
            </div>
            <div className="field">
              <label htmlFor="email">▸ RETURN_SIGNAL</label>
              <input
                id="email" name="email" type="email"
                placeholder="> enter email address_"
                value={form.email} onChange={onChange}
                data-testid="contact-input-email"
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="message">▸ PAYLOAD</label>
              <textarea
                id="message" name="message" rows={5}
                placeholder="> type your message_"
                value={form.message} onChange={onChange}
                data-testid="contact-input-message"
              />
            </div>
            {!firebaseEnabled && <p className="draft-help">Copy your draft, then send it via <a href={PROFILE.socials.linkedin}>LinkedIn</a>.</p>}
            <button type="submit" className="btn solid" disabled={sending} data-testid="contact-submit-btn">
              {sending ? "TRANSMITTING..." : firebaseEnabled ? "TRANSMIT" : "COPY DRAFT"} <Send size={14} />
            </button>
            {status.msg && (
              <div className={`form-msg ${status.state}`} role="status" data-testid="contact-form-msg">
                {status.msg}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
