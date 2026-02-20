import { useSearchParams } from "react-router-dom";
import { Search, Filter, SlidersHorizontal, DollarSign, Calendar } from "lucide-react";
import Layout from "@/components/Layout";
import ShowCard from "@/components/ShowCard";
import { broadwayShows } from "@/data/broadwayShows";

const Results = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  // Simulate search results
  const results = broadwayShows.filter(
    (show) =>
      show.title.toLowerCase().includes(query.toLowerCase()) ||
      show.theater.name.toLowerCase().includes(query.toLowerCase()) ||
      show.genre.toLowerCase().includes(query.toLowerCase()) ||
      show.description.toLowerCase().includes(query.toLowerCase())
  );

  // If no specific search, show all
  const displayResults = query ? results : broadwayShows;

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground">
                {query ? `Results for "${query}"` : "All Shows"}
              </h1>
              <p className="text-muted-foreground">
                {displayResults.length} show{displayResults.length !== 1 ? "s" : ""}{" "}
                found in the Theater District
              </p>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex items-center gap-3 mt-6">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300">
              <Calendar className="w-4 h-4" />
              Date
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300">
              <DollarSign className="w-4 h-4" />
              Budget
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300">
              <SlidersHorizontal className="w-4 h-4" />
              Genre
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all duration-300">
              <Filter className="w-4 h-4" />
              Strategy
            </button>
          </div>
        </div>

        {/* Results Grid */}
        {displayResults.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {displayResults.map((show, index) => (
              <div key={show.id} style={{ animationDelay: `${index * 0.1}s` }}>
                <ShowCard show={show} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-6">
              <Search className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              No shows found
            </h3>
            <p className="text-muted-foreground max-w-md">
              We couldn't find any shows matching "{query}". Try searching for a
              different title, theater, or genre.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Results;
