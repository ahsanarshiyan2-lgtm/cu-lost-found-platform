"use client";

import { useEffect, useState } from "react";
import { fallbackDashboard, getMatches, getReports } from "../../../lib/api";
import { loadSession } from "../../../lib/session";
import { AppShell } from "../../../components/app-shell";
import { ReportCard } from "../../../components/report-card";

export default function MatchesPage() {
  const [matches, setMatches] = useState(fallbackDashboard.matches);
  const [reports, setReports] = useState(fallbackDashboard.reports);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const session = loadSession();
        if (!session?.accessToken) {
          setLoading(false);
          return;
        }

        const [matchesData, reportsData] = await Promise.all([
          getMatches(session.accessToken).catch(() => fallbackDashboard.matches),
          getReports(session.accessToken).catch(() => fallbackDashboard.reports)
        ]);

        setMatches(matchesData);
        setReports(reportsData);
      } catch (err) {
        console.error("Failed to fetch matches:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <AppShell title="Smart Matches" description="Review AI-suggested pairings ranked by text, image, time, and location similarity.">
      {loading ? (
        <div style={{ padding: "2rem", textAlign: "center", color: "#666" }}>⏳ Loading matches...</div>
      ) : matches.length === 0 ? (
        <div style={{ padding: "2rem", textAlign: "center", color: "#999" }}>
          <p>No matches found yet. Check back soon!</p>
        </div>
      ) : (
        <section className="grid two">
          {matches.map((match) => {
            const report = reports.find((entry) => entry.id === match.lostReportId) ?? reports[0];
            return <ReportCard key={match.id} report={report} match={match} />;
          })}
        </section>
      )}
    </AppShell>
  );
}
