import type { ReactNode } from "react";
import type { PhoneScreen } from "@/lib/case-studies/types";
import PhoneRow from "./PhoneRow";
import styles from "./phone.module.css";

// Redrawn from the borrower app with a made-up person and loan: RM 17,000 over
// 24 months at 10% a year flat, which is RM 850 a month and RM 20,400 in all.
const screens: Record<PhoneScreen, { content: ReactNode }> = {
  apply: {
    content: (
      <>
        <Top title="Apply" />
        <div className={styles.sheet}>
          <p className={styles.label}>How much do you need?</p>
          <p className={styles.figure}>RM 17,000</p>
          <div className={styles.slider}>
            <span />
          </div>
          <p className={styles.label}>For how long?</p>
          <div className={styles.choices}>
            <span>12</span>
            <span data-on>24</span>
            <span>36</span>
            <em>months</em>
          </div>
          <Lines
            rows={[
              ["Each month", "RM 850.00"],
              ["Total to repay", "RM 20,400.00"],
            ]}
          />
        </div>
        <span className={styles.button}>Continue</span>
      </>
    ),
  },
  offer: {
    content: (
      <>
        <Top title="Your offer" />
        <div className={styles.sheet}>
          <p className={styles.label}>Approved amount</p>
          <p className={styles.figure}>RM 17,000</p>
          <Lines
            rows={[
              ["Interest rate", "10% a year, flat"],
              ["Total interest", "RM 3,400.00"],
              ["Stamp duty", "RM 85.00"],
              ["Instalments", "24 × RM 850.00"],
              ["First payment", "26 Aug 2026"],
              ["Total to repay", "RM 20,400.00"],
            ]}
          />
        </div>
        <span className={styles.button}>Accept offer</span>
        <span className={styles.quiet}>Decline</span>
      </>
    ),
  },
  steps: {
    content: (
      <>
        <Top title="Before you’re paid" />
        <div className={styles.sheet}>
          <ol className={styles.steps}>
            <li data-state="done">
              <b>Terms explained</b>
              <span>Video watched</span>
            </li>
            <li data-state="now">
              <b>Identity check</b>
              <span>About two minutes with your MyKad</span>
            </li>
            <li>
              <b>Certificate</b>
              <span>A code sent to your email</span>
            </li>
            <li>
              <b>Agreement</b>
              <span>Read it, then sign</span>
            </li>
            <li>
              <b>Payout</b>
              <span>Your lender does this one</span>
            </li>
          </ol>
        </div>
        <span className={styles.button}>Check my identity</span>
      </>
    ),
  },
  identity: {
    content: (
      <>
        <Top title="Identity check" />
        <div className={styles.sheet}>
          <div className={styles.card}>
            <span className={styles.chip} />
            <span className={styles.face} />
            <i />
            <i />
            <i />
          </div>
          <p className={styles.centre}>
            <b>MyKad, front and back</b>
            <em>Done</em>
          </p>
          <div className={styles.selfie}>
            <span className={styles.face} />
          </div>
          <p className={styles.centre}>
            <b>A quick selfie</b>
            <span>To check it’s really you</span>
          </p>
        </div>
        <span className={styles.button}>Take selfie</span>
      </>
    ),
  },
  home: { content: <Home /> },
  schedule: {
    content: (
      <>
        <Top title="Repayments" />
        <div className={styles.sheet}>
          <ul className={styles.schedule}>
            {[
              ["4", "26 Nov 2026", "Paid"],
              ["5", "26 Dec 2026", "Paid"],
              ["6", "26 Jan 2027", "Next"],
              ["7", "26 Feb 2027", ""],
              ["8", "26 Mar 2027", ""],
              ["9", "26 Apr 2027", ""],
            ].map(([number, date, state]) => (
              <li key={number} data-state={state.toLowerCase()}>
                <b>Instalment {number}</b>
                <span>{date}</span>
                <strong>RM 850</strong>
                <em>{state || "Upcoming"}</em>
              </li>
            ))}
          </ul>
        </div>
        <span className={styles.quiet}>Check early settlement</span>
      </>
    ),
  },
};

function Top({ title }: { title: string }) {
  return <p className={styles.top}>{title}</p>;
}

function Lines({ rows }: { rows: [string, string][] }) {
  return (
    <ul className={styles.lines}>
      {rows.map(([name, value]) => (
        <li key={name}>
          <span>{name}</span>
          <b>{value}</b>
        </li>
      ))}
    </ul>
  );
}

function Home() {
  return (
    <>
      <div className={styles.owed}>
        <p>Hi, Aisyah</p>
        <p className={styles.label}>You still owe</p>
        <p className={styles.figure}>RM 16,150</p>
        <div className={styles.dots}>
          {Array.from({ length: 24 }, (_, index) => (
            <i key={index} data-paid={index < 5} />
          ))}
        </div>
        <p className={styles.label}>5 of 24 paid. Next due 26 Jan</p>
        <span className={styles.pay}>Pay now</span>
      </div>
      <ul className={styles.rows}>
        <li>
          <b>Personal loan</b>
          <span>RM 16,150.00 left</span>
        </li>
        <li>
          <b>Loan agreement</b>
          <span>Signed 26 Jul 2026</span>
        </li>
        <li>
          <b>Settle early</b>
          <span>See what it would cost today</span>
        </li>
      </ul>
    </>
  );
}

interface PhoneScreensProps {
  screens: PhoneScreen[];
  alt: string;
  caption?: string;
}

export default function PhoneScreens({ screens: names, alt, caption }: PhoneScreensProps) {
  return (
    <figure className={styles.phones}>
      <PhoneRow alt={alt}>
        {names.map((name) => (
          <div key={name} className={styles.phone}>
            {screens[name].content}
          </div>
        ))}
      </PhoneRow>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
