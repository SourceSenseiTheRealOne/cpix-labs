import { Button } from "@/components/ui/button";
import { Terminal, Github, Twitter } from "lucide-react";

export const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-solana flex items-center justify-center">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-mono gradient-text">CPIx Labs</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors font-mono">
              Features
            </a>
            <a href="#roadmap" className="text-muted-foreground hover:text-foreground transition-colors font-mono">
              Roadmap
            </a>
            <a href="#docs" className="text-muted-foreground hover:text-foreground transition-colors font-mono">
              Docs
            </a>
          </div>

          {/* CTA & Social */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="w-8 h-8">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
            <Button variant="gradient" size="sm" className="font-mono">
              Join Beta
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};