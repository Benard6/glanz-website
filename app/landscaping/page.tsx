import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SITE_URL = "https://glanzkenya.co.ke";
const PAGE_URL = `${SITE_URL}/landscaping`;
const WHATSAPP_URL = "https://wa.me/254759993502";
const PHONE_DISPLAY = "0759 993502";
const PHONE_INTL = "+254759993502";

export const metadata: Metadata = {
  title: "Landscaping in Nairobi, Ruiru & Kiambu | Lawns, Gardens & Hedging",
  description:
    "Professional landscaping in Nairobi, Ruiru and Kiambu: lawn installation, hedging, flowerbeds, garden design and paving. Clear materials and pricing. Free site visits.",
  keywords: [
    "landscaping Nairobi",
    "landscaping Ruiru",
    "landscaping Kiambu",
    "landscaping company Nairobi",
    "garden landscaping Kenya",
    "lawn installation Nairobi",
    "lawn installation cost Nairobi",
    "hedging Nairobi",
    "garden design Nairobi",
    "landscape gardener Nairobi",
    "Glanz Facility Services",
  ],
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Landscaping in Nairobi, Ruiru & Kiambu",
    description:
      "Lawns, hedges, flowerbeds and garden design, with clear materials and pricing. Free site visits.",
    url: PAGE_URL,
    siteName: "Glanz Facility Services Ltd",
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Landscaping in Nairobi, Ruiru & Kiambu",
    description: "Lawns, hedges, flowerbeds and garden design. Free site visits.",
  },
};

/* ---------- YOUR RATES (KES). EXAMPLES ONLY. Replace with your own cost-plus figures. ---------- */
const packages = [
  { name: "Lawn installation (turf supplied and laid)", unit: "per sqm", price: 600, note: "Turf, topsoil, levelling, watering in" },
  { name: "Lawn installation (seeded)", unit: "per sqm", price: 350, note: "Seed, topsoil, levelling, first watering" },
  { name: "Hedge planting", unit: "per metre", price: 1200, note: "Seedlings or potted plants, planting hole, first mulch" },
  { name: "Flowerbed preparation and planting", unit: "per sqm", price: 900, note: "Soil improvement, edging, plants and mulch" },
  { name: "Topsoil and manure top-dressing", unit: "per sqm", price: 250, note: "Materials and spreading" },
  { name: "Garden design and planting plan", unit: "per visit", price: 5000, note: "Site visit, sketch and planting list" },
  { name: "Monthly garden maintenance", unit: "per month", price: 8000, note: "Mowing, edging, weeding and watering (size dependent)" },
];

const fmt = (n: number) => `KES ${n.toLocaleString("en-KE")}`;

const materials = [
  {
    name: "Topsoil",
    use: "Top layer for lawns, beds and hedges",
    detail: "Screened, free of stones and debris, and loose enough to root quickly. Poor soil is the most common reason gardens fail.",
  },
  {
    name: "Manure and compost",
    use: "Soil improvement",
    detail: "Well-rotted cow manure or compost mixed into the soil adds organic matter, holds water and feeds plants for months.",
  },
  {
    name: "Turf (sod)",
    use: "Instant lawn",
    detail: "Kikuyu is the most common lawn grass in Kenya and handles sun and regular mowing well. Buffalo grass suits shadier areas. Turf is cut, delivered and laid the same day.",
  },
  {
    name: "Lawn seed",
    use: "Lower-cost lawn",
    detail: "Cheaper than turf, but takes longer to cover and needs careful watering during establishment.",
  },
  {
    name: "Seedlings and potted plants",
    use: "Hedges, borders and feature plants",
    detail: "Duranta, hibiscus, croton and dracaena are popular in Kenyan hedges. Plant sizes and varieties are agreed during the design stage.",
  },
  {
    name: "Mulch",
    use: "Protects soil and cuts weeding",
    detail: "Wood chips, bark or dry grass laid 5 to 8 cm deep. It keeps moisture in and slows weed growth.",
  },
  {
    name: "Edging",
    use: "Clean lines between lawn and beds",
    detail: "Steel, concrete or cabro edging keeps lawns from spreading into beds and makes mowing easier.",
  },
  {
    name: "Murram or hardcore base",
    use: "Paths, levelling and drainage",
    detail: "Used under paths and in low spots. Compacted properly, it keeps the surface firm and stops puddling.",
  },
  {
    name: "Irrigation",
    use: "Watering the garden",
    detail: "Hose points, sprinklers or drip lines, depending on the garden size and your water supply. Water tanks can be added for dry periods.",
  },
];

const included = [
  "Site visit and soil check before any quote",
  "Written quote with materials and labour listed separately",
  "Clearing of old vegetation and debris from the work area",
  "Topsoil, manure and mulch as specified in the quote",
  "Planting, turfing or seeding to the agreed plan",
  "First watering and a care guide for the first 4 to 6 weeks",
];

const notIncluded = [
  "Major excavation or drainage works (quoted separately)",
  "Large trees, stumps or rock removal (quoted separately)",
  "Irrigation pipework and tanks, unless added to the quote",
  "Ongoing maintenance, unless you sign up for a plan",
];

const services = [
  {
    title: "Lawn installation",
    text: "Soil preparation, levelling and turf or seed laid to a smooth, even finish. We check drainage first so the lawn does not hold water.",
  },
  {
    title: "Hedging and planting",
    text: "Boundary hedges, screening and feature plants chosen for your sun, soil and how much space you have.",
  },
  {
    title: "Flowerbeds and borders",
    text: "Defined beds with edging, improved soil and mulch. They look neater and need less weeding.",
  },
  {
    title: "Garden design",
    text: "A site visit, a sketch of the layout and a planting list, agreed with you before any work starts.",
  },
  {
    title: "Paving and walkways",
    text: "Cabro paths and paved areas that tie the garden together. Our paving crew can lay them alongside the planting.",
  },
  {
    title: "Maintenance",
    text: "Mowing, edging, pruning, weeding and feeding on a weekly, fortnightly or monthly schedule.",
  },
];

const process = [
  { title: "Site visit", text: "We walk the space, check the soil, drainage, slope and sun exposure, and talk through what you want from it." },
  { title: "Design and quote", text: "We sketch the layout, choose plants and materials, and send a written quote with each item priced." },
  { title: "Preparation", text: "We clear the site, improve the soil, shape the levels and set edges so water drains away from the house." },
  { title: "Planting and laying", text: "Turf, plants and hard landscaping go in to the agreed plan, with the right spacing and planting depth." },
  { title: "Handover and care", text: "We water in, clean up and give you a care guide. A maintenance plan is available if you want one." },
];

const areas = ["Nairobi", "Ruiru", "Kiambu", "Thika Road", "Kiambu Road", "Syokimau", "Ruaka"];

const faqs = [
  {
    q: "How much does landscaping cost in Nairobi?",
    a: "Costs depend on the size of the space, the plants and materials chosen, soil condition and access. Lawns are priced per square metre and hedges per metre. Book a free site visit for an exact written quote.",
  },
  {
    q: "What grass is best for a lawn in Kenya?",
    a: "Kikuyu is the most common choice because it handles sun, foot traffic and regular mowing. Buffalo grass suits shadier spots. We recommend the grass after checking how much sun the lawn gets.",
  },
  {
    q: "Is it better to lay turf or plant seed?",
    a: "Turf gives an instant lawn and is ready to walk on within a few weeks. Seed costs less but takes longer to cover and needs careful watering. The right choice depends on your budget and timeline.",
  },
  {
    q: "What is the best time to plant hedges and lawns?",
    a: "Planting works best at the start of the rains, when the soil is moist and plants can root quickly. We can also plant at other times with a watering plan in place.",
  },
  {
    q: "What materials are included in the price?",
    a: "Each quote lists topsoil, manure, turf or seed, plants, mulch and edging separately, so you can see exactly what you are paying for.",
  },
  {
    q: "Do you clear the old garden or trees?",
    a: "We clear small vegetation and debris as part of the work. Large trees, stumps and rock removal are quoted separately after the site visit.",
  },
  {
    q: "Do you offer garden maintenance after the work is done?",
    a: "Yes. We offer weekly, fortnightly or monthly maintenance covering mowing, edging, weeding, pruning and watering.",
  },
  {
    q: "Can you landscape around existing cabro or paving?",
    a: "Yes. We can plant borders and beds next to paving and add lawns or hedges to soften hard surfaces. We can also lay new cabro walkways as part of the same project.",
  },
];

/* ---------- STRUCTURED DATA (matches the visible text) ---------- */
const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Landscaping", item: PAGE_URL },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Landscaping",
  serviceType: "Landscape design and installation",
  description:
    "Landscaping in Nairobi, Ruiru and Kiambu, including lawn installation, hedging, flowerbeds, garden design, paving and maintenance.",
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

export default function LandscapingPage() {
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
              <span className="text-slate-700">Landscaping</span>
            </nav>
            <h1 className="mt-6 text-4xl font-bold text-slate-900 md:text-5xl">
              Landscaping in Nairobi, Ruiru & Kiambu
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
              We design and build lawns, hedges, flowerbeds and outdoor spaces
              that suit your property. Every quote lists the materials, so you
              know exactly what goes into your garden.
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
          <h2 className="text-3xl font-bold text-slate-900">A garden that is planned, not just planted</h2>
          <p className="mt-4 leading-relaxed text-slate-600">
            Good landscaping starts with the soil, the sun and how you plan to use
            the space. We check all three before recommending plants or materials,
            so the garden establishes well and does not need replacing after a
            season. Whether it is a family home, an office frontage or an estate
            common area, we keep the design practical and the quote clear.
          </p>
        </section>

        {/* SERVICES */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-slate-900">Our landscaping services</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MATERIALS */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900">Materials we use</h2>
            <p className="mt-4 text-slate-600">
              Good materials make a garden last. These are the main items in most
              of our projects. Your quote shows exactly which ones are needed for
              your space.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {materials.map((m) => (
                <div key={m.name} className="rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-blue-600">{m.use}</p>
                  <p className="mt-2 text-slate-600">{m.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-slate-900">Landscaping prices</h2>
            <p className="mt-4 text-slate-600">
              Prices include materials and labour unless stated otherwise. Final
              cost depends on the size of the space, the plants chosen and the
              soil and access on site. Your written quote lists each item.
            </p>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Unit</th>
                    <th className="px-6 py-4 font-semibold">Starting price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {packages.map((p) => (
                    <tr key={p.name}>
                      <td className="px-6 py-4">
                        <p className="font-medium text-slate-900">{p.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{p.note}</p>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{p.unit}</td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{fmt(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Large trees, stumps, rock removal, major drainage and irrigation
              pipework are quoted separately.
            </p>
          </div>
        </section>

        {/* INCLUDED */}
        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900">What is included</h2>
              <ul className="mt-6 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700">
                    <span className="text-blue-600">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 p-8">
              <h2 className="text-2xl font-bold text-slate-900">What is not included</h2>
              <ul className="mt-6 space-y-3">
                {notIncluded.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700">
                    <span className="text-slate-400">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-3xl font-bold text-slate-900">How our landscaping works</h2>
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

        {/* RELATED SERVICES (internal links help SEO) */}
        <section className="px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">Related services</h2>
            <p className="mt-4 text-slate-600">
              Landscaping often goes hand in hand with paving and cleaning.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <a href="/cabro-installation" className="rounded-xl border border-slate-200 px-5 py-3 font-medium text-slate-800 hover:border-blue-600 hover:text-blue-600">
                Cabro Installation
              </a>
              <a href="/services/cabro-cleaning" className="rounded-xl border border-slate-200 px-5 py-3 font-medium text-slate-800 hover:border-blue-600 hover:text-blue-600">
                Cabro Cleaning
              </a>
              <a href="/post-construction-cleaning" className="rounded-xl border border-slate-200 px-5 py-3 font-medium text-slate-800 hover:border-blue-600 hover:text-blue-600">
                Post-Construction Cleaning
              </a>
            </div>
          </div>
        </section>

        {/* AREAS */}
        <section className="bg-slate-50 px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold text-slate-900">Where we work</h2>
            <p className="mt-4 text-slate-600">We landscape gardens across Nairobi and its surrounding areas, including:</p>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {areas.map((a) => (
                <li key={a} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-6 py-16">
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
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-3xl rounded-3xl bg-blue-600 p-10 text-center text-white">
            <h2 className="text-3xl font-bold">Ready to plan your garden?</h2>
            <p className="mt-4 text-blue-100">
              Send photos and the size of your space on WhatsApp, or call {PHONE_DISPLAY}.
              We will arrange a site visit and send a written quote.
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