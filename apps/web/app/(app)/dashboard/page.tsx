"use client";

import { useEffect, useState } from "react";
import { fallbackDashboard, getReports, getMatches, getNotifications } from "../../../lib/api";
import { loadSession } from "../../../lib/session";
import { AppShell } from "../../../components/app-shell";
import { ReportCard } from "../../../components/report-card";

type DashboardData = {
  reports: any[];
  matches: any[];
  notifications: any[];
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData>(fallbackDashboard);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const session = loadSession();
        if (!session?.accessToken) {
          setData(fallbackDashboard);
          setLoading(false);
          return;
        }

        const [reports, matches, notifications] = await Promise.all([
          getReports(session.accessToken).catch(() => fallbackDashboard.reports),
          getMatches(session.accessToken).catch(() => fallbackDashboard.matches),
          getNotifications(session.accessToken).catch(() => fallbackDashboard.notifications)
        ]);

        setData({ reports, matches, notifications });
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        setError("Failed to load dashboard data");
        setData(fallbackDashboard);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <AppShell title="Student Dashboard" description="Track your reports, smart matches, messages, and verification progress.">
      {error && (
        <div className="card panel" style={{ background: "#fee", borderLeft: "4px solid #c33" }}>
          <p style={{ color: "#c33", margin: 0 }}>⚠️ {error}</p>
        </div>
      )}

      <section className="card panel">
        <div className="eyebrow">Overview</div>
        {loading ? (
          <div style={{ padding: "1rem", color: "#666" }}>⏳ Loading dashboard...</div>
        ) : (
          <div className="stats">
            <div className="card panel kpi">
              <span className="stat-number">{data.reports.length}</span>
              <span className="label">Active reports</span>
            </div>
            <div className="card panel kpi">
              <span className="stat-number">{data.matches.length}</span>
              <span className="label">Potential matches</span>
            </div>
            <div className="card panel kpi">
              <span className="stat-number">{data.notifications.filter((entry: any) => !entry.read).length}</span>
              <span className="label">Unread alerts</span>
            </div>
          </div>
        )}
      </section>

      <section className="grid two">
        {data.reports.map((report, index) => (
          <ReportCard key={report.id} report={report} match={data.matches[index]} />
        ))}
        {!loading && data.reports.length === 0 && (
          <div style={{ gridColumn: "1 / -1", padding: "2rem", textAlign: "center", color: "#999" }}>
            <p>No reports yet. <a href="/report">Create one!</a></p>
          </div>
        )}
      </section>
    </AppShell>
  );
}
