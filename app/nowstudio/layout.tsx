import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "nowStudio — self-serve publishing for game developers",
  description:
    "Case study: lead product designer on now.gg’s developer platform across three overhauls. One upload reaches six storefronts, 7,000+ developers and 60+ studios publish through it, and time to publish went from 4–5 days to one sitting.",
  alternates: { canonical: "/nowstudio" },
  openGraph: {
    title: "nowStudio — self-serve publishing for game developers · Ziaul Islam",
    description:
      "Lead designer across three overhauls. One upload, six storefronts; publishing went from 4–5 days to one sitting.",
    url: "/nowstudio",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
