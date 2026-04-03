"use client";

import { useState } from "react";

import { loginUser, registerUser, requestOtp, verifyOtp } from "../lib/api";
import { saveSession } from "../lib/session";

type Mode = "login" | "register";

const initialRegister = {
  role: "student",
  name: "",
  email: "",
  phone: "",
  password: "",
  department: "",
  preferredLanguage: "en"
};

export function AuthPanel() {
  const [mode, setMode] = useState<Mode>("login");
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [registerForm, setRegisterForm] = useState(initialRegister);
  const [otpPhone, setOtpPhone] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [status, setStatus] = useState("Use your Chandigarh University email and phone number to continue.");

  const handleLogin = async () => {
    try {
      const auth = await loginUser({ identity, password });
      saveSession(auth);
      setStatus(`Welcome back, ${auth.user.name}. Your web session is active.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Login failed.");
    }
  };

  const handleRegister = async () => {
    try {
      const auth = await registerUser(registerForm);
      saveSession(auth);
      setStatus(`Account created for ${auth.user.name}. You can now verify your phone via OTP.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Registration failed.");
    }
  };

  const handleOtpRequest = async () => {
    try {
      const result = await requestOtp(otpPhone);
      setStatus(`OTP sent to ${result.maskedPhone}. In development, it is printed by the API server.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "OTP request failed.");
    }
  };

  const handleOtpVerify = async () => {
    try {
      await verifyOtp(otpPhone, otpCode);
      setStatus("Phone verification completed.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "OTP verification failed.");
    }
  };

  return (
    <div className="grid two">
      <section className="card panel">
        <div className="pill-row">
          <button className={mode === "login" ? "button" : "button-secondary"} onClick={() => setMode("login")} type="button">
            Login
          </button>
          <button
            className={mode === "register" ? "button" : "button-secondary"}
            onClick={() => setMode("register")}
            type="button"
          >
            Register
          </button>
        </div>
        {mode === "login" ? (
          <div className="form-grid" style={{ marginTop: 18 }}>
            <label className="field full">
              <span>Email or Phone</span>
              <input className="input" value={identity} onChange={(event) => setIdentity(event.target.value)} />
            </label>
            <label className="field full">
              <span>Password</span>
              <input
                className="input"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <button className="button" type="button" onClick={handleLogin}>
              Sign In
            </button>
          </div>
        ) : (
          <div className="form-grid" style={{ marginTop: 18 }}>
            <label className="field">
              <span>Full Name</span>
              <input
                className="input"
                value={registerForm.name}
                onChange={(event) => setRegisterForm((state) => ({ ...state, name: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Role</span>
              <select
                className="select"
                value={registerForm.role}
                onChange={(event) => setRegisterForm((state) => ({ ...state, role: event.target.value }))}
              >
                <option value="student">Student</option>
                <option value="faculty">Faculty</option>
                <option value="admin">Admin</option>
              </select>
            </label>
            <label className="field">
              <span>University Email</span>
              <input
                className="input"
                value={registerForm.email}
                onChange={(event) => setRegisterForm((state) => ({ ...state, email: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Phone Number</span>
              <input
                className="input"
                value={registerForm.phone}
                onChange={(event) => setRegisterForm((state) => ({ ...state, phone: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Department</span>
              <input
                className="input"
                value={registerForm.department}
                onChange={(event) => setRegisterForm((state) => ({ ...state, department: event.target.value }))}
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                className="input"
                type="password"
                value={registerForm.password}
                onChange={(event) => setRegisterForm((state) => ({ ...state, password: event.target.value }))}
              />
            </label>
            <button className="button" type="button" onClick={handleRegister}>
              Create Account
            </button>
          </div>
        )}
      </section>

      <section className="card panel">
        <div className="eyebrow">Phone Verification</div>
        <h2 className="section-title">Secure phone-based OTP</h2>
        <p className="muted">Mask personal numbers in chat and confirm user identity before return coordination.</p>
        <div className="form-grid">
          <label className="field full">
            <span>Phone Number</span>
            <input className="input" value={otpPhone} onChange={(event) => setOtpPhone(event.target.value)} />
          </label>
          <button className="button-secondary" type="button" onClick={handleOtpRequest}>
            Send OTP
          </button>
          <label className="field">
            <span>OTP Code</span>
            <input className="input" value={otpCode} onChange={(event) => setOtpCode(event.target.value)} />
          </label>
          <button className="button" type="button" onClick={handleOtpVerify}>
            Verify OTP
          </button>
        </div>
        <div className="notice" style={{ marginTop: 18 }}>
          {status}
        </div>
      </section>
    </div>
  );
}
