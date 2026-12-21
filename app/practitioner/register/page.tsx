import type { Metadata } from "next";
import AuthScreen from "@/components/AuthScreen";

export const metadata: Metadata = {
  title: "Create a practitioner account",
};

export default function PractitionerRegisterPage() {
  return <AuthScreen role="practitioner" mode="register" />;
}
