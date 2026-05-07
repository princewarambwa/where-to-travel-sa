import type { Metadata } from "next";
import CityPage from "@/components/CityPage";
import { johannesburg } from "@/data/cities";

export const metadata: Metadata = {
  title: `${johannesburg.name} — ${johannesburg.tagline}`,
  description: johannesburg.intro.slice(0, 180),
  openGraph: {
    title: `${johannesburg.name} · Where to Travel SA`,
    description: johannesburg.tagline,
    images: [{ url: johannesburg.hero }],
  },
};

export default function JohannesburgPage() {
  return <CityPage city={johannesburg} />;
}
