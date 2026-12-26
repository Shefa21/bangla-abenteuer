/** Both values are public by design: the rules in supabase/setup.sql protect the data. Never put a secret key here. */
export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://qunrttcipmswedydgznn.supabase.co",
  key: process.env.NEXT_PUBLIC_SUPABASE_KEY ?? "sb_publishable_R-4St5tLkOGFoMW1LE7gOg__ep1hkar",
};
