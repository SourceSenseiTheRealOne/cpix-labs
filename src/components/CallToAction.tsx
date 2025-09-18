import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Bell, Users, Rocket } from "lucide-react";
import { useState } from "react";

export const CallToAction = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would integrate with an email service
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,69,255,0.1),transparent_70%)]" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="animate-fade-in-up">
          {/* Icon */}
          <div className="mb-8 inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-solana shadow-glow-purple">
            <Rocket className="w-10 h-10 text-white" />
          </div>
          
          {/* Main headline */}
          <h2 className="text-5xl md:text-6xl font-bold mb-6 font-mono">
            Build <span className="gradient-text">With Us</span>
          </h2>
          
          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            We're launching in 3 months. Join the beta and help shape the future of Solana debugging.
          </p>

          {/* Email signup form */}
          {!isSubscribed ? (
            <form onSubmit={handleSubmit} className="mb-12">
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 bg-card/50 border-border focus:border-solana-purple font-mono"
                />
                <Button 
                  type="submit"
                  variant="gradient" 
                  size="lg"
                  className="group whitespace-nowrap"
                >
                  Sign Up for Updates
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </form>
          ) : (
            <div className="mb-12 p-6 rounded-xl border border-green-500/20 bg-green-500/10 max-w-md mx-auto">
              <div className="flex items-center gap-3 text-green-400">
                <Bell className="w-5 h-5" />
                <span className="font-mono">Thanks! We'll keep you updated.</span>
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold font-mono gradient-text mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Developers Interested</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-mono gradient-text mb-2">3</div>
              <div className="text-sm text-muted-foreground">Months to Launch</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold font-mono gradient-text mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Open Source</div>
            </div>
          </div>
        </div>

        {/* Community preview */}
        <div className="mt-16 terminal-window p-6 max-w-2xl mx-auto animate-fade-in">
          <div className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>Early Access Community</span>
          </div>
          <div className="space-y-2 text-sm font-mono text-left">
            <div className="text-solana-purple"># 🚀 Welcome to CPIx Beta!</div>
            <div className="text-muted-foreground">• Get early access to debugging tools</div>
            <div className="text-muted-foreground">• Direct feedback channel with developers</div>
            <div className="text-muted-foreground">• Shape the future of Solana tooling</div>
            <div className="text-muted-foreground">• Priority support and documentation</div>
            <div className="text-green-400 mt-4">Ready to debug smarter? Let's build together! 🛠️</div>
          </div>
        </div>
      </div>
    </section>
  );
};