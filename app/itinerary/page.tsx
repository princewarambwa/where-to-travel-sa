import type { Metadata } from "next";
import { cityList } from "@/data/cities";
import ItineraryHub from "@/components/ItineraryHub";

export const metadata: Metadata = {
  title: "Trip planner — build your South Africa itinerary",
  description:
    "Drag-and-drop a 3, 5 or 7-day plan from our library of vetted experiences across Cape Town, Durban, Johannesburg and Pretoria.",
};

export default function ItineraryPage() {
  return <ItineraryHub cities={cityList} />;
}
