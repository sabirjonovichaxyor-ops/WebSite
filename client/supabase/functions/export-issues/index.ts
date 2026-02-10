// No @deno-types comment - let Deno handle it
import { createClient } from "@supabase/supabase-js";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization, X-Client-Info, Apikey",
};

// Type definitions
interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  priority: string;
  location: string;
  votes_count: number;
  comments_count: number;
  created_at: string;
  profiles?: {
    full_name: string;
  };
}

// Main handler
async function handler(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    // Environment variables - use the Deno runtime if available.
    // We declare a minimal global Deno shape in a local ambient declaration
    // (see `remote-mods.d.ts`) so we can avoid `any` casts.
    const deno = globalThis.Deno;
    if (!deno) {
      throw new Error("Deno runtime is not available");
    }

    const supabaseUrl = deno.env.get("SUPABASE_URL");
    const supabaseKey = deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Missing Supabase environment variables");
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(
        JSON.stringify({ error: "No authorization header" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const token = authHeader.replace("Bearer ", "");
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser(token);

    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profileError) {
      console.error("Profile error:", profileError);
      return new Response(
        JSON.stringify({ error: "Failed to fetch profile" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    if (
      !profile ||
      (profile.role !== "admin" && profile.role !== "moderator")
    ) {
      return new Response(JSON.stringify({ error: "Forbidden" }), {
        status: 403,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { data: issues, error: issuesError } = await supabase
      .from("issues")
      .select("*, profiles(full_name)")
      .order("created_at", { ascending: false });

    if (issuesError) {
      throw issuesError;
    }

    const csvData = convertToCSV(issues || []);

    return new Response(csvData, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="issues-${Date.now()}.csv"`,
      },
    });
  } catch (error: unknown) {
    console.error("Export error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";

    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
}

function convertToCSV(data: Issue[]): string {
  if (!data || data.length === 0) {
    return "No data available";
  }

  const headers = [
    "ID",
    "Title",
    "Description",
    "Category",
    "Status",
    "Priority",
    "Location",
    "Votes",
    "Comments",
    "Created By",
    "Created At",
  ];

  const rows = data.map((issue) => [
    issue.id,
    escapeCSVField(issue.title),
    escapeCSVField(issue.description),
    issue.category,
    issue.status,
    issue.priority,
    escapeCSVField(issue.location),
    issue.votes_count,
    issue.comments_count,
    escapeCSVField(issue.profiles?.full_name || "Unknown"),
    new Date(issue.created_at).toLocaleString(),
  ]);

  return [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
}

function escapeCSVField(value: string): string {
  if (
    value.includes(",") ||
    value.includes('"') ||
    value.includes("\n") ||
    value.includes("\r")
  ) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

// Deno.serve is available in Deno runtime
// Use globalThis to avoid TypeScript errors
const deno = globalThis.Deno;
if (deno && typeof deno.serve === "function") {
  deno.serve(handler);
}

// Export for testing
export { handler };
