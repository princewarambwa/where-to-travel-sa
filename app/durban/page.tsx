import type { Metadata } from "next";
import CityPage from "@/components/CityPage";
import { durban } from "@/data/cities";

export const metadata: Metadata = {
  title: `${durban.name} — ${durban.tagline}`,
  description: durban.intro.slice(0, 180),
  openGraph: {
    title: `${durban.name} · Where to Travel SA`,
    description: durban.tagline,
    images: [{ url: durban.hero }],
  },
};

export default function DurbanPage() {
  return <CityPage city={durban} />;
}
