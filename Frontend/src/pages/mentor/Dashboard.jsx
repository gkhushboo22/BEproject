import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { pct } from "../../utils/helpers";
import { StatCard, Card } from "../../components/common/Card";
import ProgressBar from "../../components/common/ProgressBar";
import Badge from "../../components/common/Badge";
import studentService from "../../services/studentService";

export const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    studentService.getStudentsInGroup(1).then(setStudents);
    studentService.getSubmissions().then(setSubmissions);
  }, []);

  if (students.length === 0) return null;

  const avg = Math.round(
    students.reduce((a, s) => a + s.credits, 0) / students.length
  );

  const atRisk = students.filter(
    (s) => pct(s.credits, s.required) < 50
  ).length;

  const pendingCount = submissions.filter((s) => s.status === "mentor_review").length;

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>
        Group Overview
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="👥" label="Students in Group" value={students.length} color={C.primary} />
        <StatCard icon="📊" label="Avg Credits" value={avg} sub="per student" color={C.success} />
        <StatCard icon="⚠" label="At Risk" value={atRisk} sub="below 50%" color={C.danger} />
        <StatCard icon="📋" label="Pending Reviews" value={pendingCount} sub="need your action" color={C.warning} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Group Credit Distribution
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {students.map((s) => {
              const p = pct(s.credits, s.required);
              return (
                <div key={s.id}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span style={{ fontWeight: 500, color: C.text }}>{s.name}</span>
                    <span
                      style={{
                        color: p < 50 ? C.danger : p < 75 ? C.warning : C.success,
                        fontWeight: 600,
                      }}
                    >
                      {s.credits}/{s.required}
                    </span>
                  </div>
                  <ProgressBar value={s.credits} max={s.required} />
                </div>
              );
            })}
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Recent Reviews
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {submissions.slice(0, 4).map((s, i) => (
              <div
                key={s.id || i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 0",
                  borderBottom: i < 3 ? `1px solid ${C.border}` : "none",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{s.student}</div>
                  <div style={{ fontSize: 11, color: C.textSub }}>{s.activity}</div>
                </div>
                <Badge status={s.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
