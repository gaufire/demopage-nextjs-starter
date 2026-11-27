const DEMO_SLUG = process.env.NEXT_PUBLIC_DEMOPAGE_SLUG || "demopage";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: "0 auto", padding: "88px 24px" }}>
      <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#555" }}>
        Next.js App Router + DemoPage
      </p>
      <h1 style={{ fontSize: 44, lineHeight: 1.08, margin: "12px 0 18px" }}>
        Put a live, read-only product demo behind &ldquo;Book a demo&rdquo;.
      </h1>
      <p style={{ fontSize: 18, lineHeight: 1.6, color: "#444", marginBottom: 32 }}>
        Clicking the button below opens your real web app inside an isolated server-side browser with Q&amp;A cited
        strictly from your approved docs — while blocking payments, form submissions, and database writes.
      </p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {/* Works in a Server Component with zero client JS; falls back to the hosted room if JS is disabled. */}
        <a
          href={`https://app.demopage.io/d/${DEMO_SLUG}`}
          data-demopage-open=""
          style={{
            display: "inline-block",
            padding: "14px 24px",
            borderRadius: 10,
            background: "#111",
            color: "#fff",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Book a demo
        </a>
        <a
          href="https://demopage.io/docs/nextjs"
          style={{
            display: "inline-block",
            padding: "14px 20px",
            borderRadius: 10,
            border: "1px solid #d4d4d8",
            color: "#111",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Read the Next.js docs
        </a>
      </div>
    </main>
  );
}
