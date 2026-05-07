import type { Metadata } from "next";
import CityPage from "@/components/CityPage";
import { pretoria } from "@/data/cities";

export const metadata: Metadata = {
  title: `${pretoria.name} — ${pretoria.tagline}`,
  description: pretoria.intro.slice(0, 180),
  openGraph: {
    title: `${pretoria.name} · Where to Travel SA`,
    description: pretoria.tagline,
    images: [{ url: pretoria.hero }],
  },
};

export default function PretoriaPage() {
  return <CityPage city={pretoria} />;
}
