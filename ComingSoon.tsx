import { Calendar, MapPin, Clock, Sparkles } from "lucide-react";
import Layout from "@/components/Layout";
import { comingSoonShows } from "@/data/comingSoonShows";
import { getTheaterByName } from "@/data/theaters";

const ComingSoon = () => {
  // Group shows by month
  const showsByMonth = comingSoonShows.reduce((acc, show) => {
    const date = new Date(show.previewDate);
    const monthYear = date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    if (!acc[monthYear]) {
      acc[monthYear] = [];
    }
    acc[monthYear].push(show);
    return acc;
  }, {} as Record<string, typeof comingSoonShows>);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Upcoming Productions
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Coming Soon to Broadway
            </h1>
            <p className="text-lg text-muted-foreground">
              Get ready for these exciting new and returning productions hitting the Great White Way
            </p>
          </div>
        </div>
      </section>

      {/* Shows List */}
      <section className="container mx-auto px-6 pb-16">
        <div className="space-y-12">
          {Object.entries(showsByMonth).map(([monthYear, shows]) => (
            <div key={monthYear}>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
                <Calendar className="w-6 h-6 text-primary" />
                {monthYear}
              </h2>
              <div className="grid gap-4">
                {shows.map((show) => {
                  const theaterDetail = getTheaterByName(show.theater);
                  return (
                    <div
                      key={show.id}
                      className="glass-card p-6 hover:bg-muted/30 transition-all duration-300 group"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-start gap-3 mb-2">
                            <h3 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                              {show.title}
                            </h3>
                            {show.genre && (
                              <span className="shrink-0 px-2 py-0.5 rounded-full bg-accent/20 text-accent text-xs font-medium">
                                {show.genre}
                              </span>
                            )}
                          </div>
                          {show.description && (
                            <p className="text-muted-foreground text-sm mb-3 max-w-2xl">
                              {show.description}
                            </p>
                          )}
                          <div className="flex flex-wrap items-center gap-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <MapPin className="w-4 h-4 text-primary" />
                              <span>{show.theater}</span>
                              {theaterDetail && (
                                <span className="text-xs text-muted-foreground/60">
                                  ({theaterDetail.capacity} seats)
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                            <Clock className="w-4 h-4 text-accent" />
                            Previews Begin
                          </div>
                          <div className="font-display text-lg font-bold text-primary">
                            {new Date(show.previewDate).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default ComingSoon;
