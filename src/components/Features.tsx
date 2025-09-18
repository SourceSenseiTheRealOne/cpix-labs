import { TreePine, FileText, GitBranch, Settings } from "lucide-react";

export const Features = () => {
  const features = [
    {
      icon: TreePine,
      title: "CPI Tree Explorer",
      description: "Visualize full execution paths with interactive call trees showing every program invocation and instruction.",
      gradient: "from-solana-purple to-solana-blue"
    },
    {
      icon: FileText,
      title: "Anchor Log Visualizer", 
      description: "Structured, decoded logs that transform raw program logs into human-readable development insights.",
      gradient: "from-solana-blue to-solana-teal"
    },
    {
      icon: GitBranch,
      title: "Account-Diff Tracker",
      description: "Before/after state comparisons showing exactly how each instruction modified account data.",
      gradient: "from-solana-teal to-solana-purple"
    },
    {
      icon: Settings,
      title: "CI Integration",
      description: "Run inside GitHub Actions for automated testing and continuous debugging validation.",
      gradient: "from-purple-500 to-solana-purple"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            Powerful <span className="gradient-text">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Everything you need to debug Solana programs efficiently, from call tree visualization to state tracking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 animate-fade-in overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-solana text-white group-hover:scale-110 transition-transform duration-300 shadow-glow-purple">
                  <feature.icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4 font-mono group-hover:gradient-text transition-all duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature preview */}
        <div className="mt-16 terminal-window p-8 animate-fade-in">
          <div className="flex items-center gap-2 mb-6 text-sm text-muted-foreground">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="ml-2">cpix analyze --transaction 4kJ7X...</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm font-mono">
            <div>
              <div className="text-solana-purple font-semibold mb-3">📋 Instruction Breakdown</div>
              <div className="space-y-2 text-muted-foreground pl-4">
                <div>1. Initialize Swap</div>
                <div className="pl-4">├─ Accounts: 3 read, 2 write</div>
                <div className="pl-4">└─ Compute: 1,247 units</div>
                <div>2. Execute Transfer</div>
                <div className="pl-4">├─ Token Program CPI</div>
                <div className="pl-4">└─ <span className="text-green-400">Success</span></div>
              </div>
            </div>
            
            <div>
              <div className="text-solana-teal font-semibold mb-3">🔄 State Changes</div>
              <div className="space-y-2 text-muted-foreground pl-4">
                <div className="text-green-400">+ UserAccount.balance: 1,000 USDC</div>
                <div className="text-red-400">- UserAccount.sol: 0.1 SOL</div>
                <div className="text-yellow-400">± PoolAccount.reserves</div>
                <div className="text-blue-400">→ EventLog.swap_executed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};