"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

/**
 * Handles Supabase OAuth redirects (both PKCE ?code= and Implicit #access_token=)
 * in the browser where localStorage PKCE code_verifier and session state live.
 */
export default function AuthCallbackPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function completeOAuth() {
      const params = new URLSearchParams(window.location.search);
      const rawNext = params.get("next") || "/library";
      const safeNext = rawNext.startsWith("/") && !rawNext.startsWith("//") ? rawNext : "/library";

      const oauthError = params.get("error_description") || params.get("error");
      if (oauthError) {
        if (active) setErrorMsg(oauthError);
        return;
      }

      if (!supabase) {
        router.replace(safeNext);
        return;
      }

      const code = params.get("code");
      const { data: initialData } = await supabase.auth.getSession();
      if (!initialData.session) {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) {
            if (active) setErrorMsg(error.message);
            return;
          }
        } else if (window.location.hash.includes("access_token")) {
          // Give implicit #access_token hash processing a brief beat to settle in localStorage
          await new Promise((r) => setTimeout(r, 350));
        }
      }

      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData.session?.access_token) {
        fetch("/api/auth/telemetry", {
          method: "POST",
          headers: { Authorization: `Bearer ${sessionData.session.access_token}` },
        }).catch(() => {});
      }

      if (active) router.replace(safeNext);
    }

    completeOAuth();
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="surface-card rounded-xl border border-[#2a3344] bg-[#13171f] p-6 max-w-sm w-full text-center space-y-3">
        {errorMsg ? (
          <>
            <h1 className="text-sm font-bold text-red-400">Sign-in could not be completed</h1>
            <p className="text-xs text-[#94a1b5]">{errorMsg}</p>
            <button
              type="button"
              onClick={() => router.replace("/")}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              Return Home
            </button>
          </>
        ) : (
          <>
            <div className="w-6 h-6 mx-auto border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-xs font-mono text-[#94a1b5]">Completing sign-in...</p>
          </>
        )}
      </div>
    </div>
  );
}
