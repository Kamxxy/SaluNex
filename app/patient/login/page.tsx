import type { Metadata } from "next";
import AuthScreen from "@/components/AuthScreen";

export const metadata: Metadata = {
  title: "Patient sign in",
};

export default function PatientLoginPage() {
  return <AuthScreen role="patient" mode="login" />;
}
