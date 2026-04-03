import type { ItemReport, MatchCandidate } from "@cu-lf/shared";

export function ReportCard({
  report,
  match
}: {
  report: ItemReport;
  match?: MatchCandidate;
}) {
  return (
    <article className="card panel report-card">
      <div className="pill-row">
        <span className="tag">{report.type.toUpperCase()}</span>
        <span className="tag">{report.category}</span>
        <span className="tag">{report.status}</span>
      </div>
      <div>
        <h3 className="section-title" style={{ marginBottom: 6 }}>
          {report.itemName}
        </h3>
        <p className="muted" style={{ margin: 0 }}>
          {report.description}
        </p>
      </div>
      <div className="report-meta">
        <span>{new Date(report.date).toLocaleDateString()}</span>
        <span>{report.location.address}</span>
        <span>{report.ownerName}</span>
      </div>
      {match ? (
        <div className="grid" style={{ gap: 8 }}>
          <div className="inline-meta">
            <strong>AI Match</strong>
            <span>{Math.round(match.score * 100)}%</span>
          </div>
          <div className="match-bar">
            <div className="match-fill" style={{ width: `${Math.round(match.score * 100)}%` }} />
          </div>
          <div className="muted">{match.explanation}</div>
        </div>
      ) : null}
    </article>
  );
}
