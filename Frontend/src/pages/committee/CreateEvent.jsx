import React, { useState } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import { eventService } from "../../services/eventService";
import { useToast } from "../../hooks/useToast";

export const CreateEvent = () => {
  const { showToast } = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", desc: "", venue: "", date: "", category: "Technical", maxP: "", credits: "", eligibility: "all" });
  const [loading, setLoading] = useState(false);

  const steps = ["Event Details", "Eligibility", "Review & Submit"];
  const upd = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleNext = () => {
    if (step === 1) {
      if (!form.name || !form.venue || !form.date) {
        showToast("Please fill in Name, Venue, and Date");
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      setStep(3);
      return;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await eventService.createEvent(form);
      showToast("Submitted for HOD approval");
      setForm({ name: "", desc: "", venue: "", date: "", category: "Technical", maxP: "", credits: "", eligibility: "all" });
      setStep(1);
    } catch (err) {
      showToast("Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>Create Event</div>
      <div style={{ display: "flex", gap: 0, marginBottom: 28, alignItems: "center" }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: step > i + 1 ? C.success : step === i + 1 ? C.primary : C.border,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: step === i + 1 ? 700 : 400,
                  color: step === i + 1 ? C.text : C.textSub,
                }}
              >
                {s}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  width: 40,
                  height: 2,
                  background: step > i + 1 ? C.success : C.border,
                  margin: "0 12px",
                }}
              />
            )}
          </div>
        ))}
      </div>
      <Card style={{ maxWidth: 560 }}>
        {step === 1 && (
          <div>
            {[
              ["Event Name", "name"],
              ["Description", "desc"],
              ["Venue", "venue"],
            ].map(([l, k]) => (
              <div key={k} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                  {l.toUpperCase()}
                </label>
                {k === "desc" ? (
                  <textarea
                    value={form[k]}
                    onChange={(e) => upd(k, e.target.value)}
                    rows={3}
                    style={{
                      width: "100%",
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      outline: "none",
                      resize: "none",
                      boxSizing: "border-box",
                    }}
                  />
                ) : (
                  <input
                    value={form[k]}
                    onChange={(e) => upd(k, e.target.value)}
                    style={{
                      width: "100%",
                      padding: "9px 12px",
                      borderRadius: 8,
                      border: `1px solid ${C.border}`,
                      fontSize: 13,
                      outline: "none",
                      boxSizing: "border-box",
                    }}
                  />
                )}
              </div>
            ))}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                  DATE
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => upd("date", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                  CATEGORY
                </label>
                <select
                  value={form.category}
                  onChange={(e) => upd("category", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    outline: "none",
                    background: "#fff",
                  }}
                >
                  {["Technical", "Cultural", "Sports", "Social"].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                  MAX PARTICIPANTS
                </label>
                <input
                  type="number"
                  value={form.maxP}
                  onChange={(e) => upd("maxP", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                  PROPOSED CREDITS
                </label>
                <input
                  type="number"
                  value={form.credits}
                  onChange={(e) => upd("credits", e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    fontSize: 13,
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>
          </div>
        )}
        {step === 2 && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.textSub, marginBottom: 12 }}>
              WHO CAN REGISTER?
            </div>
            {[
              ["all", "All Students"],
              ["dept", "Computer Engineering only"],
              ["year", "Third Year only"],
            ].map(([v, l]) => (
              <label
                key={v}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 14px",
                  borderRadius: 8,
                  border: `2px solid ${form.eligibility === v ? C.primary : C.border}`,
                  marginBottom: 8,
                  cursor: "pointer",
                  background: form.eligibility === v ? C.primaryLight : "#fff",
                }}
              >
                <input
                  type="radio"
                  value={v}
                  checked={form.eligibility === v}
                  onChange={() => upd("eligibility", v)}
                />
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: form.eligibility === v ? C.primary : C.text,
                  }}
                >
                  {l}
                </span>
              </label>
            ))}
          </div>
        )}
        {step === 3 && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: C.textSub, marginBottom: 12 }}>
              EVENT SUMMARY
            </div>
            {[
              ["Name", form.name || "—"],
              ["Date", form.date || "—"],
              ["Category", form.category],
              ["Venue", form.venue || "—"],
              ["Eligibility", form.eligibility],
              ["Credits", form.credits || "—"],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "9px 0",
                  borderBottom: `1px solid ${C.border}`,
                  fontSize: 13,
                }}
              >
                <span style={{ color: C.textSub }}>{k}</span>
                <span style={{ fontWeight: 600, color: C.text }}>{v}</span>
              </div>
            ))}
            <div
              style={{
                marginTop: 14,
                padding: 12,
                background: C.primaryLight,
                borderRadius: 8,
                fontSize: 12,
                color: C.primary,
              }}
            >
              Submitting will send this event to your HOD for approval.
            </div>
          </div>
        )}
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
            onClick={step < 3 ? handleNext : handleSubmit}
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
              cursor: "pointer",
            }}
          >
            {loading ? "Submitting..." : step < 3 ? "Continue →" : "Submit for Approval"}
          </button>
        </div>
      </Card>
    </div>
  );
};

export default CreateEvent;
