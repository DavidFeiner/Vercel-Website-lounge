import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LogoHeader from "@/components/LogoHeader";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <LogoHeader />
      <div className="flex flex-col items-center justify-center h-screen text-center px-6">
        <h1 className="text-5xl font-bold text-foreground mb-4">Seite nicht gefunden</h1>
        <p className="text-lg text-muted-foreground mb-8">Die angeforderte Seite existiert nicht.</p>
        <Button asChild variant="ghost" className="gap-2">
          <Link href="/">
            <ArrowLeft className="w-4 h-4" />
            Zurück zur Startseite
          </Link>
        </Button>
      </div>
    </div>
  );
}
