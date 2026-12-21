"use client";

import NextLink from "next/link";
import { useState, type ComponentProps } from "react";

/* Lien interne qui ne précharge la page visée que lorsque le visiteur montre
   son intention : survol, appui du doigt ou focus au clavier.
   Par défaut, Next.js télécharge toutes les pages dont un lien apparaît à
   l'écran : une vingtaine de requêtes par visite, pour des pages que le
   visiteur n'ouvrira peut-être jamais.
   (cf. node_modules/next/dist/docs/01-app/02-guides/prefetching.md) */
export default function Link({ onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof NextLink>) {
  const [intent, setIntent] = useState(false);

  return (
    <NextLink
      {...props}
      prefetch={intent ? null : false}
      onMouseEnter={(e) => {
        setIntent(true);
        onMouseEnter?.(e);
      }}
      onTouchStart={(e) => {
        setIntent(true);
        onTouchStart?.(e);
      }}
      onFocus={(e) => {
        setIntent(true);
        onFocus?.(e);
      }}
    />
  );
}
