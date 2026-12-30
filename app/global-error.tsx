"use client";

/** Last-resort screen if the root layout itself fails. */
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", color: "#0B2A4A", textAlign: "center", padding: "20vh 24px" }}>
        <h1>Something went wrong</h1>
        <p>Please try again.</p>
        <button type="button" onClick={reset} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid #cfdde8", background: "#fff" }}>
          Try again
        </button>
      </body>
    </html>
  );
}
