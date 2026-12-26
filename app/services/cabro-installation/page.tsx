import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = "https://glanzkenya.co.ke";
const PAGE_URL = `${SITE_URL}/cabro-installation`;
const WHATSAPP_URL = "https://wa.me/254759993502";
const PHONE_DISPLAY = "0759 993502";
const PHONE_INTL = "+254759993502";

export const metadata: Metadata = {
  title: "Cabro Installation in Nairobi, Ruiru & Kiambu | Prices & Quotes",
  description:
    "Professional cabro installation in Nairobi, Ruiru and Kiambu. Clear per-sqm pricing, proper ground preparation and neat finishing. Free quotes on WhatsApp.",
  keywords: [
    "cabro installation",
    "cabro installation Nairobi",
    "cabro installation Ruiru",
    "cabro installation Kiambu",
    "cabro installation cost",
    "cabro paving Kenya",
    "interlocking paving Nairobi",
    "driveway paving Nairobi",
    "Glanz Facility Services",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Cabro Installation in Nairobi, Ruiru & Kiambu",
    description: "Quality cabro paving with clear pricing. Free quotes on WhatsApp.",
    url: PAGE_URL,
    siteName: "Glanz Facility Services Ltd",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cabro Installation in Nairobi, Ruiru & Kiambu",
    description: "Quality cabro paving with clear pricing. Free quotes on WhatsApp.",
  },
};

/* ---------- YOUR RATES (KES). Change these numbers only. ---------- */
/* These are EXAMPLES. Replace them with your real rates.           */
const supplyOnly = [
  { thickness: "50mm", bestFor: "Cars and light vehicles (under 4 tonnes)", price: 950 },
  { thickness: "60mm", bestFor: "Most driveways and parking areas (under 20 tonnes)", price: 1050 },
  { thickness: "80mm", bestFor: "Trucks, access roads and yards (under 40 tonnes)", price: 1300 },
];

const colouredPrice = 1350; // per sqm, made to order
const installRatePerSqm = 1500; // starting rate, site ready to work on
const sampleAreas = [50, 100, 200]; // sqm examples for the estimate table

const fmt = (n: number) => `KES ${n.toLocaleString("en-KE")}`;

const costFactors = [
  {
    title: "Ground condition",
    text: "Soft, cotton or red soil often needs excavation and replacement with stable material. Ground that is already compacted costs less to prepare.",
  },
  {
    title: "Drainage",
    text: "Paved surfaces shed more water than soil, so levels must direct runoff away from the building and gate.",
  },
  {
    title: "Area",
    text: "Larger projects usually cost less per square metre. Leaving lawns or flowerbeds unpaved can reduce the total.",
  },
  {
    title: "Block thickness",
    text: "Heavier vehicles need thicker blocks. Choosing the right thickness protects the surface from cracking.",
  },
  {
    title: "Edges and kerbs",
    text: "Kerbs or edge restraints lock the paving in place. If your site has none, they need to be added to the price.",
  },
  {
    title: "Access and location",
    text: "Distance from our base and how easily materials can reach the site affect transport and labour.",
  },
];

const process = [
  { title: "Site visit", text: "We measure the area, check the soil, levels and edges, and agree on the layout and block type with you." },
  { title: "Ground preparation", text: "We remove unsuitable soil, compact a stable base and set the levels so water drains away from the surface." },
  { title: "Bedding and laying", text: "A layer of bedding sand is levelled, then blocks are laid in your chosen pattern with tight, even joints." },
  { title: "Edging and jointing", text: "Edge restraints hold the paving firm, and jointing sand is brushed in to lock the blocks together." },
  { title: "Clean-up", text: "We clear debris, wash the surface and leave the site ready to use." },
];

const areas = ["Nairobi", "Ruiru", "Kiambu", "Thika Road", "Kiambu Road", "Syokimau", "Ruaka"];

const faqs = [
  {
    q: "How much does cabro installation cost in Nairobi?",
    a: "Supply and installation is priced per square metre, starting from a set rate for a site that is ready to work on. The final price depends on ground condition, drainage, area and access. Send us your measurements and photos for an estimate, or book a free site visit for an exact quote.",
  },
  {
    q: "What is the difference between supply only and supply and installation?",
    a: "Supply only means we deliver the blocks to your site. Supply and installation also includes ground preparation where needed, laying, edging, jointing and clean-up.",
  },
  {
    q: "How many cabro blocks do I need per square metre?",
    a: "Roughly 50 pieces per square metre for standard shapes. The exact number depends on the block shape, so we calculate it from your measured area.",
  },
  {
    q: "Can cabro be laid directly over black cotton soil?",
    a: "Usually not. In most cases the cotton soil must be partly excavated and replaced with stable material. How deep depends on how the area will be used, so we assess it on site.",
  },
  {
    q: "Which cabro thickness should I choose?",
    a: "For cars and light vehicles, 50mm or 60mm is common. For driveways with regular vehicle traffic, 60mm is the usual choice. Trucks and heavy access roads need 80mm.",
  },
  {
    q: "Is cabro better than concrete?",
    a: "It depends on use. Cabro is easier to repair because damaged blocks can be lifted and replaced individually. It also handles drainage well and generally needs less maintenance than a concrete slab.",
  },
  {
    q: "How long does a cabro installation take?",
    a: "Most residential driveways and compounds are finished within a few days once preparation is complete. Larger projects take longer, and we confirm the timeline during the site visit.",
  },
];

/* ---------- STRUCTURED DATA (matches the visible text) ---------- */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Cabro Installation", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cabro Installation",
  serviceType: "Interlocking paving installation",
  description:
    "Supply and installation of cabro interlocking paving for driveways, parking areas, walkways and commercial spaces in Nairobi, Ruiru and Kiambu.",
  url: PAGE_URL,
  provider: {
    "@type": "LocalBusiness",
    name: "Glanz Facility Services Ltd",
    url: SITE_URL,
    telephone: PHONE_INTL,
    image: `${SITE_URL}/images/hero/Logo/GLANZ%20FACILITY.png`,
  },
  areaServed: areas.slice(0, 3).map((name) => ({ "@type": "City", name })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function CabroInstallationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <Navbar />

      <main className="bg-white text-slate-800">
        {/* HERO */}
        <section className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-4xl text-center">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <a href="/" className="hover:text-blue-600">Home</a>
              <span className="mx-2">/</span>
              <span className="text-slate-700">Cabro Installation</span>
            </nav>
            <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
              Cabro Installation in Nairobi, Ruiru & Kiambu
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              We supply and lay interlocking cabro paving for driveways, parking
              areas, walkways and compounds. We prepare the ground properly, so
              the finished surface stays level and firm for years.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <a href={WHATSAPP_URL} className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-white transition hover:bg-green-600">
                Get a Free Quote on WhatsApp
              </a>
              <a href="/contact" className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:bg-white">
                Book a Site Visit
              </a>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="text-3xl font-bold text-slate-900">Why the ground matters as much as the blocks</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Most cabro problems start below the surface: soft soil that shifts,
            poor levels that trap water, or missing edges that let the blocks
            spread. Two driveways of the same size can cost quite different
            amounts depending on what the ground needs. That is why every job
            starts with a site visit, and why our quotes are based on your
            actual site.
          </p>
        </section>

        {/* SUPPLY ONLY */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900">Cabro supply only</h2>
            <p className="mt-4 text-slate-600">
              Choose the thickness that matches the vehicles that will use the
              area. Thicker blocks cost more per square metre but handle heavier
              loads.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Thickness</th>
                    <th className="px-6 py-4 font-semibold">Best for</th>
                    <th className="px-6 py-4 font-semibold">Price per sqm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {supplyOnly.map((row) => (
                    <tr key={row.thickness}>
                      <td className="px-6 py-4 font-semibold text-slate-900">{row.thickness}</td>
                      <td className="px-6 py-4 text-slate-600">{row.bestFor}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{fmt(row.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Coloured cabro (made to order): {fmt(colouredPrice)} per sqm. Delivery is charged separately.
            </p>
          </div>
        </section>

        {/* SUPPLY AND INSTALLATION */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900">Cabro installation prices</h2>
            <p className="mt-4 text-slate-600">
              Supply and installation starts at{" "}
              <strong className="text-slate-900">{fmt(installRatePerSqm)} per sqm</strong> for
              a site that is ready to work on. The final price depends on the factors
              below, which we confirm during your free site visit.
            </p>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Area</th>
                    <th className="px-6 py-4 font-semibold">Starting estimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {sampleAreas.map((sqm) => (
                    <tr key={sqm}>
                      <td className="px-6 py-4 text-slate-900">{sqm} sqm</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {fmt(sqm * installRatePerSqm)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Starting estimates before ground preparation. Excavation or drainage work is quoted separately.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {costFactors.map((f) => (
                <div key={f.title} className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-slate-600">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-slate-900">How our cabro installation works</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-2">
              {process.map((step, i) => (
                <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="text-sm font-bold text-blue-600">Step {i + 1}</span>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-slate-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* AREAS */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">Where we install cabro</h2>
            <p className="mt-4 text-slate-600">
              We work across Nairobi and its surrounding areas, including:
            </p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {areas.map((a) => (
                <li key={a} className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-900">Frequently asked questions</h2>
            <div className="mt-8 space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="rounded-xl border border-slate-200 bg-white p-5">
                  <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-3xl rounded-3xl bg-blue-600 p-10 text-center text-white">
            <h2 className="text-3xl font-bold">Ready for a cabro quote?</h2>
            <p className="mt-4 text-blue-100">
              Send your area size and a few photos on WhatsApp, or call {PHONE_DISPLAY}.
              We will reply with a written quote.
            </p>
            <a href={WHATSAPP_URL} className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-blue-600 transition hover:bg-blue-50">
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}