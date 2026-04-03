"use client";

import { useEffect, useState } from "react";
import { mockAnalytics, mockReports } from "@cu-lf/shared";
import { getAdminAnalytics, getPendingReports } from "../../../lib/api";
import { loadSession } from "../../../lib/session";
import { AppShell } from "../../../components/app-shell";

export default function AdminPage() {
  const [analytics, setAnalytics] = useState(mockAnalytics);
  const [pendingReports, setPendingReports] = useState(
    mockReports.filter((report) => report.status === "approved" || report.status === "matched")
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const session = loadSession();
        if (!session?.accessToken) {
          setLoading(false);
          return;
        }

        const [analyticsData, reportsData] = await Promise.all([
          getAdminAnalytics(session.accessToken).catch(() => mockAnalytics),
          getPendingReports(session.accessToken).catch(() =>
            mockReports.filter((r) => r.status === "approved" || r.status === "matched")
          )
        ]);

        setAnalytics(analyticsData);
        setPendingReports(reportsData);
      } catch (err) {
        console.error("Failed to fetch admin data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <AppShell title="Admin Console" description="Moderate reports, review claims, resolve disputes, and watch campus analytics.">
      <section className="card panel">
        <div className="eyebrow">Admin Metrics</div>
        {loading ? (
          <div style={{ padding: "1rem", color: "#666" }}>⏳ Loading admin dashboard...</div>
        ) : (
          <div className="stats">
            <div className="card panel kpi">
              <span className="stat-number">{analytics.pendingClaims}</span>
              <span className="label">Pending claims</span>
            </div>
            <div className="card panel kpi">
              <span className="stat-number">{analytics.totalUsers}</span>
              <span className="label">Users onboarded</span>
            </div>
            <div className="card panel kpi">
              <span className="stat-number">{analytics.successfulReturns}</span>
              <span className="label">Returns completed</span>
            </div>
          </div>
        )}
      </section>

      <section className="grid two">
        <div className="card panel">
          <div className="eyebrow">Moderation Queue</div>
          <h2 className="section-title">Review active listings</h2>
          <div className="grid">
            {loading ? (
              <div style={{ color: "#999" }}>⏳ Loading reports...</div>
            ) : pendingReports.length === 0 ? (
              <div style={{ color: "#999" }}>No pending reports</div>
            ) : (
              pendingReports.map((report) => (
                <div key={report.id} className="notice">
                  <strong>{report.itemName}</strong>
                  <div className="muted">
                    {report.type} report at {report.location.address}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card panel">
          <div className="eyebrow">Hotspot Areas</div>
          <h2 className="section-title">Where intervention is needed most</h2>
          <div className="grid">
            {loading ? (
              <div style={{ color: "#999" }}>⏳ Loading hotspots...</div>
            ) : (
              analytics.hotspotLocations.map((spot) => (
                <div key={spot.location} className="card panel">
                  <div className="inline-meta">
                    <strong>{spot.location}</strong>
                    <span>{spot.count} reports</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
