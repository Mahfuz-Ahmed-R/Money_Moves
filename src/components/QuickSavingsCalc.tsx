"use client";

import Link from "next/link";
import { useState } from "react";

export default function QuickSavingsCalc() {
  const [weekly, setWeekly] = useState(50);
  const yearly = weekly * 52;
  const twoYear = yearly * 2;

  return (
    <aside className="quick-calc" aria-label="Quick weekly savings calculator">
      <div className="quick-calc-head">
        <div>
          <span className="zone-kicker">Interactive Calculator</span>
          <h3>See what ${weekly}/week grows to</h3>
        </div>
        <Link className="btn btn-ghost" href="/#tools">
          All money tools →
        </Link>
      </div>
      <label className="quick-calc-slider">
        <span>Weekly amount: <strong>${weekly}</strong></span>
        <input
          type="range"
          min={10}
          max={500}
          step={10}
          value={weekly}
          onChange={(e) => setWeekly(Number(e.target.value))}
        />
      </label>
      <div className="quick-calc-stats">
        <div>
          <span>1 year</span>
          <strong>${yearly.toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>2 years</span>
          <strong>${twoYear.toLocaleString("en-US")}</strong>
        </div>
      </div>
    </aside>
  );
}
