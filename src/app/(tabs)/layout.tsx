import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar />
      <main className="mx-auto min-h-dvh max-w-[480px] pt-(--topbar) pb-(--bottomnav)">{children}</main>
      <BottomNav />
    </>
  );
}
