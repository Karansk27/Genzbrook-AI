"use client";

import { useEffect } from "react";
import { StatusScreen } from "@/components/layout/StatusScreen";
import { ButtonLink, buttonClass } from "@/components/ui/Button";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main>
      <StatusScreen title="Something went wrong" text="The page could not be loaded. Try again, and contact us if it keeps happening.">
        <button type="button" onClick={reset} className={buttonClass()}>Try again</button>
        <ButtonLink href="/" variant="secondary">Go to the homepage</ButtonLink>
      </StatusScreen>
    </main>
  );
}
