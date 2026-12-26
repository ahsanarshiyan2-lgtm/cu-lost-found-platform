"use client";

import { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../../../lib/api";
import { loadSession } from "../../../lib/session";
import { AppShell } from "../../../components/app-shell";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const session = loadSession();
        if (!session?.accessToken) {
          setLoading(false);
          return;
        }
        const data = await getUserProfile(session.accessToken).catch(() => null);
        setProfile(data);
      } catch (err) {
        console.error("Failed to fetch profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    const session = loadSession();
    if (!session?.accessToken) {
      setStatus("Please sign in to update your profile.");
      return;
    }
    setSaving(true);
    try {
      await updateUserProfile(session.accessToken, profile);
      setStatus("Profile updated successfully.");
    } catch (err) {
      setStatus("Failed to update profile.");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <AppShell title="Profile" description="Manage your account details."> <div className="card panel">⏳ Loading profile...</div></AppShell>;

  return (
    <AppShell title="Your Profile" description="Manage your account details.">
      <section className="card panel">
        <div className="eyebrow">Account</div>
        <h2 className="section-title">Your information</h2>
        {profile ? (
          <div className="form-grid">
            <label className="field full">
              <span>Full Name</span>
              <input className="input" value={profile.name || ''} onChange={(e) => setProfile((p: any) => ({ ...p, name: e.target.value }))} />
            </label>
            <label className="field">
              <span>Email</span>
              <input className="input" value={profile.email || ''} disabled />
            </label>
            <label className="field">
              <span>Phone</span>
              <input className="input" value={profile.phone || ''} onChange={(e) => setProfile((p: any) => ({ ...p, phone: e.target.value }))} />
            </label>
            <div className="actions" style={{ marginTop: 12 }}>
              <button className="button" onClick={handleSave} disabled={saving}>{saving ? '⏳ Saving...' : 'Save'}</button>
            </div>
            {status && <div className="notice" style={{ marginTop: 12 }}>{status}</div>}
          </div>
        ) : (
          <div className="notice">No profile found. Please sign in.</div>
        )}
      </section>
    </AppShell>
  );
}
