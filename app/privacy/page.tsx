import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { BRAND_FULL } from "@/lib/site";

export const metadata: Metadata = { title: `Privacy policy | ${BRAND_FULL}`, robots: { index: false } };

export default function Page() {
  return <SimplePage title="Privacy policy" text="{{privacy_policy}} Add your reviewed legal text before launch." />;
}
