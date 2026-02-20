import { useState, useEffect } from "react";
import { Calendar, Plus, Theater, Ticket, History, Pencil, Trash2, X, Check, LogIn, Heart, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import ShowCard from "@/components/ShowCard";
import { broadwayShows, BroadwayShow } from "@/data/broadwayShows";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface HistoryShow {
  id: string;
  title: string;
  theater: string;
  date: string;
  ticketPrice: number;
  seat: string | null;
  purchaseMethod: string | null;
  showTime: string | null;
  createdAt: string;
}

type SortField = "title" | "date" | "ticketPrice" | "createdAt";
type SortDirection = "asc" | "desc";

const SHOW_TIMES = [
  { value: "", label: "Select time..." },
  { value: "matinee-1pm", label: "1:00 PM Matinee" },
  { value: "matinee-2pm", label: "2:00 PM Matinee" },
  { value: "matinee-3pm", label: "3:00 PM Matinee" },
  { value: "evening-7pm", label: "7:00 PM Evening" },
  { value: "evening-730pm", label: "7:30 PM Evening" },
  { value: "evening-8pm", label: "8:00 PM Evening" },
];

const PURCHASE_METHODS = [
  { value: "", label: "Select method..." },
  { value: "lottery", label: "Lottery" },
  { value: "rush", label: "Rush" },
  { value: "tkts", label: "TKTS Booth" },
  { value: "online", label: "Online" },
  { value: "box-office", label: "Box Office" },
  { value: "resale", label: "Resale (StubHub, etc.)" },
  { value: "comp", label: "Comp/Gift" },
  { value: "other", label: "Other" },
];

const MyShows = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  // Saved shows from database
  const [savedShows, setSavedShows] = useState<BroadwayShow[]>([]);
  const [loadingSaved, setLoadingSaved] = useState(true);
  
  // Favorite shows from database
  const [favoriteShows, setFavoriteShows] = useState<BroadwayShow[]>([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  
  // Show history state
  const [showHistory, setShowHistory] = useState<HistoryShow[]>([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  
  // Form state
  const [formTitle, setFormTitle] = useState("");
  const [formTheater, setFormTheater] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formSeat, setFormSeat] = useState("");
  const [formPurchaseMethod, setFormPurchaseMethod] = useState("");
  const [formShowTime, setFormShowTime] = useState("");

  // Fetch saved shows from database
  useEffect(() => {
    if (!user) {
      setSavedShows([]);
      setLoadingSaved(false);
      return;
    }

    const fetchSavedShows = async () => {
      const { data, error } = await supabase
        .from("saved_shows")
        .select("show_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching saved shows:", error);
        toast.error("Failed to load saved shows");
      } else if (data) {
        const showIds = data.map((s) => s.show_id);
        const shows = broadwayShows.filter((show) => showIds.includes(show.id));
        setSavedShows(shows);
      }
      setLoadingSaved(false);
    };

    fetchSavedShows();
  }, [user]);

  // Fetch favorite shows from database
  useEffect(() => {
    if (!user) {
      setFavoriteShows([]);
      setLoadingFavorites(false);
      return;
    }

    const fetchFavoriteShows = async () => {
      const { data, error } = await supabase
        .from("favorite_shows")
        .select("show_id")
        .eq("user_id", user.id);

      if (error) {
        console.error("Error fetching favorite shows:", error);
        toast.error("Failed to load favorites");
      } else if (data) {
        const showIds = data.map((s) => s.show_id);
        const shows = broadwayShows.filter((show) => showIds.includes(show.id));
        setFavoriteShows(shows);
      }
      setLoadingFavorites(false);
    };

    fetchFavoriteShows();
  }, [user]);

  // Fetch show history from database
  useEffect(() => {
    if (!user) {
      setShowHistory([]);
      setLoadingHistory(false);
      return;
    }

    const fetchHistory = async () => {
      const { data, error } = await supabase
        .from("show_history")
        .select("*")
        .eq("user_id", user.id)
        .order("date_attended", { ascending: false });

      if (error) {
        console.error("Error fetching history:", error);
        toast.error("Failed to load show history");
      } else if (data) {
        setShowHistory(
          data.map((h) => ({
            id: h.id,
            title: h.title,
            theater: h.theater,
            date: h.date_attended,
            ticketPrice: Number(h.ticket_price),
            seat: h.seat,
            purchaseMethod: h.purchase_method,
            showTime: h.show_time,
            createdAt: h.created_at,
          }))
        );
      }
      setLoadingHistory(false);
    };

    fetchHistory();
  }, [user]);

  // Calculate real stats
  const upcomingCount = savedShows.length;
  const favoritesCount = favoriteShows.length;
  const showsSeenCount = showHistory.length;
  const theatersVisited = new Set(showHistory.map((s) => s.theater)).size;
  const totalSpent = showHistory.reduce((sum, s) => sum + s.ticketPrice, 0);

  // Sort history
  const sortedHistory = [...showHistory].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case "title":
        comparison = a.title.localeCompare(b.title);
        break;
      case "date":
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
        break;
      case "ticketPrice":
        comparison = a.ticketPrice - b.ticketPrice;
        break;
      case "createdAt":
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
    }
    return sortDirection === "asc" ? comparison : -comparison;
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };


  const resetForm = () => {
    setFormTitle("");
    setFormTheater("");
    setFormDate("");
    setFormPrice("");
    setFormSeat("");
    setFormPurchaseMethod("");
    setFormShowTime("");
  };

  const handleAddShow = async () => {
    if (!user) return;
    if (!formTitle.trim() || !formTheater.trim() || !formDate || !formPrice) return;

    const { data, error } = await supabase
      .from("show_history")
      .insert({
        user_id: user.id,
        title: formTitle.trim(),
        theater: formTheater.trim(),
        date_attended: formDate,
        ticket_price: parseFloat(formPrice) || 0,
        seat: formSeat.trim() || null,
        purchase_method: formPurchaseMethod || null,
        show_time: formShowTime || null,
      })
      .select()
      .single();

    if (error) {
      toast.error("Failed to add show");
      console.error(error);
      return;
    }

    setShowHistory([
      {
        id: data.id,
        title: data.title,
        theater: data.theater,
        date: data.date_attended,
        ticketPrice: Number(data.ticket_price),
        seat: data.seat,
        purchaseMethod: data.purchase_method,
        showTime: data.show_time,
        createdAt: data.created_at,
      },
      ...showHistory,
    ]);
    resetForm();
    setIsAddDialogOpen(false);
    toast.success("Show added to history!");
  };

  const handleEditShow = (show: HistoryShow) => {
    setEditingId(show.id);
    setFormTitle(show.title);
    setFormTheater(show.theater);
    setFormDate(show.date);
    setFormPrice(show.ticketPrice.toString());
    setFormSeat(show.seat || "");
    setFormPurchaseMethod(show.purchaseMethod || "");
    setFormShowTime(show.showTime || "");
  };

  const handleSaveEdit = async (id: string) => {
    if (!user) return;

    const { error } = await supabase
      .from("show_history")
      .update({
        title: formTitle.trim(),
        theater: formTheater.trim(),
        date_attended: formDate,
        ticket_price: parseFloat(formPrice) || 0,
        seat: formSeat.trim() || null,
        purchase_method: formPurchaseMethod || null,
        show_time: formShowTime || null,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      toast.error("Failed to update show");
      console.error(error);
      return;
    }

    setShowHistory(
      showHistory.map((s) =>
        s.id === id
          ? {
              ...s,
              title: formTitle.trim(),
              theater: formTheater.trim(),
              date: formDate,
              ticketPrice: parseFloat(formPrice) || 0,
              seat: formSeat.trim() || null,
              purchaseMethod: formPurchaseMethod || null,
              showTime: formShowTime || null,
            }
          : s
      )
    );
    setEditingId(null);
    resetForm();
    toast.success("Show updated!");
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  const handleRemoveFavorite = async (showId: string) => {
    if (!user) return;

    const { error } = await supabase
      .from("favorite_shows")
      .delete()
      .eq("user_id", user.id)
      .eq("show_id", showId);

    if (error) {
      toast.error("Failed to remove from favorites");
      console.error(error);
      return;
    }

    setFavoriteShows(favoriteShows.filter((s) => s.id !== showId));
    toast.success("Removed from favorites");
  };

  const handleDeleteShow = async (id: string) => {
    if (!user) return;

    const { error } = await supabase
      .from("show_history")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      toast.error("Failed to delete show");
      console.error(error);
      return;
    }

    setShowHistory(showHistory.filter((s) => s.id !== id));
    toast.success("Show removed from history");
  };

  // Show login prompt if not authenticated
  if (!authLoading && !user) {
    return (
      <Layout>
        <div className="container mx-auto px-6 py-12">
          <div className="flex flex-col items-center justify-center py-20 text-center glass-card animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <LogIn className="w-10 h-10 text-primary" />
            </div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              Sign in to track your shows
            </h3>
            <p className="text-muted-foreground max-w-md mb-6">
              Create an account to save shows, track your Broadway journey, and keep a history of
              all the productions you've seen.
            </p>
            <Link
              to="/auth"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium hover:opacity-90 transition-opacity glow-primary"
            >
              <LogIn className="w-5 h-5" />
              Sign In or Create Account
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-10 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-primary">
                <Theater className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-foreground">My Shows</h1>
                <p className="text-muted-foreground">Track your Broadway journey</p>
              </div>
            </div>

            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity glow-primary"
            >
              <Plus className="w-4 h-4" />
              Find Shows
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-10">
          <div className="glass-card p-6 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{upcomingCount}</p>
                <p className="text-sm text-muted-foreground">Saved</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "0.05s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{favoritesCount}</p>
                <p className="text-sm text-muted-foreground">Favorites</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <History className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{showsSeenCount}</p>
                <p className="text-sm text-muted-foreground">Shows Seen</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "0.15s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Theater className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{theatersVisited}</p>
                <p className="text-sm text-muted-foreground">Theaters</p>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Ticket className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">
                  ${totalSpent.toFixed(2)}
                </p>
                <p className="text-sm text-muted-foreground">Spent</p>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Shows */}
        <div className="mb-12">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6">Saved Shows</h2>

          {loadingSaved ? (
            <div className="glass-card p-6">
              <p className="text-center text-muted-foreground py-8">Loading saved shows...</p>
            </div>
          ) : savedShows.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {savedShows.map((show, index) => (
                <div key={show.id} style={{ animationDelay: `${index * 0.1}s` }}>
                  <ShowCard show={show} isSaved={true} />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center glass-card animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-6">
                <Theater className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                No saved shows yet
              </h3>
              <p className="text-muted-foreground max-w-md mb-6">
                Start exploring Broadway and save shows you're interested in. They'll appear here
                for easy planning.
              </p>
              <Link
                to="/"
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium hover:opacity-90 transition-opacity glow-primary"
              >
                <Plus className="w-5 h-5" />
                Discover Shows
              </Link>
            </div>
          )}
        </div>

        {/* Favorite Shows */}
        <div className="mb-12">
          <h2 className="font-display text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500" />
            Favorites
          </h2>

          {loadingFavorites ? (
            <div className="glass-card p-6">
              <p className="text-center text-muted-foreground py-8">Loading favorites...</p>
            </div>
          ) : favoriteShows.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {favoriteShows.map((show, index) => (
                <div key={show.id} className="relative group" style={{ animationDelay: `${index * 0.1}s` }}>
                  <ShowCard show={show} isSaved={false} />
                  <button
                    onClick={() => handleRemoveFavorite(show.id)}
                    className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-destructive hover:text-white hover:shadow-lg hover:shadow-destructive/30"
                    title="Remove from favorites"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center glass-card animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                No favorites yet
              </h3>
              <p className="text-muted-foreground max-w-md">
                Click the heart on any show to add it to your favorites.
              </p>
            </div>
          )}
        </div>

        {/* Show History */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-2xl font-bold text-foreground">Show History</h2>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Sort buttons */}
              <div className="flex items-center gap-1 mr-2">
                <span className="text-sm text-muted-foreground mr-1">Sort:</span>
                {[
                  { field: "date" as SortField, label: "Date" },
                  { field: "title" as SortField, label: "Title" },
                  { field: "ticketPrice" as SortField, label: "Price" },
                  { field: "createdAt" as SortField, label: "Added" },
                ].map(({ field, label }) => (
                  <Button
                    key={field}
                    variant={sortField === field ? "default" : "ghost"}
                    size="sm"
                    className="gap-1 h-8 px-2"
                    onClick={() => handleSort(field)}
                  >
                    {label}
                    {sortField === field && (
                      sortDirection === "asc" ? (
                        <ArrowUp className="w-3 h-3" />
                      ) : (
                        <ArrowDown className="w-3 h-3" />
                      )
                    )}
                  </Button>
                ))}
              </div>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="w-4 h-4" />
                    Add Show
                  </Button>
                </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Show to History</DialogTitle>
                  <DialogDescription>Record a Broadway show you've attended</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Show Title
                    </label>
                    <Input
                      placeholder="e.g., Hamilton"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Theater
                    </label>
                    <Input
                      placeholder="e.g., Richard Rodgers Theatre"
                      value={formTheater}
                      onChange={(e) => setFormTheater(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Date Attended
                    </label>
                    <Input
                      type="date"
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Seat (optional)
                    </label>
                    <Input
                      placeholder="e.g., Orchestra Row G Seat 101"
                      value={formSeat}
                      onChange={(e) => setFormSeat(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Show Time (optional)
                    </label>
                    <Select value={formShowTime} onValueChange={setFormShowTime}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time..." />
                      </SelectTrigger>
                      <SelectContent>
                        {SHOW_TIMES.filter(t => t.value).map((time) => (
                          <SelectItem key={time.value} value={time.value}>
                            {time.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      How Purchased (optional)
                    </label>
                    <Select value={formPurchaseMethod} onValueChange={setFormPurchaseMethod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select method..." />
                      </SelectTrigger>
                      <SelectContent>
                        {PURCHASE_METHODS.filter(m => m.value).map((method) => (
                          <SelectItem key={method.value} value={method.value}>
                            {method.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1.5 block">
                      Ticket Price ($)
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      min="0"
                      step="0.01"
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      variant="outline"
                      onClick={() => {
                        resetForm();
                        setIsAddDialogOpen(false);
                      }}
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleAddShow}>Add Show</Button>
                  </div>
                </div>
              </DialogContent>
              </Dialog>
            </div>
          </div>

          {loadingHistory ? (
            <div className="glass-card p-6">
              <p className="text-center text-muted-foreground py-8">Loading history...</p>
            </div>
          ) : sortedHistory.length > 0 ? (
            <div className="space-y-3">
              {sortedHistory.map((show) => (
                <div key={show.id} className="glass-card p-4">
                  {editingId === show.id ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <Input
                          placeholder="Show title"
                          value={formTitle}
                          onChange={(e) => setFormTitle(e.target.value)}
                        />
                        <Input
                          placeholder="Theater"
                          value={formTheater}
                          onChange={(e) => setFormTheater(e.target.value)}
                        />
                        <Input
                          type="date"
                          value={formDate}
                          onChange={(e) => setFormDate(e.target.value)}
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                        <Input
                          placeholder="Seat (optional)"
                          value={formSeat}
                          onChange={(e) => setFormSeat(e.target.value)}
                        />
                        <Select value={formShowTime} onValueChange={setFormShowTime}>
                          <SelectTrigger>
                            <SelectValue placeholder="Show time..." />
                          </SelectTrigger>
                          <SelectContent>
                            {SHOW_TIMES.filter(t => t.value).map((time) => (
                              <SelectItem key={time.value} value={time.value}>
                                {time.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Select value={formPurchaseMethod} onValueChange={setFormPurchaseMethod}>
                          <SelectTrigger>
                            <SelectValue placeholder="How purchased..." />
                          </SelectTrigger>
                          <SelectContent>
                            {PURCHASE_METHODS.filter(m => m.value).map((method) => (
                              <SelectItem key={method.value} value={method.value}>
                                {method.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          type="number"
                          placeholder="Price"
                          min="0"
                          step="0.01"
                          value={formPrice}
                          onChange={(e) => setFormPrice(e.target.value)}
                        />
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" onClick={handleCancelEdit}>
                          <X className="w-4 h-4 mr-1" />
                          Cancel
                        </Button>
                        <Button size="sm" onClick={() => handleSaveEdit(show.id)}>
                          <Check className="w-4 h-4 mr-1" />
                          Save
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Ticket className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{show.title}</h3>
                          <p className="text-sm text-muted-foreground">
                            {show.theater}
                            {show.seat && ` • ${show.seat}`}
                            {show.showTime && ` • ${SHOW_TIMES.find(t => t.value === show.showTime)?.label || show.showTime}`}
                            {show.purchaseMethod && ` • ${PURCHASE_METHODS.find(m => m.value === show.purchaseMethod)?.label || show.purchaseMethod}`}
                            {" • "}
                            {new Date(show.date + "T00:00:00").toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-foreground">
                          ${show.ticketPrice.toFixed(2)}
                        </span>
                        <Button variant="ghost" size="icon" onClick={() => handleEditShow(show)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Remove from history?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This will remove "{show.title}" from your show history. This action
                                cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteShow(show.id)}>
                                Remove
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-6">
              <p className="text-center text-muted-foreground py-8">
                No shows in your history yet. Click "Add Show" to start tracking your Broadway
                journey!
              </p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MyShows;
