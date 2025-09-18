import { Database, Cpu, Globe, BarChart3 } from "lucide-react";

export const Architecture = () => {
  const components = [
    {
      icon: Database,
      title: "Solana RPC",
      description: "Connects to RPC or Surfpool for transaction data"
    },
    {
      icon: Cpu, 
      title: "Rust Engine",
      description: "Replays transactions with instruction-level tracing"
    },
    {
      icon: Globe,
      title: "Anchor IDLs",
      description: "Decodes program logs into readable formats"
    },
    {
      icon: BarChart3,
      title: "Next.js Dashboard", 
      description: "Visualizes results with interactive interfaces"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            CPIx connects to Solana RPC or Surfpool, replays transactions with a Rust engine, 
            decodes logs with Anchor IDLs, computes state diffs, and visualizes results in a Next.js dashboard.
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="mb-16 relative">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {components.map((component, index) => (
              <div key={index} className="flex flex-col items-center animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                {/* Component box */}
                <div className="group relative p-6 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 min-w-[200px]">
                  <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-solana text-white group-hover:scale-110 transition-transform duration-300 shadow-glow-purple">
                    <component.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 font-mono">{component.title}</h3>
                  <p className="text-sm text-muted-foreground">{component.description}</p>
                </div>

                {/* Arrow (except for last item) */}
                {index < components.length - 1 && (
                  <div className="hidden md:block absolute right-[-2rem] top-1/2 transform -translate-y-1/2">
                    <div className="w-8 h-0.5 bg-gradient-solana" />
                    <div className="absolute right-0 top-[-3px] w-0 h-0 border-l-[6px] border-l-solana-teal border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technical Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="terminal-window p-6 animate-fade-in">
            <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
              <span className="text-solana-purple">●</span>
              <span>Rust Processing Engine</span>
            </div>
            <div className="space-y-2 text-sm font-mono text-muted-foreground">
              <div>• Transaction replay & simulation</div>
              <div>• Instruction-level state tracking</div>
              <div>• Cross-program invocation mapping</div>
              <div>• Account difference computation</div>
              <div>• Log parsing & event extraction</div>
            </div>
          </div>

          <div className="terminal-window p-6 animate-fade-in">
            <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
              <span className="text-solana-teal">●</span>
              <span>Dashboard Features</span>
            </div>
            <div className="space-y-2 text-sm font-mono text-muted-foreground">
              <div>• Interactive call tree visualization</div>
              <div>• Real-time log stream analysis</div>
              <div>• Account state diff comparison</div>
              <div>• Program interaction flow charts</div>
              <div>• Export & sharing capabilities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};