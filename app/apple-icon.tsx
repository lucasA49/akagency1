import { ImageResponse } from "next/og";
import { AK_PATHS } from "@/app/components/Logo";

/* Icône utilisée quand le site est ajouté à l'écran d'accueil d'un iPhone */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff" }}>
        <svg width={138} height={74.2} viewBox={`0 0 ${AK_PATHS.width} ${AK_PATHS.height}`}>
          <path fill="#006cff" fillRule="evenodd" d={AK_PATHS.A} />
          <path fill="#0d0f14" d={AK_PATHS.K} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
