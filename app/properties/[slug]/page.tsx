import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProperty, PROPERTIES } from "@/lib/properties";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PROPERTIES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const house = getProperty(slug);
  if (!house) return { title: "Listing" };
  return {
    title: `${house.address} · Locktopus Real Estate`,
    description: house.tagline,
  };
}

export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const house = getProperty(slug);
  if (!house) notFound();

  return (
    <div className="listing-page">
      <header className="listing-head">
        <Link href="/properties-map" className="listing-back">
          ← Map
        </Link>
        <Link href="/" className="listing-back listing-back-muted">
          Home
        </Link>
      </header>

      <div className="listing-hero">
        <div className="listing-hero-media">
          <Image
            src={house.thumb}
            alt={`${house.address} — primary exterior`}
            fill
            className="listing-hero-img"
            sizes="100vw"
            priority
          />
        </div>
        <div className="listing-hero-bar">
          <div>
            <h1 className="listing-title">{house.address}</h1>
            <p className="listing-tagline">{house.tagline}</p>
          </div>
          <p className="listing-price">{house.price}</p>
        </div>
      </div>

      <footer className="listing-foot">
        <p>Locktopus Real Estate · In-game screenshots for parody demonstration.</p>
      </footer>
    </div>
  );
}
