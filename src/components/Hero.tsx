import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-dark" />
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-in-up">
        {/* Terminal icon with glow */}
        <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-solana shadow-glow-purple">
          <Terminal className="w-8 h-8 text-white" />
        </div>
        
        {/* Main headline */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-mono">
          Debug Solana{" "}
          <span className="gradient-text">Smarter</span>
        </h1>
        
        {/* Subtext */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Instruction-level CPI Debugger, Anchor Log Visualizer & Account-Diff Explorer.
        </p>
        
        {/* CTA Button */}
        <Button 
          variant="gradient" 
          size="xl" 
          className="group"
        >
          Join the Beta
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
        
        {/* Code snippet preview */}
        <div className="mt-16 terminal-window p-6 text-left max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="ml-2">cpix debug transaction</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-green-400">$ cpix debug 4kJ7X...</div>
            <div className="text-muted-foreground">├─ Program: TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</div>
            <div className="text-muted-foreground">├─ Instruction: Transfer</div>
            <div className="text-solana-purple">│  ├─ Amount: 1,000 USDC</div>
            <div className="text-solana-teal">│  └─ Account diff: +1,000 USDC</div>
            <div className="text-green-400">└─ Status: Success ✓</div>
          </div>
        </div>
      </div>
    </section>
  );
};