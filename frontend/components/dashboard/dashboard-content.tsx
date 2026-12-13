export function DashboardContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto min-w-0 max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {children}
    </main>
  );
}
