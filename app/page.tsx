"use client";

import { FormEvent, useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const countries = [
  { code: "94", label: "🇱🇰 +94" }, { code: "91", label: "🇮🇳 +91" },
  { code: "44", label: "🇬🇧 +44" }, { code: "1", label: "🇺🇸 +1" },
  { code: "971", label: "🇦🇪 +971" }, { code: "61", label: "🇦🇺 +61" },
];

export default function Home() {
  const [country, setCountry] = useState("94");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("quick-wa-country");
    if (saved) setCountry(saved);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
    const onInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    return () => window.removeEventListener("beforeinstallprompt", onInstall);
  }, []);

  async function installApp() {
    if (installPrompt) {
      await installPrompt.prompt();
      await installPrompt.userChoice;
      setInstallPrompt(null);
      return;
    }
    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) setShowIosHelp(true);
  }

  function openWhatsApp(event: FormEvent) {
    event.preventDefault();
    let digits = phone.replace(/\D/g, "");
    if (digits.startsWith("0")) digits = digits.slice(1);
    if (digits.length < 7) { setError("Please enter a valid phone number."); return; }
    setError("");
    localStorage.setItem("quick-wa-country", country);
    const text = message.trim() ? `?text=${encodeURIComponent(message.trim())}` : "";
    window.location.href = `https://wa.me/${country}${digits}${text}`;
  }

  return (
    <main className="app-shell">
      <section className="card" aria-labelledby="app-title">
        <div className="brand-mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3a12.2 12.2 0 0 0-10.5 18.4L4 29l7.8-1.5A12.3 12.3 0 1 0 16 3Z"/><path className="phone-icon" d="M11.8 9.9c.3-.7.7-.7 1.1-.7h.8c.3 0 .6.1.8.7l1.2 2.9c.1.4.1.7-.1 1l-.9 1.2c-.2.3-.3.5 0 .9a11.3 11.3 0 0 0 4.7 4.1c.5.2.8.2 1.1-.2l1.3-1.6c.3-.4.7-.4 1.1-.2l2.7 1.3c.5.2.8.4.9.7.1.3 0 1.8-.8 2.8-.8 1-2.3 1.5-3.5 1.5-1 0-2.3-.3-4.8-1.4-4.2-1.8-7-6.1-7.2-6.4-.2-.3-1.7-2.2-1.7-4.3 0-1.9.9-3.2 1.3-3.7Z"/></svg></div>
        <p className="eyebrow">Quick chat</p>
        <h1 id="app-title">Open WhatsApp</h1>
        <p className="intro">Message any number without saving it.</p>
        <button className="install-button" type="button" onClick={installApp}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 19h14"/></svg>
          Install App
        </button>
        {showIosHelp && <p className="install-help">Tap Share in Safari, then choose <strong>Add to Home Screen</strong>.</p>}
        <form onSubmit={openWhatsApp}>
          <label htmlFor="phone">Phone number</label>
          <div className="phone-row">
            <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country code">{countries.map((item) => <option key={item.code} value={item.code}>{item.label}</option>)}</select>
            <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="77 123 4567" inputMode="tel" autoComplete="tel-national" autoFocus />
          </div>
          {error && <p className="error" role="alert">{error}</p>}
          <label htmlFor="message">Message <span>(optional)</span></label>
          <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Type a message to send…" rows={3} />
          <button className="open-button" type="submit">Open WhatsApp <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>
        </form>
        <p className="privacy">No contacts or messages are stored.</p>
      </section>
    </main>
  );
}
