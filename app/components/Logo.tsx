/* Logo AK Agency, redessiné en vectoriel d'après le visuel de la marque :
   le A bleu, dont la barre dessine un « 4 », et le chevron du K qui part du
   bout de cette barre, puis « agency » en Montserrat. Le K et le mot prennent
   la couleur du texte : noirs sur fond clair, blancs sur fond sombre.
   Si le fichier d'origine du logo (SVG) est disponible, il remplace AkMark. */

const A = "M72.3 0H106.2V100H79.7V77.3L28.2 100H0ZM79.7 23.5V61.85L47.6 76Z";
const K = "M108.6 50 150.6 0H186.1L144.1 50 186.1 100H150.6Z";

export function AkMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 186.1 100" aria-hidden="true" focusable="false">
      <path className="ak-a" fillRule="evenodd" d={A} />
      <path fill="currentColor" d={K} />
    </svg>
  );
}

/* En ligne, pour l'en-tête */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`logo ${className}`}>
      <AkMark className="logo-mark" />
      <span aria-hidden="true">agency</span>
      <span className="sr-only">AK Agency</span>
    </span>
  );
}

/* Empilé comme sur l'affiche (monogramme, « agency », « Agence web »), pour le pied de page */
export function LogoStacked({ className = "" }: { className?: string }) {
  return (
    <span className={`logo-stack ${className}`}>
      <AkMark className="logo-stack-mark" />
      <span className="logo-stack-word" aria-hidden="true">agency</span>
      <span className="logo-stack-tag" aria-hidden="true"><span>Agence web</span></span>
      <span className="sr-only">AK Agency, agence web</span>
    </span>
  );
}

/* Les mêmes tracés, réutilisés par les icônes et les images de partage (couleurs fixes) */
export const AK_PATHS = { A, K, width: 186.1, height: 100 };
