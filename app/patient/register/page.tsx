import type { Metadata } from "next";
import AuthScreen from "@/components/AuthScreen";

export const metadata: Metadata = {
  title: "Create a patient account",
};

export default function PatientRegisterPage() {
  return <AuthScreen role="patient" mode="register" />;
}
