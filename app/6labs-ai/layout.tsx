import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "6labs.ai — AI gameplay analytics, sketch to paid pilot",
  description:
    "Case study: sole designer on 6labs.ai, from a leadership whiteboard sketch to a 4-agent AI product that answers game developers’ questions in seconds, with gameplay video as proof. 12 studios in paid pilot across the US, Japan and Korea.",
  alternates: { canonical: "/6labs-ai" },
  openGraph: {
    title: "6labs.ai — AI gameplay analytics, sketch to paid pilot · Ziaul Islam",
    description:
      "Sole designer, whiteboard sketch to a 4-agent AI product. 12 studios in paid pilot across the US, Japan and Korea.",
    url: "/6labs-ai",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
