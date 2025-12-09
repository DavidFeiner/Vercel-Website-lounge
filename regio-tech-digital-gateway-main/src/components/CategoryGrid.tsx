import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

export interface CategoryCard {
  slug: string;
  title: string;
  description?: string;
  icon?: string;
}

const CategoryGrid = ({ categories }: { categories: CategoryCard[] }) => {
  return (
    <section id="segments" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Unsere Bereiche
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Entdecken Sie unsere spezialisierten IT-Lösungen für verschiedene Branchen
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories?.length ? (
            categories.map((category, index) => (
              <Link
                key={category.slug}
                href={`/segment/${category.slug}`}
                className="group animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="relative h-full p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow hover:scale-105 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <div className="text-5xl mb-4">{category.icon || "✨"}</div>
                    <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {category.description || "Mehr erfahren"}
                    </p>
                    <div className="flex items-center text-primary group-hover:translate-x-2 transition-transform">
                      <span className="mr-2">Mehr erfahren</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center text-muted-foreground">
              Inhalte werden vorbereitet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
