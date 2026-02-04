import { supabase } from "./supabase";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export interface StockPrice {
  symbol: string;
  name: string;
  price: number;
  priceInr: number;
  change: number;
  changePercent: number;
  timestamp: string;
  error?: string;
}

export const fetchStockPrices = async (symbols?: string[]): Promise<StockPrice[]> => {
  try {
    const query = symbols && symbols.length > 0 ? `?symbols=${symbols.join(",")}` : "";
    const response = await fetch(
      `${SUPABASE_URL}/functions/v1/get-stock-prices${query}`,
      {
       headers: {
  "Content-Type": "application/json",
  "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
  "apikey": SUPABASE_ANON_KEY,
},

      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch stock prices");
    }

    const data = await response.json();
    return data.prices || [];
  } catch (error) {
    console.error("Error fetching stock prices:", error);
    return [];
  }
};

export const getWatchlist = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return [];

  const { data, error } = await supabase
    .from("watchlists")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data || [];
};


export const addToWatchlist = async (symbol: string, companyName: string) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not authenticated");

  const { data, error } = await supabase
    .from("watchlists")
    .insert([
      {
        user_id: user.id,
        symbol,
        company_name: companyName,
      },
    ])
    .select();

  if (error) throw error;
  return data;
};


export const isInWatchlist = async (symbol: string): Promise<boolean> => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return false;

  const { data, error } = await supabase
    .from("watchlists")
    .select("id")
    .eq("symbol", symbol)
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) return false;
  return !!data;
};
export const removeFromWatchlist = async (id: string) => {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("User not authenticated");

  const { error } = await supabase
    .from("watchlists")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw error;
};
