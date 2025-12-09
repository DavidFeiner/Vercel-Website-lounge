import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface PostCardProps {
  title: string;
  description?: string;
  imageSrc?: string;
  date?: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

const PostCard = ({ title, description, imageSrc, date, ctaLabel, ctaUrl }: PostCardProps) => {
  return (
    <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {date && (
          <p className="text-sm text-muted-foreground mb-2">{date}</p>
        )}
        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-3">
          {description || "Weitere Informationen folgen in Kürze."}
        </p>
        {ctaUrl ? (
          <Button
            asChild
            variant="ghost"
            className="group/btn p-0 h-auto hover:bg-transparent"
          >
            <a href={ctaUrl} target="_blank" rel="noreferrer">
              <span className="mr-2">{ctaLabel || "Mehr erfahren"}</span>
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </a>
          </Button>
        ) : (
          <Button variant="ghost" className="group/btn p-0 h-auto hover:bg-transparent" disabled>
            <span className="mr-2">{ctaLabel || "Mehr erfahren"}</span>
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        )}
      </div>
    </Card>
  );
};

export default PostCard;
