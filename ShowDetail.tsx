import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Heart,
  Ticket,
  Star,
  Users,
  Building2,
  Sparkles,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { broadwayShows } from "@/data/broadwayShows";
import { getTheaterByName } from "@/data/theaters";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const ShowDetail = () => {
  const { id } = useParams();
  const show = broadwayShows.find((s) => s.id === id);
  const { user } = useAuth();
  const [favorited, setFavorited] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [selectedSection, setSelectedSection] = useState(0);

  // Check if show is favorited on mount
  useEffect(() => {
    if (!user || !id) return;

    const checkFavorite = async () => {
      const { data } = await supabase
        .from("favorite_shows")
        .select("id")
        .eq("user_id", user.id)
        .eq("show_id", id)
        .maybeSingle();

      setFavorited(!!data);
    };

    checkFavorite();
  }, [user, id]);

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error("Please sign in to favorite shows");
      return;
    }

    if (!id) return;

    setFavoriteLoading(true);

    if (favorited) {
      // Remove from favorites
      const { error } = await supabase
        .from("favorite_shows")
        .delete()
        .eq("user_id", user.id)
        .eq("show_id", id);

      if (error) {
        toast.error("Failed to remove from favorites");
        console.error(error);
      } else {
        setFavorited(false);
        toast.success("Removed from favorites");
      }
    } else {
      // Add to favorites
      const { error } = await supabase
        .from("favorite_shows")
        .insert({ user_id: user.id, show_id: id });

      if (error) {
        toast.error("Failed to add to favorites");
        console.error(error);
      } else {
        setFavorited(true);
        toast.success("Added to favorites!");
      }
    }

    setFavoriteLoading(false);
  };

  if (!show) {
    return (
      <Layout>
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">
            Show Not Found
          </h1>
          <Link to="/" className="text-primary hover:underline">
            Back to all shows
          </Link>
        </div>
      </Layout>
    );
  }

  const currentSection = show.seatSections[selectedSection];
  const theaterDetail = getTheaterByName(show.theater.name);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[320px] overflow-hidden">
        <img
          src={show.imageUrl}
          alt={show.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 pb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to shows
            </Link>

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold mb-3">
                  {show.genre}
                </span>
                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
                  {show.title}
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  {show.tagline}
                </p>
              </div>

              <button
                onClick={handleToggleFavorite}
                disabled={favoriteLoading}
                className={`
                  shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                  ${favorited
                    ? "bg-red-500 text-white shadow-lg shadow-red-500/30"
                    : "bg-card/80 backdrop-blur-sm border border-white/10 text-foreground hover:bg-red-500 hover:text-white"
                  }
                  disabled:opacity-50
                `}
                title={favorited ? "Remove from favorites" : "Add to favorites"}
              >
                {favoriteLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Heart className={`w-6 h-6 ${favorited ? "fill-current" : ""}`} />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="border-b border-border bg-card/50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{show.theater.name}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-accent" />
              <span>{show.runtime}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4 text-primary" />
              <span>Opened {show.openingDate}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Users className="w-4 h-4 text-accent" />
              <span>{theaterDetail?.capacity || show.theater.capacity} seats</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* About */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                About the Show
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {show.description}
              </p>
            </section>

            {/* Seating Guide */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Seating Guide
              </h2>
              <p className="text-muted-foreground mb-6">
                Select a section to see detailed recommendations
              </p>

              {/* Section Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {show.seatSections.map((section, index) => (
                  <button
                    key={section.name}
                    onClick={() => setSelectedSection(index)}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
                      ${selectedSection === index
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                      }
                    `}
                  >
                    {section.name}
                  </button>
                ))}
              </div>

              {/* Section Details */}
              <div className="glass-card p-6 animate-fade-in">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {currentSection.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {currentSection.priceRange}
                    </div>
                    <div className="flex items-center gap-1 justify-end">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < currentSection.viewRating
                              ? "text-accent fill-accent"
                              : "text-muted"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        view rating
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">
                      ✓ Pros
                    </h4>
                    <ul className="space-y-1">
                      {currentSection.pros.map((pro) => (
                        <li
                          key={pro}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-0.5">•</span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground mb-2">
                      ✗ Cons
                    </h4>
                    <ul className="space-y-1">
                      {currentSection.cons.map((con) => (
                        <li
                          key={con}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <span className="text-destructive mt-0.5">•</span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">
                        Our Recommendation
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {currentSection.recommendation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Purchase Strategies */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                Smart Purchase Strategies
              </h2>
              <div className="space-y-4">
                {show.strategies.map((strategy) => (
                  <div key={strategy.name} className="glass-card p-5">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-lg">
                            {strategy.type === "lottery" && "🎟️"}
                            {strategy.type === "rush" && "⚡"}
                            {strategy.type === "tkts" && "🎭"}
                            {strategy.type === "online" && "💻"}
                            {strategy.type === "box-office" && "🏛️"}
                          </span>
                          <h3 className="font-display text-lg font-bold text-foreground">
                            {strategy.name}
                          </h3>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              strategy.difficulty === "Easy"
                                ? "bg-green-500/20 text-green-400"
                                : strategy.difficulty === "Moderate"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {strategy.difficulty}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {strategy.description}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-lg font-bold text-primary">
                          {strategy.savings}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          potential savings
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-muted-foreground mb-3">
                      <span className="text-foreground font-medium">Best for:</span>{" "}
                      {strategy.bestFor}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {strategy.tips.map((tip) => (
                        <span
                          key={tip}
                          className="px-2 py-1 rounded-md bg-muted/50 text-xs text-muted-foreground"
                        >
                          💡 {tip}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Theater History */}
            <section>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-primary" />
                About {show.theater.name}
              </h2>
              <div className="glass-card p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-border">
                  <div>
                    <div className="text-xs text-muted-foreground">Built</div>
                    <div className="font-semibold text-foreground">
                      {theaterDetail?.openedYear || show.theater.yearBuilt}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Capacity</div>
                    <div className="font-semibold text-foreground">
                      {theaterDetail?.capacity || show.theater.capacity} seats
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="text-xs text-muted-foreground">Location</div>
                    <div className="font-semibold text-foreground text-sm">
                      {theaterDetail?.address || show.theater.address}
                    </div>
                  </div>
                </div>
                {theaterDetail?.longestRunningShow && (
                  <div className="mb-4 p-3 rounded-lg bg-primary/5 border border-primary/20">
                    <div className="text-xs text-muted-foreground mb-1">Longest Running Show</div>
                    <div className="font-semibold text-foreground">{theaterDetail.longestRunningShow}</div>
                  </div>
                )}
                <p className="text-muted-foreground leading-relaxed">
                  {theaterDetail?.historyBlurb || show.theater.history}
                </p>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pricing Comparison */}
            <div className="glass-card p-5 sticky top-24">
              <h3 className="font-display text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Ticket className="w-5 h-5 text-primary" />
                Where to Buy
              </h3>

              <div className="space-y-3">
                {show.pricing.map((option) => (
                  <div
                    key={option.platform}
                    className="p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-foreground text-sm">
                        {option.platform}
                      </span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold">
                        {option.priceRange}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          option.availability === "High"
                            ? "bg-green-500/20 text-green-400"
                            : option.availability === "Medium"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {option.availability} avail.
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {option.notes}
                    </p>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary flex items-center justify-center gap-2">
                <Ticket className="w-5 h-5" />
                Find Best Price
              </button>
            </div>

            {/* Show Times */}
            <div className="glass-card p-5">
              <h3 className="font-display text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                Show Times
              </h3>
              <div className="space-y-2">
                {show.showTimes.map((time) => (
                  <div
                    key={time}
                    className="px-3 py-2 rounded-lg bg-muted/30 text-sm text-muted-foreground"
                  >
                    {time}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ShowDetail;
