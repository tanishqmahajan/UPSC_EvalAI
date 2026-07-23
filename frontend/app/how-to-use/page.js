import "./how-to-use.css";
import PublicShell from "../components/PublicShell";
import Icon from "../components/Icon";

export const metadata = {
  title: "How to use Dias efficiently",
  description:
    "A complete guide to using Dias: UPSC Mains answer evaluation, uploading and " +
    "searching content, content-grounded QnA, and credits.",
  alternates: { canonical: "/how-to-use" },
};

const USECASES = [
  {
    icon: "file",
    title: "Answer Evaluation (UPSC Mains)",
    lede: "Upload a written answer and get it evaluated like an examiner would — marks plus specific feedback. This is where you land when you sign in.",
    steps: [
      "Open Answer Eval, enter the question, subject, and maximum marks, and upload your answer as a PDF (typed or handwritten).",
      "Evaluation runs in the background — you don't have to wait on the page.",
      "Reopen it from My Answers to see the result and download the marked PDF.",
    ],
    note: "The evaluation gives an overall examiner remark, a score against the max marks (with a per-question breakdown), and red-ink marks with margin comments written back onto your PDF pointing out what worked and what to improve.",
  },
  {
    icon: "folder",
    title: "Content, Search & QnA — the pipeline",
    lede: "Search and QnA only work on material you've indexed. The flow is always: upload → make searchable → then it shows up in Search and QnA.",
    steps: [
      "Open Content and upload your PDFs into folders (organise them however you like).",
      "On a file (or folder), choose Make searchable and pick where it belongs — a specific goal, or Global (all goals).",
      "Indexing runs in the background. Once done, that material becomes available to both Search and QnA.",
      "In Search, filter by a goal to scope results (a goal filter also surfaces Global material), or search across everything.",
      "In QnA, ask a question in plain language — answers are built only from your indexed content and cite the source page.",
    ],
    note: "Tip: index a document under the goal it supports, so a goal-scoped search or QnA stays focused on the right material.",
  },
  {
    icon: "search",
    title: "Search",
    lede: "Semantic search across your indexed PDFs — it matches meaning, not just exact words.",
    steps: [
      "Type what you're looking for; Dias finds the most relevant passages across your content.",
      "Use the goal filter to narrow to one goal's material, or leave it on all goals.",
      "Open a result to jump straight to the page it came from.",
    ],
  },
  {
    icon: "chat",
    title: "QnA",
    lede: "Ask questions and get answers grounded strictly in your own material, with citations back to the exact page.",
    steps: [
      "Start a chat and ask a question about your indexed content.",
      "The assistant retrieves the relevant passages, then answers using only those — with inline citations you can open.",
      "Scope a chat to a goal to keep answers within that goal's material.",
    ],
  },
  {
    icon: "chart",
    title: "Usage & credits",
    lede: "Honest numbers on what you've used and what's left.",
    steps: [
      "Usage shows your credit balance, what each action costs, and how much you've used.",
      "Add credits any time from the Usage page — you're prompted before an action would run you dry, so nothing fails midway.",
    ],
  },
  {
    icon: "keyboard",
    title: "Keyboard shortcuts",
    lede: "Jump anywhere without touching the menu. Shortcuts are off while you're typing in a field.",
    steps: [
      "Press g then a letter to jump: g e Answer Eval · g q QnA · g c Content · g s Search · g u Usage.",
      "Press / to jump straight to Search.",
      "Press ? to open this guide from anywhere.",
    ],
  },
];

export default function HowToUsePage() {
  return (
    <PublicShell>
      <div className="lp-doc-head">
        <span className="lp-doc-eyebrow">Guide</span>
        <h1>How to use Dias efficiently</h1>
        <p className="lp-doc-lede">
          A quick tour of everything Dias does and the fastest way to use each part. The
          one flow worth remembering first: to search or ask questions about your material,
          you upload it in Content and make it searchable — then it appears in Search and QnA.
        </p>
      </div>

      {USECASES.map((u) => (
        <section key={u.title} className="lp-usecase">
          <div className="lp-usecase-head">
            <span className="lp-usecase-icon"><Icon name={u.icon} size={20} /></span>
            <h2>{u.title}</h2>
          </div>
          <p>{u.lede}</p>
          <ol className="lp-steps-list">
            {u.steps.map((s, i) => <li key={i}>{s}</li>)}
          </ol>
          {u.note ? <p style={{ color: "var(--muted)" }}>{u.note}</p> : null}
        </section>
      ))}
    </PublicShell>
  );
}
