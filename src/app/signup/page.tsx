import type { Metadata } from "next";
import { SignInPage } from "@/components/site/sign-in-page";

export const metadata: Metadata = { title: "Sign up", robots: { index: false } };

export default function Page() {
  return <SignInPage mode="signup" />;
}
