import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Float — one design system, four now.gg products",
  description:
    "Case study: lead designer on Float, the multi-product design system behind now.gg. One parent library and four child systems, about 100 tokens and 200+ components, used by 5 designers across 4 products, with governance agreed on calls rather than documents.",
  alternates: { canonical: "/float" },
  openGraph: {
    title: "Float — one design system, four now.gg products · Ziaul Islam",
    description:
      "One parent library, four child systems, used by 5 designers across 4 now.gg products.",
    url: "/float",
    type: "article",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
