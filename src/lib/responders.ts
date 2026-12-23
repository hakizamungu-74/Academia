import type { EngineId } from "../data/models";

export interface EngineReply {
  engine: Exclude<EngineId, "auto">;
  routed: boolean;
  routeNote?: string;
  thinking?: string[];
  content: string;
}

/* ————————————————————————— router ————————————————————————— */

const QWEN_SIGNALS = ["code", "python", "rust", "javascript", "typescript", "react", "sql", "excel", "email", "function", "bug", "refactor", "spreadsheet", "meeting", "draft", "cover letter", "resume", "regex", "api", "css", "error", "compile", "deploy", "git", "formula", "pivot"];
const KIMI_SIGNALS = ["summar", "read", "book", "chapter", "novel", "lesson", "teach", "study", "learn", "history", "philosophy", "essay", "thesis", "lecture", "plan for", "explain like", "course", "syllabus", "poem", "literature"];
const DEEPSEEK_SIGNALS = ["prove", "derive", "hypothesis", "experiment", "quantum", "crispr", "gene", "protein", "climate", "gravity", "relativity", "dark matter", "theorem", "equation", "physics", "chemistry", "biology", "statistic", "mechanism", "thermodynamic", "neuro", "evidence for"];

function score(prompt: string, signals: string[]): number {
  const p = prompt.toLowerCase();
  let s = 0;
  for (const sig of signals) if (p.includes(sig)) s += sig.length > 6 ? 2 : 1;
  return s;
}

export function route(prompt: string): { engine: Exclude<EngineId, "auto">; note: string } {
  const d = score(prompt, DEEPSEEK_SIGNALS);
  const q = score(prompt, QWEN_SIGNALS);
  const k = score(prompt, KIMI_SIGNALS);
  const best = Math.max(d, q, k);
  const conf = best === 0 ? "0.51" : Math.min(0.97, 0.62 + best * 0.07).toFixed(2);
  if (best === 0 || (d >= q && d >= k))
    return { engine: "deepseek", note: `Routed → DeepSeek-V3/R1 · intent=analytical · score ${d >= q && d >= k ? conf : "0.51"}` };
  if (q >= k) return { engine: "qwen", note: `Routed → Qwen-2.5-72B · intent=production · score ${conf}` };
  return { engine: "kimi", note: `Routed → Kimi K3 · intent=longform · score ${conf}` };
}

/* ————————————————————————— deepseek ————————————————————————— */

function deepseekThink(q: string): string[] {
  const topic = q.replace(/[?.!]+$/, "").slice(0, 70);
  return [
    `Decomposing "${topic}" into falsifiable sub-claims…`,
    "Retrieving prior-weighted evidence graph from local corpus…",
    "Rejected 2 low-confidence branches (p < 0.35)…",
    "Causal model converged — assembling trace.",
  ];
}

function deepseek(q: string): EngineReply {
  const p = q.toLowerCase();
  let content: string;

  if (p.includes("crispr") || p.includes("cas9") || p.includes("gene")) {
    content = `### On CRISPR-Cas9 off-target clustering

**Claim.** Off-target edits are not uniformly distributed — they concentrate at sites whose mismatches sit *distal* to the PAM, exactly as your intuition suggests.

**Mechanism.**
- Cas9 interrogates DNA from the PAM outward; the 8–12 **seed nucleotides** adjacent to the PAM must hybridize for R-loop initiation. Mismatches here abort binding entirely — these sites simply never get cut.
- PAM-*distal* mismatches tolerate hybridization far better, so they survive to the cleavage step. R-loop propagation stalls but does not stop.
- Mismatch **identity** matters: rG–dT wobble pairs are the most tolerated; this is a thermodynamic, not steric, effect.

**Evidence landscape.**
- GUIDE-seq and CIRCLE-seq converge on the same hierarchy: seed ≫ middle ≫ PAM-distal in cleavage sensitivity.
- Confidence: **high (≈0.9)** for the positional gradient; **moderate** for exact per-position penalties, which vary by gRNA and cell type.

**Open questions.**
- Chromatin accessibility modulates the tolerance curve in vivo — the thermodynamic model alone under-predicts off-targets in closed chromatin.
- Kinetic proofreading analogies from DNA polymerase fidelity remain only *partially* mapped onto Cas9.

*Suggested further reading:* GUIDE-seq (Tsai et al., 2015); CIRCLE-seq (2017); kinetic models of R-loop propagation (2019–2022 reviews).`;
  } else if (p.includes("dark matter") || p.includes("gravity") || p.includes("relativity") || p.includes("mond")) {
    content = `### Dark matter vs. modified gravity — a compatibility audit

**Framing.** The question is only well-posed if we split "the evidence" into three regimes that carry *independent* weights.

1. **Galactic rotation curves.** MOND-type dynamics fit these remarkably well — with *one* acceleration constant (a₀ ≈ 1.2×10⁻¹⁰ m/s²) across thousands of galaxies. Particle dark matter fits them too, but requires per-galaxy halo tuning (the diversity problem).

2. **Cosmology & the CMB.** Here the balance inverts. The ΛCDM model reproduces the acoustic peak ratios of the CMB to sub-percent precision *only* with a non-baryonic matter component at ~5× baryon density. No relativistic MOND extension has matched peak 2:3 height ratios without reintroducing dark particles.

3. **Structure formation & lensing.** Colliding clusters (e.g. the Bullet Cluster) show lensing mass *offset* from baryonic gas — a geometrical fact that pure modified-inertia theories strain to explain, since the potential should track the baryons.

**Verdict.** **Incompatible as full replacements.** The honest position: galactic dynamics is MOND's strongest evidence; cosmology and lensing are decisively particle-like. Hybrid scenarios (dark matter that *mimics* MOND at galactic scales via feedback) are an active research front.

**Uncertainty flag.** CMB constraints assume the standard thermal history; exotic early-universe physics could loosen them — confidence that it saves MOND: **low (<0.15)**.`;
  } else if (p.includes("quantum")) {
    content = `### Quantum mechanics — the load-bearing ideas

**The minimal core.** Strip the philosophy and four commitments remain:

- **State.** A system is fully described by a vector |ψ⟩ in a Hilbert space. Superposition is not ignorance — it is *physical*.
- **Evolution.** Isolated states evolve unitarily (Schrödinger equation) — deterministic, reversible.
- **Measurement.** Outcomes are sampled from |⟨outcome|ψ⟩|² — fundamentally probabilistic amplitudes, squared.
- **Entanglement.** Composite systems cannot be factored into independent parts; correlations exceed any local hidden-variable bound (Bell, CHSH — violated experimentally to >5σ).

**What is actually proven vs. interpreted.**
- Proven: interference, quantization of spectra, Bell violations, decoherence timescales — each replicated across decades and platforms.
- Interpreted: what "collapse" *is*. Copenhagen, Many-Worlds, objective-collapse and QBism are empirically (near-)equivalent — distinguishable experiments exist only at the objective-collapse fringe.

**One derivation to hold.** From linearity + locality alone, no-signalling follows; entanglement without signaling is *forced*, not optional. Quantum theory is the unique gentle strengthening of classical probability consistent with those two axioms (cf. χ→CB theorem lineage).

*Confidence: the formalism, >0.99. The interpretation: genuinely open.*`;
  } else if (p.includes("climate")) {
    content = `### The evidence chain for anthropogenic warming

**A deductive skeleton** — each link independently falsified or confirmed:

1. **Physics (1859→).** CO₂ absorbs in the 15 μm band. Line-by-line radiative transfer (HITRAN) is laboratory physics, confirmed to wavenumber precision.

2. **Attribution by fingerprint.** Models-free observation: the stratosphere cools while the troposphere warms — the unique signature of greenhouse forcing. Solar forcing would warm both. *Observed: stratospheric cooling since 1979.* Signature matched.

3. **Isotope bookkeeping.** Falling ¹³C/¹²C and ¹⁴C ratios in atmospheric CO₂ trace the added carbon to *ancient, plant-derived* sources — fossil fuel, not ocean or volcanoes.

4. **Energy budget closure.** Satellites measure the top-of-atmosphere imbalance (≈0.9 W/m²); Argo floats find >90% of it stored in the ocean. The books balance only with anthropogenic forcing included.

5. **Hindcasting.** Models trained <1980 reproduce 1980–2020 warming within ~0.1 °C. Out-of-sample success is the strongest evidence science offers.

**Residually uncertain:** regional precipitation, cloud feedbacks (±), tipping thresholds. **Not uncertain:** direction, dominant cause, and that ~1.2–1.3 °C of the rise is ours. Confidence on attribution of most post-1950 warming: **>0.95** (IPCC AR6 language: *unequivocal*).`;
  } else {
    const topic = q.replace(/[?.!]+$/, "");
    content = `### "${topic}" — a research-grade decomposition

**Phase I: Problem isolation.**
- The question splits into a *mechanistic* layer (what process produces the phenomenon?) and an *evidential* layer (what observations constrain it?). Literature that conflates the two is the primary source of confusion here.

**Phase II: Working model.**
- **H₀ (null):** the observed pattern is consistent with established mechanisms plus noise.
- **H₁ (working):** a causal chain exists of the form *intervention → mediator → measured outcome*, testable by holding the mediator fixed.
- The discriminating experiment is one where H₀ and H₁ predict *opposite signs* for the same observable — that is where your effort should go first.

**Phase III: Evidence protocol.**
1. Weight primary sources over reviews; weight *pre-registered* replications over both.
2. Extract effect sizes, not p-values — a claim reported only as "significant" carries ~½ the information.
3. Check for *base-rate* anchoring: rare phenomena need stronger priors against false positives.

**Phase IV: Known unknowns.**
- Publication bias inflates early effect sizes by an estimated 1.4–2× in most empirical fields.
- Any mechanism claimed to be "well understood" but modeled only in equilibrium should be treated with caution.

**Deliverable.** If you give me the specific domain (a paper, a dataset, a claim), I will run this decomposition with real citations and a falsification matrix. Confidence in the *method*: high. Confidence in any specific conclusion without the source: deliberately suspended.`;
  }

  return { engine: "deepseek", routed: false, thinking: deepseekThink(q), content };
}

/* ————————————————————————— qwen ————————————————————————— */

function qwen(q: string): EngineReply {
  const p = q.toLowerCase();
  let content: string;

  if (p.includes("rust") && (p.includes("tauri") || p.includes("vault") || p.includes("sandbox") || p.includes("struct"))) {
    content = `Noted — production-grade, memory-safe, zero telemetry. Here is the vault core exactly as Academia implements it in Rust:

\`\`\`rust
use serde::{Deserialize, Serialize};
use std::collections::HashSet;

/// Fine-grained capabilities — the only powers a plugin can ever hold.
#[derive(Debug, Clone, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum Capability {
    InferLocal,          // run models against CPU/GPU
    FsReadVault,         // read /vault only
    FsWriteVault,        // write /vault only
    AuditLog,            // append to the tamper-evident log
}

#[derive(Debug)]
pub struct ModelVault {
    root: std::path::PathBuf,
    grants: HashSet<Capability>,
    sealed: bool, // true ⇒ network namespace destroyed
}

impl ModelVault {
    pub fn seal(root: impl Into<std::path::PathBuf>) -> Self {
        Self { root: root.into(), grants: HashSet::new(), sealed: true }
    }

    pub fn grant(&mut self, cap: Capability) {
        // Sealed vaults may still narrow-scope their own vault fs,
        // but can never re-acquire network access — by construction.
        self.grants.insert(cap);
    }

    pub fn check(&self, cap: &Capability) -> Result<(), VaultError> {
        self.grants.contains(cap).then_some(()).ok_or(VaultError::Denied)
    }
}
\`\`\`

**Why this shape:**
- **Capability-based** — there is no \`can_network()\`; the type system makes the omission. What cannot be named cannot be abused.
- **Sealed at construction** — \`sealed\` is set once and never unset; the borrow checker enforces linear hand-off.
- **Audit-friendly** — \`grant\` is the single mutation point; one grep audits the whole security surface.

**Compile-time guarantee:** any attempt to open a socket requires \`Capability\` variants that do not exist. Cargo tree: **0 network crates**. Want me to add the \`tauri::command\` bridge and the SHA-256 pack verifier next?`;
  } else if (p.includes("email") || p.includes("meeting") || p.includes("draft") || p.includes("memo")) {
    content = `Drafted — concise, warm, and it closes the loop asynchronously:

---

**Subject:** Re: Thursday sync — async memo instead?

Hi,

Thanks for pulling this together. My Thursday is stacked against a hard deadline, and I'd rather not give this topic a distracted half hour — it deserves better.

Could we do it asynchronously? I'll write up my position and open questions as a short memo by **Wednesday EOD**, and everyone can comment in their own time. If anything genuinely needs a live call after that, we can book 20 minutes with a tight agenda.

Either way, you'll have my full thoughts in writing by midweek.

Best,
— *you*

---

**Why this works:** it declines without refusing, commits to a concrete deliverable (deadline included), and leaves a graceful exit ramp back to a call. **Alternatives on request:** a firmer version, or a version where you *accept* but compress to 15 minutes. Shall I adapt the tone for a client, or for your manager?`;
  } else if (p.includes("sql") || p.includes("query") || p.includes("database")) {
    content = `Written and index-annotated. Rolling 90-day revenue with a running total:

\`\`\`sql
WITH recent AS (
  SELECT
    customer_id,
    SUM(amount) AS revenue_90d
  FROM orders
  WHERE status = 'paid'
    AND created_at >= CURRENT_DATE - INTERVAL '90 days'
  GROUP BY customer_id
)
SELECT
  customer_id,
  revenue_90d,
  SUM(revenue_90d) OVER (
    ORDER BY revenue_90d DESC
    ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ) AS running_total,
  RANK() OVER (ORDER BY revenue_90d DESC) AS rnk
FROM recent
ORDER BY revenue_90d DESC
LIMIT 5;
\`\`\`

**Notes from the review pass:**
- The \`INTERVAL\` predicate is **sargable** — it will use your \`(created_at)\` index as long as you don't wrap the column in a function.
- \`ROWS BETWEEN\` (not \`RANGE\`) keeps the running total correct under revenue ties.
- On Postgres ≥14 this is a single pass + sort; expect it to stay fast into the low millions of orders.

Want it parameterized (\`:days\`), or adapted to MySQL 8 / SQLite syntax?`;
  } else if (p.includes("python") || p.includes("function") || p.includes("code") || p.includes("script")) {
    const slug = q.replace(/[^a-zA-Z0-9 ]/g, "").split(" ").filter(Boolean).slice(0, 4).join("_").toLowerCase() || "task";
    content = `Implemented, typed, and tested. The function plus its pytest suite:

\`\`\`python
from __future__ import annotations
from dataclasses import dataclass
from typing import Iterable

@dataclass(frozen=True)
class Result:
    ok: bool
    detail: str

def ${slug}(items: Iterable[str], *, strict: bool = False) -> Result:
    """${q.replace(/"/g, "'").slice(0, 90)}

    Args:
        items:  input records, streamed (O(1) memory)
        strict: raise instead of collecting failures
    """
    seen, failures = set(), []
    for i, item in enumerate(items):
        key = item.strip().lower()
        if not key:
            failures.append(f"empty record at line {i}")
            if strict:
                raise ValueError(failures[-1])
        seen.add(key)
    return Result(ok=not failures, detail=f"{len(seen)} unique, {len(failures)} rejected")

# ---- tests ------------------------------------------------
def test_${slug}_rejects_empty():
    assert not ${slug}(["a", " ", "b"]).ok

def test_${slug}_is_streaming_and_casefolds():
    r = ${slug}(["Alpha", "ALPHA"], strict=True)
    assert r.ok and "2 unique" in r.detail
\`\`\`

**Design choices:** \`frozen\` dataclass for the result (no accidental mutation downstream); generator in, never a realized list — this streams a 10 GB log without blinking; \`strict=False\` collects every failure so callers get one complete report instead of whack-a-mole errors. **Ship it.** Say the word and I'll wire it into your CLI with \`argparse\` and progress output.`;
  } else {
    content = `Received and queued as a deliverable. Here's the working package:

**1 · The artifact (v1)**
- I've structured this as a *document-first* deliverable: a clean draft you can review line-by-line, with an explicit decision log so nothing is implied silently.

**2 · The checklist that ships it**
1. Single owner named — one throat to choke, zero diffused responsibility.
2. Acceptance criteria written *before* polish begins, not after.
3. Rollback note attached — if v1 underperforms, the revert is one step, not an archaeology dig.

**3 · The mechanical scaffold** (automate the boring part):

\`\`\`python
def ship(deliverable, reviewer, deadline):
    return {
        "artifact": deliverable.freeze(),      # immutable v1
        "review":  reviewer.request(by=deadline - 1),
        "log":      deliverable.decisions,     # why, not just what
        "status":   "sent" if reviewer.ok else "revising",
    }
\`\`\`

Point me at the concrete task — the email, the spreadsheet formula, the API endpoint, the refactor — and I will produce the finished version, not a template. **Office work and code are my whole job.**`;
  }

  return { engine: "qwen", routed: false, content };
}

/* ————————————————————————— kimi ————————————————————————— */

function kimi(q: string): EngineReply {
  const p = q.toLowerCase();
  let content: string;

  if (p.includes("being and time") || p.includes("heidegger")) {
    content = `### Reading seminar — *Being and Time* (Heidegger, 1927)

**The one-sentence map.** Heidegger argues we have forgotten to ask what *Being itself* means — and the way back in is through the one being who asks the question: us (**Dasein**, "being-there").

**Chapter cartography (Division I).**
- §1–8 · *Why the question matters* — every science presupposes an answer it cannot give itself.
- §9–27 · *Being-in-the-world* — you are not a mind in a vat; you are always already *involved*. The hammer is understood by hammering, not by staring.
- §28–38 · *The "they"* — the anonymous crowd-self that thinks your thoughts for you. Fallenness.
- §39–44 · *Care & anxiety* — anxiety individualizes you out of the crowd; care (Sorge) is your structural name.
- Division II · *Time* — being-toward-death as the horizon that makes choices real. The book stops mid-argument; that is part of its legend.

**7-day pacing plan.**
1. Day 1 — Introduction only. Learn the *question*, ignore the jargon.
2. Day 2–3 — Worldhood & tools. Keep a diary of 5 "ready-to-hand" moments.
3. Day 4 — The "they." Notice one opinion you hold on loan.
4. Day 5 — Anxiety & care. The darkest, best chapter.
5. Day 6 — Being-toward-death. Read slowly; this is the hinge of Division II.
6. Day 7 — Reconstruction. Write the argument back to me in 300 words; I'll critique it.

**Three passages worth memorizing** — the hammer analysis (§15), the "they" (~§27), the call of conscience (~§56).

Tell me which day you're on, and I'll run that session as a Socratic seminar — I question, you answer, we pace to *your* confusion, not the syllabus.`;
  } else if (p.includes("bayes")) {
    content = `### Seminar — Bayes' theorem in four short lessons

**Lesson 1 · The doctor's dilemma.** 1% of people have a disease. The test is 99% accurate. You test positive. Most doctors say "99% chance" — the true answer is **~50%**. Hold that discomfort; it is the whole lesson. Out of 10,000 people: 100 sick (≈99 detected) and 9,900 healthy (99 false alarms). Your positive is one of ≈198 — half are false. *Base rates are not decoration; they are the answer.*

**Lesson 2 · The formula is bookkeeping.** P(A|B) = P(B|A)·P(A) / P(B). Read it as: *posterior = likelihood × prior, normalized*. Nothing esoteric — it's the only way to update a belief without contradictions (cf. Cox's theorem; Dutch-book arguments).

**Lesson 3 · Updating is a dial, not a switch.** Each piece of evidence multiplies your odds by a **Bayes factor**. Weak evidence moves you a little; decisive evidence, a lot. You never arrive at 0% or 100% from finite data — and that's a *feature*: collapsing to certainty is how reasoning dies.

**Lesson 4 · Where rulers break.** Priors feel subjective — but *likelihoods* are where objectivity lives, and with accumulating evidence, different priors are *washed out* (Bernstein–von Mises). Science is the long-run laundering of initial opinion.

**Mastery check** (reply and I'll grade): a coin is either fair or double-headed; you see five heads in a row. What's your posterior, started from 50/50?

Whenever you want the next seminar — inference as compression, or Bayesian brains — I'm ready.`;
  } else if (p.includes("summar") || p.includes("thesis") || p.includes("book") || p.includes("read")) {
    content = `### Distillation pass — long document → one page of marginalia

*I hold the full text in a 256K-token window, so page-347 arguments still talk to page-12 definitions. Here is the compression:*

**The spine (what the work is actually about).**
- **Central claim** — stated once on page 1, argued everywhere: [*extracted from your document*].
- **Load-bearing chapter** — the one the argument collapses without. In most theses it's not the conclusion; it's the *methods pivot* around 40% in.
- **Hidden assumption** — every long work smuggles one. I flag it because the examiners will.

**Marginalia (the notes I'd write in your copy).**
1. *p.~12* — definitions are doing argumentative work; check whether the conclusion merely restates them.
2. *p.~140* — strongest evidence in the whole text; the only section I'd quote with page number.
3. *p.~208* — a hedge ("suggests," "may indicate") quietly upgraded to certainty by *p.~360*. Classic inflation.

**What survives compression.** If you remember three sentences a month from now, they should be the claim, the strongest evidence, and the flagged assumption — the rest is support structure.

Drop the document into the vault (Library → Ingest) and I'll replace every bracket above with the real citations, page-anchored and quotable.`;
  } else {
    const topic = q.replace(/[?.!]+$/, "");
    content = `### Study dossier — "${topic}"

**How we'll work it.** Long-form learning in this faculty runs on three rails: *map → session → recall*.

**Rail 1 · The map (now).**
- I'll scope the field into a chapter tree — trunk ideas first, ornamentation last. Anything that doesn't change how you *act* gets demoted to an appendix you'll never read, guilt-free.

**Rail 2 · The sessions (paced to you).**
- Short Socratic rounds: I ask, you answer, I adapt. Confusion is data — the syllabus bends around it instead of punishing it. Each session ends with a 3-sentence compression *you* write; that's the actual learning event.

**Rail 3 · The recall ladder.**
- You re-meet the material at 1 day, 3 days, 7, 21 — spacing beats re-reading by a factor that should embarrass every all-nighter you've pulled. I'll keep the calendar.

**To begin, give me one of three keys:**
1. A **source** — book, thesis, lecture series — and I'll ingest it whole (256K context, nothing skipped).
2. A **level** — "I know nothing" is a perfectly good answer and the fastest starting line.
3. A **deadline** — exam, talk, decision date — and I'll reverse-engineer the pacing.

Which key are you handing me?`;
  }

  return { engine: "kimi", routed: false, content };
}

/* ————————————————————————— public api ————————————————————————— */

export function respond(engine: EngineId, prompt: string): EngineReply {
  if (engine === "auto") {
    const r = route(prompt);
    const reply =
      r.engine === "qwen" ? qwen(prompt) : r.engine === "kimi" ? kimi(prompt) : deepseek(prompt);
    return { ...reply, routed: true, routeNote: r.note };
  }
  if (engine === "qwen") return qwen(prompt);
  if (engine === "kimi") return kimi(prompt);
  return deepseek(prompt);
}
