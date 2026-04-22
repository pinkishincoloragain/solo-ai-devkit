import { useQuery } from "@tanstack/react-query";
import { Octokit } from "octokit";

const GH_TOKEN = import.meta.env.VITE_GITHUB_TOKEN;
const GH_REPO = import.meta.env.VITE_GITHUB_REPO;

const octokit = GH_TOKEN ? new Octokit({ auth: GH_TOKEN }) : new Octokit();

type Pr = {
  number: number;
  title: string;
  user: string;
  draft: boolean;
  created_at: string;
  updated_at: string;
  labels: string[];
  url: string;
  ci_status?: "success" | "failure" | "pending" | "unknown";
};

async function fetchPrs(): Promise<Pr[]> {
  if (!GH_REPO) return [];
  const [owner, repo] = GH_REPO.split("/");
  const { data } = await octokit.rest.pulls.list({
    owner, repo, state: "open", per_page: 30,
  });
  return data.map((pr) => ({
    number: pr.number,
    title: pr.title,
    user: pr.user?.login ?? "unknown",
    draft: pr.draft ?? false,
    created_at: pr.created_at,
    updated_at: pr.updated_at,
    labels: pr.labels.map((l) => l.name),
    url: pr.html_url,
  }));
}

async function fetchRecentMerged(): Promise<Pr[]> {
  if (!GH_REPO) return [];
  const [owner, repo] = GH_REPO.split("/");
  const since = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { data } = await octokit.rest.pulls.list({
    owner, repo, state: "closed", sort: "updated", direction: "desc", per_page: 20,
  });
  return data
    .filter((pr) => pr.merged_at && pr.merged_at > since)
    .slice(0, 10)
    .map((pr) => ({
      number: pr.number,
      title: pr.title,
      user: pr.user?.login ?? "unknown",
      draft: false,
      created_at: pr.created_at,
      updated_at: pr.merged_at!,
      labels: pr.labels.map((l) => l.name),
      url: pr.html_url,
    }));
}

async function fetchIssues(): Promise<{ open: number; prod: number }> {
  if (!GH_REPO) return { open: 0, prod: 0 };
  const [owner, repo] = GH_REPO.split("/");
  const { data } = await octokit.rest.issues.listForRepo({
    owner, repo, state: "open", per_page: 100,
  });
  const nonPrs = data.filter((i) => !i.pull_request);
  return {
    open: nonPrs.length,
    prod: nonPrs.filter((i) => i.labels.some((l) => (typeof l === "string" ? l : l.name) === "prod")).length,
  };
}

function timeAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  const h = Math.floor(ms / 3_600_000);
  if (h < 1) return `${Math.floor(ms / 60_000)}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

function pickBadgeColor(labels: string[]): string {
  if (labels.includes("prod")) return "#FF4D6D";
  if (labels.includes("needs-review")) return "#FFB347";
  if (labels.includes("feat")) return "#4F7FFF";
  if (labels.includes("fix")) return "#FF6B9D";
  if (labels.includes("chore")) return "#7ED984";
  return "#666";
}

export default function Dashboard() {
  const prs = useQuery({ queryKey: ["prs"], queryFn: fetchPrs, refetchInterval: 60_000 });
  const merged = useQuery({ queryKey: ["merged"], queryFn: fetchRecentMerged, refetchInterval: 300_000 });
  const issues = useQuery({ queryKey: ["issues"], queryFn: fetchIssues, refetchInterval: 60_000 });

  const openPrs = prs.data ?? [];
  const drafts = openPrs.filter((p) => p.draft);
  const ready = openPrs.filter((p) => !p.draft);
  const stale = ready.filter((p) => Date.now() - new Date(p.updated_at).getTime() > 72 * 3_600_000);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0A0A0F",
      fontFamily: "'Pretendard', 'Apple SD Gothic Neo', ui-sans-serif",
      color: "#E8E8F0",
      padding: "24px 16px",
    }}>
      {/* Header */}
      <header style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, letterSpacing: "0.25em", color: "#555", textTransform: "uppercase" }}>
          Solo AI Devkit · Ops
        </div>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: "4px 0 0" }}>
          {GH_REPO ?? "Set VITE_GITHUB_REPO"}
        </h1>
      </header>

      {/* KPI grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        <Kpi label="Ready PRs" value={ready.length} hint={stale.length > 0 ? `${stale.length} stale >3d` : "all fresh"} color="#4F7FFF" warn={stale.length > 0} />
        <Kpi label="Drafts" value={drafts.length} hint="in-flight" color="#7ED984" />
        <Kpi label="Open issues" value={issues.data?.open ?? 0} color="#FFB347" />
        <Kpi label="Prod incidents" value={issues.data?.prod ?? 0} color="#FF4D6D" warn={(issues.data?.prod ?? 0) > 0} />
      </div>

      {/* Ready for review */}
      <Section title="🎯 Needs your decision" count={ready.length}>
        {ready.length === 0 ? (
          <Empty>No PRs waiting. Nice.</Empty>
        ) : (
          ready.map((pr) => <PrRow key={pr.number} pr={pr} />)
        )}
      </Section>

      {/* In flight */}
      <Section title="🚧 In flight (drafts)" count={drafts.length}>
        {drafts.length === 0 ? (
          <Empty>Nothing in progress.</Empty>
        ) : (
          drafts.map((pr) => <PrRow key={pr.number} pr={pr} muted />)
        )}
      </Section>

      {/* Recently merged */}
      <Section title="✅ Merged this week" count={merged.data?.length ?? 0}>
        {(merged.data ?? []).length === 0 ? (
          <Empty>Nothing merged yet this week.</Empty>
        ) : (
          (merged.data ?? []).map((pr) => <PrRow key={pr.number} pr={pr} muted />)
        )}
      </Section>

      {/* Footer */}
      <div style={{ textAlign: "center", marginTop: 32, fontSize: 10, color: "#2A2A3A" }}>
        Auto-refreshes every 60s · {new Date().toLocaleTimeString()}
      </div>
    </div>
  );
}

function Kpi({ label, value, hint, color, warn }: { label: string; value: number; hint?: string; color: string; warn?: boolean }) {
  return (
    <div style={{
      background: "#13131A",
      borderRadius: 14,
      padding: 14,
      border: `1px solid ${warn ? "#FF4D6D44" : "#1E1E2A"}`,
    }}>
      <div style={{ fontSize: 10, color: "#555", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color }}>{value}</div>
      {hint && <div style={{ fontSize: 10, color: warn ? "#FF4D6D" : "#444", marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 20 }}>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "baseline",
        fontSize: 11, color: "#555", marginBottom: 10, letterSpacing: "0.05em",
      }}>
        <span>{title}</span>
        <span>{count}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>{children}</div>
    </section>
  );
}

function PrRow({ pr, muted }: { pr: Pr; muted?: boolean }) {
  const color = pickBadgeColor(pr.labels);
  return (
    <a href={pr.url} target="_blank" rel="noreferrer"
       style={{
         display: "block",
         background: "#13131A",
         borderRadius: 10,
         padding: "10px 12px",
         border: "1px solid #1E1E2A",
         textDecoration: "none",
         color: "inherit",
         opacity: muted ? 0.75 : 1,
       }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "#666" }}>#{pr.number} · {pr.user}</span>
        <span style={{ fontSize: 10, color: "#444" }}>{timeAgo(pr.updated_at)}</span>
      </div>
      <div style={{ fontSize: 13, color: "#D0D0DA", lineHeight: 1.4 }}>{pr.title}</div>
      {pr.labels.length > 0 && (
        <div style={{ display: "flex", gap: 4, marginTop: 6, flexWrap: "wrap" }}>
          {pr.labels.slice(0, 3).map((l) => (
            <span key={l} style={{
              fontSize: 9, padding: "2px 6px",
              background: `${color}22`, color,
              borderRadius: 4, letterSpacing: "0.03em",
            }}>{l}</span>
          ))}
        </div>
      )}
    </a>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: "#13131A",
      borderRadius: 10,
      padding: 14,
      border: "1px dashed #1E1E2A",
      fontSize: 11,
      color: "#444",
      textAlign: "center",
    }}>{children}</div>
  );
}
