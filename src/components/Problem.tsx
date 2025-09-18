import { AlertTriangle, Bug, Clock } from "lucide-react";

export const Problem = () => {
  const painPoints = [
    {
      icon: Bug,
      title: "Opaque Error Codes",
      description: "Cryptic messages that don't tell you what actually went wrong"
    },
    {
      icon: AlertTriangle,
      title: "Nested CPI Calls", 
      description: "Complex execution paths hidden behind abstraction layers"
    },
    {
      icon: Clock,
      title: "Manual State Tracking",
      description: "Tedious account diff analysis across multiple instructions"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            The <span className="gradient-text">Debugging Pain</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Solana developers face opaque error codes, deeply nested CPI calls, and manual state tracking. 
            These slow down development, increase audit costs, and discourage new builders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {painPoints.map((point, index) => (
            <div 
              key={index}
              className="group p-8 rounded-xl border border-border bg-card/50 backdrop-blur hover:bg-card/80 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-destructive/20 text-destructive group-hover:scale-110 transition-transform duration-300">
                <point.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-4 font-mono">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};