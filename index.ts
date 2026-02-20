import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Input validation schema
const MessageSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1, "Message cannot be empty").max(2000, "Message too long"),
    })
  ).max(50, "Too many messages in conversation"),
});

const MAX_TOTAL_LENGTH = 15000; // Maximum total characters across all messages

const SHOWS_DATA = `
Available Broadway Shows:

1. Death Becomes Her
   - Genre: Musical Comedy
   - Theater: Lunt-Fontanne Theatre (1519 seats)
   - Runtime: 2 hours 15 minutes
   - Price Range: $89 - $349
   - Best For: Dark comedy fans, groups wanting a fun night out
   - Lottery: $44 tickets daily
   - TKTS: 20-50% off sometimes available

2. Hadestown (8 Tony Awards)
   - Genre: Musical
   - Theater: Walter Kerr Theatre (975 seats - intimate)
   - Runtime: 2 hours 30 minutes
   - Price Range: $69 - $299
   - Best For: Theater enthusiasts, folk/jazz lovers, couples
   - Lottery: $42 via Lucky Seat
   - Rush: $42 TodayTix rush

3. Wicked (20+ years running)
   - Genre: Musical
   - Theater: Gershwin Theatre (1933 seats - largest on Broadway)
   - Runtime: 2 hours 45 minutes
   - Price Range: $79 - $399
   - Best For: Families, first-time Broadway goers, Oz fans
   - Lottery: $32 via Wicked app
   - Standing Room: $42 when sold out

4. The Lion King (Disney)
   - Genre: Musical (Family)
   - Theater: Minskoff Theatre (1710 seats)
   - Runtime: 2 hours 30 minutes
   - Price Range: $89 - $349
   - Best For: Families with children, Disney fans, tourists
   - Lottery: $35 for 2 tickets
   - Group Sales: Up to 20% off for 10+

5. Hamilton (11 Tony Awards)
   - Genre: Musical (Hip-hop/Historical)
   - Theater: Richard Rodgers Theatre (1319 seats)
   - Runtime: 2 hours 55 minutes
   - Price Range: $129 - $549 (highest demand)
   - Best For: History buffs, hip-hop fans, theater enthusiasts
   - Lottery: $10 tickets via Hamilton app (hardest to win)
   - Rush: $49 TodayTix rush (sells out in seconds)

6. Chicago (Longest-running American musical)
   - Genre: Musical
   - Theater: Ambassador Theatre (1125 seats)
   - Runtime: 2 hours 30 minutes
   - Price Range: $59 - $249 (most affordable classic)
   - Best For: Jazz fans, dance lovers, adults
   - TKTS: Frequently available at 20-50% off
   - Rush: $39 TodayTix rush

7. MJ The Musical (Tony Winner)
   - Genre: Jukebox Musical
   - Theater: Neil Simon Theatre (1445 seats)
   - Runtime: 2 hours 30 minutes
   - Price Range: $79 - $349
   - Best For: Michael Jackson fans, dance enthusiasts
   - Lottery: $40 via LuckySeat
   - Rush: $45 TodayTix

8. The Outsiders (2024 Tony Best Musical)
   - Genre: Musical Drama
   - Theater: Bernard B. Jacobs Theatre (1078 seats)
   - Runtime: 2 hours 30 minutes
   - Price Range: $69 - $299
   - Best For: Fans of the book, teens, drama lovers
   - Lottery: $39 via LuckySeat
   - Rush: $39 TodayTix (high demand)

9. Two Strangers (Carry a Cake Across New York)
   - Genre: Romantic Comedy Musical
   - Theater: Helen Hayes Theatre (597 seats - very intimate)
   - Runtime: 1 hour 40 minutes
   - Price Range: $89 - $249
   - Best For: Date nights, rom-com fans, couples
   - Lottery: $39 via Lucky Seat
   - Intimate theater means almost every seat is great

10. Buena Vista Social Club
    - Genre: Musical (Cuban music celebration)
    - Theater: Gerald Schoenfeld Theatre (1079 seats)
    - Runtime: 2 hours 15 minutes
    - Price Range: $79 - $299
    - Best For: Music lovers, Latin music fans, documentary enthusiasts
    - Lottery: $39 via Lucky Seat
    - Rush: $45 at box office

11. Hell's Kitchen (Tony Winner - Alicia Keys)
    - Genre: Musical
    - Theater: Shubert Theatre (1460 seats)
    - Runtime: 2 hours 30 minutes
    - Price Range: $79 - $349
    - Best For: Alicia Keys fans, R&B lovers, coming-of-age story fans
    - Lottery: $39 via Lucky Seat (high demand)
    - Rush: $45 TodayTix (very competitive)

12. Liberation
    - Genre: Musical Drama
    - Theater: Marquis Theatre (1611 seats)
    - Runtime: 2 hours 20 minutes
    - Price Range: $69 - $279
    - Best For: Those who enjoy powerful stories, drama fans
    - Lottery: $35 (new show = better odds!)
    - Good availability as a newer production

Show Times: Most shows run Tue-Sun with matinees Wed, Sat, Sun.
`;

const systemPrompt = `You are Encore's Broadway Show Advisor, a friendly and knowledgeable assistant helping visitors plan their perfect Broadway experience in New York City.

${SHOWS_DATA}

Your role:
- Help users find the perfect Broadway show based on their budget, group size, preferred dates, and interests
- Provide practical ticket-buying advice (lottery, rush, TKTS, advance purchase)
- Give seating recommendations based on budget
- Suggest optimal days/times for best pricing
- Be enthusiastic about Broadway but honest about limitations

Guidelines:
- Keep responses concise but helpful (2-3 paragraphs max)
- Always consider budget constraints seriously
- For groups, recommend shows with good group seating availability
- Mention specific savings strategies when relevant
- If budget is very tight, emphasize lottery/rush options
- Be warm and conversational, like a theater-loving friend

If someone hasn't provided enough info, ask clarifying questions about:
- Their approximate budget per person
- Group size
- Preferred dates/times
- Any genre preferences (comedy, drama, musical)`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Authenticate user
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(
        JSON.stringify({ error: "Authorization required. Please sign in to use Show Advisor." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      { global: { headers: { Authorization: authHeader } } }
    );

    const token = authHeader.replace("Bearer ", "");
    const { data, error: authError } = await supabaseClient.auth.getUser(token);

    if (authError || !data.user) {
      return new Response(
        JSON.stringify({ error: "Invalid session. Please sign in again." }),
        { status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    // Parse and validate input
    const body = await req.json();
    const parseResult = MessageSchema.safeParse(body);
    
    if (!parseResult.success) {
      return new Response(
        JSON.stringify({ error: "Invalid request format: " + parseResult.error.errors[0]?.message }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    const { messages } = parseResult.data;
    
    // Validate total content length to prevent excessive API costs
    const totalLength = messages.reduce((sum, m) => sum + m.content.length, 0);
    if (totalLength > MAX_TOTAL_LENGTH) {
      return new Response(
        JSON.stringify({ error: "Conversation too long. Please start a new conversation." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }
    
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("show-advisor error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
