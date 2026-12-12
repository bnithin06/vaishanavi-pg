
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
          About Vaishnavi PG
        </p>

        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
          A comfortable place
          <span className="text-neutral-400"> to call home.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 sm:text-lg sm:leading-8">
          At Vaishnavi PG, we aim to provide a welcoming and
          comfortable living environment for students and
          working professionals. Our focus is on making
          everyday living convenient through thoughtfully
          managed spaces and essential amenities.
        </p>

        <Link
          href="/contactus"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-700"
        >
          Contact Us ↗
        </Link>

      </section>
    </main>
  );
}
