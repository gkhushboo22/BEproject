import React, { useState, useEffect } from "react";
import { C } from "../../utils/colors";
import { confColor } from "../../utils/helpers";
import { Card } from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import Modal from "../../components/common/Modal";
import studentService from "../../services/studentService";
import { useToast } from "../../hooks/useToast";

export const ReviewQueue = () => {
  const { showToast } = useToast();
  const [submissions, setSubmissions] = useState([]);
  const [mod, setMod] = useState(null);
  const [cred, setCred] = useState("");

  const loadSubmissions = async () => {
    const data = await studentService.getSubmissions();
    setSubmissions(data);
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const handleAction = async (id, action, customCredits = null) => {
    await studentService.reviewSubmission(id, action, customCredits);
    await loadSubmissions();
    showToast(action === "approve" ? "Approved" : "Rejected");
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>
        Review Queue
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {submissions.map((s) => (
          <Card key={s.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{s.activity}</div>
                  <Badge status={s.status} />
                  {s.confidence < 70 && (
                    <span
                      style={{
                        fontSize: 11,
                        background: "#FFF1F2",
                        color: C.danger,
                        padding: "2px 8px",
                        borderRadius: 999,
                        fontWeight: 600,
                      }}
                    >
                      ⚠ Low Confidence
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: C.textSub, marginBottom: 10 }}>
                  Student: {s.student} · Type: {s.type} · Submitted: {s.date}
                </div>
                <div
                  style={{
                    background: "#FAFAFA",
                    borderRadius: 8,
                    padding: 12,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr",
                    gap: 10,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.textSub, marginBottom: 2 }}>
                      AI DETECTED TYPE
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{s.aiType}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.textSub, marginBottom: 2 }}>
                      PROPOSED CREDITS
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.primary }}>
                      {s.proposedCredits} cr
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 700, color: C.textSub, marginBottom: 2 }}>
                      AI CONFIDENCE
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: confColor(s.confidence) }}>
                      {s.confidence}%
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {s.status === "mentor_review" && (
              <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
                <button
                  onClick={() => handleAction(s.id, "approve")}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 8,
                    border: "none",
                    background: C.success,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  ✓ Approve
                </button>
                <button
                  onClick={() => {
                    setMod(s);
                    setCred(s.proposedCredits.toString());
                  }}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    background: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  Edit Credits
                </button>
                <button
                  onClick={() => handleAction(s.id, "reject")}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 8,
                    border: "none",
                    background: C.danger,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  ✕ Reject
                </button>
              </div>
            )}
          </Card>
        ))}
        {submissions.length === 0 && (
          <Card style={{ textAlign: "center", padding: 48 }}>
            <div style={{ fontSize: 13, color: C.textSub }}>No submissions in review queue.</div>
          </Card>
        )}
      </div>

      {mod && (
        <Modal title="Modify Credit Value" onClose={() => setMod(null)}>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 13, color: C.textSub, marginBottom: 12 }}>
              AI proposed <b>{mod.proposedCredits} credits</b> for "{mod.activity}"
            </div>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.textSub, display: "block", marginBottom: 5 }}>
              CORRECTED CREDITS
            </label>
            <input
              type="number"
              value={cred}
              onChange={(e) => setCred(e.target.value)}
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
          <button
            onClick={() => {
              handleAction(mod.id, "approve", cred);
              setMod(null);
            }}
            style={{
              width: "100%",
              padding: 11,
              borderRadius: 10,
              border: "none",
              background: C.primary,
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Confirm
          </button>
        </Modal>
      )}
    </div>
  );
};

export default ReviewQueue;
