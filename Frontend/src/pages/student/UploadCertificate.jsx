import React, { useState, useEffect } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import { uploadService } from "../../services/uploadService";
import { studentService } from "../../services/studentService";
import { useToast } from "../../hooks/useToast";
import { useAuth } from "../../hooks/useAuth";
import { confColor } from "../../utils/helpers";

export const UploadCertificate = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [type, setType] = useState("External Event");
  const [form, setForm] = useState({ name: "", org: "", level: "Local", platform: "", duration: "" });
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);

  const types = ["External Event", "Course", "Internship"];

  useEffect(() => {
    studentService.getSubmissions().then((data) => {
      // Filter submissions for current user
      const userSubmissions = data.filter((s) => s.student === (user?.name || "Aditya Sharma"));
      setSubmissions(userSubmissions);
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (type === "External Event" && !form.name) {
      showToast("Please provide event name");
      return;
    }
    if (type === "Course" && (!form.name || !form.platform)) {
      showToast("Please provide course name and platform");
      return;
    }
    if (type === "Internship" && !form.org) {
      showToast("Please provide organization name");
      return;
    }

    setLoading(true);
    try {
      await uploadService.submitCertificate(user?.name || "Aditya Sharma", type, form);
      showToast("Submitted for review");

      // Reset form
      setForm({ name: "", org: "", level: "Local", platform: "", duration: "" });

      // Refresh list
      const data = await studentService.getSubmissions();
      const userSubmissions = data.filter((s) => s.student === (user?.name || "Aditya Sharma"));
      setSubmissions(userSubmissions);
    } catch (err) {
      showToast("Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 6 }}>
        Upload Certificate
      </div>
      <div style={{ fontSize: 13, color: C.textSub, marginBottom: 24 }}>
        For activities done outside college. Credits will be reviewed by your mentor.
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <Card>
          <form onSubmit={handleSubmit}>
            <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
              Activity Details
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 6 }}>
                ACTIVITY TYPE
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {types.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => {
                      setType(t);
                      setForm({ name: "", org: "", level: "Local", platform: "", duration: "" });
                    }}
                    style={{
                      flex: 1,
                      padding: "8px 6px",
                      borderRadius: 8,
                      border: `2px solid ${type === t ? C.primary : C.border}`,
                      background: type === t ? C.primaryLight : "#fff",
                      color: type === t ? C.primary : C.textSub,
                      fontWeight: type === t ? 700 : 500,
                      fontSize: 12,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {type === "External Event" && (
              <>
                {[
                  ["name", "Event Name"],
                  ["org", "Organizer"],
                ].map(([k, l]) => (
                  <div key={k} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                      {l.toUpperCase()}
                    </label>
                    <input
                      value={form[k] || ""}
                      onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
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
                ))}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                    LEVEL
                  </label>
                  <select
                    value={form.level}
                    onChange={(e) => setForm((p) => ({ ...p, level: e.target.value }))}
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
                    {["Local", "State", "National", "International"].map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {type === "Course" && (
              <>
                {[
                  ["name", "Course Name"],
                  ["platform", "Platform (NPTEL, Coursera...)"],
                ].map(([k, l]) => (
                  <div key={k} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                      {l.toUpperCase()}
                    </label>
                    <input
                      value={form[k] || ""}
                      onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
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
                ))}
                <div style={{ marginBottom: 14 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                    DURATION (WEEKS)
                  </label>
                  <input
                    type="number"
                    value={form.duration || ""}
                    onChange={(e) => setForm((p) => ({ ...p, duration: e.target.value }))}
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
                  {form.duration && (
                    <div style={{ fontSize: 11, color: C.primary, marginTop: 4 }}>
                      Proposed credits: {form.duration <= 2 ? 1 : form.duration <= 8 ? 2 : 3}
                    </div>
                  )}
                </div>
              </>
            )}

            {type === "Internship" && (
              <>
                {[
                  ["org", "Organisation Name"],
                  ["supervisor", "Supervisor Name / Email"],
                ].map(([k, l]) => (
                  <div key={k} style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                      {l.toUpperCase()}
                    </label>
                    <input
                      value={form[k] || ""}
                      onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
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
                ))}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                  {[
                    ["start", "START DATE"],
                    ["end", "END DATE"],
                  ].map(([k, l]) => (
                    <div key={k}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
                        {l}
                      </label>
                      <input
                        type="date"
                        onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))}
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
                  ))}
                </div>
              </>
            )}

            <div
              style={{
                border: `2px dashed ${C.border}`,
                borderRadius: 10,
                padding: "24px 16px",
                textAlign: "center",
                marginBottom: 16,
                cursor: "pointer",
              }}
            >
              <div style={{ fontSize: 24, marginBottom: 6 }}>📎</div>
              <div style={{ fontSize: 13, color: C.textSub }}>
                Drop certificate here or{" "}
                <span style={{ color: C.primary, fontWeight: 600 }}>browse file</span>
              </div>
              <div style={{ fontSize: 11, color: C.textSub, marginTop: 4 }}>
                PDF, JPG, PNG · max 5MB
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: 11,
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
              {loading ? "Submitting..." : "Submit for review"}
            </button>
          </form>
        </Card>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Previous Submissions
          </div>
          <div style={{ maxHeight: "420px", overflowY: "auto" }}>
            {submissions.map((s, i) => (
              <div
                key={s.id || i}
                style={{
                  padding: "12px 0",
                  borderBottom: i < submissions.length - 1 ? `1px solid ${C.border}` : "none",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{s.activity}</div>
                  <Badge status={s.status} />
                </div>
                <div style={{ fontSize: 11, color: C.textSub }}>
                  {s.type} · Submitted {s.date}
                </div>
                <div style={{ fontSize: 11, color: confColor(s.confidence), marginTop: 3 }}>
                  AI confidence: {s.confidence}%
                </div>
              </div>
            ))}
            {submissions.length === 0 && (
              <div style={{ color: C.textSub, fontSize: 13, textAlign: "center", padding: 24 }}>
                No submissions found.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default UploadCertificate;
