
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">
      <section className="mx-auto flex min-h-[75svh] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
          Welcome to Vaishnavi PG
        </p>

        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          A better place
          <span className="text-neutral-400"> to stay.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">
          Comfortable and convenient accommodation for students
          and working professionals.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/contactus"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-neutral-900 px-6 text-sm font-medium text-white transition hover:bg-neutral-700"
          >
            Enquire Now ↗
          </Link>

          <Link
            href="/facilities"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-300 px-6 text-sm font-medium transition hover:bg-neutral-100"
          >
            Explore Facilities
          </Link>
        </div>

      </section>
    </main>
  );
}
