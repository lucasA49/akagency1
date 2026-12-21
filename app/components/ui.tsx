import type { CSSProperties } from "react";

/* Délai d'animation en ligne : style={d(120)} → --d: 120ms */
export const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

/* Texte de bouton qui roule au survol ; le doublon est masqué aux lecteurs d'écran. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function Arrow({ className = "arrow", size = 16 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight({ className, size = 20 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function Check({ className = "check", size = 16 }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* Icônes au trait, dans le style de celles des visuels AK Agency */
type IconProps = { className?: string; size?: number };
function Icon({ className, size = 24, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
export const IconMonitor = (p: IconProps) => (
  <Icon {...p}><rect x="3" y="4" width="18" height="12.5" rx="2" /><path d="M8.5 20.5h7M12 16.5v4" /></Icon>
);
export const IconBag = (p: IconProps) => (
  <Icon {...p}><path d="M5.5 8h13l-1.1 12.1a1 1 0 0 1-1 .9H7.6a1 1 0 0 1-1-.9L5.5 8Z" /><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" /></Icon>
);
export const IconChart = (p: IconProps) => (
  <Icon {...p}><rect x="4.5" y="13" width="3.5" height="7" rx="1" /><rect x="10.25" y="9" width="3.5" height="11" rx="1" /><rect x="16" y="4.5" width="3.5" height="15.5" rx="1" /></Icon>
);
export const IconFile = (p: IconProps) => (
  <Icon {...p}><path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8L14 3.5Z" /><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4" /></Icon>
);
export const IconCalendar = (p: IconProps) => (
  <Icon {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></Icon>
);
export const IconUser = (p: IconProps) => (
  <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c.6-3.9 3.7-6.5 7.5-6.5s6.9 2.6 7.5 6.5" /></Icon>
);
export const IconKey = (p: IconProps) => (
  <Icon {...p}><circle cx="8" cy="15.5" r="4" /><path d="m10.9 12.6 8.6-8.6M16.5 7l2.5 2.5M14 9.5l2 2" /></Icon>
);

/* Titre découpé en lignes qui montent à l'apparition */
export function Lines({ lines, step = 90, delay = 0 }: { lines: React.ReactNode[]; step?: number; delay?: number }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={i} className="ln">
          <span style={d(delay + i * step)}>{line}</span>
        </span>
      ))}
    </>
  );
}
