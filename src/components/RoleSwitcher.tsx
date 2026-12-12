"use client";

import { useRouter, usePathname } from "next/navigation";
import { Crown, Store, User } from "lucide-react";
import { Role } from "@/lib/types";
import { useApp } from "./AppProvider";

const TABS: { role: Role; label: string; icon: typeof User; href: string }[] = [
  { role: "consumer", label: "Consumer", icon: User, href: "/soogood" },
  { role: "seller", label: "Seller", icon: Store, href: "/seller" },
  { role: "admin", label: "Admin", icon: Crown, href: "/admin" },
];

/** Floating Role Switcher - toggles a MOCK session (sandbox only). */
export default function RoleSwitcher() {
  const { role, setRole, demoEnabled, toast } = useApp();
  const router = useRouter();
  const path = usePathname();
  // The sandbox role switcher belongs to the seller/admin prototype, not to
  // the K-Scene intelligence pages.
  if (!demoEnabled) return null;
  if (path === "/" || path.startsWith("/lab")) return null;

  const go = async (t: (typeof TABS)[number]) => {
    await setRole(t.role);
    if (path !== t.href) router.push(t.href);
    router.refresh();
    toast(`Viewing as ${t.label}`, "info");
  };

  return (
    <div className="relative z-30 flex justify-center bg-[#f6f7f8] px-2 py-2">
      <div
        className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/75 p-1 shadow-xl ring-1 ring-white/15 backdrop-blur-md"
        role="tablist"
        aria-label="Role Switcher"
      >
        <span className="hidden pl-3 pr-1 text-[10px] font-bold uppercase tracking-wider text-white/50 sm:block">
          View as
        </span>
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = role === t.role;
          return (
            <button
              key={t.role}
              role="tab"
              aria-selected={active}
              onClick={() => go(t)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${active ? "bg-soo-500 text-white shadow" : "text-white/75 hover:bg-white/10"}`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
