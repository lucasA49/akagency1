"use client";

import { useState, type FormEvent } from "react";
import { Arrow, Roll } from "@/app/components/ui";

const PROJECT_TYPES = ["Site vitrine", "Boutique en ligne", "Référencement", "Je ne sais pas encore"];

const inputClass =
  "w-full rounded-xl border border-[var(--line-light)] bg-[var(--paper)] px-4 py-3.5 text-[15px] text-[var(--ink)] outline-none transition-colors duration-200 placeholder:text-[var(--subtle)] hover:border-[rgba(13,15,20,0.3)] focus:border-[var(--ink)] focus:bg-white";
const labelClass = "block text-sm font-medium text-[var(--ink)] mb-2";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const type = String(formData.get("type") ?? "");
    const description = String(formData.get("message") ?? "").trim();

    if (description.length < 10) {
      setError("Votre message est trop court — dites-nous en un peu plus.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      // Le type de projet est ajouté en tête du message : l'API et l'email restent inchangés.
      message: type ? `Type de projet : ${type}\n\n${description}` : description,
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
      <div className="flex flex-col items-start justify-center h-full min-h-[22rem] py-6">
        <div className="w-14 h-14 rounded-full grid place-items-center mb-6 bg-[var(--accent)] text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="display-s mb-3">Message envoyé.</h3>
        <p className="muted max-w-sm leading-relaxed mb-8">
          Merci&nbsp;! On revient vers vous sous 24h ouvrées.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="ulink text-sm font-medium cursor-pointer">
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left" noValidate>
      {/* Honeypot — invisible pour les visiteurs, piège les robots simples */}
      <div
        style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap" }}
        aria-hidden="true"
      >
        <label htmlFor="company">Entreprise</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset>
        <legend className={labelClass}>
          Votre projet concerne <span className="font-normal text-[var(--subtle)]">(optionnel)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((t) => (
            <label key={t}>
              <input type="radio" name="type" value={t} className="sr-only" />
              <span className="chip">{t}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>Nom</label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Jean Dupont" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="jean@entreprise.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          Téléphone <span className="font-normal text-[var(--subtle)]">(optionnel)</span>
        </label>
        <input id="phone" name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="06 12 34 56 78" className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>Votre projet en quelques lignes</label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={4800}
          rows={4}
          placeholder="Ex. : je suis plombier et je voudrais un site pour présenter mes services et recevoir des demandes de devis."
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === "error" && error && (
        <p className="text-sm font-medium text-[#c2410c]" role="alert">{error}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-accent w-full mt-1 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M12 2 A10 10 0 0 1 22 12" />
            </svg>
            Envoi en cours…
          </>
        ) : (
          <>
            <Roll>Envoyer ma demande</Roll>
            <Arrow />
          </>
        )}
      </button>

      <p className="text-xs text-[var(--muted-light)] leading-relaxed">
        Vos informations servent uniquement à répondre à votre demande : elles ne sont ni revendues ni utilisées
        pour de la publicité.{" "}
        <a href="/confidentialite" className="ulink">Politique de confidentialité</a>
      </p>
    </form>
  );
}
