import type { Metadata } from "next";
import PatientDashboard from "@/components/PatientDashboard";

export const metadata: Metadata = {
  title: "Patient overview",
};

export default function PatientDashboardPage() {
  return <PatientDashboard />;
}
