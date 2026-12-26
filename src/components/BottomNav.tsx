"use client";

import { BookOpen, Map, NotebookPen, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Pfad", Icon: Map },
  { href: "/woerter", label: "Wörter", Icon: BookOpen },
  { href: "/notizen", label: "Notizen", Icon: NotebookPen },
  { href: "/optionen", label: "Optionen", Icon: Settings },
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Hauptmenü"
      className="bar fixed inset-x-0 bottom-0 z-30 h-(--bottomnav) border-t-[3px] border-(--bar-edge) bg-(--bar) text-(--bar-ink) pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="mx-auto grid h-full max-w-[480px] grid-cols-4 gap-1 p-1.5">
        {tabs.map(({ href, label, Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-0.5 border-[3px] text-sm font-extrabold ${
                  active ? "border-(--bar-edge) bg-(--accent) text-(--accent-ink) shadow-(--accent-glow)" : "border-transparent"
                }`}
              >
                <Icon size={22} strokeWidth={2.5} aria-hidden className={active ? "" : "text-(--bar-icon)"} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
