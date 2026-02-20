import { Sparkles, Theater, Ticket, TrendingUp } from "lucide-react";
import Layout from "@/components/Layout";
import SearchBar from "@/components/SearchBar";
import ShowCard from "@/components/ShowCard";
import { broadwayShows } from "@/data/broadwayShows";

const Index = () => {
  return (
    <Layout>
      {/* Playbill Header Banner */}
      <div className="w-full">
        <img 
          src="/images/playbill-bg.png" 
          alt="Playbill" 
          className="w-full h-auto"
        />
      </div>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-card" />

        {/* Decorative elements */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

        <div className="relative container mx-auto px-6 text-center space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium animate-fade-in">
            <Sparkles className="w-4 h-4" />
            Smart Broadway Planning
          </div>

          {/* Heading */}
          <div className="space-y-4 animate-slide-up">
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground normal-case">
              Find the best seats at the{" "}
              <span className="gradient-text">best prices!</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Compare tickets, explore seat views, and discover smart strategies
              to see Broadway's hottest shows without breaking the bank.
            </p>
          </div>

          {/* Search Bar */}
          <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <SearchBar />
          </div>

          {/* Quick stats */}
          <div
            className="flex items-center justify-center gap-8 pt-6 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <Theater className="w-5 h-5 text-primary" />
              <span className="text-sm">Theater District</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Ticket className="w-5 h-5 text-accent" />
              <span className="text-sm">Real-time Pricing</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span className="text-sm">Savings Strategies</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Shows Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-3xl font-bold text-foreground">
              Now Playing
            </h2>
            <p className="text-muted-foreground mt-1">
              Current Broadway productions in the Theater District
            </p>
            <p className="text-xs text-muted-foreground/60 mt-2 flex items-center gap-1.5">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent/70" />
              Last updated February 19, 2026
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {broadwayShows.map((show, index) => (
            <div key={show.id} style={{ animationDelay: `${index * 0.15}s` }}>
              <ShowCard show={show} />
            </div>
          ))}
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="container mx-auto px-6 py-12">
        <div className="glass-card p-8">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">
            💡 Smart Ticket Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-xl">🎟️</span>
              </div>
              <h3 className="font-semibold text-foreground">Try the Lottery</h3>
              <p className="text-sm text-muted-foreground">
                Most shows offer digital lotteries with tickets as low as $30-45.
                Enter daily for better odds!
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                <span className="text-xl">📅</span>
              </div>
              <h3 className="font-semibold text-foreground">Go Midweek</h3>
              <p className="text-sm text-muted-foreground">
                Tuesday through Thursday performances typically offer 10-20% savings
                over weekend shows.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                <span className="text-xl">🎭</span>
              </div>
              <h3 className="font-semibold text-foreground">Visit TKTS</h3>
              <p className="text-sm text-muted-foreground">
                The iconic Times Square booth offers same-day tickets at 20-50% off.
                Best for flexible schedules.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
