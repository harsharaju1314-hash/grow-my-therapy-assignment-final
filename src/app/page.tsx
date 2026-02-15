
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Specialties } from "@/components/sections/Specialties";
import { NotAlone } from "@/components/sections/NotAlone";
import { MeetTherapist } from "@/components/sections/MeetTherapist";
import { FAQ } from "@/components/sections/FAQ";
import { StartToday } from "@/components/sections/StartToday";

import { Office } from "@/components/sections/Office";
import { Footer } from "@/components/layout/Footer";

import { ProfessionalBackground } from "@/components/sections/ProfessionalBackground";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-secondary selection:text-secondary-foreground">
      <Navbar />
      <Hero />
      <About />
      <Specialties />
      <NotAlone />
      <MeetTherapist />
      <FAQ />
      <ProfessionalBackground />
      <Office />
      <StartToday />
      <Footer />
    </main>
  );
}
