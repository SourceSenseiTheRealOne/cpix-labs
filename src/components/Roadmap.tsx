import { Calendar, Code, Eye, Rocket } from "lucide-react";

export const Roadmap = () => {
  const milestones = [
    {
      icon: Code,
      month: "Month 1",
      title: "Rust Engine + CLI Prototype",
      description: "Core transaction replay engine with basic CPI tracking and command-line interface",
      status: "in-progress"
    },
    {
      icon: Eye,
      month: "Month 2", 
      title: "Visualization Dashboard + Account Diffs",
      description: "Web interface with interactive call trees and comprehensive account state tracking",
      status: "planned"
    },
    {
      icon: Rocket,
      month: "Month 3",
      title: "CI Integration + Open-Source Release",
      description: "GitHub Actions integration, public repository, and community-driven development",
      status: "planned"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            Development <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our timeline to revolutionize Solana debugging with transparent development and community feedback.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-solana transform -translate-x-1/2" />
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <div 
                key={index}
                className={`flex flex-col md:flex-row items-center gap-8 animate-fade-in ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Content */}
                <div className="flex-1 max-w-lg">
                  <div className={`p-8 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 ${
                    index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                  }`}>
                    <div className="flex items-center gap-3 mb-4">
                      <Calendar className="w-5 h-5 text-solana-purple" />
                      <span className="text-sm font-mono text-solana-purple font-semibold">
                        {milestone.month}
                      </span>
                      {milestone.status === 'in-progress' && (
                        <span className="px-2 py-1 text-xs font-mono bg-green-500/20 text-green-400 rounded-full">
                          In Progress
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 font-mono">
                      {milestone.title}
                    </h3>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Timeline node */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-solana flex items-center justify-center shadow-glow-purple">
                    <milestone.icon className="w-8 h-8 text-white" />
                  </div>
                  {/* Connector lines */}
                  <div className="hidden md:block absolute top-1/2 left-full w-8 h-0.5 bg-gradient-solana transform -translate-y-1/2" />
                  <div className="hidden md:block absolute top-1/2 right-full w-8 h-0.5 bg-gradient-solana transform -translate-y-1/2" />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 max-w-lg hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="inline-flex items-center gap-4 p-6 rounded-xl border border-border bg-card/50 backdrop-blur">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-mono text-muted-foreground">Research Complete</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-solana-purple" />
              <span className="text-sm font-mono text-muted-foreground">Currently Building</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-border" />
              <span className="text-sm font-mono text-muted-foreground">Upcoming</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};