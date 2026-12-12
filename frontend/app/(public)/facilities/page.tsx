
const facilities = [
  {
    icon: "🛏️",
    title: "Furnished Rooms",
    description: "Comfortable living spaces.",
  },
  {
    icon: "📶",
    title: "Wi-Fi",
    description: "Internet connectivity.",
  },
  {
    icon: "🍽️",
    title: "Food",
    description: "Convenient meal facilities.",
  },
  {
    icon: "🚿",
    title: "Hot Water",
    description: "Hot water facility.",
  },
  {
    icon: "🧹",
    title: "Housekeeping",
    description: "Clean and maintained spaces.",
  },
  {
    icon: "🔒",
    title: "Security",
    description: "A secure living environment.",
  },
];

export default function Facilities() {
  return (
    <section className="border-y border-neutral-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
            Facilities
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need for comfortable living.
          </h2>
        </div>

        <div className="grid grid-cols-2 border-l border-t border-neutral-200 sm:grid-cols-3 lg:grid-cols-6">
          {facilities.map((facility) => (
            <div
              key={facility.title}
              className="border-b border-r border-neutral-200 p-4 sm:p-6"
            >
              <span className="text-2xl" aria-hidden="true">
                {facility.icon}
              </span>

              <h3 className="mt-5 text-sm font-semibold">
                {facility.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                {facility.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
