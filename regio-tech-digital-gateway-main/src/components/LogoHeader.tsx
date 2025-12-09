import Link from "next/link";
import { Search } from "lucide-react";

const LogoHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center shadow-glow">
            <span className="text-2xl font-bold text-primary-foreground">RT</span>
          </div>
          <span className="text-2xl font-bold text-foreground tracking-tight">
            Regio Tech
          </span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-background/20 backdrop-blur-md border border-border/30 rounded-full px-4 py-2 transition-all hover:bg-background/30 hover:border-primary/50">
          <Search className="w-5 h-5 text-muted-foreground mr-2" />
          <input
            type="text"
            placeholder="Suchen..."
            className="bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground w-64"
          />
        </div>
      </div>
    </header>
  );
};

export default LogoHeader;
