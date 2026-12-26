import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import WhatsappFloat from "../../../components/WhatsappFloat";
import SectionHeader from "../../../components/SectionHeader";
import PricingTable from "../../../components/PricingTable";

export const metadata: Metadata = {
  title:
    "Cabro Cleaning Services in Nairobi | Driveway & Compound Restoration Kenya",
  description:
    "Professional cabro cleaning in Nairobi, Kiambu, Ruiru & Thika. We remove red soil stains, black marks, algae, oil stains and restore paving blocks to a clean finish.",
  keywords:
    "cabro cleaning Nairobi, cabro cleaning Ruiru, cabro cleaning Thika, driveway cleaning Kenya, cabro restoration Nairobi, compound cleaning Kenya, paving block cleaning Nairobi, best cabro cleaning Nairobi, professional cabro cleaning company Kenya",
};

export default function CabroCleaningPage() {
  const pricingRows = [
    {
      item: "Basic cabro cleaning",
      pricing: "From KES 79 per sqm (80 sqm+)",
      details:
        "Ideal for normal dirt and dust. Minimum charge applies for smaller areas.",
    },
    {
      item: "Red soil / stubborn stain removal",
      pricing: "From KES 85 per sqm (100 sqm+)",
      details:
        "For cabro with red soil buildup and deep stains. Pricing depends on stain severity.",
    },
    {
      item: "Gray cabro (black stains / algae)",
      pricing: "From KES 95 per sqm (100 sqm+)",
      details:
        "For ordinary gray cabro with black stains and heavy discoloration.",
    },
    {
      item: "Minimum service charge",
      pricing: "KES 8,500",
      details:
        "Applies to jobs below standard sqm thresholds. Covers transport, setup, and labor.",
    },
    {
      item: "Cabro repainting",
      pricing: "From KES 120 per sqm",
      details:
        "Enhances color and restores appearance. Final quote after assessment.",
    },
    {
      item: "Cabro sealing / protection",
      pricing: "From KES 120 per sqm",
      details:
        "Protective coating to prevent future staining and fading.",
    },
    {
      item: "Large compounds / estates",
      pricing: "Discounted rates",
      details: "Best priced after site assessment and measurement.",
    },
  ];

  const images = [
    "/images/hero/cabro-cleaning/1.jpg",
    "/images/hero/cabro-cleaning/2.jpg",
    "/images/hero/cabro-cleaning/4.jpg",
    "/images/hero/cabro-cleaning/6.jpg",
    "/images/hero/cabro-cleaning/7.jpg",
  ];

  return (
    <>
      <Navbar />

      <main className="bg-white text-slate-900">
        {/* HERO */}
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
          <SectionHeader
            eyebrow="Cabro Cleaning"
            title="Professional Cabro Cleaning & Restoration in Nairobi"
            description="We clean and restore dirty cabro surfaces for compounds, driveways, parking areas, and commercial spaces using professional equipment and eco-friendly methods."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {images.map((src, i) => (
              <div
                key={i}
                className="relative h-52 w-full overflow-hidden rounded-2xl"
              >
                <Image
                  src={src}
                  alt={`Cabro cleaning Nairobi project ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 20vw"
                />
              </div>
            ))}
          </div>
        </section>

        {/* CONTENT */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-16">
          <div className="grid gap-10 lg:grid-cols-2 text-lg text-slate-600">
            <div className="space-y-5">
              <p>
                We offer professional cabro cleaning services in Nairobi, Kiambu,
                Ruiru, Thika, and surrounding areas. We remove dirt, stains,
                algae, oil marks and restore your cabro to a clean finish.
              </p>

              <p>
                Our service removes red soil stains, algae, oil marks, cement
                residue, and deep dirt buildup.
              </p>

              <p>
                Ideal for homes, apartments, estates, parking lots, and
                commercial properties.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-8 border">
              <h3 className="text-xl font-semibold">We handle</h3>
              <ul className="mt-4 space-y-2">
                <li>✔ Cabro deep cleaning</li>
                <li>✔ Red soil removal</li>
                <li>✔ Algae & black stains</li>
                <li>✔ Oil & grease cleaning</li>
                <li>✔ Cabro sealing</li>
                <li>✔ Repainting options</li>
              </ul>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <PricingTable
          title="Cabro Cleaning Pricing Guide"
          note="From KES 79/sqm. Minimum charge KES 8,500 applies. Final price depends on stain type, area size, and location."
          rows={pricingRows}
        />

        {/* PRICING EXPLANATION */}
        <section className="mx-auto max-w-7xl px-6 lg:px-8 pb-16">
          <div className="bg-slate-50 border rounded-2xl p-6 text-slate-700">
            <h3 className="text-xl font-semibold mb-3">
              How Our Pricing Works
            </h3>

            <p className="mb-3">
              Our pricing depends on area size, stain type, and surface condition.
            </p>

            <ul className="space-y-2 mb-4">
              <li>• Size of the area (sqm)</li>
              <li>• Type of stains (red soil, oil, algae, cement)</li>
              <li>• Accessibility and distance</li>
              <li>• Level of dirt buildup</li>
            </ul>

            <p className="font-medium">
              Send photos on WhatsApp for a fast and accurate quote.
            </p>
          </div>
        </section>

        {/* SEO SECTION */}
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-4">
              People Search For Cabro Cleaning Services Like This
            </h2>

            <div className="grid md:grid-cols-2 gap-3 text-slate-700">
              <p>• cabro cleaning Nairobi</p>
              <p>• cabro cleaning Ruiru</p>
              <p>• cabro cleaning Thika</p>
              <p>• driveway cleaning near me</p>
              <p>• best cabro cleaning company Nairobi</p>
              <p>• affordable cabro cleaning Kenya</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 text-white py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold">
              Need Cabro Cleaning Services?
            </h2>

            <p className="mt-4 text-slate-300">
              Send photos and location on WhatsApp for fast quotation.
            </p>

            <a
              href="https://wa.me/254759993502?text=Hello%20Glanz%20I%20need%20cabro%20cleaning%20quote"
              className="mt-6 inline-block rounded-xl bg-white px-6 py-4 text-slate-900 font-semibold"
            >
              Get Quote on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <WhatsappFloat />
      <Footer />
    </>
  );
}