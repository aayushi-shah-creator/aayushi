import { ArrowUp } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

export function Footer() {
  return (
    <footer className="bg-secondary/50 py-8 border-t border-border">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <p className="text-xs text-muted-foreground/60">
          © {new Date().getFullYear()} Aayushi Shah. All rights reserved.
        </p>

        <ScrollLink
          to="hero"
          smooth={true}
          duration={1000}
          className="cursor-pointer group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          Back to Top
          <div className="p-2 rounded-full bg-background border border-border/50 group-hover:-translate-y-1 transition-transform">
            <ArrowUp size={16} />
          </div>
        </ScrollLink>
      </div>
    </footer>
  );
}
