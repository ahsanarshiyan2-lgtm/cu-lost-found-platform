import Link from "next/link";

import { mockAnalytics, mockMatches, mockReports } from "@cu-lf/shared";

import { ReportCard } from "../../components/report-card";
import { ThemeToggle } from "../../components/theme-toggle";

export default function MarketingPage() {
  return (
    <div className="page">
      <div className="topbar">
        <div className="brand">
          <span className="brand-mark">CU</span>
          <div>
            <div>Lost & Found</div>
            <div className="muted">AI-powered campus recovery system</div>
          </div>
        </div>
        <div className="actions">
          <Link className="button-secondary" href="/auth">
            Sign In
          </Link>
          <Link className="button" href="/dashboard">
            Open Dashboard
          </Link>
          <ThemeToggle />
        </div>
      </div>

      <section className="card hero">
        <div className="eyebrow">Chandigarh University</div>
        <h1 className="headline">Lost something on campus? Let AI help bring it back.</h1>
        <p className="subhead">
          A secure lost and found platform for students, faculty, and staff with smart matching, moderated claims,
          map-aware reporting, masked chat, and real-time alerts.
        </p>
        <div className="actions" style={{ marginTop: 18 }}>
          <Link className="button" href="/report">
            Report Lost Item
          </Link>
          <Link className="button-secondary" href="/matches">
            Explore Matches
          </Link>
        </div>
        <div className="stats">
          <div className="card panel kpi">
            <span className="stat-number">{mockAnalytics.totalReports}</span>
            <span className="label">Campus reports processed</span>
          </div>
          <div className="card panel kpi">
            <span className="stat-number">{mockAnalytics.successfulReturns}</span>
            <span className="label">Successful returns</span>
          </div>
          <div className="card panel kpi">
            <span className="stat-number">{Math.round(mockMatches[0].score * 100)}%</span>
            <span className="label">Top AI match confidence</span>
          </div>
        </div>
      </section>

      <section className="grid two" style={{ marginTop: 24 }}>
        <div className="card panel">
          <div className="eyebrow">Why it works</div>
          <h2 className="section-title">Built for actual campus recovery workflows</h2>
          <div className="grid" style={{ gap: 12 }}>
            <div className="notice">Secure login with university email, OTP, and role-aware access control.</div>
            <div className="notice">AI-assisted category suggestions, description cleanup, and photo label extraction.</div>
            <div className="notice">Natural language search like “black wallet near library” with match explanations.</div>
            <div className="notice">Claim verification, masked chat, dispute escalation, and admin handover approval.</div>
          </div>
        </div>

        <div className="card panel">
          <div className="eyebrow">Campus hotspots</div>
          <h2 className="section-title">Where most items are reported</h2>
          <div className="grid">
            {mockAnalytics.hotspotLocations.map((spot) => (
              <div key={spot.location} className="card panel">
                <div className="inline-meta">
                  <strong>{spot.location}</strong>
                  <span>{spot.count} reports</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ marginTop: 24 }}>
        <div className="topbar">
          <div>
            <div className="eyebrow">Live-style Listings</div>
            <h2 className="section-title">Marketplace-inspired, trust-centered discovery</h2>
          </div>
          <Link className="button-secondary" href="/dashboard">
            View Full Workspace
          </Link>
        </div>
        <div className="grid two">
          <ReportCard report={mockReports[0]} match={mockMatches[0]} />
          <ReportCard report={mockReports[1]} />
        </div>
      </section>
    </div>
  );
}
