import type { Metadata } from "next";
import CityPage from "@/components/CityPage";
import { capeTown } from "@/data/cities";

export const metadata: Metadata = {
  title: `${capeTown.name} — ${capeTown.tagline}`,
  description: capeTown.intro.slice(0, 180),
  openGraph: {
    title: `${capeTown.name} · Where to Travel SA`,
    description: capeTown.tagline,
    images: [{ url: capeTown.hero }],
  },
};

export default function CapeTownPage() {
  return <CityPage city={capeTown} />;
}
