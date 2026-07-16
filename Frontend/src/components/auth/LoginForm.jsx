import React, { useState } from "react";
import { C } from "../../utils/colors";
import { roleConfig } from "../../utils/constants";
import { useAuth } from "../../hooks/useAuth";

export const LoginForm = ({ onLoginSuccess }) => {
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const roles = ["student", "mentor", "hod", "committee"];

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!selectedRole) {
      setError("Select a role to continue");
      return;
    }
    if (!form.email || !form.password) {
      setError("Enter your email and password");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await login(selectedRole, form.email, form.password);
      if (onLoginSuccess) onLoginSuccess(selectedRole);
    } catch (err) {
      setError(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.textSub, marginBottom: 8 }}>
          SIGN IN AS
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {roles.map((r) => {
            const rc = roleConfig[r];
            return (
              <button
                type="button"
                key={r}
                onClick={() => setSelectedRole(r)}
                style={{
                  padding: "10px 8px",
                  borderRadius: 10,
                  border: `2px solid ${selectedRole === r ? rc.color : C.border}`,
                  background: selectedRole === r ? rc.bg : "#fff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  transition: "all 0.15s ease",
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: 18 }}>{rc.icon}</span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: selectedRole === r ? rc.color : C.textSub,
                  }}
                >
                  {rc.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setSelectedRole("admin")}
            style={{
              padding: "10px 8px",
              borderRadius: 10,
              border: `2px solid ${selectedRole === "admin" ? roleConfig.admin.color : C.border}`,
              background: selectedRole === "admin" ? roleConfig.admin.bg : "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              gridColumn: "1 / -1",
              transition: "all 0.15s ease",
            }}
          >
            <span style={{ fontSize: 18 }}>{roleConfig.admin.icon}</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: selectedRole === "admin" ? roleConfig.admin.color : C.textSub,
              }}
            >
              Admin
            </span>
          </button>
        </div>
      </div>

      {["email", "password"].map((f) => (
        <div key={f} style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
            {f.toUpperCase()}
          </label>
          <input
            type={f === "password" ? "password" : "email"}
            placeholder={f === "email" ? "College Email" : "••••••••"}
            value={form[f]}
            onChange={(e) => setForm((p) => ({ ...p, [f]: e.target.value }))}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              fontSize: 13,
              outline: "none",
              boxSizing: "border-box",
            }}
          />
        </div>
      ))}

      {error && <div style={{ fontSize: 12, color: C.danger, marginBottom: 12 }}>{error}</div>}

      <button
        type="submit"
        disabled={loading}
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 10,
          border: "none",
          background: C.primary,
          color: "#fff",
          fontWeight: 700,
          fontSize: 14,
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.8 : 1,
        }}
      >
        {loading ? "Signing in..." : "Sign in →"}
      </button>

      {selectedRole && (
        <div style={{ marginTop: 12, padding: 10, background: C.primaryLight, borderRadius: 8, fontSize: 12, color: C.primary }}>
          Use any email/password to demo as <b>{roleConfig[selectedRole].label}</b>
        </div>
      )}
    </form>
  );
};

export default LoginForm;
