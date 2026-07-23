"use client";
// Public marketing / explainer page shown to signed-out and first-time visitors.
// Signed-in users are bounced to the app. CTAs route to signup / signin.

import Link from "next/link";
import Icon from "./Icon";
import { useAuth } from "../lib/auth";
import PublicNav from "./PublicNav";
import PublicFooter from "./PublicFooter";
import styles from "./Landing.module.css";

// Marked-up answer sheet shown in the hero — product-true output, not a fake
// screenshot. Each line mirrors what the evaluator actually writes on the page:
// a struck phrase with a margin note, or a tick against a line that earned marks.
const SHEET_MARKS = [
  { text: "The federal structure was undermined by…", mark: "strike", note: "vague — name the amendment" },
  { text: "…as seen in the 1994 S.R. Bommai judgment,", mark: "tick", note: "good example" },
  { text: "which held that federalism is a basic feature.", mark: "tick", note: "" },
];

const STEPS = [
  { n: "1", title: "Create your account", desc: "Sign up with your email and verify with a one-time code. You're in within a minute." },
  { n: "2", title: "Bring in your material", desc: "Upload your Mains answers to be marked, and your notes as PDFs — so every answer you get back is grounded in your own material." },
  { n: "3", title: "Study smarter", desc: "Get evaluated, ask your notes, and search everything you've written — with an AI study buddy alongside you." },
];

export default function LandingPage() {
  const { auth } = useAuth();
  const signedIn = !!auth;

  return (
    <main className="lp">
      <div className="lp-bg" aria-hidden="true" />

      <PublicNav />

      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-hero-copy">
          <span className="lp-pill"><Icon name="sparkles" size={14} /> Your all-in-one UPSC prep workspace</span>
          <h1 className="lp-title">Prepare for UPSC with everything in one place.</h1>
          <p className="lp-sub">
            Get your Mains answers evaluated in red ink, ask questions straight to your
            own notes, and search everything you&apos;ve written — all in a single
            focused workspace.
          </p>
          <div className="lp-cta-row">
            {signedIn ? (
              <Link href="/answer-eval" className="lp-btn primary lg">Go to app <Icon name="arrow-right" size={16} /></Link>
            ) : (
              <>
                <Link href="/auth/signup" className="lp-btn primary lg">Get started free <Icon name="arrow-right" size={16} /></Link>
                <Link href="/auth/signin" className="lp-btn ghost lg">I already have an account</Link>
              </>
            )}
          </div>
          {!signedIn && <p className="lp-note">Free to start · No card required</p>}
        </div>

        {/* Marked answer-sheet vignette — product-true UI, not a fake screenshot */}
        <div className={styles.heroArt}>
          <div className={styles.sheet}>
            <p className={styles.sheetHead}>
              <span className={styles.sheetHeadIcon}><Icon name="file" size={16} /></span>
              Q3. Examine the federal character of the Indian Constitution.
              <span className={styles.sheetScore}>12<span className={styles.sheetScoreMax}>/15</span></span>
            </p>
            <ul className={styles.sheetLines} aria-label="Evaluated answer">
              {SHEET_MARKS.map((line) => (
                <li key={line.text} className={styles.sheetLine}>
                  <span className={line.mark === "strike" ? styles.sheetStruck : styles.sheetText}>
                    {line.text}
                  </span>
                  {line.note && (
                    <span className={styles.sheetNote}>
                      <Icon name={line.mark === "strike" ? "close" : "check"} size={12} />
                      {line.note}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className={styles.sheetComment}>
              <p className={styles.sheetCommentWho}>Examiner&apos;s remark</p>
              <p className={styles.sheetCommentText}>
                Structure is sound. Anchor each claim to a specific article or judgment.
              </p>
            </div>
          </div>
          <p className={styles.sheetCaption}>Your own PDF, returned with red-ink marks and margin comments.</p>
        </div>
      </section>

      {/* Feature story */}
      <section className="lp-section">
        <h2 className="lp-h2">Built around the hardest parts of the exam</h2>
        <p className="lp-section-sub">Writing answers is where Mains is won. Everything here serves that.</p>
        <div className={styles.storyGrid}>
          <article className={styles.spotlight}>
            <div className={styles.cardTitleRow}>
              <span className={styles.spotlightIcon}><Icon name="file" size={20} /></span>
              <h3>Answer Evaluation</h3>
            </div>
            <p>
              Upload a Mains answer PDF — typed or handwritten. It reads every question on
              the page, marks the answer the way an examiner would, and writes back onto
              your own PDF: red-ink strikes on the weak lines, margin comments explaining
              why, and a score for each question.
            </p>
            <p className={styles.spotlightNote}>
              Evaluation runs in the background, so you can close the tab and come back to a marked paper.
            </p>
          </article>

          <article className={styles.storyCard}>
            <div className={styles.cardTitleRow}>
              <span className={styles.inlineIcon}><Icon name="chat" size={18} /></span>
              <h3>Ask your own notes</h3>
            </div>
            <p>
              Index your PDFs, then ask questions in plain language. Answers are grounded
              in — and cited back to — your own material, not the open internet.
            </p>
          </article>

          <article className={styles.storyCard}>
            <div className={styles.cardTitleRow}>
              <span className={styles.inlineIcon}><Icon name="search" size={18} /></span>
              <h3>Search everything you&apos;ve written</h3>
            </div>
            <p>
              Keep your notes in one drive and search them by meaning, not keywords — so
              the right passage surfaces even when you can&apos;t recall how you phrased it.
            </p>
          </article>
        </div>
      </section>

      {/* Start free */}
      <section className="lp-section">
        <h2 className="lp-h2">Start free</h2>
        <p className="lp-section-sub">Try the tools that matter before you spend anything.</p>
        <div className={styles.pricingPanel}>
          <ul className={styles.pricingList}>
            <li className={styles.pricingItem}>
              <span className={styles.pricingCheck}><Icon name="check" size={16} /></span>
              Your first answer evaluations are free.
            </li>
            <li className={styles.pricingItem}>
              <span className={styles.pricingCheck}><Icon name="check" size={16} /></span>
              After that, get a Pro or Max plan for more — or just top up credits and pay per use.
            </li>
            <li className={styles.pricingItem}>
              <span className={styles.pricingCheck}><Icon name="check" size={16} /></span>
              No card required to get started.
            </li>
          </ul>
          <a href="/pricing" className="lp-btn ghost" style={{ marginTop: 18, display: "inline-flex" }}>
            See full pricing →
          </a>
        </div>
      </section>

      {/* How it works */}
      <section className="lp-section alt">
        <h2 className="lp-h2">Get going in three steps</h2>
        <div className="lp-steps">
          {STEPS.map((s) => (
            <div key={s.n} className="lp-step">
              <span className="lp-step-num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <p className={styles.quiet}>Built with working aspirants preparing for the 2026 cycle.</p>

      {/* Closing CTA */}
      <section className="lp-closing">
        <h2>Ready to make every study day count?</h2>
        <p>Join and turn scattered prep into one focused routine.</p>
        {signedIn ? (
          <Link href="/answer-eval" className="lp-btn primary lg">Go to app <Icon name="arrow-right" size={16} /></Link>
        ) : (
          <Link href="/auth/signup" className="lp-btn primary lg">Create your free account <Icon name="arrow-right" size={16} /></Link>
        )}
      </section>

      <PublicFooter />
    </main>
  );
}
