// Minimal ambient declaration for the remote ESM import used in this function.
// This keeps the TypeScript language server from reporting "Cannot find module" for
// the https://esm.sh import. Adjust or expand types if you need richer typing.
declare module "https://esm.sh/@supabase/supabase-js@2.57.4" {
  export function createClient(url: string, key: string): any;
  export type SupabaseClient = any;
}

export {};
