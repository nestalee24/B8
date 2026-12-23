"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { scorecard, type Answers, type Result } from "@/lib/scorecard";

type Stage = { kind: "q"; i: number } | { kind: "gate" } | { kind: "result"; r: Result };

const total = scorecard.questions.length;

export function ScorecardWizard({ bookingHref }: { bookingHref: string }) {
  const [answers, setAnswers] = useState<Answers>({});
  const [stage, setStage] = useState<Stage>({ kind: "q", i: 0 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  // Move focus to each new question for keyboard and screen-reader users, but not on first load.
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    heading.current?.focus({ preventScroll: true });
    const top = heading.current?.closest("section")?.getBoundingClientRect().top ?? 0;
    if (top < -200) window.scrollTo({ top: window.scrollY + top + 120, behavior: "smooth" });
  }, [stage]);

  const step = stage.kind === "q" ? stage.i : total;
  const progress = stage.kind === "result" ? 1 : step / total;

  function pick(qid: string, idx: number) {
    const next = { ...answers, [qid]: idx };
    setAnswers(next);
    if (stage.kind !== "q") return;
    window.setTimeout(() => setStage(stage.i + 1 < total ? { kind: "q", i: stage.i + 1 } : { kind: "gate" }), 180);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/scorecard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answers,
          email: f.get("email"),
          firstName: f.get("firstName"),
          company: f.get("company"),
          consent: f.get("consent") === "on",
          marketing: f.get("marketing") === "on",
          website: f.get("website") || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setStage({ kind: "result", r: json as Result });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-[760px]">
      <div className="flex items-center justify-between">
        <p className="kicker">{stage.kind === "result" ? "Your result" : stage.kind === "gate" ? "Last step" : `Question ${step + 1} of ${total}`}</p>
        {stage.kind === "q" && stage.i > 0 && (
          <button type="button" onClick={() => setStage({ kind: "q", i: stage.i - 1 })} className="mono text-[12.5px] text-slate hover:text-bone">
            ← Back
          </button>
        )}
      </div>
      <div className="mt-4 h-[2px] w-full bg-line" aria-hidden>
        <div className="h-full bg-brass transition-[width] duration-500" style={{ width: `${progress * 100}%` }} />
      </div>

      {stage.kind === "q" && (
        <QuestionView key={stage.i} i={stage.i} answers={answers} onPick={pick} headingRef={heading} />
      )}

      {stage.kind === "gate" && (
        <form onSubmit={submit} className="mt-12">
          <h2 ref={heading} tabIndex={-1} style={{ outline: "none" }} className="text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em] outline-none">
            Where should we send your result?
          </h2>
          <p className="lede mt-4">You'll see it on the next screen too. No call is booked unless you book one.</p>
          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <Field name="firstName" label="First name" autoComplete="given-name" />
            <Field name="company" label="Company" autoComplete="organization" />
            <div className="sm:col-span-2">
              <Field name="email" label="Work email" type="email" required autoComplete="email" />
            </div>
          </div>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <label className="mt-6 flex gap-3 text-[14.5px] leading-relaxed text-bone-2">
            <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 shrink-0 accent-[#C2A24B]" />
            <span>
              B8 can store my answers and email me my result and one follow-up about it. See the{" "}
              <Link href="/privacy" className="underline underline-offset-4">privacy notice</Link>.
            </span>
          </label>
          <label className="mt-3 flex gap-3 text-[14.5px] leading-relaxed text-bone-2">
            <input type="checkbox" name="marketing" className="mt-1 h-4 w-4 shrink-0 accent-[#C2A24B]" />
            <span>Also send me the occasional short note on automation that worked. Unsubscribe any time.</span>
          </label>
          {error && <p className="mono mt-5 text-[13px] text-signal" role="alert">{error}</p>}
          <button type="submit" disabled={busy} className="btn btn-brass mt-8 disabled:opacity-60">
            {busy ? "Scoring…" : "Show my result"} <span aria-hidden>→</span>
          </button>
        </form>
      )}

      {stage.kind === "result" && <ResultView r={stage.r} headingRef={heading} bookingHref={bookingHref} />}
    </div>
  );
}

function QuestionView({
  i,
  answers,
  onPick,
  headingRef,
}: {
  i: number;
  answers: Answers;
  onPick: (qid: string, idx: number) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const q = scorecard.questions[i];
  return (
    <fieldset className="mt-12">
      <p className="kicker text-brass">{q.function === "All" ? "Priority" : q.function}</p>
      <legend className="sr-only">{q.text}</legend>
      <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }} className="mt-4 text-[clamp(30px,3.6vw,44px)] font-semibold leading-[1.05] tracking-[-0.035em] outline-none">
        {q.text}
      </h2>
      <div className="mt-10 grid gap-3">
        {q.options.map(([label], idx) => {
          const on = answers[q.id] === idx;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onPick(q.id, idx)}
              aria-pressed={on}
              className={
                "group flex items-center justify-between rounded-xl border px-5 py-4 text-left text-[17px] transition-colors " +
                (on ? "border-brass bg-brass/10 text-bone" : "border-line-2 text-bone-2 hover:border-bone-2 hover:text-bone")
              }
            >
              <span>{label}</span>
              <span className="mono text-[12px] text-slate">{String.fromCharCode(65 + idx)}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function ResultView({
  r,
  headingRef,
  bookingHref,
}: {
  r: Result;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  bookingHref: string;
}) {
  const fns = Object.entries(r.byFunction).sort((a, b) => b[1] - a[1]);
  const fnMax = 6; // two questions × 3 points; single-question functions scale to the same bar
  const perFn = (f: string) => scorecard.questions.filter((q) => q.function === f).length * 3 || fnMax;
  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <p className="mono text-[64px] leading-none tracking-[-0.05em]">
          {r.score}
          <span className="text-slate">/{r.max}</span>
        </p>
        <h2 ref={headingRef} tabIndex={-1} style={{ outline: "none" }} className="text-[clamp(30px,3.6vw,44px)] font-semibold tracking-[-0.035em] outline-none">
          {r.band.label}.
        </h2>
      </div>
      <p className="lede mt-4">{r.band.message}</p>

      <div className="mt-12 rounded-2xl border hairline bg-panel p-6 md:p-8">
        <p className="kicker">Your likely bottleneck</p>
        <p className="mt-3 text-[30px] font-semibold tracking-[-0.03em]">{r.topFunction}</p>
        <div className="mt-6 space-y-3">
          {fns.map(([f, v]) => (
            <div key={f} className="grid grid-cols-[150px_1fr_40px] items-center gap-4 text-[13.5px]">
              <span className={f === r.topFunction ? "text-bone" : "text-slate"}>{f}</span>
              <span className="h-[6px] rounded-full bg-line">
                <span
                  className={"block h-full rounded-full " + (f === r.topFunction ? "bg-signal" : "bg-bone-2/50")}
                  style={{ width: `${(v / perFn(f)) * 100}%` }}
                />
              </span>
              <span className="mono text-right text-slate">
                {v}/{perFn(f)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <p className="kicker">Three things you can do this week, without us</p>
        <ol className="mt-5 space-y-4">
          {r.quickWins.map((w, i) => (
            <li key={w} className="flex gap-4 text-[16px] leading-relaxed text-bone-2">
              <span className="mono pt-[2px] text-[13px] text-slate">0{i + 1}</span>
              {w}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t hairline pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[16px] text-bone-2">
          Want the hours and dollar figure for your {r.topFunction.toLowerCase()} bottleneck? 20 minutes, no deck.
        </p>
        <Link href={bookingHref} className="btn btn-brass shrink-0">
          {scorecard.cta} <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="kicker text-[10.5px]">
        {label}
        {props.required ? "" : " · optional"}
      </span>
      <input
        {...props}
        className="mt-2 w-full rounded-lg border border-line-2 bg-panel px-4 py-3 text-[16px] text-bone outline-none transition-colors placeholder:text-slate focus:border-brass"
      />
    </label>
  );
}
