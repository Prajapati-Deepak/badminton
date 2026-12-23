import type { Metadata } from "next";
import { SignInPage } from "@/components/site/sign-in-page";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function Page() {
  return <SignInPage mode="admin" />;
}
