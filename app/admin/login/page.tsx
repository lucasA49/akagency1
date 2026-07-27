"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";

export default function AdminLoginPage() {
  const [state, action, pending] = useActionState(loginAction, undefined);

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-dot-grid"
      style={{ background: "var(--bg)" }}
    >
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <span className="font-bold text-xl gradient-text">AK Agency</span>
          <p className="text-slate-500 text-sm mt-2">Administration du blog</p>
        </div>

        <form
          action={action}
          className="glass rounded-2xl p-6 flex flex-col gap-4"
          style={{ background: "var(--surface)" }}
        >
          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
              Mot de passe
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoFocus
              required
              className="w-full rounded-xl px-4 py-3 text-sm text-slate-100 outline-none transition-colors duration-200 focus:border-blue-400"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--border)" }}
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-400">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="mt-2 w-full bg-gradient-to-r from-blue-500 to-violet-500 text-white font-semibold px-6 py-3 rounded-xl text-sm hover:opacity-85 transition-opacity duration-200 disabled:opacity-50 cursor-pointer"
          >
            {pending ? "Connexion..." : "Se connecter"}
          </button>
        </form>
      </div>
    </div>
  );
}
