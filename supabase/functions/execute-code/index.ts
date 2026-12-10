import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { code, language } = await req.json();

    const clientId = Deno.env.get("JDOODLE_CLIENT_ID");
    const clientSecret = Deno.env.get("JDOODLE_CLIENT_SECRET");

    if (!clientId || !clientSecret) {
      throw new Error("JDoodle credentials not configured in edge function");
    }

    // JDoodle language mapping
    const langMap: Record<string, string> = {
      python: "python3",
      java: "java",
      javascript: "nodejs",
      cpp: "cpp17"
    };

    const compilerLang = langMap[language] || language;

    const res = await fetch("https://api.jdoodle.com/v1/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: clientId,
        clientSecret: clientSecret,
        script: code,
        language: compilerLang,
        versionIndex: "0" 
      }),
    });

    const data = await res.json();

    return new Response(JSON.stringify(data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: res.status,
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
