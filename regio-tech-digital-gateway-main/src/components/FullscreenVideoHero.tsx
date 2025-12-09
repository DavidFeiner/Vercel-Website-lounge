import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FullscreenVideoHeroProps {
  title?: string;
  subtitle?: string;
  videoSrc?: string;
  showCTA?: boolean;
  ctaText?: string;
  ctaHref?: string;
}

const FullscreenVideoHero = ({
  title = "Digitalisierung für die Region",
  subtitle = "Innovative IT-Lösungen für Ihre Zukunft",
  videoSrc,
  showCTA = true,
  ctaText = "Mehr erfahren",
  ctaHref = "#segments",
}: FullscreenVideoHeroProps) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary/10">
        {/* Animated glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-glow-pulse animation-delay-2000" />
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 animate-fade-in">
          {title}
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mb-8 animate-fade-in animation-delay-200">
          {subtitle}
        </p>
        
        {showCTA && (
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow animate-fade-in animation-delay-400"
          >
            <a href={ctaHref}>{ctaText}</a>
          </Button>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown className="w-8 h-8 text-muted-foreground" />
      </div>

      {videoSrc && (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          src={videoSrc}
        />
      )}
    </section>
  );
};

export default FullscreenVideoHero;
