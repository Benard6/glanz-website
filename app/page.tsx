import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsappFloat from "../components/WhatsappFloat";
import BeforeAfter from "../components/BeforeAfter";
import ServiceSwitcher from "../components/ServiceSwitcher";
import CabroEstimator from "../components/CabroEstimator";
import Script from "next/script";

export const metadata = {
  title: "Glanz Facility Services | Renovation, Cabro & Landscaping in Nairobi",
  description:
    "Renovation cleaning, cabro installation, landscaping and deep cleaning in Nairobi, Ruiru and Kiambu. Site visits and written quotes.",
  keywords:
    "cabro installation Nairobi, cabro cleaning, landscaping Nairobi, post-construction cleaning Nairobi, renovation cleaning Kenya, sofa cleaning Nairobi, carpet cleaning Nairobi, fumigation Kenya",
};

const WHATSAPP_URL = "https://wa.me/254759993502";

const HERO_PHOTO =
  "/images/hero/NEW%20img/Glanz%20Facility%20Services%20Courtyard%20Crew.png";

const steps = [
  { title: "Message us", text: "Send your location and a few photos on WhatsApp, or use the quote form." },
  { title: "We visit", text: "We look at the surface, soil or space, and talk through what you need." },
  { title: "You get a written quote", text: "Materials and labour are listed separately, so there are no surprises." },
  { title: "We do the work", text: "Our crew works to the agreed plan and cleans up before they leave." },
];

// Before/after and recent work photos from the "NEW img" folder (spaces and brackets are URL-encoded)
const BEFORE_PHOTO =
  "/images/hero/NEW%20img/WhatsApp%20Image%202026-12-25%20at%2019.55.24.jpeg";
const AFTER_PHOTO =
  "/images/hero/NEW%20img/WhatsApp%20Image%202026-12-25%20at%2019.55.24%20%281%29.jpeg";
const RECENT_WORK_PHOTO =
  "/images/hero/NEW%20img/WhatsApp%20Image%202026-12-25%20at%2019.55.22.jpeg";

export default function HomePage() {
  return (
    <>
      <Script
        id="org-schema"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Glanz Facility Services Limited",
            url: "https://www.glanzkenya.co.ke",
            logo: "https://www.glanzkenya.co.ke/images/hero/Logo/glanz_facility_services_logo-removebg-preview.png",
            image: "https://www.glanzkenya.co.ke/images/hero/NEW%20img/Glanz%20Facility%20Services%20Courtyard%20Crew.png",
            description:
              "Renovation cleaning, cabro installation, cabro cleaning, landscaping, sofa and carpet cleaning, fumigation and post-construction cleaning in Nairobi.",
            telephone: "+254759993502",
            email: "info@glanzkenya.co.ke",
            address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
            areaServed: ["Nairobi", "Kiambu", "Thika", "Ruiru", "Kahawa"],
            sameAs: [
              "https://www.facebook.com/profile.php?id=61562113449202",
              "https://www.instagram.com/p/DWqayreCCFI/",
              "https://www.tiktok.com/@glanzkenya",
            ],
            priceRange: "KES 2000 - KES 50000",
          }),
        }}
      />

      <Navbar />

      <main className="bg-stone-50 text-stone-900">

        {/* HERO */}
        <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden bg-stone-900 text-white">
          <img
            src={HERO_PHOTO}
            alt="Glanz Facility Services courtyard crew cleaning a paved driveway"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-stone-950/90 via-stone-950/60 to-stone-950/10" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-stone-950/70 to-transparent" />

          <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-40 lg:px-8 lg:pb-28">
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-300">
              Nairobi, Ruiru and Kiambu
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Renovation, cabro and landscaping that holds up.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-200">
              We clean up after builders, restore floors, lay cabro and plant gardens for homes and
              businesses. Tell us what the space needs and we will come and look at it.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                className="rounded-xl bg-emerald-700 px-7 py-4 text-center font-semibold text-white transition hover:bg-emerald-600"
              >
                Message us on WhatsApp
              </a>
              <a
                href="/get-quote"
                className="rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-center font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Request a quote online
              </a>
            </div>
          </div>
        </section>

        {/* SERVICE SWITCHER */}
        <section className="border-t border-stone-200 bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold sm:text-4xl">What do you need done?</h2>
            <p className="mt-3 max-w-2xl text-stone-600">
              Pick a category to see what we cover.
            </p>
            <div className="mt-10">
              <ServiceSwitcher />
            </div>
          </div>
        </section>

        {/* BEFORE / AFTER */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-5 lg:items-center">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold sm:text-4xl">Drag to see the difference</h2>
                <p className="mt-4 leading-relaxed text-stone-600">
                  This is a cleaning and restoration job, before and after. Drag the handle left
                  or right, or use the arrow keys when the handle is selected.
                </p>
              </div>
              <div className="lg:col-span-3">
                <BeforeAfter
                  before={BEFORE_PHOTO}
                  after={AFTER_PHOTO}
                  alt="Site after cleaning and restoration by Glanz Facility Services"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ESTIMATOR */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CabroEstimator />
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold sm:text-4xl">How a job runs</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, i) => (
                <li key={step.title} className="border-t-2 border-emerald-800 pt-6">
                  <span className="text-sm font-semibold text-emerald-800">Step {i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* RECENT WORK */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="text-3xl font-bold sm:text-4xl">Recent work</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <img
                src={RECENT_WORK_PHOTO}
                alt="Cabro surface being cleaned with cleaning solution by Glanz Facility Services"
                className="h-80 w-full rounded-2xl object-cover md:col-span-2 md:h-[26rem]"
              />
              <img
                src="/images/hero/tile-cleaning/1.jpg"
                alt="Tile cleaning and restoration"
                className="h-80 w-full rounded-2xl object-cover md:h-[26rem]"
              />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-24 pt-20 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-3xl bg-emerald-900 p-10 text-white sm:p-14">
            <h2 className="text-3xl font-bold sm:text-4xl">Got a space that needs work?</h2>
            <p className="mt-4 max-w-2xl text-emerald-100">
              Send a few photos and the size of the area. We will reply with the next step and a date for a site visit.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={WHATSAPP_URL}
                className="rounded-xl bg-white px-6 py-4 text-center font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                Chat on WhatsApp
              </a>
              <a
                href="/contact"
                className="rounded-xl border border-emerald-600 px-6 py-4 text-center font-semibold text-white transition hover:bg-emerald-800"
              >
                Contact us
              </a>
            </div>
          </div>
        </section>

      </main>

      <WhatsappFloat />
      <Footer />
    </>
  );
}