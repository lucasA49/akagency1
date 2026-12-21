import { ImageResponse } from "next/og";
import { AK_PATHS } from "@/app/components/Logo";

/* Icône d'onglet : le monogramme AK de la marque */
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", borderRadius: 14 }}>
        <svg width={56} height={30.1} viewBox={`0 0 ${AK_PATHS.width} ${AK_PATHS.height}`}>
          <path fill="#006cff" fillRule="evenodd" d={AK_PATHS.A} />
          <path fill="#0d0f14" d={AK_PATHS.K} />
        </svg>
      </div>
    ),
    { ...size },
  );
}
