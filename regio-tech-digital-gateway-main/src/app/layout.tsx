import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Regio Tech",
  description: "Digitalisierung für die Region",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
