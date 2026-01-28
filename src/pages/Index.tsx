import { motion } from "framer-motion";
import BackgroundShapes from "@/components/BackgroundShapes";
import InteractionTile from "@/components/InteractionTile";
import Footer from "@/components/Footer";
import { Activity, Instagram, Linkedin, MessageCircle, Globe } from "lucide-react";

const Index = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Animated background */}
      <BackgroundShapes />

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col px-6 py-12 md:py-20">
        {/* Connection Grid */}
        <section className="flex-1 w-full max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Row 1 */}
            <InteractionTile
              label="Free Speech Test"
              subtext="Check fluency & articulation in minutes"
              href="https://test.zlaqa.com"
              icon={<Activity size={24} />}
              variant="speech"
              delay={0.2}
            />
            <InteractionTile
              label="Instagram"
              subtext="Stories of confidence & awareness"
              href="https://instagram.com/zlaqa.ai"
              icon={<Instagram size={24} />}
              variant="instagram"
              delay={0.3}
            />

            {/* Row 2 */}
            <InteractionTile
              label="LinkedIn"
              subtext="Research, vision & partnerships"
              href="https://linkedin.com/company/zlaqa"
              icon={<Linkedin size={24} />}
              variant="linkedin"
              delay={0.4}
            />
            <InteractionTile
              label="ZLAQA Community"
              subtext="Safe, stigma-free support space"
              href="https://chat.whatsapp.com/GJdRe8ZhIHBHwT3TiadtkL"
              icon={<MessageCircle size={24} />}
              variant="community"
              delay={0.5}
            />

            {/* Row 3 - Full width on mobile, centered on desktop */}
            <div className="md:col-span-2 md:max-w-md md:mx-auto md:w-full">
              <InteractionTile
                label="ZLAQA Website"
                subtext="Platform, vision & science"
                href="https://www.zlaqa.com"
                icon={<Globe size={24} />}
                variant="website"
                delay={0.6}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default Index;
