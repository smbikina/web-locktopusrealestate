import Image from "next/image";
import Link from "next/link";

const gridImages = [
  { src: "/images/image1.png", alt: "Street-level property in Los Santos" },
  { src: "/images/image2.png", alt: "Apartment building exterior" },
  { src: "/images/image5.png", alt: "Urban residential block" },
  { src: "/images/image6.png", alt: "Neighborhood street view" },
];

export default function HomePage() {
  return (
    <div className="page-wrap">
      <header>
        <div className="hero">
          <Image
            src="/images/banner-beach.png"
            alt="Wide sunny beach scene with a sunbather, inflatable ring, and shoreline"
            width={2576}
            height={267}
            priority
            className="hero-banner-img"
            sizes="100vw"
          />
          <div className="hero-logo-layer">
            <Image
              src="/images/logo-real-estate.png"
              alt="Locktopus Real Estate"
              width={1536}
              height={1024}
              className="hero-banner-logo"
              priority
              sizes="(max-width: 768px) 96vw, 920px"
            />
          </div>
        </div>
        <p className="tagline">
          Every Octopus deserves their own jam jar to crawl into!
        </p>
      </header>

      <main>
        <section className="showcase showcase-wide" aria-labelledby="showcase-heading">
          <h2 id="showcase-heading" className="visually-hidden">
            Featured listings preview
          </h2>
          <div className="showcase-grid">
            <div className="property-mosaic">
              {gridImages.map(({ src, alt }) => (
                <div key={src} className="cell">
                  <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 45vw" />
                </div>
              ))}
              <div className="cta-overlay">
                <Link href="/properties-map" className="cta-btn">
                  VIEW AVAILABLE PROPERTIES
                </Link>
              </div>
            </div>
            <div className="featured">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80"
                alt="Bright living room with sectional sofa and shelving"
                fill
                sizes="(max-width: 768px) 100vw, 48vw"
                priority
              />
            </div>
          </div>
        </section>

        <section id="properties" className="copy container">
          <p>
            You can keep your penthouse suites, 10-man jacuzzi&apos;s and endless
            supplies of hookers.
          </p>
          <p>
            Here at the Locktopus Real Estate we deal in one thing — realism.
          </p>
          <p>
            Now maybe realism isn&apos;t cool or trendy, but in our opinion,
            niether is chasing the yankee dollar and spending it all on fancy
            pursuits if the flesh. Here we deal in pretty competitive mortgage
            rates, decent square footage and enough storage for multiple pairs
            of shoes.
          </p>
          <p>
            We&apos;ve been specialists across the gaming-multiverse for many
            months now. Travelling from world-to-world selling property to lucky
            individuals, such as yourself. If you think these places suck,
            i&apos;ve got some places in the Mojave that would melt your brain
            out of it&apos;s bone case causing it leak through your eyeholes and
            earslots. Your loved ones would need to take you home in a bucket.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} Locktopus Real Estate · Not affiliated
            with any actual octopus habitats.
          </p>
        </div>
      </footer>
    </div>
  );
}
