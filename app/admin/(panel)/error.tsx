"use client";

import { buttonClass } from "@/components/ui/Button";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="surface grid justify-items-start gap-4 p-7">
      <h1 className="text-xl font-bold">That action did not finish</h1>
      <p className="text-ink">Check your connection and that the database migration has been run, then try again.</p>
      <button type="button" onClick={reset} className={buttonClass()}>Try again</button>
    </div>
  );
}
