import { HeroSection } from "@/components/hero-section";
import { GiftBoxes } from "@/components/gift-boxes";
import { BirthdayCake3D } from "@/components/birthday-cake-3d";
import { MessageCard } from "@/components/message-card";
import { HeadlineSection } from "@/components/headline-section";
import { PhotoGallery } from "@/components/photo-gallery";
import { AppFooter } from "@/components/footer";
import MusicControl from "@/components/music-control";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background overflow-x-hidden">
      <main className="flex-1">
        <HeroSection />

        <section id="gifts" className="py-16 sm:py-24 px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary-foreground">
              A Few Wishes For You
            </h2>
            <GiftBoxes />
          </div>
        </section>

        <section id="blessings" className="py-16 sm:py-24 bg-card">
          <div className="container mx-auto">
             <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary-foreground">
              A Special Cake For You
            </h2>
            <BirthdayCake3D />
          </div>
        </section>
        
        <section id="message" className="py-16 sm:py-24 px-4">
          <div className="container mx-auto">
             <MessageCard />
          </div>
        </section>

        <section id="gallery" className="py-16 sm:py-24 bg-card px-4">
          <div className="container mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary-foreground">
              Memorable Moments
            </h2>
            <PhotoGallery />
          </div>
        </section>

        <section id="final-wish" className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <HeadlineSection />
          </div>
        </section>

      </main>
      <AppFooter />
      <MusicControl />
    </div>
  );
}
