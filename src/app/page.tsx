import type { Metadata } from "next";
import TrainingHomePage from "@/components/training/training-home-page";

export const metadata: Metadata = {
  title: "Training Home | Romega Solutions",
  description:
    "Romega Solutions training hub for internal enablement sessions, learning materials, and practical team playbooks.",
};

export default function RootPage() {
  return <TrainingHomePage />;
}
