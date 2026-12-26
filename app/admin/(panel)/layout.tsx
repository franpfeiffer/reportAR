import Link from "next/link";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogoutButton } from "./logout-button";

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas">
      <header className="bg-[#14433F] text-white">
        <div className="admin-shell flex min-h-14 flex-wrap items-center justify-between gap-x-4">
          <div className="flex items-center gap-3">
            <Brand inverse />
            <span className="hidden border-l border-white/25 pl-3 text-sm text-[#C5E0D4] sm:inline">Panel municipal</span>
          </div>
          <nav aria-label="Panel" className="order-last flex w-full gap-4 text-sm font-semibold sm:order-none sm:mr-auto sm:w-auto sm:gap-3 sm:border-l sm:border-white/25 sm:pl-3">
            <Link href="/admin" className="inline-flex min-h-9 items-center hover:underline">Reclamos</Link>
            <Link href="/admin/agua" className="inline-flex min-h-9 items-center hover:underline">Agua</Link>
          </nav>
          <div className="flex items-center gap-3"><ThemeToggle inverse /><LogoutButton /></div>
        </div>
      </header>
      {children}
    </div>
  );
}
