import type { Metadata } from "next";
import AboutV2 from "@/components/about/AboutV2";

export const metadata: Metadata = {
  title: "About — Ziaul Islam",
  description: "Senior Product Designer, Delhi NCR. Currently at BlueStacks / 6labs.ai. How I work, what I do off duty, and the career so far.",
};

export default function Page() {
  return <AboutV2 />;
}
