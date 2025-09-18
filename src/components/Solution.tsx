import { CheckCircle, Zap, Eye } from "lucide-react";

export const Solution = () => {
  const benefits = [
    {
      icon: Eye,
      title: "Clear Visibility",
      description: "See exactly what happened at every instruction level"
    },
    {
      icon: Zap,
      title: "Fast Debugging",
      description: "Identify issues in seconds, not hours"
    },
    {
      icon: CheckCircle,
      title: "Developer Friendly",
      description: "Intuitive interface designed for Solana developers"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            Our Solution — <span className="gradient-text">CPIx</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            CPIx reconstructs instruction-level CPI call trees, decodes Anchor logs into human-readable flows, 
            and computes account diffs per instruction. A single tool to make Solana debugging clear, fast, 
            and developer-friendly.
          </p>
        </div>

        {/* Main solution visual */}
        <div className="mb-16 relative">
          <div className="terminal-window p-8 max-w-4xl mx-auto animate-fade-in">
            <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="ml-2">CPIx Dashboard</span>
            </div>
            
            <div className="space-y-4 text-sm font-mono">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-solana-purple font-semibold mb-2">🌳 CPI Call Tree</div>
                  <div className="pl-4 space-y-1 text-muted-foreground">
                    <div>├─ swap_router::swap()</div>
                    <div>│  ├─ token::transfer()</div>
                    <div>│  └─ amm::calculate_price()</div>
                    <div>└─ event::emit_swap()</div>
                  </div>
                </div>
                
                <div>
                  <div className="text-solana-teal font-semibold mb-2">📊 Account Diffs</div>
                  <div className="pl-4 space-y-1 text-muted-foreground">
                    <div className="text-green-400">+ 1,000 USDC (user)</div>
                    <div className="text-red-400">- 0.1 SOL (user)</div>
                    <div className="text-yellow-400">± Pool liquidity</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group p-8 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-solana text-white group-hover:scale-110 transition-transform duration-300 shadow-glow-purple">
                <benefit.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-mono">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};