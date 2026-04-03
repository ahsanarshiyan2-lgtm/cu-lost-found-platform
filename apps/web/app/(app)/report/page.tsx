import { AppShell } from "../../../components/app-shell";
import { ReportForm } from "../../../components/report-form";

export default function ReportPage() {
  return (
    <AppShell title="Report Center" description="Submit lost or found items with photos, map context, and AI-enhanced details.">
      <ReportForm />
      <section className="card panel">
        <div className="eyebrow">Best Practice</div>
        <h2 className="section-title">Make claims easier later</h2>
        <p className="muted">
          Add distinguishing marks, color, campus location, and 1-3 clear photos. This improves smart matching and
          speeds up admin verification for final handover.
        </p>
      </section>
    </AppShell>
  );
}
