import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter, Dribbble } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { Section } from "./sections/section";

const socialLinks = [
  { href: "#", icon: <Twitter />, ariaLabel: "Twitter" },
  { href: "#", icon: <Linkedin />, ariaLabel: "LinkedIn" },
  { href: "#", icon: <Github />, ariaLabel: "GitHub" },
  { href: "#", icon: <Dribbble />, ariaLabel: "Dribbble" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-secondary/30">
      <Section id="footer-content" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <Link href="#home" className="inline-block mb-4">
              <Logo className="h-8 w-auto" />
            </Link>
            <p className="text-muted-foreground text-base max-w-sm">
              Transforming market noise into quantifiable alpha. The AI-native command center for elite crypto traders.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-3 lg:col-span-2">
            <div className="flex flex-col gap-4">
              <h3 className="font-semibold text-foreground">Platform</h3>
              {NAV_LINKS.slice(0, 4).map((link) => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-4">
               <h3 className="font-semibold text-foreground">Company</h3>
               {NAV_LINKS.slice(4, 8).map((link) => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
             <div className="flex flex-col gap-4">
               <h3 className="font-semibold text-foreground">Resources</h3>
               {NAV_LINKS.slice(8).map((link) => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-primary transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <div className="container">
         <div className="border-t py-6 flex flex-col sm:flex-row items-center justify-between">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Surf Insights. All rights reserved.
            </p>
            <div className="flex items-center gap-2 mt-4 sm:mt-0">
              {socialLinks.map((social) => (
                <Button key={social.ariaLabel} variant="ghost" size="icon" asChild>
                  <a href={social.href} aria-label={social.ariaLabel} target="_blank" rel="noopener noreferrer">
                    {social.icon}
                  </a>
                </Button>
              ))}
            </div>
          </div>
      </div>
    </footer>
  );
}