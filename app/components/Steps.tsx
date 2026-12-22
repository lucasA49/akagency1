import { cssVars, d } from "@/app/components/ui";

/* Étapes d'un projet, toutes lisibles d'un coup d'œil :
   une colonne par étape sur grand écran, empilées sur mobile.
   Au défilement, le trait de chaque étape se trace dans l'ordre (--i, cf. globals.css). */
export default function Steps({ steps }: { steps: { title: string; desc: string }[] }) {
  return (
    <ol className="steps" style={cssVars({ "--n": steps.length })}>
      {steps.map((s, i) => (
        <li key={s.title} className="step" data-reveal style={{ ...d(i * 90), ...cssVars({ "--i": i }) }}>
          <span className="label">Étape {String(i + 1).padStart(2, "0")}</span>
          <h3 className="display-s mt-4">{s.title}</h3>
          <p className="muted mt-3 leading-relaxed">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}
