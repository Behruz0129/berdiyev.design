import type { Metadata } from "next";
import { GraphicContent } from "./GraphicContent";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Graphic design portfolio of Behruz Berdiyev — social media, Reels covers, event posters, branding and print, content series, YouTube thumbnails and motion.",
  alternates: { canonical: "/graphic" },
};

export default function GraphicPage() {
  return <GraphicContent />;
}
