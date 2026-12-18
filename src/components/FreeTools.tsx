"use client";

import Link from "next/link";
import { useState } from "react";

function money(n: number) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

interface DebtInput {
  name: string;
  bal: number;
  apr: number;
  min: number;
}

function simulate(debts: DebtInput[], extra: number, mode: "snow" | "aval") {
  const ds = debts.map((d) => ({ bal: d.bal, apr: d.apr, min: d.min }));
  let months = 0;
  let interest = 0;

  function targetIndex() {
    let best = -1;
    for (let i = 0; i < ds.length; i++) {
      if (ds[i].bal <= 0) continue;
      if (best === -1) {
        best = i;
        continue;
      }
      if (mode === "snow" && ds[i].bal < ds[best].bal) best = i;
      if (mode === "aval" && ds[i].apr > ds[best].apr) best = i;
    }
    return best;
  }

  while (months < 600) {
    const alive = ds.some((d) => d.bal > 0);
    if (!alive) break;
    months++;
    for (let i = 0; i < ds.length; i++) {
      const d = ds[i];
      if (d.bal > 0) {
        const intr = (d.bal * d.apr) / 1200;
        interest += intr;
        d.bal += intr;
      }
    }
    for (let i = 0; i < ds.length; i++) {
      const d = ds[i];
      if (d.bal > 0) {
        const pay = Math.min(d.min, d.bal);
        d.bal -= pay;
      }
    }
    let remaining = extra;
    while (remaining > 0) {
      const t = targetIndex();
      if (t === -1) break;
      const p2 = Math.min(remaining, ds[t].bal);
      ds[t].bal -= p2;
      remaining -= p2;
      if (p2 === 0) break;
    }
    const totalBal = ds.reduce((s, x) => s + Math.max(0, x.bal), 0);
    if (months > 1 && totalBal > 0) {
      const minSum = ds.reduce((s, x) => s + (x.bal > 0 ? x.min : 0), 0);
      if (minSum + extra <= 0) break;
    }
  }

  const cleared = ds.every((d) => d.bal <= 0.01);
  return { months: cleared ? months : Infinity, interest };
}

export default function FreeTools() {
  // Tool 1: 50/30/20
  const [income, setIncome] = useState(2400);

  // Tool 2: 52-week builder
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<"fwd" | "rev">("fwd");

  // Tool 3: Snowball vs avalanche
  const [d1name, setD1name] = useState("Store card");
  const [d1bal, setD1bal] = useState(600);
  const [d1apr, setD1apr] = useState(24);
  const [d1min, setD1min] = useState(25);

  const [d2name, setD2name] = useState("Credit card");
  const [d2bal, setD2bal] = useState(1800);
  const [d2apr, setD2apr] = useState(19);
  const [d2min, setD2min] = useState(45);

  const [extraPay, setExtraPay] = useState(150);

  // 52-week rows
  const weeks: { w: number; amt: number; total: number }[] = [];
  let wkRunning = 0;
  for (let w = 1; w <= 52; w++) {
    const amt = dir === "rev" ? (53 - w) * step : w * step;
    wkRunning += amt;
    weeks.push({ w, amt, total: wkRunning });
  }

  // Debt simulation
  const debts: DebtInput[] = [
    { name: d1name || "Debt 1", bal: Math.max(0, d1bal), apr: Math.max(0, d1apr), min: Math.max(0, d1min) },
    { name: d2name || "Debt 2", bal: Math.max(0, d2bal), apr: Math.max(0, d2apr), min: Math.max(0, d2min) },
  ];
  const extra = Math.max(0, extraPay);
  const snow = simulate(debts, extra, "snow");
  const aval = simulate(debts, extra, "aval");

  const tied =
    snow.months === aval.months && Math.abs(snow.interest - aval.interest) < 1;
  const snowWin =
    !tied &&
    (snow.months < aval.months ||
      (snow.months === aval.months && snow.interest <= aval.interest));
  const avalWin =
    !tied &&
    (aval.months < snow.months ||
      (snow.months === aval.months && aval.interest < snow.interest));

  let verdict = "";
  if (snow.months !== Infinity && aval.months !== Infinity) {
    if (tied) {
      verdict = `With these numbers both methods finish together — pick snowball for the motivation, or avalanche out of habit. The method matters less than the extra ${money(extra)} a month.`;
    } else if (avalWin) {
      verdict = `Avalanche wins here: debt-free ${
        snow.months - aval.months > 0
          ? `${snow.months - aval.months} month(s) sooner and `
          : "in the same time and "
      }${money(Math.abs(snow.interest - aval.interest))} less interest. If motivation is the risk, clear the smallest debt first, then switch.`;
    } else {
      verdict =
        "Snowball wins here — unusual, and it happens when the small debt is also expensive. Ride the quick win.";
    }
  } else {
    verdict =
      "One or both plans can’t clear the debts with these payments — the minimums plus extra don’t beat the interest. Raise the extra payment or check the APR figures.";
  }

  const fmtMonths = (m: number) =>
    m === Infinity ? "600+ months — payments too small" : `${m} months`;

  return (
    <section className="block" id="tools">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <h2>Free tools</h2>
            <p>
              Run your own numbers. Nothing is saved or sent anywhere — the tools
              work right here on the page.
            </p>
          </div>
        </div>

        <div className="tools-grid">
          {/* Tool 1 */}
          <div className="tool" id="tool503020">
            <h3>50/30/20 budget calculator</h3>
            <p className="sub">
              Split your take-home pay: 50% needs, 30% wants, 20% savings &amp;
              extra debt payoff.
            </p>
            <label htmlFor="incomeRange">
              Monthly take-home pay:{" "}
              <span className="mono">{money(income)}</span>
            </label>
            <input
              type="range"
              id="incomeRange"
              min={800}
              max={8000}
              step={50}
              value={Math.min(8000, Math.max(800, income))}
              onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
            />
            <label htmlFor="incomeNum">Or type it exactly ($ per month)</label>
            <input
              type="number"
              id="incomeNum"
              min={0}
              max={50000}
              step={10}
              value={income}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                setIncome(isNaN(v) || v < 0 ? 0 : v);
              }}
            />
            <div className="splitbar" aria-hidden="true">
              <div style={{ width: "50%", background: "var(--navy)" }} />
              <div style={{ width: "30%", background: "var(--gold)" }} />
              <div style={{ width: "20%", background: "var(--green)" }} />
            </div>
            <div className="split-legend">
              <div className="row">
                <span>
                  <span
                    className="dot"
                    style={{ background: "var(--navy)" }}
                  />
                  Needs — rent, bills, groceries, transport
                </span>
                <b className="mono">{money(income * 0.5)}</b>
              </div>
              <div className="row">
                <span>
                  <span
                    className="dot"
                    style={{ background: "var(--gold)" }}
                  />
                  Wants — eating out, fun, subscriptions
                </span>
                <b className="mono">{money(income * 0.3)}</b>
              </div>
              <div className="row">
                <span>
                  <span
                    className="dot"
                    style={{ background: "var(--green)" }}
                  />
                  Savings &amp; extra debt payoff
                </span>
                <b className="mono">{money(income * 0.2)}</b>
              </div>
            </div>
            <p className="note">
              High rent city? A 60/25/15 split is a fine starting point — the
              best budget is the one you can keep. Full guide:{" "}
              <Link href="/article/503020-budget">50/30/20 explained</Link>.
            </p>
          </div>

          {/* Tool 2 */}
          <div className="tool" id="tool52">
            <h3>52-week challenge builder</h3>
            <p className="sub">
              Save a little more each week for a year. Pick your step — the
              classic $1 step ends at $1,378.
            </p>
            <label htmlFor="stepSel">Weekly step</label>
            <select
              id="stepSel"
              value={step}
              onChange={(e) => setStep(parseInt(e.target.value, 10))}
            >
              <option value={1}>$1 steps — gentle · $1,378</option>
              <option value={2}>$2 steps · $2,756</option>
              <option value={5}>$5 steps — serious · $6,890</option>
            </select>
            <label htmlFor="dirSel">Direction</label>
            <select
              id="dirSel"
              value={dir}
              onChange={(e) => setDir(e.target.value as "fwd" | "rev")}
            >
              <option value="fwd">Forward — start small, end big</option>
              <option value="rev">Reverse — start big, end small</option>
            </select>
            <div className="big-total">{money(wkRunning)}</div>
            <div style={{ fontSize: "0.88rem", color: "var(--ink-soft)" }}>
              saved after 52 weeks
            </div>
            <div className="wk-table">
              <table aria-label="52 week challenge table">
                <thead>
                  <tr>
                    <th>Week</th>
                    <th>Save</th>
                    <th>Total saved</th>
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((r) => (
                    <tr key={r.w}>
                      <td>Week {r.w}</td>
                      <td className="mono">{money(r.amt)}</td>
                      <td className="mono">{money(r.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="note">
              Full guide with the free tracker:{" "}
              <Link href="/article/52-week-challenge">
                52-week money challenge
              </Link>
              .
            </p>
          </div>

          {/* Tool 3 */}
          <div className="tool" id="toolDebt">
            <h3>Snowball vs avalanche</h3>
            <p className="sub">
              Two debts, one extra payment. See which method clears them faster
              — and which one you’ll actually stick to.
            </p>
            <div className="debt-cols">
              <div>
                <label htmlFor="d1name">Debt 1 name</label>
                <input
                  type="text"
                  id="d1name"
                  value={d1name}
                  onChange={(e) => setD1name(e.target.value)}
                />
                <label htmlFor="d1bal">Balance ($)</label>
                <input
                  type="number"
                  id="d1bal"
                  value={d1bal}
                  min={0}
                  step={10}
                  onChange={(e) => setD1bal(parseFloat(e.target.value) || 0)}
                />
                <label htmlFor="d1apr">APR (%)</label>
                <input
                  type="number"
                  id="d1apr"
                  value={d1apr}
                  min={0}
                  step={0.1}
                  onChange={(e) => setD1apr(parseFloat(e.target.value) || 0)}
                />
                <label htmlFor="d1min">Minimum payment ($/mo)</label>
                <input
                  type="number"
                  id="d1min"
                  value={d1min}
                  min={0}
                  step={5}
                  onChange={(e) => setD1min(parseFloat(e.target.value) || 0)}
                />
              </div>
              <div>
                <label htmlFor="d2name">Debt 2 name</label>
                <input
                  type="text"
                  id="d2name"
                  value={d2name}
                  onChange={(e) => setD2name(e.target.value)}
                />
                <label htmlFor="d2bal">Balance ($)</label>
                <input
                  type="number"
                  id="d2bal"
                  value={d2bal}
                  min={0}
                  step={10}
                  onChange={(e) => setD2bal(parseFloat(e.target.value) || 0)}
                />
                <label htmlFor="d2apr">APR (%)</label>
                <input
                  type="number"
                  id="d2apr"
                  value={d2apr}
                  min={0}
                  step={0.1}
                  onChange={(e) => setD2apr(parseFloat(e.target.value) || 0)}
                />
                <label htmlFor="d2min">Minimum payment ($/mo)</label>
                <input
                  type="number"
                  id="d2min"
                  value={d2min}
                  min={0}
                  step={5}
                  onChange={(e) => setD2min(parseFloat(e.target.value) || 0)}
                />
              </div>
            </div>
            <label htmlFor="extraPay">Extra payment each month ($)</label>
            <input
              type="number"
              id="extraPay"
              value={extraPay}
              min={0}
              step={10}
              onChange={(e) => setExtraPay(parseFloat(e.target.value) || 0)}
            />
            <div className="vs-grid">
              <div className={`vs-box${snowWin || tied ? " win" : ""}`}>
                <h4>
                  Snowball{" "}
                  {(snowWin || tied) && (
                    <span className="win-tag">
                      {tied ? "· Tied here" : "· Faster here"}
                    </span>
                  )}
                </h4>
                <p>
                  Debt-free in{" "}
                  <b className="mono">{fmtMonths(snow.months)}</b>
                </p>
                <p>
                  Interest paid{" "}
                  <b className="mono">
                    {snow.months === Infinity ? "—" : money(snow.interest)}
                  </b>
                </p>
                <p>Smallest balance first — quick wins keep you going.</p>
              </div>
              <div className={`vs-box${avalWin || tied ? " win" : ""}`}>
                <h4>
                  Avalanche{" "}
                  {(avalWin || tied) && (
                    <span className="win-tag">
                      {tied ? "· Tied here" : "· Faster here"}
                    </span>
                  )}
                </h4>
                <p>
                  Debt-free in{" "}
                  <b className="mono">{fmtMonths(aval.months)}</b>
                </p>
                <p>
                  Interest paid{" "}
                  <b className="mono">
                    {aval.months === Infinity ? "—" : money(aval.interest)}
                  </b>
                </p>
                <p>Highest APR first — the maths winner, most times.</p>
              </div>
            </div>
            <p className="note">{verdict}</p>
            <p className="note">
              Estimate only — it assumes fixed APRs and payments, and no new
              spending on the cards. Full guide:{" "}
              <Link href="/article/snowball-vs-avalanche">
                snowball vs avalanche, explained
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
