import type { Metadata } from "next";
import AuthScreen from "@/components/AuthScreen";

export const metadata: Metadata = {
  title: "Practitioner sign in",
};

export default function PractitionerLoginPage() {
  return <AuthScreen role="practitioner" mode="login" />;
}
