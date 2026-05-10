export type Property = {
  slug: string;
  address: string;
  tagline: string;
  price: string;
  /** Popup + listing hero */
  thumb: string;
  /** Detail gallery */
  gallery: string[];
  /** Percent positions over the map image */
  marker: { top: string; left: string };
};

export const PROPERTIES: Property[] = [
  {
    slug: "goma-beach",
    address: "7611 Goma Street",
    tagline: "Chill, beach vibes",
    price: "$60,000",
    thumb: "/images/image2.png",
    gallery: ["/images/image2.png", "/images/image1.png", "/images/image5.png", "/images/image6.png"],
    marker: { top: "76%", left: "20%" },
  },
  {
    slug: "rockford-apt",
    address: "0112 S Rockford Dr, Apt 13",
    tagline: "Cover parking, exposed character",
    price: "$72,500",
    thumb: "/images/image1.png",
    gallery: ["/images/image1.png", "/images/image2.png", "/images/image5.png"],
    marker: { top: "56%", left: "33%" },
  },
  {
    slug: "las-lagunas",
    address: "924 Las Lagunas Boulevard",
    tagline: "Silver address numbers included",
    price: "$89,950",
    thumb: "/images/image5.png",
    gallery: ["/images/image5.png", "/images/image3.png", "/images/image2.png"],
    marker: { top: "31%", left: "46%" },
  },
  {
    slug: "mo-milton",
    address: "0504 South Mo Milton Drive",
    tagline: "Alley access, skyline teasers",
    price: "$104,000",
    thumb: "/images/image6.png",
    gallery: [
      "/images/image6.png",
      "/images/image5.png",
      "/images/image3.png",
      "/images/image2.png",
    ],
    marker: { top: "31%", left: "54%" },
  },
];

export function getProperty(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}
