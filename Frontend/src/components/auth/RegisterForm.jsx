import React, { useState } from "react";
import { C } from "../../utils/colors";
import { roleConfig } from "../../utils/constants";
import { useAuth } from "../../hooks/useAuth";

export const RegisterForm = ({ onRegisterSuccess }) => {
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", roll: "", dept: "", div: "", group: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const roles = ["student", "mentor", "hod", "committee"];

  const handleRegister = async () => {
    if (step === 1) {
      if (!selectedRole) {
        setError("Select your role");
        return;
      }
      setError("");
      setStep(2);
      return;
    }

    if (step === 2) {
      if (!form.name || !form.email || !form.password) {
        setError("Fill all fields");
        return;
      }
      if (selectedRole === "student" && (!form.roll || !form.dept)) {
        setError("Roll number and Department are required for students");
        return;
      }
      setError("");
      setStep(3);
      return;
    }

    if (step === 3) {
      setLoading(true);
      setError("");
      try {
        await register(selectedRole, form);
        if (onRegisterSuccess) onRegisterSuccess(selectedRole);
      } catch (err) {
        setError(err.message || "Registration failed");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 999,
              background: step >= s ? C.primary : C.border,
              transition: "background 0.3s ease",
            }}
          />
        ))}
      </div>

      {step === 1 && (
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, color: C.textSub, marginBottom: 12 }}>
            I AM A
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
                    padding: "14px 10px",
                    borderRadius: 12,
                    border: `2px solid ${selectedRole === r ? rc.color : C.border}`,
                    background: selectedRole === r ? rc.bg : "#fff",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{rc.icon}</div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: selectedRole === r ? rc.color : C.textSub,
                    }}
                  >
                    {rc.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          {["name", "email", "password"].map((f) => (
            <div key={f} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                {f.toUpperCase()}
              </label>
              <input
                type={f === "password" ? "password" : "text"}
                placeholder={
                  f === "name" ? "Full name" : f === "email" ? "College email" : "Create password"
                }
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

          {selectedRole === "student" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                ["roll", "Roll Number"],
                ["dept", "Department"],
              ].map(([k, l]) => (
                <div key={k}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                    {l.toUpperCase()}
                  </label>
                  <input
                    value={form[k]}
                    onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
                    placeholder={k === "roll" ? "CE21001" : "Computer"}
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
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 12, color: C.success }}>✓</div>
          <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 8 }}>
            Almost done!
          </div>
          <div style={{ fontSize: 13, color: C.textSub }}>Review your details and create account</div>
          <div style={{ marginTop: 16, padding: 14, background: C.primaryLight, borderRadius: 10, textAlign: "left" }}>
            <div style={{ fontSize: 13, marginBottom: 4 }}>
              <b>Role:</b> {selectedRole && roleConfig[selectedRole].label}
            </div>
            <div style={{ fontSize: 13, marginBottom: 4 }}>
              <b>Name:</b> {form.name}
            </div>
            <div style={{ fontSize: 13 }}>
              <b>Email:</b> {form.email}
            </div>
          </div>
        </div>
      )}

      {error && <div style={{ fontSize: 12, color: C.danger, margin: "10px 0" }}>{error}</div>}

      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        {step > 1 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            style={{
              flex: 1,
              padding: 11,
              borderRadius: 10,
              border: `1px solid ${C.border}`,
              background: "#fff",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
            }}
          >
            Back
          </button>
        )}
        <button
          onClick={handleRegister}
          disabled={loading}
          style={{
            flex: 2,
            padding: 11,
            borderRadius: 10,
            border: "none",
            background: C.primary,
            color: "#fff",
            fontWeight: 700,
            fontSize: 13,
            cursor: loading ? "not-allowed" : "pointer",
            opacity: loading ? 0.8 : 1,
          }}
        >
          {loading ? "Registering..." : step < 3 ? "Continue →" : "Create account →"}
        </button>
      </div>
    </div>
  );
};

export default RegisterForm;
