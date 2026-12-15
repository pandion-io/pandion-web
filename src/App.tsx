import { useEffect, useState } from "react";

type HealthState =
  | { kind: "loading" }
  | { kind: "ok"; body: string }
  | { kind: "error"; message: string };

export default function App() {
  const [health, setHealth] = useState<HealthState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = window.setTimeout(() => controller.abort(), 5_000);

    fetch("/api/v1/health", { signal: controller.signal })
      .then(async (response) => {
        const body = await response.text();
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${body}`);
        }
        if (active) {
          setHealth({ kind: "ok", body });
        }
      })
      .catch((error: unknown) => {
        if (!active) {
          return;
        }
        setHealth({
          kind: "error",
          message: controller.signal.aborted
            ? "health check timed out"
            : error instanceof Error
              ? error.message
              : String(error),
        });
      })
      .finally(() => window.clearTimeout(timer));

    return () => {
      active = false;
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return (
    <main className="shell">
      <header>
        <h1>Pandion</h1>
        <p className="subtitle">Constant-memory observability for small deployments.</p>
      </header>

      <section className="card">
        <h2>Backend health</h2>
        {health.kind === "loading" && <p>Checking…</p>}
        {health.kind === "ok" && <pre className="ok">{health.body}</pre>}
        {health.kind === "error" && <pre className="error">{health.message}</pre>}
      </section>

      <section className="card">
        <h2>Dashboard</h2>
        <p>
          Traces, metrics, logs, and services will be built on the same REST contract as the
          Go reference implementation.
        </p>
      </section>
    </main>
  );
}
