import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data";
const firebaseEnabled = Boolean(
  process.env.REACT_APP_FIREBASE_API_KEY &&
  process.env.REACT_APP_FIREBASE_PROJECT_ID,
);

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setStatus({ state: "idle", msg: "" });
  };

  const validEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ state: "err", msg: "Please fill in all three fields." });
      return;
    }
    if (!validEmail(form.email)) {
      setStatus({ state: "err", msg: "Enter a valid email address." });
      return;
    }
    setSending(true);
    setStatus({ state: "idle", msg: "" });
    try {
      if (firebaseEnabled) {
        const { send } = await import("../firebase");
        await send({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),

          source: "portfolio",
        });
        setStatus({
          state: "ok",
          msg: "Thank you. Your message was received.",
        });
        setForm({ name: "", email: "", message: "" });
      } else {
        const body = `${form.message}\n\n— ${form.name} (${form.email})`;
        await navigator.clipboard.writeText(body);
        setStatus({
          state: "ok",
          msg: "Draft copied. Paste it into a LinkedIn message to send.",
        });
      }
    } catch {
      setStatus({
        state: "err",
        msg: firebaseEnabled
          ? "Sending failed. Please contact me on LinkedIn."
          : "Could not copy. Select your draft and paste it into LinkedIn.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="dark">
      <div className="wrap block">
        <div className="kicker">03 / Contact</div>
        <div className="columns">
          <div>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <p>
              Have a role or project in mind? Tell me what you’re working on and
              where I could help.
            </p>
            <div className="socials">
              {Object.entries({
                LinkedIn: "linkedin",
                GitHub: "github",
                YouTube: "youtube",
                X: "x",
                LeetCode: "leetcode",
              }).map(([name, key]) => (
                <a key={key} href={PROFILE.socials[key]}>
                  {name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>
          <form onSubmit={onSubmit}>
            {!firebaseEnabled && (
              <p>
                Prepare a message here, then paste it into{" "}
                <a href={PROFILE.socials.linkedin}>LinkedIn</a> to send it.
              </p>
            )}
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={onChange}
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={onChange}
                required
              />
            </label>
            <button disabled={sending} className="primary">
              {sending
                ? "Sending…"
                : firebaseEnabled
                  ? "Send message"
                  : "Copy draft"}{" "}
              <ArrowUpRight size={18} />
            </button>
            <p role="status">{status.msg}</p>
          </form>
        </div>
      </div>
    </section>
  );
};
export default Contact;
