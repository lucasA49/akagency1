import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/posts";
import { ogImage, ogFonts, OG_SIZE } from "@/lib/og";

export const alt = "Article — AK Agency";
export const size = OG_SIZE;
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  const title = post?.title ?? "AK Agency";

  return new ImageResponse(ogImage({ eyebrow: "Blog", title }), {
    ...OG_SIZE,
    fonts: await ogFonts(),
  });
}
