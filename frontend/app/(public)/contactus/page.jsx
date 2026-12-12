
import Link from "next/link";

const contactDetails = [
  {
    label: "Phone",
    value: "+91 XXXXX XXXXX",
    href: "tel:+91XXXXXXXXXX",
  },
  {
    label: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
  },
  {
    label: "Location",
    value: "Your PG Address",
    href: "#",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
          Contact Us
        </p>

        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          Let's get in
          <span className="text-neutral-400"> touch.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
          Have questions about rooms, facilities or availability?
          We'd be happy to hear from you.
        </p>

        <div className="mt-12 grid grid-cols-1 border-l border-t border-neutral-200 sm:grid-cols-3">

          {contactDetails.map((item) => (
            <div
              key={item.label}
              className="border-b border-r border-neutral-200 p-6 sm:p-8"
            >
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-neutral-500">
                {item.label}
              </p>

              <a
                href={item.href}
                className="mt-4 inline-block break-all text-sm font-medium transition hover:text-neutral-500 sm:text-base"
              >
                {item.value}
              </a>
            </div>
          ))}

        </div>

        <div className="mt-12 border border-neutral-200 bg-white p-6 sm:p-10">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Looking for accommodation?
          </h2>

          <p className="mt-3 text-sm leading-6 text-neutral-600">
            Contact us to know more about room availability and
            accommodation.
          </p>

          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            WhatsApp Us ↗
          </a>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block text-sm text-neutral-500 transition hover:text-neutral-900"
        >
          ← Back to Home
        </Link>

      </section>
    </main>
  );
}
