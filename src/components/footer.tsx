import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="#home">
            <Logo className="h-6 w-auto" />
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {currentYear} Surf Insights. All rights reserved.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Built with insights.
        </p>
      </div>
    </footer>
  );
}
