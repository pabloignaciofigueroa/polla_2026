/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_BACKEND_MODE: "mock" | "supabase";
  readonly PUBLIC_SUPABASE_URL?: string;
  readonly PUBLIC_SUPABASE_ANON_KEY?: string;
  readonly PUBLIC_ODDS_PROVIDER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
