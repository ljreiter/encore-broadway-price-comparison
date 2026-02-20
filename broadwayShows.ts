import deathBecomesHerImage from "@/assets/death-becomes-her.jpg";
import hadestownImage from "@/assets/hadestown.jpg";
import wickedImage from "@/assets/wicked.jpg";
import lionKingImage from "@/assets/lion-king.jpg";
import hamiltonImage from "@/assets/hamilton.jpg";
import chicagoImage from "@/assets/chicago.jpg";
import mjMusicalImage from "@/assets/mj-musical.jpg";
import theOutsidersImage from "@/assets/the-outsiders.jpg";
import twoStrangersImage from "@/assets/two-strangers.jpg";
import buenaVistaImage from "@/assets/buena-vista.jpg";
import hellsKitchenImage from "@/assets/hells-kitchen.jpg";
import liberationImage from "@/assets/liberation.jpg";
import harryPotterImage from "@/assets/harry-potter.jpg";
import strangerThingsImage from "@/assets/stranger-things.jpg";
import greatGatsbyImage from "@/assets/great-gatsby.jpg";
import justInTimeImage from "@/assets/just-in-time.jpg";
import chessImage from "@/assets/chess.jpg";
import moulinRougeImage from "@/assets/moulin-rouge.jpg";
import aladdinImage from "@/assets/aladdin.jpg";
import operationMincemeatImage from "@/assets/operation-mincemeat.jpg";
import bookOfMormonImage from "@/assets/book-of-mormon.jpg";
import andJulietImage from "@/assets/and-juliet.jpg";
import sixImage from "@/assets/six.jpg";
import maybeHappyEndingImage from "@/assets/maybe-happy-ending.jpg";
import ragtimeImage from "@/assets/ragtime.jpg";
import ohMaryImage from "@/assets/oh-mary.jpg";
import oedipusImage from "@/assets/oedipus.jpg";
import allOutImage from "@/assets/all-out.jpg";
import bugImage from "@/assets/bug.jpg";
import marjoriePrimeImage from "@/assets/marjorie-prime.jpg";

export interface Theater {
  name: string;
  address: string;
  neighborhood: string;
  capacity: number;
  yearBuilt: number;
  history: string;
}

export interface SeatSection {
  name: string;
  priceRange: string;
  viewRating: number;
  pros: string[];
  cons: string[];
  recommendation: string;
}

export interface PricingOption {
  platform: string;
  priceRange: string;
  availability: "High" | "Medium" | "Low";
  notes: string;
}

export interface PurchaseStrategy {
  name: string;
  type: "rush" | "lottery" | "tkts" | "online" | "box-office";
  description: string;
  bestFor: string;
  savings: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  tips: string[];
}

// New interfaces for detailed pricing
export interface SectionPricing {
  low: number;
  avg: number;
  high: number;
}

export interface PricingBySection {
  orch: SectionPricing;
  mezz: SectionPricing;
  balcony: SectionPricing;
}

export interface PricingByDateType {
  weekday: PricingBySection;
  weekend: PricingBySection;
}

export interface PurchaseRule {
  type: "online" | "tkts" | "rush" | "lottery";
  typicalPriceRange: [number, number];
  where: string;
  when: string;
  groupLimit: number;
  riskLevel: "low" | "medium" | "high" | "very_high";
  notes: string;
}

export interface SeatView {
  section: "orch" | "mezz" | "balcony";
  imageUrl: string;
  viewSummary: string;
}

export interface AvailabilityData {
  dateType: "weekday" | "weekend";
  orchPctSold: number;
  mezzPctSold: number;
  balconyPctSold: number;
}

export interface BroadwayShow {
  id: string;
  title: string;
  tagline: string;
  description: string;
  imageUrl: string;
  theater: Theater;
  runtime: string;
  genre: string;
  rating: string;
  openingDate: string;
  seatSections: SeatSection[];
  pricing: PricingOption[];
  strategies: PurchaseStrategy[];
  showTimes: string[];
  // New optional fields for detailed data
  pricingByDateType?: PricingByDateType;
  purchaseRules?: PurchaseRule[];
  seatViews?: SeatView[];
  availability?: AvailabilityData[];
  showNotes?: string;
}

export const broadwayShows: BroadwayShow[] = [
  {
    id: "death-becomes-her",
    title: "Death Becomes Her",
    tagline: "Dark comedy about vanity, immortality, and rivalry",
    description: "Madeline Ashton, a glamorous actress, and Helen Sharp, an author forever in her shadow, have always been frenemies—until Madeline steals Helen's fiancé. When a mysterious woman named Viola Van Horn offers them a magical potion promising eternal youth and beauty, their rivalry takes a supernatural turn. Originally starring Megan Hilty and Jennifer Simard, the show now stars Betsy Wolfe and Jennifer Simard. Directed and choreographed by Tony winner Christopher Gattelli. Note: Betsy Wolfe departs April 19, 2026.",
    imageUrl: deathBecomesHerImage,
    theater: {
      name: "Lunt-Fontanne Theatre",
      address: "205 W 46th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1519,
      yearBuilt: 1910,
      history: "Originally built as the Globe Theatre, this historic venue was renamed in 1958 to honor legendary Broadway couple Alfred Lunt and Lynn Fontanne. It has hosted classics like The Sound of Music, Beauty and the Beast, and The Little Mermaid."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical Comedy",
    rating: "Ages 12+",
    openingDate: "November 21, 2024 (Previews: October 23, 2024)",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$199 - $349",
        viewRating: 5,
        pros: ["Best view of staging and effects", "Ideal for seeing detailed expressions", "Premium experience"],
        cons: ["Highest price point", "May feel too close in rows 1-3"],
        recommendation: "Best for special occasions or first-time viewers who want the full experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$149 - $249",
        viewRating: 4,
        pros: ["Good value for orchestra seating", "Clear sightlines from most seats", "Easier availability"],
        cons: ["Slight angle to stage", "May miss some side-stage action"],
        recommendation: "Great balance of price and view quality"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$159 - $279",
        viewRating: 5,
        pros: ["Panoramic view of full stage", "Best for appreciating choreography", "Excellent acoustics"],
        cons: ["Distance from performers", "Stairs required"],
        recommendation: "Ideal for theater enthusiasts who appreciate the full picture"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$89 - $149",
        viewRating: 3,
        pros: ["Most affordable option", "Still good sightlines", "Available last-minute"],
        cons: ["Furthest from stage", "Some obstruction possible"],
        recommendation: "Best for budget-conscious viewers or repeat attendees"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$89 - $349", availability: "Medium", notes: "Official box office, best seat selection" },
      { platform: "TodayTix", priceRange: "$99 - $299", availability: "High", notes: "Mobile tickets, occasional flash sales" },
      { platform: "SeatGeek", priceRange: "$120 - $380", availability: "High", notes: "Resale market, prices vary" },
      { platform: "TKTS Booth", priceRange: "$55 - $175", availability: "Low", notes: "Day-of only, 20-50% off, not guaranteed" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "Enter daily for a chance to win $44 tickets to any performance",
        bestFor: "Flexible schedules and budget-conscious theatergoers",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter 2+ days before your preferred date", "Check results at 3pm day before", "Have a backup plan"]
      },
      {
        name: "TKTS Times Square",
        type: "tkts",
        description: "Day-of tickets at 20-50% discount from the iconic red steps booth",
        bestFor: "Tourists with flexible show preferences",
        savings: "20-50% off",
        difficulty: "Moderate",
        tips: ["Arrive by 2pm for evening shows", "Check the TKTS app for availability", "Have 2-3 show options ready"]
      },
      {
        name: "Advance Online Purchase",
        type: "online",
        description: "Buy directly from Telecharge or TodayTix weeks in advance",
        bestFor: "Groups who need guaranteed seats together",
        savings: "Varies, occasional promos",
        difficulty: "Easy",
        tips: ["Book Tuesday-Thursday for best prices", "Sign up for email alerts", "Check for promo codes"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"],
    pricingByDateType: {
      weekday: {
        orch: { low: 110, avg: 170, high: 260 },
        mezz: { low: 85, avg: 135, high: 210 },
        balcony: { low: 65, avg: 105, high: 170 }
      },
      weekend: {
        orch: { low: 140, avg: 210, high: 320 },
        mezz: { low: 105, avg: 165, high: 250 },
        balcony: { low: 80, avg: 130, high: 200 }
      }
    },
    purchaseRules: [
      {
        type: "online",
        typicalPriceRange: [65, 320],
        where: "Primary ticketing / authorized sellers",
        when: "Any time",
        groupLimit: 10,
        riskLevel: "low",
        notes: "Best baseline option while pricing stabilizes."
      },
      {
        type: "tkts",
        typicalPriceRange: [60, 220],
        where: "TKTS booth (NYC)",
        when: "Day-of",
        groupLimit: 4,
        riskLevel: "medium",
        notes: "Often stronger value on weekdays; depends on demand."
      },
      {
        type: "rush",
        typicalPriceRange: [40, 99],
        where: "Box office / digital rush (varies)",
        when: "Day-of",
        groupLimit: 2,
        riskLevel: "high",
        notes: "Use when flexibility is high; have a fallback plan."
      }
    ],
    seatViews: [
      { section: "orch", imageUrl: "/placeholder.svg", viewSummary: "Demo seat view placeholder until theater is confirmed." },
      { section: "mezz", imageUrl: "/placeholder.svg", viewSummary: "Demo seat view placeholder until theater is confirmed." },
      { section: "balcony", imageUrl: "/placeholder.svg", viewSummary: "Demo seat view placeholder until theater is confirmed." }
    ],
    availability: [
      { dateType: "weekday", orchPctSold: 52, mezzPctSold: 41, balconyPctSold: 27 }
    ],
    showNotes: "New-production pricing can fluctuate more. Strategy should emphasize flexibility and monitoring."
  },
  {
    id: "hadestown",
    title: "Hadestown",
    tagline: "Folk-jazz retelling of the Orpheus and Eurydice myth",
    description: "Winner of 8 Tony Awards including Best Musical, this haunting and hopeful theatrical experience intertwines two mythic tales—that of young dreamers Orpheus and Eurydice, and King Hades and his wife Persephone. Mitchell's beguiling melodies and Chavkin's Tony-winning direction create a world where industry clashes with nature and doubt battles faith.",
    imageUrl: hadestownImage,
    theater: {
      name: "Walter Kerr Theatre",
      address: "219 W 48th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 975,
      yearBuilt: 1921,
      history: "Named after Pulitzer Prize-winning theater critic Walter Kerr, this intimate venue opened as the Ritz Theatre. Its smaller capacity creates an immersive experience perfect for Hadestown's cabaret-style staging."
    },
    runtime: "2 hours 30 minutes",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "April 17, 2019",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$179 - $299",
        viewRating: 5,
        pros: ["Intimate connection with performers", "Can see turntable details", "Best for immersion"],
        cons: ["Premium pricing", "Smaller theater means most seats are good"],
        recommendation: "Worth it for the full Hadestown experience—performers enter through the audience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$129 - $229",
        viewRating: 4,
        pros: ["Great value in intimate theater", "Good sightlines due to small venue", "Closer to aisle action"],
        cons: ["Slight angle on some choreography"],
        recommendation: "Excellent choice—the theater is small enough that sides still feel central"
      },
      {
        name: "Mezzanine",
        priceRange: "$99 - $199",
        viewRating: 4,
        pros: ["See the full turntable staging", "Appreciate lighting design", "Good availability"],
        cons: ["Less intimate feel", "Miss some floor-level moments"],
        recommendation: "Great for repeat viewers or those who want to see the full stage picture"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$69 - $129",
        viewRating: 3,
        pros: ["Most affordable for this hit show", "Still hear beautifully", "Available when others sell out"],
        cons: ["Furthest from action", "May feel disconnected"],
        recommendation: "Perfect for fans who want to see it again on a budget"
      }
    ],
    pricing: [
      { platform: "SeatGeek (Official)", priceRange: "$69 - $299", availability: "Medium", notes: "Official resale partner, verified tickets" },
      { platform: "TodayTix", priceRange: "$89 - $279", availability: "Medium", notes: "Good mobile experience, rush available" },
      { platform: "Telecharge", priceRange: "$99 - $299", availability: "Low", notes: "Limited inventory, premium seats" },
      { platform: "TKTS Booth", priceRange: "$45 - $150", availability: "Low", notes: "Rarely available, but worth checking" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$42 tickets for any seat in the house via Lucky Seat lottery",
        bestFor: "Flexible theatergoers willing to try their luck",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter every day for better odds", "Winners notified by 12pm", "Must claim within 1 hour"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "Limited $42 rush tickets released each morning on TodayTix app",
        bestFor: "Early risers with flexible schedules",
        savings: "Up to 85% off",
        difficulty: "Challenging",
        tips: ["Set alarm for 9:30am", "Have payment info saved", "They go FAST—be ready"]
      },
      {
        name: "Weekday Evening",
        type: "online",
        description: "Tuesday-Thursday performances typically have best availability and pricing",
        bestFor: "Locals or those with schedule flexibility",
        savings: "10-20% vs weekends",
        difficulty: "Easy",
        tips: ["Tuesday is often cheapest", "Book 2-3 weeks out for best selection", "Avoid holiday weeks"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"],
    pricingByDateType: {
      weekday: {
        orch: { low: 120, avg: 180, high: 260 },
        mezz: { low: 90, avg: 140, high: 210 },
        balcony: { low: 70, avg: 110, high: 170 }
      },
      weekend: {
        orch: { low: 150, avg: 220, high: 320 },
        mezz: { low: 110, avg: 170, high: 250 },
        balcony: { low: 85, avg: 130, high: 190 }
      }
    },
    purchaseRules: [
      {
        type: "online",
        typicalPriceRange: [70, 320],
        where: "Primary ticketing / authorized sellers",
        when: "Any time",
        groupLimit: 10,
        riskLevel: "low",
        notes: "Best for groups who need seats together."
      },
      {
        type: "tkts",
        typicalPriceRange: [70, 220],
        where: "TKTS booth (NYC)",
        when: "Day-of, limited quantities",
        groupLimit: 4,
        riskLevel: "medium",
        notes: "Better for smaller groups; availability varies."
      },
      {
        type: "rush",
        typicalPriceRange: [45, 100],
        where: "Box office / digital rush (varies)",
        when: "Day-of",
        groupLimit: 2,
        riskLevel: "high",
        notes: "Best for flexible schedules; seats may be scattered."
      }
    ],
    seatViews: [
      { section: "orch", imageUrl: "/placeholder.svg", viewSummary: "Best facial detail and staging clarity; prioritize center if possible." },
      { section: "mezz", imageUrl: "/placeholder.svg", viewSummary: "Great full-stage composition; often strongest value for price." },
      { section: "balcony", imageUrl: "/placeholder.svg", viewSummary: "Wide view; details smaller—good if budget is tight." }
    ],
    availability: [
      { dateType: "weekday", orchPctSold: 68, mezzPctSold: 54, balconyPctSold: 33 }
    ],
    showNotes: "Atmospheric score + strong sightlines matter. Many fans prioritize center views."
  },
  {
    id: "wicked",
    title: "Wicked",
    tagline: "Origin story of the Witches of Oz exploring friendship and power",
    description: "The Broadway phenomenon that looks at what happened in the Land of Oz from a different angle. Long before Dorothy arrives, there is another young woman, born with emerald-green skin, smart, fiery, and misunderstood. This is the story of the Wicked Witch of the West and how she came to be.",
    imageUrl: wickedImage,
    theater: {
      name: "Gershwin Theatre",
      address: "222 W 51st Street, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1933,
      yearBuilt: 1972,
      history: "The largest theater on Broadway, the Gershwin was purpose-built for large musical productions. It has been Wicked's home since 2003, making it one of the longest-running shows in Broadway history."
    },
    runtime: "2 hours 45 minutes",
    genre: "Musical",
    rating: "PG",
    openingDate: "October 30, 2003",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$189 - $399",
        viewRating: 5,
        pros: ["Best view of flying sequences", "Immersive experience", "See facial expressions clearly"],
        cons: ["Premium pricing", "Front rows may strain neck for flying scenes"],
        recommendation: "Rows F-N center offer the ultimate Wicked experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$139 - $289",
        viewRating: 4,
        pros: ["Good value", "Most flying effects still visible", "Easier to get last-minute"],
        cons: ["May miss some stage-left or right action", "Slight angle"],
        recommendation: "Great option for first-timers on a moderate budget"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$149 - $329",
        viewRating: 5,
        pros: ["Perfect for seeing the full stage picture", "Flying effects at eye level", "Excellent acoustics"],
        cons: ["Further from performers", "Large theater can feel distant"],
        recommendation: "Many fans consider front mezz the BEST seats in the house"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$79 - $159",
        viewRating: 3,
        pros: ["Most affordable option", "Still see the spectacle", "Available when sold out elsewhere"],
        cons: ["Distant from stage", "May miss intimate moments"],
        recommendation: "Best for budget-conscious viewers who prioritize seeing the show over proximity"
      }
    ],
    pricing: [
      { platform: "Ticketmaster (Official)", priceRange: "$79 - $399", availability: "Medium", notes: "Official seller, best selection" },
      { platform: "TodayTix", priceRange: "$99 - $359", availability: "High", notes: "Mobile tickets, occasional deals" },
      { platform: "StubHub", priceRange: "$120 - $500+", availability: "High", notes: "Resale market, premium pricing" },
      { platform: "TKTS Booth", priceRange: "$50 - $200", availability: "Low", notes: "Rarely available, worth checking midweek" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$32 lottery tickets for orchestra seats via the official Wicked app",
        bestFor: "Budget-conscious fans willing to take a chance",
        savings: "Up to 90% off",
        difficulty: "Moderate",
        tips: ["Enter 2 days before", "Can win up to 2 tickets", "Results at 3pm day before"]
      },
      {
        name: "Weekday Matinees",
        type: "online",
        description: "Wednesday matinees typically have the best availability and lowest prices",
        bestFor: "Flexible schedules, tourists, retirees",
        savings: "15-25% off weekend prices",
        difficulty: "Easy",
        tips: ["Book Wednesday 2pm shows", "Avoid school holidays", "Check 2 weeks out for best prices"]
      },
      {
        name: "Standing Room",
        type: "box-office",
        description: "When sold out, $42 standing room tickets sold at box office day-of",
        bestFor: "Die-hard fans who must see the show",
        savings: "Up to 85% off",
        difficulty: "Challenging",
        tips: ["Arrive at box office by 7am", "Cash or card accepted", "Be prepared to stand for 2.75 hours"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "the-lion-king",
    title: "The Lion King",
    tagline: "Visually iconic stage adaptation blending puppetry and African rhythms",
    description: "Experience the awe-inspiring artistry of Disney's award-winning musical. Marvel at the breath-taking spectacle of animals brought to life by ingenious puppetry and stunning costumes. The Lion King celebrates 26 years on Broadway with Julie Taymor's brilliant reimagining of the beloved story.",
    imageUrl: lionKingImage,
    theater: {
      name: "Minskoff Theatre",
      address: "200 W 45th Street, New York, NY 10036",
      neighborhood: "Times Square, Midtown Manhattan",
      capacity: 1710,
      yearBuilt: 1973,
      history: "Located in the heart of Times Square, the Minskoff has been home to The Lion King since 2006. The theater's massive stage accommodates the show's spectacular parade of animals and innovative staging."
    },
    runtime: "2 hours 30 minutes",
    genre: "Musical",
    rating: "G",
    openingDate: "November 13, 1997",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$199 - $349",
        viewRating: 5,
        pros: ["Animals parade right past you", "Best for kids to see puppetry details", "Immersive experience"],
        cons: ["Premium pricing", "Very front rows may miss overhead effects"],
        recommendation: "Rows H-P center are ideal—animals enter from back of orchestra"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$149 - $279",
        viewRating: 4,
        pros: ["Good value", "Still close to the action", "Often more available"],
        cons: ["May miss some cross-stage moments", "Aisle seats best for parade"],
        recommendation: "Choose aisle seats for the best parade experience"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$159 - $299",
        viewRating: 5,
        pros: ["See full scope of staging", "Appreciate the artistry from above", "Great for repeat viewers"],
        cons: ["Miss intimate puppet details", "Less immersive for kids"],
        recommendation: "Perfect for adults who want to appreciate the theatrical design"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$89 - $169",
        viewRating: 3,
        pros: ["Affordable for families", "Can still see major effects", "Available when others sell out"],
        cons: ["Distant from stage", "Kids may lose interest"],
        recommendation: "Good for adults on a budget; consider closer seats for young children"
      }
    ],
    pricing: [
      { platform: "Disney Tickets (Official)", priceRange: "$89 - $349", availability: "Medium", notes: "Official seller, best seat selection" },
      { platform: "TodayTix", priceRange: "$109 - $329", availability: "High", notes: "Mobile-friendly, good for families" },
      { platform: "Vivid Seats", priceRange: "$130 - $400+", availability: "High", notes: "Resale market, premium available" },
      { platform: "TKTS Booth", priceRange: "$55 - $175", availability: "Low", notes: "Rarely available but worth checking" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$35 lottery for 2 tickets to select performances",
        bestFor: "Families looking for affordable options",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter via official app", "Family-friendly show times available", "Check results same day"]
      },
      {
        name: "Weekday Performances",
        type: "online",
        description: "Tuesday-Thursday shows offer best pricing and availability",
        bestFor: "Tourists with flexible schedules",
        savings: "15-20% off weekend prices",
        difficulty: "Easy",
        tips: ["Avoid school vacation weeks", "Tuesday evenings are often cheapest", "Book 3+ weeks ahead"]
      },
      {
        name: "Group Sales",
        type: "online",
        description: "Groups of 10+ can get discounted rates through Disney group sales",
        bestFor: "School groups, birthday parties, large families",
        savings: "Up to 20% off",
        difficulty: "Easy",
        tips: ["Call Disney group sales directly", "Book 2+ months ahead", "Ask about educational programs"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 1pm & 6:30pm"]
  },
  {
    id: "hamilton",
    title: "Hamilton",
    tagline: "Hip-hop driven biography blending history with modern musical forms",
    description: "Lin-Manuel Miranda's groundbreaking musical tells the story of American Founding Father Alexander Hamilton through hip-hop, R&B, and traditional Broadway styles. This cultural phenomenon has redefined what musical theater can be, winning 11 Tony Awards including Best Musical.",
    imageUrl: hamiltonImage,
    theater: {
      name: "Richard Rodgers Theatre",
      address: "226 W 46th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1319,
      yearBuilt: 1925,
      history: "Originally the 46th Street Theatre, this venue was renamed in 1990 to honor legendary composer Richard Rodgers. Hamilton has called it home since 2015, making it one of Broadway's most sought-after tickets."
    },
    runtime: "2 hours 55 minutes",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "August 6, 2015",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$299 - $549",
        viewRating: 5,
        pros: ["Best view of the turntable staging", "See the choreography up close", "Premium experience"],
        cons: ["Highest prices on Broadway", "Very front rows may miss turntable effects"],
        recommendation: "Rows C-L center offer the definitive Hamilton experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$199 - $399",
        viewRating: 4,
        pros: ["More affordable than center", "Still excellent sightlines", "Good availability"],
        cons: ["May miss some staging details", "Slight angle to turntable"],
        recommendation: "Excellent value—the intimate theater makes sides feel close"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$179 - $399",
        viewRating: 5,
        pros: ["Perfect view of turntable choreography", "See full stage picture", "Great acoustics"],
        cons: ["Further from performers", "Less intimate feel"],
        recommendation: "Many consider front mezz rows A-D the best value in the house"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$129 - $249",
        viewRating: 3,
        pros: ["Most affordable premium option", "Can still see key moments", "Usually available"],
        cons: ["Distant from action", "May feel disconnected"],
        recommendation: "Best for fans who've seen it before or are on a strict budget"
      }
    ],
    pricing: [
      { platform: "Ticketmaster (Official)", priceRange: "$129 - $549", availability: "Medium", notes: "Official lottery and standard tickets" },
      { platform: "TodayTix", priceRange: "$199 - $499", availability: "Medium", notes: "Rush and standard tickets available" },
      { platform: "StubHub", priceRange: "$200 - $800+", availability: "High", notes: "Resale market, prices vary widely" },
      { platform: "SeatGeek", priceRange: "$180 - $700+", availability: "High", notes: "Verified resale, compare prices" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$10 tickets for 2 seats via the Hamilton app lottery",
        bestFor: "Budget-conscious fans willing to try their luck",
        savings: "Up to 97% off",
        difficulty: "Challenging",
        tips: ["Enter daily for better odds", "Results announced at 4pm", "Must claim within 1 hour"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "Limited $49 tickets released each morning for same-day shows",
        bestFor: "Early birds with flexible schedules",
        savings: "Up to 90% off",
        difficulty: "Challenging",
        tips: ["Open app at exactly 10am", "Have payment ready", "They sell out in seconds"]
      },
      {
        name: "Cancellation Line",
        type: "box-office",
        description: "Line up at box office for returned or cancelled tickets",
        bestFor: "Die-hard fans willing to wait",
        savings: "Face value tickets",
        difficulty: "Challenging",
        tips: ["Arrive 2+ hours before showtime", "Bring something to do while waiting", "No guarantee of tickets"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"],
    pricingByDateType: {
      weekday: {
        orch: { low: 180, avg: 260, high: 380 },
        mezz: { low: 140, avg: 210, high: 320 },
        balcony: { low: 110, avg: 170, high: 260 }
      },
      weekend: {
        orch: { low: 220, avg: 320, high: 450 },
        mezz: { low: 170, avg: 260, high: 380 },
        balcony: { low: 130, avg: 210, high: 320 }
      }
    },
    purchaseRules: [
      {
        type: "online",
        typicalPriceRange: [110, 450],
        where: "Primary ticketing / authorized sellers",
        when: "Any time",
        groupLimit: 10,
        riskLevel: "low",
        notes: "Most reliable for specific dates and seating together."
      },
      {
        type: "lottery",
        typicalPriceRange: [10, 20],
        where: "Official lottery (NYC, policies vary)",
        when: "Entry ahead of performance",
        groupLimit: 2,
        riskLevel: "very_high",
        notes: "Lowest cost but lowest certainty; great if you can be spontaneous."
      },
      {
        type: "tkts",
        typicalPriceRange: [120, 320],
        where: "TKTS booth (NYC)",
        when: "Day-of, limited",
        groupLimit: 4,
        riskLevel: "high",
        notes: "May be limited depending on demand."
      }
    ],
    seatViews: [
      { section: "orch", imageUrl: "/placeholder.svg", viewSummary: "Premium experience; tends to sell fastest on weekends." },
      { section: "mezz", imageUrl: "/placeholder.svg", viewSummary: "Balanced view and value; usually the safest recommendation." },
      { section: "balcony", imageUrl: "/placeholder.svg", viewSummary: "Budget option; prioritize center for best sightlines." }
    ],
    availability: [
      { dateType: "weekend", orchPctSold: 92, mezzPctSold: 85, balconyPctSold: 71 }
    ],
    showNotes: "High demand. Price sensitivity is often about day/time and seat quality tradeoffs."
  },
  {
    id: "chicago",
    title: "Chicago",
    tagline: "Jazz-age satire about crime, media fame, and corruption",
    description: "The longest-running American musical in Broadway history, Chicago is a dazzling and satirical look at fame, corruption, and the criminal justice system. Set in the roaring twenties, this Kander & Ebb masterpiece features iconic choreography by Bob Fosse and unforgettable songs. Whitney Leavitt is currently starring in the production, with her run extended through April 5, 2026.",
    imageUrl: chicagoImage,
    theater: {
      name: "Ambassador Theatre",
      address: "219 W 49th Street, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1125,
      yearBuilt: 1921,
      history: "This intimate art deco theater has been Chicago's home since 2003. Its cozy size perfectly suits the show's cabaret-style staging and allows audiences to feel the heat of every jazz hand."
    },
    runtime: "2 hours 30 minutes",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "November 14, 1996",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$149 - $249",
        viewRating: 5,
        pros: ["Up close with Fosse choreography", "Intimate experience", "See every detail"],
        cons: ["Front rows may be too close", "Premium pricing"],
        recommendation: "Rows E-M center are perfect for the full Chicago experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$99 - $189",
        viewRating: 4,
        pros: ["Great value", "Still close to the action", "Good availability"],
        cons: ["Slight angle", "May miss some cross-stage moments"],
        recommendation: "Excellent choice for value-conscious theatergoers"
      },
      {
        name: "Mezzanine",
        priceRange: "$89 - $179",
        viewRating: 4,
        pros: ["See full choreography patterns", "Good for groups", "Reasonable pricing"],
        cons: ["Further from stage", "Less intimate"],
        recommendation: "Great for Fosse fans who want to see the formations"
      },
      {
        name: "Balcony",
        priceRange: "$59 - $119",
        viewRating: 3,
        pros: ["Most affordable option", "Can still hear beautifully", "Available last-minute"],
        cons: ["Distant from stage", "May miss subtle choreography"],
        recommendation: "Best for repeat viewers or those on a tight budget"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$59 - $249", availability: "High", notes: "Official seller, best availability" },
      { platform: "TodayTix", priceRange: "$69 - $229", availability: "High", notes: "Mobile tickets, rush available" },
      { platform: "Broadway.com", priceRange: "$79 - $249", availability: "High", notes: "Good package deals" },
      { platform: "TKTS Booth", priceRange: "$35 - $125", availability: "Medium", notes: "Often available at discount" }
    ],
    strategies: [
      {
        name: "TKTS Booth",
        type: "tkts",
        description: "Chicago is frequently available at TKTS for 20-50% off",
        bestFor: "Flexible theatergoers, tourists",
        savings: "20-50% off",
        difficulty: "Easy",
        tips: ["Check TKTS app before going", "Available most performances", "One of the most reliable TKTS options"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "$39 rush tickets released each morning",
        bestFor: "Early risers wanting a deal",
        savings: "Up to 75% off",
        difficulty: "Moderate",
        tips: ["Open app at 10am", "Usually available for midweek shows", "Great success rate"]
      },
      {
        name: "Advance Purchase",
        type: "online",
        description: "Book directly for best seat selection and occasional promo codes",
        bestFor: "Groups needing guaranteed seats",
        savings: "Varies with promos",
        difficulty: "Easy",
        tips: ["Sign up for email deals", "Check Broadway Week sales", "Tuesday-Thursday cheapest"]
      }
    ],
    showTimes: ["Monday 8pm", "Tuesday 8pm", "Wednesday 2pm & 8pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 2pm & 7pm"]
  },
  {
    id: "mj-the-musical",
    title: "MJ The Musical",
    tagline: "Bio-musical centered on Michael Jackson's artistry and creative process",
    description: "The must-see musical centered around the making of the 1992 Dangerous World Tour, MJ goes beyond the legend to reveal the man and his artistry. Featuring over 25 of Michael Jackson's greatest hits, this Tony Award-winning production showcases the creative genius that made him the greatest entertainer of all time.",
    imageUrl: mjMusicalImage,
    theater: {
      name: "Neil Simon Theatre",
      address: "250 W 52nd Street, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1445,
      yearBuilt: 1927,
      history: "Named after legendary playwright Neil Simon, this theater has hosted numerous hit shows. MJ found its home here in 2022, with the stage perfectly suited for the show's spectacular dance numbers."
    },
    runtime: "2 hours 30 minutes",
    genre: "Jukebox Musical",
    rating: "PG-13",
    openingDate: "February 1, 2022",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$199 - $349",
        viewRating: 5,
        pros: ["Best view of choreography", "Feel the energy of dance numbers", "Premium experience"],
        cons: ["Highest prices", "Front rows may miss some formations"],
        recommendation: "Rows D-L center offer the ultimate MJ experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$149 - $279",
        viewRating: 4,
        pros: ["Good value", "Close to the action", "See dancing up close"],
        cons: ["May miss some cross-stage moves", "Slight angle"],
        recommendation: "Great choice for dance enthusiasts on a moderate budget"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$139 - $279",
        viewRating: 5,
        pros: ["See full dance formations", "Great for appreciating choreography", "Excellent sound"],
        cons: ["Further from performers", "Less visceral experience"],
        recommendation: "Perfect for seeing the intricate group choreography"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$79 - $159",
        viewRating: 3,
        pros: ["Affordable", "Still hear the music beautifully", "Available last-minute"],
        cons: ["Distant from stage", "May miss dance details"],
        recommendation: "Best for MJ fans on a budget who want to hear the hits"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $349", availability: "Medium", notes: "Official seller, best selection" },
      { platform: "TodayTix", priceRange: "$99 - $329", availability: "High", notes: "Rush and lottery available" },
      { platform: "SeatGeek", priceRange: "$110 - $400+", availability: "High", notes: "Resale market" },
      { platform: "TKTS Booth", priceRange: "$50 - $175", availability: "Low", notes: "Occasionally available" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$40 tickets via the official MJ lottery",
        bestFor: "Flexible MJ fans on a budget",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter via LuckySeat", "Results at noon", "Up to 2 tickets per entry"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "$45 rush tickets released daily",
        bestFor: "Early birds who love MJ's music",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Check app at 10am", "Midweek best availability", "Have backup dates"]
      },
      {
        name: "Weekday Shows",
        type: "online",
        description: "Tuesday-Thursday performances offer best regular pricing",
        bestFor: "Those with schedule flexibility",
        savings: "15-20% vs weekends",
        difficulty: "Easy",
        tips: ["Book 2-3 weeks ahead", "Avoid school holidays", "Check for promo codes"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "the-outsiders",
    title: "The Outsiders",
    tagline: "Coming-of-age musical about class conflict, loyalty, and youth identity",
    description: "Based on S.E. Hinton's beloved novel, this electrifying new musical brings the story of Ponyboy Curtis and his gang of greasers to vivid life. Winner of the 2024 Tony Award for Best Musical, The Outsiders explores brotherhood, belonging, and the bonds that define us.",
    imageUrl: theOutsidersImage,
    theater: {
      name: "Bernard B. Jacobs Theatre",
      address: "242 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1078,
      yearBuilt: 1927,
      history: "Originally the Royale Theatre, this intimate venue was renamed in 2005 after longtime Shubert Organization president Bernard Jacobs. Its medium size creates the perfect atmosphere for The Outsiders' emotional story."
    },
    runtime: "2 hours 30 minutes",
    genre: "Musical Drama",
    rating: "PG-13",
    openingDate: "April 11, 2024",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$179 - $299",
        viewRating: 5,
        pros: ["Intimate connection with the story", "Best for emotional impact", "See details of staging"],
        cons: ["Premium pricing", "May feel intense for sensitive viewers"],
        recommendation: "Rows D-L center for the most powerful experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$129 - $229",
        viewRating: 4,
        pros: ["Great value", "Close to the action", "Good availability"],
        cons: ["Slight angle", "May miss some staging details"],
        recommendation: "Excellent choice for the story-focused theatergoer"
      },
      {
        name: "Mezzanine",
        priceRange: "$99 - $199",
        viewRating: 4,
        pros: ["See full stage picture", "Good for groups", "Appreciate choreography"],
        cons: ["Less intimate", "Further from emotional moments"],
        recommendation: "Great for those who want perspective on the staging"
      },
      {
        name: "Balcony",
        priceRange: "$69 - $139",
        viewRating: 3,
        pros: ["Most affordable for this hit show", "Can still hear beautifully", "Available when sold out"],
        cons: ["Distant from stage", "May feel removed from story"],
        recommendation: "Best for fans of the book who want to see it on any budget"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $299", availability: "Medium", notes: "Official seller, new show demand" },
      { platform: "TodayTix", priceRange: "$89 - $279", availability: "Medium", notes: "Lottery and rush available" },
      { platform: "SeatGeek", priceRange: "$100 - $350+", availability: "High", notes: "Resale market, varies" },
      { platform: "TKTS Booth", priceRange: "$45 - $150", availability: "Low", notes: "Tony winner rarely at TKTS" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$39 tickets via LuckySeat lottery",
        bestFor: "Flexible fans of the story",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter daily", "New show = more entries needed", "Results at 12pm"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "$39 rush tickets released each morning",
        bestFor: "Early risers who love the story",
        savings: "Up to 85% off",
        difficulty: "Challenging",
        tips: ["Hot new show = fast sell-outs", "Be ready at 10am sharp", "Try multiple days"]
      },
      {
        name: "Advance Weekday",
        type: "online",
        description: "Book Tuesday-Thursday shows 3+ weeks out for best prices",
        bestFor: "Those who need guaranteed seats",
        savings: "10-15% vs weekends",
        difficulty: "Easy",
        tips: ["Tony winner in high demand", "Book early", "Avoid opening month pricing"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "two-strangers",
    title: "Two Strangers (Carry a Cake Across New York)",
    tagline: "Intimate two-person musical about connection, grief, and unexpected companionship",
    description: "This enchanting romantic comedy musical follows two strangers who meet by chance and embark on an unexpected journey through Manhattan, carrying a cake destined for a party across town. As they navigate the city together, they discover connection, vulnerability, and maybe something more.",
    imageUrl: twoStrangersImage,
    theater: {
      name: "Helen Hayes Theatre",
      address: "240 W 44th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 597,
      yearBuilt: 1912,
      history: "One of Broadway's most intimate venues, the Helen Hayes Theatre is named after the legendary actress. Its small size creates an intimate atmosphere perfect for character-driven stories."
    },
    runtime: "1 hour 40 minutes",
    genre: "Musical Comedy",
    rating: "PG",
    openingDate: "January 16, 2025",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$149 - $249",
        viewRating: 5,
        pros: ["Intimate small theater", "Close connection to performers", "Every seat feels special"],
        cons: ["Limited availability due to small capacity"],
        recommendation: "The theater is so small that every seat offers a great experience"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$119 - $199",
        viewRating: 4,
        pros: ["Great value in intimate space", "Clear sightlines", "Easy aisle access"],
        cons: ["Slight angle to stage"],
        recommendation: "Excellent choice—theater is intimate enough that sides still feel central"
      },
      {
        name: "Mezzanine",
        priceRange: "$89 - $169",
        viewRating: 4,
        pros: ["Bird's eye view of staging", "More affordable", "Good availability"],
        cons: ["Slightly more distant feel"],
        recommendation: "Great for budget-conscious viewers who still want excellent sightlines"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$89 - $249", availability: "Medium", notes: "Official seller, best selection" },
      { platform: "TodayTix", priceRange: "$99 - $229", availability: "High", notes: "Mobile-friendly, occasional deals" },
      { platform: "SeatGeek", priceRange: "$110 - $280", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$39 lottery tickets available via Lucky Seat for all performances",
        bestFor: "Budget-conscious theatergoers with flexible schedules",
        savings: "Up to 80% off",
        difficulty: "Moderate",
        tips: ["Enter daily for better odds", "Results typically at noon", "Popular new show so odds vary"]
      },
      {
        name: "Weekday Performances",
        type: "online",
        description: "Tuesday-Thursday shows typically have best availability and pricing",
        bestFor: "Those with flexible schedules",
        savings: "10-20% off weekend prices",
        difficulty: "Easy",
        tips: ["Book 2-3 weeks ahead", "Avoid holiday weeks", "Sign up for email alerts"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "buena-vista-social-club",
    title: "Buena Vista Social Club",
    tagline: "Cuban music–infused musical celebrating legacy, memory, and cultural revival",
    description: "Based on the Grammy-winning album and Oscar-nominated documentary, this vibrant new musical celebrates the legendary Cuban musicians who came together in Havana to record an album that captured the world's heart. Experience the joy, passion, and timeless music of the Buena Vista Social Club.",
    imageUrl: buenaVistaImage,
    theater: {
      name: "Gerald Schoenfeld Theatre",
      address: "236 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1079,
      yearBuilt: 1917,
      history: "Originally the Plymouth Theatre, this venue was renamed after theater owner Gerald Schoenfeld in 2005. It has hosted numerous acclaimed productions including Come From Away."
    },
    runtime: "2 hours 15 minutes",
    genre: "Musical",
    rating: "PG",
    openingDate: "December 5, 2024",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$169 - $299",
        viewRating: 5,
        pros: ["Feel the energy of the live music", "Best for immersive experience", "Clear view of musicians"],
        cons: ["Premium pricing", "High demand for center seats"],
        recommendation: "Perfect for music lovers who want to feel part of the celebration"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$129 - $229",
        viewRating: 4,
        pros: ["Good value", "Still great acoustics", "More availability"],
        cons: ["Slight angle to some staging"],
        recommendation: "Excellent choice for the full musical experience at a better price"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$139 - $249",
        viewRating: 5,
        pros: ["Panoramic view of staging", "Excellent acoustics", "See full ensemble"],
        cons: ["Further from intimate moments"],
        recommendation: "Ideal for appreciating the full scope of the production"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$79 - $149",
        viewRating: 3,
        pros: ["Most affordable", "Good sound carries well", "Available when others sell out"],
        cons: ["Distant from stage", "May miss some details"],
        recommendation: "Great for music fans on a budget—the sound is excellent throughout"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $299", availability: "Medium", notes: "Official seller, best selection" },
      { platform: "TodayTix", priceRange: "$89 - $279", availability: "High", notes: "Mobile tickets, occasional deals" },
      { platform: "StubHub", priceRange: "$100 - $350", availability: "High", notes: "Resale market, prices vary" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$39 orchestra tickets via Lucky Seat lottery",
        bestFor: "Flexible schedules and music lovers",
        savings: "Up to 85% off",
        difficulty: "Moderate",
        tips: ["Enter 2 days before", "Hot new show so enter often", "Results at noon"]
      },
      {
        name: "Rush Tickets",
        type: "rush",
        description: "Limited $45 rush tickets available at box office opening",
        bestFor: "Early birds with flexible plans",
        savings: "Up to 80% off",
        difficulty: "Challenging",
        tips: ["Arrive early at box office", "Cash or card accepted", "2 tickets per person max"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "hells-kitchen",
    title: "Hell's Kitchen",
    tagline: "Coming-of-age musical inspired by Alicia Keys' life and music in NYC",
    description: "Set in 1990s New York City, this electrifying new musical follows Ali, a 17-year-old girl who dreams of becoming a musical artist. With a score featuring Alicia Keys' iconic catalog plus new songs, Hell's Kitchen tells a powerful coming-of-age story about finding your voice and following your dreams.",
    imageUrl: hellsKitchenImage,
    theater: {
      name: "Shubert Theatre",
      address: "225 W 44th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1460,
      yearBuilt: 1913,
      history: "One of Broadway's most prestigious venues, the Shubert Theatre has been home to legendary productions including A Chorus Line. Its storied history and prime location make it a crown jewel of the Theater District."
    },
    runtime: "2 hours 30 minutes",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "April 20, 2024",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$179 - $349",
        viewRating: 5,
        pros: ["Feel the power of Alicia Keys' music", "Best for emotional impact", "Excellent acoustics"],
        cons: ["Premium pricing", "High demand"],
        recommendation: "The ultimate experience for Alicia Keys fans and musical theater lovers"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$139 - $269",
        viewRating: 4,
        pros: ["Great value", "Strong sightlines", "More available"],
        cons: ["May miss some staging on far side"],
        recommendation: "Excellent choice for a powerful experience at a reasonable price"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$149 - $299",
        viewRating: 5,
        pros: ["Perfect view of choreography", "Excellent sound", "See full stage picture"],
        cons: ["Less intimate feel"],
        recommendation: "Ideal for appreciating the full scope of the staging"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$79 - $159",
        viewRating: 3,
        pros: ["Most affordable", "Sound carries beautifully", "Good availability"],
        cons: ["Distant from performers"],
        recommendation: "Great for fans on a budget—the music is powerful from anywhere"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $349", availability: "Low", notes: "Tony winner, limited availability" },
      { platform: "TodayTix", priceRange: "$99 - $329", availability: "Medium", notes: "Mobile tickets, rush available" },
      { platform: "SeatGeek", priceRange: "$120 - $450+", availability: "High", notes: "Resale market, premium pricing" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$39 orchestra tickets via Lucky Seat lottery",
        bestFor: "Alicia Keys fans willing to try their luck",
        savings: "Up to 90% off",
        difficulty: "Challenging",
        tips: ["High demand—enter every day", "Results at noon", "Tony winner increases competition"]
      },
      {
        name: "TodayTix Rush",
        type: "rush",
        description: "Limited $45 rush tickets on TodayTix app",
        bestFor: "Early risers who can check quickly",
        savings: "Up to 85% off",
        difficulty: "Challenging",
        tips: ["Set alarm for 9:30am", "High demand show", "Have backup plan ready"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "liberation",
    title: "Liberation",
    tagline: "Drama exploring feminism, identity, and generational change",
    description: "This powerful new musical tells the inspiring story of ordinary people who became extraordinary in their fight for justice and equality. With soaring music and emotional storytelling, Liberation celebrates the human spirit's ability to overcome adversity and create change.",
    imageUrl: liberationImage,
    theater: {
      name: "Marquis Theatre",
      address: "210 W 46th Street, New York, NY 10036",
      neighborhood: "Times Square, Midtown Manhattan",
      capacity: 1611,
      yearBuilt: 1986,
      history: "Located within the Marriott Marquis Hotel, this unique theater was built as part of Times Square's revitalization. Its modern design and excellent acoustics make it ideal for powerful musical productions."
    },
    runtime: "2 hours 20 minutes",
    genre: "Musical Drama",
    rating: "PG-13",
    openingDate: "January 9, 2025",
    seatSections: [
      {
        name: "Orchestra Center",
        priceRange: "$159 - $279",
        viewRating: 5,
        pros: ["Powerful emotional connection", "Excellent acoustics", "Clear sightlines"],
        cons: ["Premium pricing for new show"],
        recommendation: "Best for experiencing the full emotional impact of the story"
      },
      {
        name: "Orchestra Sides",
        priceRange: "$119 - $219",
        viewRating: 4,
        pros: ["Good value", "Strong sightlines", "More availability"],
        cons: ["Slight angle on some staging"],
        recommendation: "Great choice for a powerful experience at a better price point"
      },
      {
        name: "Front Mezzanine",
        priceRange: "$129 - $239",
        viewRating: 5,
        pros: ["Panoramic stage view", "Excellent acoustics", "See ensemble work"],
        cons: ["Further from intimate moments"],
        recommendation: "Ideal for appreciating the scope of the production"
      },
      {
        name: "Rear Mezzanine",
        priceRange: "$69 - $139",
        viewRating: 3,
        pros: ["Most affordable", "Sound carries well", "Good for sold-out performances"],
        cons: ["Distant from stage"],
        recommendation: "Good option for budget-conscious theatergoers"
      }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $279", availability: "High", notes: "New show, good availability" },
      { platform: "TodayTix", priceRange: "$79 - $259", availability: "High", notes: "Mobile tickets, promotions available" },
      { platform: "SeatGeek", priceRange: "$85 - $300", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      {
        name: "Digital Lottery",
        type: "lottery",
        description: "$35 lottery tickets for all performances",
        bestFor: "Budget theatergoers with flexible schedules",
        savings: "Up to 85% off",
        difficulty: "Easy",
        tips: ["New show = better lottery odds", "Enter daily", "Results typically at noon"]
      },
      {
        name: "Preview Discounts",
        type: "online",
        description: "Preview performances often available at reduced prices",
        bestFor: "Those willing to see early performances",
        savings: "20-40% off",
        difficulty: "Easy",
        tips: ["Check for preview pricing", "Great way to see new shows affordably", "Cast still perfecting show"]
      }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "harry-potter-cursed-child",
    title: "Harry Potter and the Cursed Child",
    tagline: "Fantasy stage epic continuing the Wizarding World through the next generation",
    description: "Based on an original new story by J.K. Rowling, Jack Thorne, and John Tiffany, Harry Potter and the Cursed Child is a new play by Jack Thorne. It was always difficult being Harry Potter and it isn't much easier now that he is an overworked employee of the Ministry of Magic, a husband, and father of three school-age children.",
    imageUrl: harryPotterImage,
    theater: {
      name: "Lyric Theatre",
      address: "214 W 43rd Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1622,
      yearBuilt: 1998,
      history: "The Lyric Theatre was renovated specifically for Harry Potter and the Cursed Child, combining two older theaters into one spectacular venue with state-of-the-art theatrical technology."
    },
    runtime: "3 hours 30 minutes (one intermission)",
    genre: "Play",
    rating: "PG",
    openingDate: "April 22, 2018",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$199 - $399", viewRating: 5, pros: ["Best view of magical effects", "Immersive experience"], cons: ["Premium pricing"], recommendation: "Worth it for the full magical experience" },
      { name: "Orchestra Sides", priceRange: "$149 - $299", viewRating: 4, pros: ["Good value", "Still great effects view"], cons: ["Slight angle"], recommendation: "Great balance of price and view" },
      { name: "Front Mezzanine", priceRange: "$159 - $349", viewRating: 5, pros: ["See full stage magic", "Excellent perspective"], cons: ["Further from action"], recommendation: "Perfect for appreciating the theatrical wizardry" },
      { name: "Rear Mezzanine", priceRange: "$79 - $179", viewRating: 3, pros: ["Most affordable", "Still magical"], cons: ["Distant from stage"], recommendation: "Good budget option for Potter fans" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $399", availability: "Medium", notes: "Official seller, best selection" },
      { platform: "TodayTix", priceRange: "$99 - $379", availability: "High", notes: "Mobile tickets, occasional deals" },
      { platform: "SeatGeek", priceRange: "$120 - $500+", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      { name: "Friday Forty", type: "lottery", description: "$40 tickets released every Friday for the following week", bestFor: "Flexible Potter fans", savings: "Up to 90% off", difficulty: "Moderate", tips: ["Enter on Fridays at noon", "Limited tickets", "Great seats possible"] },
      { name: "Weekday Performances", type: "online", description: "Tuesday-Thursday shows often have better availability", bestFor: "Flexible schedules", savings: "10-20% off", difficulty: "Easy", tips: ["Avoid school holidays", "Book 2-3 weeks out"] }
    ],
    showTimes: ["Wednesday 7pm", "Thursday 7pm", "Friday 7pm", "Saturday 2pm & 7:30pm", "Sunday 2pm"]
  },
  {
    id: "stranger-things",
    title: "Stranger Things: The First Shadow",
    tagline: "Sci-fi prequel play exploring Hawkins' supernatural origins",
    description: "Hawkins, 1959: a regular American town where nothing ever happens. But when a young Jim Hopper's mother mysteriously disappears, a new arrival to town brings more darkness and destruction. This epic stage prequel to the Netflix phenomenon reveals untold origins of the Upside Down.",
    imageUrl: strangerThingsImage,
    theater: {
      name: "Marquis Theatre",
      address: "210 W 46th Street, New York, NY 10036",
      neighborhood: "Times Square, Midtown Manhattan",
      capacity: 1611,
      yearBuilt: 1986,
      history: "Located within the Marriott Marquis Hotel, this modern theater features cutting-edge technology perfect for Stranger Things' supernatural effects."
    },
    runtime: "2 hours 45 minutes (one intermission)",
    genre: "Play",
    rating: "PG-13",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$179 - $349", viewRating: 5, pros: ["Best for special effects", "Immersive scares"], cons: ["Premium pricing"], recommendation: "Ultimate Stranger Things experience" },
      { name: "Orchestra Sides", priceRange: "$129 - $269", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["May miss some effects"], recommendation: "Great option for fans" },
      { name: "Front Mezzanine", priceRange: "$149 - $299", viewRating: 5, pros: ["Full stage view", "See all effects"], cons: ["Less intense experience"], recommendation: "Perfect for seeing the full scope" },
      { name: "Rear Mezzanine", priceRange: "$69 - $159", viewRating: 3, pros: ["Affordable", "Good availability"], cons: ["Distant from action"], recommendation: "Budget-friendly option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $349", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$89 - $329", availability: "High", notes: "Mobile tickets" },
      { platform: "SeatGeek", priceRange: "$100 - $400+", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets available", bestFor: "Flexible fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter daily", "High demand expected"] },
      { name: "Weekday Shows", type: "online", description: "Better availability Tuesday-Thursday", bestFor: "Flexible schedules", savings: "10-20% off", difficulty: "Easy", tips: ["Book in advance", "Avoid opening weeks"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "the-great-gatsby",
    title: "The Great Gatsby",
    tagline: "Lavish Jazz Age musical exploring wealth, longing, and illusion",
    description: "F. Scott Fitzgerald's iconic American novel springs to life in this dazzling new musical. Follow Jay Gatsby's obsessive pursuit of Daisy Buchanan through the glamour and excess of the Jazz Age. With a soaring score and stunning choreography, this is the party of the century.",
    imageUrl: greatGatsbyImage,
    theater: {
      name: "Broadway Theatre",
      address: "1681 Broadway, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1761,
      yearBuilt: 1924,
      history: "One of Broadway's most storied venues, the Broadway Theatre has hosted legendary productions for nearly a century."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "April 25, 2024",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$169 - $329", viewRating: 5, pros: ["Immersive Jazz Age experience", "Best choreography view"], cons: ["Premium pricing"], recommendation: "For the full Gatsby glamour" },
      { name: "Orchestra Sides", priceRange: "$119 - $249", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["Slight angle"], recommendation: "Great balance of price and experience" },
      { name: "Front Mezzanine", priceRange: "$139 - $279", viewRating: 5, pros: ["See full party scenes", "Excellent acoustics"], cons: ["Further from stage"], recommendation: "Perfect for appreciating the spectacle" },
      { name: "Rear Mezzanine", priceRange: "$69 - $149", viewRating: 3, pros: ["Most affordable", "Good availability"], cons: ["Distant from action"], recommendation: "Budget-friendly for literary fans" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $329", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$89 - $299", availability: "High", notes: "Mobile tickets, rush available" },
      { platform: "SeatGeek", priceRange: "$100 - $400", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets via Lucky Seat", bestFor: "Flexible theatergoers", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter daily", "Results at noon"] },
      { name: "Rush Tickets", type: "rush", description: "$45 rush tickets at box office", bestFor: "Early birds", savings: "Up to 80% off", difficulty: "Challenging", tips: ["Arrive early", "Limited quantity"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "just-in-time",
    title: "Just in Time",
    tagline: "Music-driven biographical musical centered on romance and legacy",
    description: "This new musical celebrates the golden age of Broadway through the eyes of the songwriters and performers who made it unforgettable. With classic tunes and new compositions, Just in Time is a love letter to the theater.",
    imageUrl: justInTimeImage,
    theater: {
      name: "Circle in the Square Theatre",
      address: "235 W 50th Street, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 776,
      yearBuilt: 1972,
      history: "Broadway's only arena-style theater, Circle in the Square offers an intimate theatrical experience unlike any other venue."
    },
    runtime: "2 hours 15 minutes (one intermission)",
    genre: "Musical",
    rating: "PG",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra", priceRange: "$139 - $279", viewRating: 5, pros: ["Intimate arena setting", "Close to performers"], cons: ["Limited seating"], recommendation: "Every seat feels special" },
      { name: "Mezzanine", priceRange: "$99 - $199", viewRating: 4, pros: ["Overhead view", "See choreography"], cons: ["Less intimate"], recommendation: "Good for full stage picture" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$99 - $279", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$109 - $259", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$35 lottery tickets available", bestFor: "Budget-conscious fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter daily", "Small theater = fewer tickets"] },
      { name: "Weekday Performances", type: "online", description: "Better availability midweek", bestFor: "Flexible schedules", savings: "10-15% off", difficulty: "Easy", tips: ["Book Tuesday-Thursday"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "chess",
    title: "Chess",
    tagline: "Cold War political musical intertwining romance, rivalry, and intrigue",
    description: "The legendary musical by ABBA's Benny Andersson and Björn Ulvaeus returns to Broadway. Set against the backdrop of the Cold War, Chess tells the story of two chess grandmasters competing for the world championship—and for the heart of the same woman.",
    imageUrl: chessImage,
    theater: {
      name: "Imperial Theatre",
      address: "249 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1417,
      yearBuilt: 1923,
      history: "The Imperial Theatre has hosted some of Broadway's most beloved musicals, including Les Misérables and Billy Elliot."
    },
    runtime: "2 hours 45 minutes (one intermission)",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$159 - $299", viewRating: 5, pros: ["Best for emotional impact", "Excellent acoustics"], cons: ["Premium pricing"], recommendation: "For ABBA fans and theater lovers" },
      { name: "Orchestra Sides", priceRange: "$119 - $229", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["Slight angle"], recommendation: "Great balance" },
      { name: "Front Mezzanine", priceRange: "$129 - $249", viewRating: 5, pros: ["Full stage view", "Great sound"], cons: ["Further from stage"], recommendation: "Perfect for the music" },
      { name: "Rear Mezzanine", priceRange: "$69 - $139", viewRating: 3, pros: ["Affordable", "Good sound"], cons: ["Distant"], recommendation: "Budget-friendly option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $299", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$79 - $279", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets", bestFor: "ABBA fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter daily", "New production = good odds"] },
      { name: "Preview Tickets", type: "online", description: "Discounted preview performances", bestFor: "Early adopters", savings: "20-30% off", difficulty: "Easy", tips: ["Book preview weeks"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "moulin-rouge",
    title: "Moulin Rouge! The Musical",
    tagline: "Pop mashup spectacle set in a bohemian Paris nightclub romance",
    description: "Baz Luhrmann's revolutionary film comes to life onstage in this spectacular musical. Set in the famous Parisian nightclub, it tells the story of a young composer who falls in love with the club's star. With over 70 songs from the last 50 years, it's a theatrical celebration of truth, beauty, freedom, and love.",
    imageUrl: moulinRougeImage,
    theater: {
      name: "Al Hirschfeld Theatre",
      address: "302 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1437,
      yearBuilt: 1924,
      history: "Named after legendary theatrical caricaturist Al Hirschfeld, this stunning venue has been transformed into the iconic Moulin Rouge nightclub."
    },
    runtime: "2 hours 35 minutes (one intermission)",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "July 25, 2019",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$179 - $349", viewRating: 5, pros: ["Immersive nightclub atmosphere", "Best for spectacle"], cons: ["Premium pricing"], recommendation: "The ultimate Moulin Rouge experience" },
      { name: "Orchestra Sides", priceRange: "$139 - $279", viewRating: 4, pros: ["Good value", "Still spectacular"], cons: ["May miss some effects"], recommendation: "Great balance of price and experience" },
      { name: "Front Mezzanine", priceRange: "$149 - $299", viewRating: 5, pros: ["See full stage design", "Excellent view"], cons: ["Less immersive"], recommendation: "Perfect for appreciating the set" },
      { name: "Rear Mezzanine", priceRange: "$79 - $179", viewRating: 3, pros: ["Affordable", "Still stunning"], cons: ["Distant from stage"], recommendation: "Budget-friendly for movie fans" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $349", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$99 - $329", availability: "High", notes: "Mobile tickets, rush available" },
      { platform: "SeatGeek", priceRange: "$120 - $450+", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets via Lucky Seat", bestFor: "Flexible fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter 2 days before", "Results at noon"] },
      { name: "Rush Tickets", type: "rush", description: "$49 rush tickets on TodayTix", bestFor: "Early birds", savings: "Up to 80% off", difficulty: "Challenging", tips: ["Check at 10am", "Limited quantity"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "aladdin",
    title: "Aladdin",
    tagline: "Family-friendly Disney musical with spectacle, magic, and comedy",
    description: "Disney's beloved animated film has been transformed into a thrilling Broadway spectacular. Join Aladdin, Jasmine, and the Genie on their magical adventure through Agrabah. With stunning sets, costumes, and the unforgettable music of Alan Menken, it's a wish come true.",
    imageUrl: aladdinImage,
    theater: {
      name: "New Amsterdam Theatre",
      address: "214 W 42nd Street, New York, NY 10036",
      neighborhood: "Times Square, Midtown Manhattan",
      capacity: 1747,
      yearBuilt: 1903,
      history: "This beautifully restored Art Nouveau theater was the original home of the Ziegfeld Follies and has hosted Disney productions since 1997."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical",
    rating: "G",
    openingDate: "March 20, 2014",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$169 - $319", viewRating: 5, pros: ["Best for magic carpet scene", "Immersive experience"], cons: ["Premium pricing"], recommendation: "Perfect for families" },
      { name: "Orchestra Sides", priceRange: "$129 - $249", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["May miss some effects"], recommendation: "Great family option" },
      { name: "Front Mezzanine", priceRange: "$139 - $279", viewRating: 5, pros: ["See full stage", "Great for kids"], cons: ["Further from action"], recommendation: "Kids can see everything" },
      { name: "Rear Mezzanine", priceRange: "$69 - $149", viewRating: 3, pros: ["Affordable", "Good availability"], cons: ["Distant from stage"], recommendation: "Budget-friendly for families" }
    ],
    pricing: [
      { platform: "Ticketmaster (Official)", priceRange: "$69 - $319", availability: "High", notes: "Official Disney seller" },
      { platform: "TodayTix", priceRange: "$89 - $299", availability: "High", notes: "Mobile tickets" },
      { platform: "SeatGeek", priceRange: "$100 - $400", availability: "High", notes: "Resale market" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$40 lottery for 2 tickets via Disney", bestFor: "Flexible families", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter via Disney app", "2 tickets per win"] },
      { name: "Weekday Matinees", type: "online", description: "Wednesday matinees often cheaper", bestFor: "Families with flexibility", savings: "15-25% off", difficulty: "Easy", tips: ["Great for school breaks"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "operation-mincemeat",
    title: "Operation Mincemeat: A New Musical",
    tagline: "Fast-paced comedic musical about a real WWII espionage mission",
    description: "The incredible true story of the WWII intelligence officers who convinced Hitler that a dead man could win the war. This hilarious and heart-wrenching new musical celebrates the brilliant misfits who changed the course of history with one audacious lie.",
    imageUrl: operationMincemeatImage,
    theater: {
      name: "John Golden Theatre",
      address: "252 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 805,
      yearBuilt: 1927,
      history: "This intimate venue is perfect for Operation Mincemeat's clever, character-driven storytelling."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical Comedy",
    rating: "PG-13",
    openingDate: "March 2025",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$149 - $279", viewRating: 5, pros: ["Intimate theater", "See every detail"], cons: ["Limited seats"], recommendation: "Best for the clever comedy" },
      { name: "Orchestra Sides", priceRange: "$109 - $219", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["Slight angle"], recommendation: "Great value" },
      { name: "Mezzanine", priceRange: "$89 - $189", viewRating: 4, pros: ["See full staging", "Good availability"], cons: ["Further back"], recommendation: "Good overview" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$89 - $279", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$99 - $259", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets", bestFor: "History buffs", savings: "Up to 85% off", difficulty: "Easy", tips: ["New show = good odds"] },
      { name: "Preview Tickets", type: "online", description: "Discounted previews available", bestFor: "Early adopters", savings: "20-30% off", difficulty: "Easy", tips: ["Book preview period"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "book-of-mormon",
    title: "The Book of Mormon",
    tagline: "Satirical comedy musical exploring faith, culture clash, and friendship",
    description: "This nine-time Tony Award-winning musical from the creators of South Park follows two young Mormon missionaries sent to Uganda. Irreverent, hilarious, and surprisingly sweet, it's been called the best musical of the century.",
    imageUrl: bookOfMormonImage,
    theater: {
      name: "Eugene O'Neill Theatre",
      address: "230 W 49th Street, New York, NY 10019",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1108,
      yearBuilt: 1925,
      history: "Named after the legendary playwright, this theater has been The Book of Mormon's home since 2011."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical Comedy",
    rating: "R (Adult content)",
    openingDate: "March 24, 2011",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$149 - $299", viewRating: 5, pros: ["Best for comedy timing", "See expressions"], cons: ["Premium pricing"], recommendation: "For the full comedic experience" },
      { name: "Orchestra Sides", priceRange: "$109 - $229", viewRating: 4, pros: ["Good value", "Strong sightlines"], cons: ["Slight angle"], recommendation: "Great value choice" },
      { name: "Front Mezzanine", priceRange: "$119 - $249", viewRating: 5, pros: ["Full stage view", "Good acoustics"], cons: ["Further from action"], recommendation: "See all the staging" },
      { name: "Rear Mezzanine", priceRange: "$69 - $149", viewRating: 3, pros: ["Most affordable", "Good availability"], cons: ["Distant from stage"], recommendation: "Budget option for fans" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $299", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$89 - $279", availability: "High", notes: "Mobile tickets, rush available" },
      { platform: "TKTS Booth", priceRange: "$45 - $150", availability: "Medium", notes: "Sometimes available at discount" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$32 lottery tickets via LuckySeat", bestFor: "Flexible fans", savings: "Up to 90% off", difficulty: "Moderate", tips: ["Enter daily", "Long-running = steady odds"] },
      { name: "TKTS Booth", type: "tkts", description: "Day-of tickets at 20-50% off", bestFor: "Flexible schedules", savings: "20-50% off", difficulty: "Moderate", tips: ["Check TKTS app", "Midweek best"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "and-juliet",
    title: "& Juliet",
    tagline: "Pop jukebox musical imagining Juliet's life beyond Shakespeare's ending",
    description: "This joyous new musical asks: what if Juliet didn't end it all over Romeo? What if she got a second chance at life and love—on her own terms? Featuring the iconic pop songs of Max Martin, & Juliet is a hilarious and empowering celebration of self-discovery.",
    imageUrl: andJulietImage,
    theater: {
      name: "Stephen Sondheim Theatre",
      address: "124 W 43rd Street, New York, NY 10036",
      neighborhood: "Times Square, Midtown Manhattan",
      capacity: 1055,
      yearBuilt: 1918,
      history: "Renamed in honor of the legendary composer Stephen Sondheim in 2010, this theater has hosted many acclaimed productions."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Musical",
    rating: "PG-13",
    openingDate: "November 17, 2022",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$159 - $299", viewRating: 5, pros: ["Best for pop concert feel", "Great energy"], cons: ["Premium pricing"], recommendation: "For the ultimate party" },
      { name: "Orchestra Sides", priceRange: "$119 - $239", viewRating: 4, pros: ["Good value", "Strong views"], cons: ["Slight angle"], recommendation: "Great balance" },
      { name: "Front Mezzanine", priceRange: "$129 - $259", viewRating: 5, pros: ["See choreography", "Good sound"], cons: ["Less intimate"], recommendation: "Perfect for dance lovers" },
      { name: "Rear Mezzanine", priceRange: "$69 - $149", viewRating: 3, pros: ["Affordable", "Available"], cons: ["Distant from stage"], recommendation: "Budget-friendly pop fun" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $299", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$89 - $279", availability: "High", notes: "Mobile tickets, rush available" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets via Lucky Seat", bestFor: "Pop music fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Enter daily", "Results at noon"] },
      { name: "Rush Tickets", type: "rush", description: "$45 rush on TodayTix", bestFor: "Early risers", savings: "Up to 80% off", difficulty: "Challenging", tips: ["Check at 10am"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "six",
    title: "SIX: The Musical",
    tagline: "Concert-style retelling of Henry VIII's wives reclaiming their narratives",
    description: "From Tudor queens to pop icons, the six wives of Henry VIII take the mic to tell their tales. This electrifying pop-concert musical gives each queen her own chart-topping style, remixing five hundred years of historical heartbreak into an empowering celebration of 21st century girl power.",
    imageUrl: sixImage,
    theater: {
      name: "Lena Horne Theatre",
      address: "256 W 47th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1024,
      yearBuilt: 1926,
      history: "Renamed in 2022 to honor legendary performer Lena Horne, this theater is the perfect home for SIX's empowering message."
    },
    runtime: "80 minutes (no intermission)",
    genre: "Musical",
    rating: "PG",
    openingDate: "October 3, 2021",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$149 - $279", viewRating: 5, pros: ["Concert-like experience", "Best energy"], cons: ["Premium pricing"], recommendation: "For the ultimate pop experience" },
      { name: "Orchestra Sides", priceRange: "$109 - $219", viewRating: 4, pros: ["Good value", "Close to action"], cons: ["Slight angle"], recommendation: "Great value" },
      { name: "Front Mezzanine", priceRange: "$119 - $239", viewRating: 5, pros: ["See all six queens", "Great sound"], cons: ["Less intimate"], recommendation: "Perfect for seeing the full show" },
      { name: "Rear Mezzanine", priceRange: "$59 - $129", viewRating: 3, pros: ["Very affordable", "Short runtime helps"], cons: ["Distant"], recommendation: "Budget pop concert" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$59 - $279", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$79 - $259", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$30 lottery tickets", bestFor: "History-pop fans", savings: "Up to 90% off", difficulty: "Moderate", tips: ["Enter daily", "80 minutes = quick fun"] },
      { name: "Weekday Shows", type: "online", description: "Tuesday-Thursday better availability", bestFor: "Flexible schedules", savings: "10-20% off", difficulty: "Easy", tips: ["Book midweek"] }
    ],
    showTimes: ["Monday 8pm", "Tuesday 8pm", "Wednesday 2:30pm & 8pm", "Thursday 8pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 2pm & 7pm"]
  },
  {
    id: "maybe-happy-ending",
    title: "Maybe Happy Ending",
    tagline: "Futuristic romance musical about loneliness, technology, and connection",
    description: "In a future where robots have become obsolete, two retired Helper-Bots discover an unexpected connection. This charming and heartfelt new musical explores what it means to be alive, to love, and to find meaning in connection.",
    imageUrl: maybeHappyEndingImage,
    theater: {
      name: "Belasco Theatre",
      address: "111 W 44th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1016,
      yearBuilt: 1907,
      history: "One of Broadway's most beautiful theaters, the Belasco's intimate atmosphere is perfect for this tender love story."
    },
    runtime: "2 hours 15 minutes (one intermission)",
    genre: "Musical",
    rating: "PG",
    openingDate: "October 2024",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$149 - $279", viewRating: 5, pros: ["Intimate connection", "Beautiful theater"], cons: ["Premium pricing"], recommendation: "For the full emotional experience" },
      { name: "Orchestra Sides", priceRange: "$109 - $219", viewRating: 4, pros: ["Good value", "Historic theater"], cons: ["Slight angle"], recommendation: "Great value" },
      { name: "Mezzanine", priceRange: "$89 - $189", viewRating: 4, pros: ["See full staging", "Beautiful view"], cons: ["Further from stage"], recommendation: "Good overview" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$89 - $279", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$99 - $259", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets", bestFor: "Romantic fans", savings: "Up to 85% off", difficulty: "Easy", tips: ["New show = good odds"] },
      { name: "Weekday Performances", type: "online", description: "Better availability midweek", bestFor: "Flexible schedules", savings: "10-15% off", difficulty: "Easy", tips: ["Book Tuesday-Thursday"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "ragtime",
    title: "Ragtime",
    tagline: "Sweeping historical musical about race, class, and the American dream",
    description: "This sweeping musical follows three families—African American, Jewish immigrant, and upper-class WASP—whose stories intertwine in early 20th century America. With its soaring score and powerful message, Ragtime remains one of the great American musicals.",
    imageUrl: ragtimeImage,
    theater: {
      name: "Vivian Beaumont Theater",
      address: "150 W 65th Street, New York, NY 10023",
      neighborhood: "Lincoln Center, Upper West Side",
      capacity: 1080,
      yearBuilt: 1965,
      history: "Part of Lincoln Center, the Vivian Beaumont is one of Broadway's most prestigious venues."
    },
    runtime: "2 hours 50 minutes (one intermission)",
    genre: "Musical Drama",
    rating: "PG-13",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra", priceRange: "$159 - $299", viewRating: 5, pros: ["Powerful emotional impact", "Great acoustics"], cons: ["Premium pricing"], recommendation: "For the full experience" },
      { name: "Mezzanine", priceRange: "$109 - $219", viewRating: 4, pros: ["Good value", "See full staging"], cons: ["Further from stage"], recommendation: "Good overview" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$109 - $299", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$119 - $279", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets", bestFor: "Musical theater fans", savings: "Up to 85% off", difficulty: "Easy", tips: ["Lincoln Center production"] },
      { name: "Rush Tickets", type: "rush", description: "$45 rush at box office", bestFor: "Flexible schedules", savings: "Up to 80% off", difficulty: "Moderate", tips: ["Arrive early"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "oh-mary",
    title: "Oh, Mary!",
    tagline: "Irreverent historical comedy reimagining Mary Todd Lincoln's life",
    description: "Cole Escola's outrageous comedy imagines Mary Todd Lincoln as an unstable, alcohol-fueled aspiring cabaret star forced to act out a fake marriage while the Civil War rages on. This irreverent hit has become one of Broadway's funniest and most talked-about shows.",
    imageUrl: ohMaryImage,
    theater: {
      name: "Lyceum Theatre",
      address: "149 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 922,
      yearBuilt: 1903,
      history: "The oldest continuously operating legitimate theater on Broadway, the Lyceum is a New York City landmark."
    },
    runtime: "80 minutes (no intermission)",
    genre: "Comedy",
    rating: "R (Adult content)",
    openingDate: "July 11, 2024",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$139 - $259", viewRating: 5, pros: ["Best for comedy", "See expressions"], cons: ["High demand"], recommendation: "For maximum laughs" },
      { name: "Orchestra Sides", priceRange: "$99 - $199", viewRating: 4, pros: ["Good value", "Still hilarious"], cons: ["Slight angle"], recommendation: "Great value" },
      { name: "Mezzanine", priceRange: "$79 - $169", viewRating: 4, pros: ["Available", "See full staging"], cons: ["Further back"], recommendation: "Good option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$79 - $259", availability: "Low", notes: "Hot ticket" },
      { platform: "TodayTix", priceRange: "$99 - $299", availability: "Medium", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$39 lottery tickets", bestFor: "Comedy fans", savings: "Up to 85% off", difficulty: "Challenging", tips: ["Hot show = tough odds"] },
      { name: "Weekday Performances", type: "online", description: "Better availability Tuesday-Thursday", bestFor: "Flexible schedules", savings: "10-20% off", difficulty: "Moderate", tips: ["Book weeks in advance"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 8pm", "Thursday 8pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "oedipus",
    title: "Oedipus",
    tagline: "Ancient Greek tragedy about fate, prophecy, and self-discovery",
    description: "Robert Icke's acclaimed modern retelling of Sophocles' masterpiece brings the ancient Greek tragedy into the present day. As a politician awaits election results, the truth about his past threatens to destroy everything he holds dear.",
    imageUrl: oedipusImage,
    theater: {
      name: "Samuel J. Friedman Theatre",
      address: "261 W 47th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 650,
      yearBuilt: 1925,
      history: "Home of Manhattan Theatre Club's Broadway productions, this intimate venue is perfect for powerful drama."
    },
    runtime: "2 hours 30 minutes (one intermission)",
    genre: "Drama",
    rating: "R",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra", priceRange: "$149 - $279", viewRating: 5, pros: ["Intimate setting", "Powerful drama"], cons: ["Limited seats"], recommendation: "For the intense experience" },
      { name: "Mezzanine", priceRange: "$99 - $199", viewRating: 4, pros: ["Good value", "Full view"], cons: ["Further back"], recommendation: "Good option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$99 - $279", availability: "Medium", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$109 - $259", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$35 lottery tickets", bestFor: "Theater fans", savings: "Up to 85% off", difficulty: "Moderate", tips: ["Star-driven = competitive"] },
      { name: "Rush Tickets", type: "rush", description: "$45 rush at box office", bestFor: "Flexible schedules", savings: "Up to 80% off", difficulty: "Moderate", tips: ["Arrive early"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "all-out-comedy",
    title: "All Out: Comedy About Ambition",
    tagline: "Satirical comedy exploring career obsession and success culture",
    description: "This sharp new comedy explores what happens when ordinary people decide to chase their extraordinary dreams. With wit and heart, it examines the price of ambition and the courage it takes to really go for it.",
    imageUrl: allOutImage,
    theater: {
      name: "Booth Theatre",
      address: "222 W 45th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 783,
      yearBuilt: 1913,
      history: "This intimate Shubert theater has hosted many acclaimed plays and comedies."
    },
    runtime: "2 hours (one intermission)",
    genre: "Comedy",
    rating: "PG-13",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra", priceRange: "$109 - $219", viewRating: 5, pros: ["Best for comedy timing", "Intimate"], cons: ["Limited seats"], recommendation: "For maximum laughs" },
      { name: "Mezzanine", priceRange: "$69 - $159", viewRating: 4, pros: ["Good value", "Good view"], cons: ["Further back"], recommendation: "Good option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $219", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$79 - $199", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$35 lottery tickets", bestFor: "Comedy fans", savings: "Up to 85% off", difficulty: "Easy", tips: ["New show = good odds"] },
      { name: "TKTS Booth", type: "tkts", description: "Day-of tickets at discount", bestFor: "Flexible schedules", savings: "20-50% off", difficulty: "Moderate", tips: ["Check availability"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "bug",
    title: "Bug",
    tagline: "Psychological thriller exploring paranoia and conspiracy",
    description: "Tracy Letts' psychological thriller follows Agnes, a lonely waitress in an Oklahoma motel, whose life is upended by a mysterious drifter. As paranoia and conspiracy theories spiral, the line between reality and delusion blurs.",
    imageUrl: bugImage,
    theater: {
      name: "Longacre Theatre",
      address: "220 W 48th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 1091,
      yearBuilt: 1913,
      history: "A classic Broadway venue that has hosted many acclaimed dramatic productions."
    },
    runtime: "2 hours (one intermission)",
    genre: "Thriller",
    rating: "R",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra Center", priceRange: "$119 - $239", viewRating: 5, pros: ["Intense atmosphere", "Close to action"], cons: ["Disturbing content"], recommendation: "For thriller fans" },
      { name: "Orchestra Sides", priceRange: "$89 - $179", viewRating: 4, pros: ["Good value"], cons: ["Slight angle"], recommendation: "Great value" },
      { name: "Mezzanine", priceRange: "$59 - $139", viewRating: 4, pros: ["Available"], cons: ["Further back"], recommendation: "Budget option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$59 - $239", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$69 - $219", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$30 lottery tickets", bestFor: "Thriller fans", savings: "Up to 85% off", difficulty: "Easy", tips: ["Enter daily"] },
      { name: "Rush Tickets", type: "rush", description: "$39 rush at box office", bestFor: "Flexible schedules", savings: "Up to 80% off", difficulty: "Easy", tips: ["Good availability"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
  {
    id: "marjorie-prime",
    title: "Marjorie Prime",
    tagline: "Sci-fi drama about memory, grief, and AI recreations of loved ones",
    description: "Jordan Harrison's Pulitzer Prize finalist play explores a near-future where the elderly can have lifelike AI recreations of deceased loved ones. As Marjorie interacts with a holographic version of her late husband, questions arise about memory, identity, and what makes us human.",
    imageUrl: marjoriePrimeImage,
    theater: {
      name: "Laura Pels Theatre",
      address: "111 W 46th Street, New York, NY 10036",
      neighborhood: "Theater District, Midtown Manhattan",
      capacity: 399,
      yearBuilt: 1999,
      history: "Part of Roundabout Theatre Company, this intimate space is perfect for thought-provoking drama."
    },
    runtime: "90 minutes (no intermission)",
    genre: "Drama",
    rating: "PG",
    openingDate: "2025",
    seatSections: [
      { name: "Orchestra", priceRange: "$99 - $189", viewRating: 5, pros: ["Very intimate", "Thought-provoking"], cons: ["Small theater"], recommendation: "For sci-fi drama fans" },
      { name: "Balcony", priceRange: "$69 - $139", viewRating: 4, pros: ["Good value"], cons: ["Limited seats"], recommendation: "Good option" }
    ],
    pricing: [
      { platform: "Telecharge (Official)", priceRange: "$69 - $189", availability: "High", notes: "Official seller" },
      { platform: "TodayTix", priceRange: "$79 - $169", availability: "High", notes: "Mobile tickets" }
    ],
    strategies: [
      { name: "Digital Lottery", type: "lottery", description: "$30 lottery tickets", bestFor: "Sci-fi fans", savings: "Up to 85% off", difficulty: "Easy", tips: ["Small venue"] },
      { name: "Weekday Shows", type: "online", description: "Better availability midweek", bestFor: "Flexible schedules", savings: "10-20% off", difficulty: "Easy", tips: ["Book Tuesday-Thursday"] }
    ],
    showTimes: ["Tuesday 7pm", "Wednesday 2pm & 7pm", "Thursday 7pm", "Friday 8pm", "Saturday 2pm & 8pm", "Sunday 3pm"]
  },
];

export const savedShows: string[] = [];
