import { ThemeSwitcher } from "@/components/theme-switcher";

export default function Footer() {
  return (
    <footer className="w-full border-t border-foreground/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-8 text-sm">
        <p>
          © 2026 Vaishanavi PG. All rights reserved.
        </p>

        <ThemeSwitcher />
      </div>
    </footer>
  );
}