"use client"; // Les error boundaries sont forcément des composants client

import { useEffect } from "react";
import Link from "@/app/components/Link";
import Logo from "@/app/components/Logo";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="theme-light min-h-screen flex flex-col">
      <div className="wrap py-6">
        <Link href="/" className="inline-block"><Logo /></Link>
      </div>
      <section className="wrap flex-1 flex flex-col justify-center pb-24">
        <p className="eyebrow mb-5">Erreur</p>
        <h1 className="display-l">
          Un souci
          <br />
          de notre côté<span className="accent">.</span>
        </h1>
        <p className="lead muted mt-8 max-w-xl">
          La page n&apos;a pas pu s&apos;afficher. Réessayez dans un instant ; si le problème continue, écrivez-nous.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={() => unstable_retry()} className="btn btn-accent">
            Réessayer
          </button>
          <Link href="/" className="btn btn-line">Retour à l&apos;accueil</Link>
        </div>
      </section>
    </main>
  );
}
