import type { Metadata } from "next";
import Link from "next/link";
import { PropertiesMapClient } from "@/components/PropertiesMapClient";
import { PROPERTIES } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Properties map · Locktopus Real Estate",
  description:
    "Browse Los Santos listings on our interactive Locktopus property map.",
};

export default function PropertiesMapPage() {
  return (
    <div className="listing-page map-layout">
      <header className="listing-head">
        <Link href="/" className="listing-back">
          ← Home
        </Link>
        <span className="listing-back-muted" aria-current="page">
          Map
        </span>
      </header>

      <main className="map-main">
        <PropertiesMapClient properties={PROPERTIES} />
      </main>
    </div>
  );
}
