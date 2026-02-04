import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Apikey",
};

const TWELVE_DATA_API_KEY = Deno.env.get("TWELVE_DATA_API_KEY");
const INR_CONVERSION_RATE = 83.5;

const POPULAR_STOCKS = [
  { symbol: "AAPL", name: "Apple Inc." },
  { symbol: "MSFT", name: "Microsoft Corporation" },
  { symbol: "GOOGL", name: "Alphabet Inc." },
  { symbol: "AMZN", name: "Amazon.com Inc." },
  { symbol: "TSLA", name: "Tesla Inc." },
];

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  const prices = await Promise.all(
    POPULAR_STOCKS.map(async (stock) => {
      try {
        const res = await fetch(
          `https://api.twelvedata.com/quote?symbol=${stock.symbol}&apikey=${TWELVE_DATA_API_KEY}`
        );

        const data = await res.json();

        if (!data || !data.price) {
          return {
            symbol: stock.symbol,
            name: stock.name,
            price: 0,
            priceInr: 0,
            change: 0,
            changePercent: 0,
            timestamp: new Date().toISOString(),
            error: "No price data",
          };
        }

        const price = parseFloat(data.price);
        const change = parseFloat(data.change || "0");
        const changePercent = parseFloat(data.percent_change || "0");

        return {
          symbol: stock.symbol,
          name: stock.name,
          price,
          priceInr: Math.round(price * INR_CONVERSION_RATE * 100) / 100,
          change,
          changePercent,
          timestamp: new Date().toISOString(),
        };
      } catch (err) {
        return {
          symbol: stock.symbol,
          name: stock.name,
          price: 0,
          priceInr: 0,
          change: 0,
          changePercent: 0,
          timestamp: new Date().toISOString(),
          error: "Fetch failed",
        };
      }
    })
  );

  return new Response(JSON.stringify({ prices }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
});
