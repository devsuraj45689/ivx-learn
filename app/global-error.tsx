"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#0b0c0e", color: "#f4f1ea", margin: 0 }}>
        <main style={{ maxWidth: 36 * 16, margin: "0 auto", padding: "6rem 1.25rem" }}>
          <h1 style={{ fontSize: "2rem", letterSpacing: "-0.03em" }}>Something went wrong</h1>
          <p style={{ marginTop: "1rem", color: "#bdb8ae" }}>The page failed to load. Try again.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: "2rem",
              border: 0,
              borderRadius: 999,
              background: "#d7ff4a",
              color: "#0b0c0e",
              padding: "0.75rem 1.25rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
