import Download from "@/components/Download";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import OpenSubsonic from "@/components/OpenSubsonic";
import Statement from "@/components/Statement";

export default function Page() {
  return (
    <main>
      <Hero />
      <Statement />
      <Features />
      <OpenSubsonic />
      <Download />
    </main>
  );
}
