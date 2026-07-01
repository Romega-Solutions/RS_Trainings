import type { Metadata } from "next";
import OpenClawPage from "@/components/training/openclaw-page";

export const metadata: Metadata = {
  title: "OpenClaw Training | Romega Solutions",
  description:
    "OpenClaw internal training for reusable AI skills, practical automation, and team workflows.",
};

export default function OpenClawTrainingPage() {
  return <OpenClawPage />;
}
