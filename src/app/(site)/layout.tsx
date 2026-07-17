import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AskMeWidget } from "@/components/ask-me/AskMeWidget";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <AskMeWidget />
    </>
  );
}
