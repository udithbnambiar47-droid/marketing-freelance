import type { Metadata } from "next";
import SimplePage from "@/components/SimplePage";
import { BRAND_FULL } from "@/lib/site";

export const metadata: Metadata = { title: `Terms of service | ${BRAND_FULL}`, robots: { index: false } };

export default function Page() {
  return <SimplePage title="Terms of service" text="{{terms_of_service}} Add your reviewed legal text before launch." />;
}
