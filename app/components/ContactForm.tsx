"use client";

import { useState, type FormEvent } from "react";

const inputStyle = { background: "var(--glass-bg)", border: "1px solid var(--border)" } as const;
const inputClass =
  "w-full rounded-xl px-4 py-3 text-sm text-slate-100 outline-none transition-colors duration-200 focus:border-blue-400 placeholder:text-slate-600";
const labelClass = "block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.ok) {
        setError(data.error || "Une erreur est survenue. Réessayez.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setError("Impossible de contacter le serveur. Vérifiez votre connexion.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full py-10 px-4">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
          style={{ background: "rgba(52,211,153,0.12)" }}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-100 mb-2">Message envoyé</h3>
        <p className="text-slate-400 text-sm max-w-xs leading-relaxed mb-6">
          Merci ! On revient vers vous sous 24h ouvrées.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200 cursor-pointer"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left" noValidate>
      {/* Honeypot — hidden from real visitors, catches basic bots */}
      <div
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap" }}
        aria-hidden="true"
      >
        <label htmlFor="company">Entreprise</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={labelClass}>Nom</label>
          <input id="name" name="name" type="text" required maxLength={100} placeholder="Jean Dupont" className={inputClass} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" required maxLength={254} placeholder="jean@entreprise.com" className={inputClass} style={inputStyle} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>Téléphone <span className="normal-case text-slate-600 font-normal">(optionnel)</span></label>
        <input id="phone" name="phone" type="tel" maxLength={30} placeholder="06 12 34 56 78" className={inputClass} style={inputStyle} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Votre projet</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          rows={5}
          placeholder="Décrivez-nous votre projet en quelques lignes..."
          className={`${inputClass} resize-none`}
          style={inputStyle}
        />
      </div>

      {status === "error" && error && (
        <p className="text-sm text-red-400" role="alert">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-1 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-6 py-3.5 rounded-xl text-sm hover:opacity-85 transition-opacity duration-200 disabled:opacity-50 cursor-pointer shadow-[0_0_40px_-8px_rgba(96,165,250,0.5)]"
      >
        {status === "submitting" ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 2 A10 10 0 0 1 22 12" />
            </svg>
            Envoi en cours...
          </>
        ) : (
          "Envoyer le message"
        )}
      </button>

      <p className="text-[11px] text-slate-600 text-center leading-relaxed">
        En envoyant ce formulaire, vous acceptez d&apos;être recontacté par AK Agency au sujet de votre demande.
      </p>
    </form>
  );
}
