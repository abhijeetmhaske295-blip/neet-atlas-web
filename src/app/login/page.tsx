"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { CloudUpload, CloudDownload, LogOut, Mail } from "lucide-react";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import { loadNotebook, saveNotebook, type NotebookMap } from "@/lib/notebook";

export default function LoginPage() {
  const configured = isSupabaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.getUser().then(({ data }) => setUser(data.user ?? null));
    const { data: listener } = sb.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function sendMagicLink(e: React.FormEvent) {
    e.preventDefault();
    const sb = getSupabase();
    if (!sb || !email.trim()) return;
    setBusy(true);
    setStatus("");
    const { error } = await sb.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/login` },
    });
    setBusy(false);
    setStatus(
      error
        ? `Error: ${error.message}`
        : "Magic sign-in link sent. Check your email inbox."
    );
  }

  async function signInGoogle() {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/login` },
    });
    if (error) setStatus(`Error: ${error.message}`);
  }

  async function pushToCloud() {
    const sb = getSupabase();
    if (!sb || !user) return;
    setBusy(true);
    const local = loadNotebook();
    const rows = Object.entries(local).map(([questionId, entry]) => ({
      user_id: user.id,
      question_id: questionId,
      bookmark: entry.bookmark,
      mistake: entry.mistake,
      reviewed: entry.reviewed,
      note: entry.note,
      updated_at: new Date(entry.updatedAt).toISOString(),
    }));

    if (rows.length === 0) {
      setBusy(false);
      setStatus("No local notebook entries to upload.");
      return;
    }

    const { error } = await sb
      .from("notebook_entries")
      .upsert(rows, { onConflict: "user_id,question_id" });
    setBusy(false);
    setStatus(
      error
        ? `Upload failed: ${error.message}`
        : `Uploaded ${rows.length} notebook entries to cloud.`
    );
  }

  async function pullFromCloud() {
    const sb = getSupabase();
    if (!sb || !user) return;
    setBusy(true);
    const { data, error } = await sb
      .from("notebook_entries")
      .select("question_id, bookmark, mistake, reviewed, note, updated_at")
      .eq("user_id", user.id);
    setBusy(false);

    if (error) {
      setStatus(`Download failed: ${error.message}`);
      return;
    }

    const merged: NotebookMap = { ...loadNotebook() };
    for (const row of data ?? []) {
      merged[row.question_id] = {
        bookmark: row.bookmark,
        mistake: row.mistake,
        reviewed: row.reviewed,
        note: row.note,
        updatedAt: new Date(row.updated_at).getTime(),
      };
    }
    saveNotebook(merged);
    setStatus(`Synced ${data?.length ?? 0} entries from cloud to this device.`);
  }

  async function signOut() {
    const sb = getSupabase();
    if (!sb) return;
    await sb.auth.signOut();
    setStatus("Signed out. Local guest data remains safe on this device.");
  }

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div className="border-b pb-5" style={{ borderColor: "var(--rule-strong)" }}>
        <p className="font-mono text-xs" style={{ color: "var(--burgundy)" }}>
          Optional Account &amp; Cloud Sync
        </p>
        <h1 className="font-serif-display mt-1 text-4xl font-semibold tracking-tight">
          Sync Progress
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--ink-secondary)" }}>
          Guest mode always works offline. Sign in only if you want your Mistake Notebook backed up across devices.
        </p>
      </div>

      {!configured ? (
        <div
          className="space-y-3 border p-5 text-sm"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <p className="font-semibold">Supabase keys not configured yet</p>
          <p style={{ color: "var(--ink-secondary)" }}>
            The app is running safely in <strong>Local Guest Mode</strong>. When you are ready to enable login:
          </p>
          <ol className="list-decimal space-y-1.5 pl-5" style={{ color: "var(--ink-secondary)" }}>
            <li>Create a free project on Supabase.</li>
            <li>Run <code>supabase/migrations/001_initial_schema.sql</code> in the SQL Editor.</li>
            <li>Copy <code>.env.local.example</code> to <code>.env.local</code> and add your URL &amp; anon key.</li>
            <li>Restart <code>npm run dev</code>.</li>
          </ol>
        </div>
      ) : user ? (
        <div
          className="space-y-5 border p-6"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <div>
            <p className="font-mono text-xs" style={{ color: "var(--ink-muted)" }}>
              Signed in as
            </p>
            <p className="mt-0.5 font-medium">{user.email}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              disabled={busy}
              onClick={pushToCloud}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium disabled:opacity-50"
              style={{ backgroundColor: "var(--burgundy)", color: "#fff" }}
            >
              <CloudUpload className="h-4 w-4" /> Push Local to Cloud
            </button>
            <button
              disabled={busy}
              onClick={pullFromCloud}
              className="inline-flex items-center gap-2 border px-4 py-2 text-sm font-medium disabled:opacity-50"
              style={{ borderColor: "var(--rule)" }}
            >
              <CloudDownload className="h-4 w-4" /> Pull Cloud to Local
            </button>
          </div>

          <button
            onClick={signOut}
            className="inline-flex items-center gap-1.5 text-xs underline"
            style={{ color: "var(--ink-muted)" }}
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      ) : (
        <div
          className="space-y-5 border p-6"
          style={{ borderColor: "var(--rule)", backgroundColor: "var(--surface)" }}
        >
          <form onSubmit={sendMagicLink} className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--ink-muted)" }}>
              Email Magic Link
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@college.edu"
              className="w-full border px-3 py-2 text-sm outline-none"
              style={{ borderColor: "var(--rule)", backgroundColor: "var(--bg)" }}
            />
            <button
              disabled={busy}
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 py-2 text-sm font-medium disabled:opacity-50"
              style={{ backgroundColor: "var(--ink)", color: "var(--surface)" }}
            >
              <Mail className="h-4 w-4" /> Send Sign-In Link
            </button>
          </form>

          <div className="border-t pt-4" style={{ borderColor: "var(--rule)" }}>
            <button
              onClick={signInGoogle}
              className="w-full border py-2 text-sm font-medium"
              style={{ borderColor: "var(--rule)" }}
            >
              Continue with Google
            </button>
          </div>
        </div>
      )}

      {status && (
        <p className="text-sm" style={{ color: "var(--burgundy)" }}>
          {status}
        </p>
      )}
    </div>
  );
}
