import type { Metadata } from "next";
import PractitionerDashboard from "@/components/PractitionerDashboard";

export const metadata: Metadata = {
  title: "Practitioner overview",
};

export default function PractitionerDashboardPage() {
  return <PractitionerDashboard />;
}
