"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import type { Property } from "@/lib/properties";

export function PropertiesMapClient({ properties }: { properties: Property[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Property | null>(null);

  const goToListing = useCallback(
    (p: Property) => {
      router.push(`/properties/${p.slug}`);
    },
    [router],
  );

  return (
    <div className="map-view">
      <div className="map-stage">
        <button
          type="button"
          className="map-stage-dismiss"
          aria-label="Dismiss property preview"
          onClick={() => setSelected(null)}
        />
        <Image
          src="/images/gta-map.png"
          alt="Los Santos and Blaine County — property map"
          className="map-photo"
          fill
          sizes="100vw"
          priority
          draggable={false}
        />
        {properties.map((p) => (
          <button
            key={p.slug}
            type="button"
            className="map-marker"
            style={{ top: p.marker.top, left: p.marker.left }}
            aria-label={`${p.address}. Single click: preview. Double click: open listing.`}
            onClick={(e) => {
              e.stopPropagation();
              setSelected(p);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              goToListing(p);
            }}
          >
            <Image
              src="/images/house-marker.png"
              alt=""
              width={1536}
              height={1024}
              className="map-marker-icon"
              sizes="112px"
              draggable={false}
            />
          </button>
        ))}

        {selected && (
          <div
            className="map-popup"
            role="dialog"
            aria-labelledby="map-popup-title"
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={() => goToListing(selected)}
          >
            <div className="map-popup-image">
              <Image
                src={selected.thumb}
                alt={`Thumbnail: ${selected.address}`}
                fill
                sizes="280px"
                className="map-popup-photo"
              />
            </div>
            <div className="map-popup-footer">
              <div>
                <p id="map-popup-title" className="map-popup-address">
                  {selected.address}
                </p>
                <p className="map-popup-tagline">
                  <span aria-hidden>&apos;</span>
                  {selected.tagline}
                  <span aria-hidden>&apos;</span>
                </p>
              </div>
              <p className="map-popup-price">{selected.price}</p>
            </div>
            <Link href={`/properties/${selected.slug}`} className="map-popup-more">
              Double-click anywhere on the card — or tap here — for full listing
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
