"use client";

import { useEffect, useMemo, useState } from "react";
import { Heart, Megaphone, Music, Share2, Users } from "lucide-react";
import { supabase, type Signature } from "@/lib/supabase";

const PETITION_TITLE =
  "Nova Rock: Please don’t overlap All Time Low and A Day To Remember";

const SHARE_TEXT =
  "I signed the petition asking Nova Rock not to make fans choose between All Time Low and A Day To Remember.";

export default function HomePage() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [comment, setComment] = useState("");
  const [signatureCount, setSignatureCount] = useState(0);
  const [recentSignatures, setRecentSignatures] = useState<Signature[]>([]);
  const [loading, setLoading] = useState(false);
  const [signed, setSigned] = useState(false);
  const [error, setError] = useState("");

  const shareUrl =
    typeof window !== "undefined" ? window.location.href : "https://example.com";

  const encodedShare = useMemo(() => {
    return {
      text: encodeURIComponent(SHARE_TEXT),
      url: encodeURIComponent(shareUrl)
    };
  }, [shareUrl]);

  async function loadData() {
    const { count } = await supabase
      .from("signatures")
      .select("*", { count: "exact", head: true });

    const { data } = await supabase
      .from("signatures")
      .select("id,name,country,comment,created_at")
      .not("comment", "is", null)
      .order("created_at", { ascending: false })
      .limit(8);

    setSignatureCount(count || 0);
    setRecentSignatures(data || []);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function submitSignature(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please add your name.");
      return;
    }

    setLoading(true);

    const { error: insertError } = await supabase.from("signatures").insert({
      name: name.trim().slice(0, 80),
      country: country.trim().slice(0, 80) || null,
      comment: comment.trim().slice(0, 500) || null
    });

    setLoading(false);

    if (insertError) {
      setError("Something went wrong. Please try again.");
      return;
    }

    setSigned(true);
    setName("");
    setCountry("");
    setComment("");
    loadData();
  }

  async function copyLink() {
    await navigator.clipboard.writeText(shareUrl);
    alert("Link copied. Paste it under Nova Rock posts, fan groups, and group chats.");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <section className="relative isolate px-6 py-20 sm:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#ef4444,transparent_35%),radial-gradient(circle_at_bottom_right,#f59e0b,transparent_35%)] opacity-40" />
        <div className="mx-auto max-w-6xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90">
            <Music size={16} />
            Fan petition for Nova Rock
          </div>

          <h1 className="mt-8 max-w-4xl text-5xl font-black tracking-tight sm:text-7xl">
            Don’t make us choose.
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-white/85 sm:text-2xl">
            All Time Low and A Day To Remember have a huge overlap in fans.
            Please adjust the timetable so people who love both bands can see both.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#sign"
              className="rounded-2xl bg-white px-6 py-4 text-center font-bold text-ink shadow-xl transition hover:scale-[1.02]"
            >
              Sign the petition
            </a>
            <button
              onClick={copyLink}
              className="rounded-2xl border border-white/25 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white/20"
            >
              Copy share link
            </button>
          </div>

          <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
            <Stat icon={<Users />} label="Signatures" value={signatureCount.toLocaleString()} />
            <Stat icon={<Heart />} label="Tone" value="Respectful" />
            <Stat icon={<Megaphone />} label="Ask" value="Small change" />
          </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl">
            <h2 className="text-3xl font-black">What we are asking</h2>
            <p className="mt-4 text-lg leading-8 text-white/80">
              We respect the work that goes into planning a festival timetable. We are not asking
              for anything hostile or unrealistic. We are simply asking Nova Rock to consider moving
              one of these sets, even slightly, so fans are not forced to miss one of their favorite bands.
            </p>

            <div className="mt-8 rounded-2xl bg-white p-6 text-ink">
              <p className="text-lg font-black">{PETITION_TITLE}</p>
              <p className="mt-3 text-ink/75">
                A 30–45 minute adjustment could make a massive difference to thousands of fans.
              </p>
            </div>
          </div>

          <form
            id="sign"
            onSubmit={submitSignature}
            className="rounded-3xl border border-white/10 bg-white p-8 text-ink shadow-2xl"
          >
            <h2 className="text-3xl font-black">Sign now</h2>
            <p className="mt-2 text-ink/70">
              Add your name and an optional message. Keep it kind and convincing.
            </p>

            <label className="mt-6 block text-sm font-bold">Name *</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-black"
              placeholder="Your name"
              maxLength={80}
            />

            <label className="mt-4 block text-sm font-bold">Country</label>
            <input
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-black"
              placeholder="Hungary, Austria, Germany..."
              maxLength={80}
            />

            <label className="mt-4 block text-sm font-bold">Message</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mt-2 min-h-28 w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-black"
              placeholder="Example: I travelled for both bands. Please make it possible to see both."
              maxLength={500}
            />

            {error && <p className="mt-4 rounded-xl bg-red-100 px-4 py-3 text-red-700">{error}</p>}
            {signed && (
              <p className="mt-4 rounded-xl bg-green-100 px-4 py-3 text-green-700">
                Thank you. Now share it everywhere.
              </p>
            )}

            <button
              disabled={loading}
              className="mt-6 w-full rounded-2xl bg-ink px-6 py-4 font-black text-white transition hover:scale-[1.01] disabled:opacity-50"
            >
              {loading ? "Signing..." : "Sign petition"}
            </button>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <a
                className="rounded-xl bg-black/5 px-4 py-3 text-center font-bold"
                href={`https://twitter.com/intent/tweet?text=${encodedShare.text}&url=${encodedShare.url}`}
                target="_blank"
              >
                X/Twitter
              </a>
              <a
                className="rounded-xl bg-black/5 px-4 py-3 text-center font-bold"
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedShare.url}`}
                target="_blank"
              >
                Facebook
              </a>
              <button
                type="button"
                onClick={copyLink}
                className="rounded-xl bg-black/5 px-4 py-3 text-center font-bold"
              >
                Copy
              </button>
            </div>
          </form>
        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-black">Fan messages</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {recentSignatures.length === 0 ? (
              <p className="text-white/70">
                Fan messages will appear here after people sign.
              </p>
            ) : (
              recentSignatures.map((sig) => (
                <article
                  key={sig.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-6"
                >
                  <p className="text-white/85">“{sig.comment}”</p>
                  <p className="mt-4 font-bold">
                    {sig.name}
                    {sig.country ? ` · ${sig.country}` : ""}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 text-ink">
          <div className="flex items-start gap-4">
            <Share2 className="mt-1 shrink-0" />
            <div>
              <h2 className="text-2xl font-black">Make this visible</h2>
              <p className="mt-3 text-ink/75">
                The site only matters if people share it quickly. Post the link under the Nova Rock
                timetable post, in fan groups, on Instagram stories, Reddit, Discord, WhatsApp and
                anywhere fans are already talking about the clash.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Stat({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
      <div className="text-white/70">{icon}</div>
      <p className="mt-4 text-3xl font-black">{value}</p>
      <p className="text-sm text-white/70">{label}</p>
    </div>
  );
}
