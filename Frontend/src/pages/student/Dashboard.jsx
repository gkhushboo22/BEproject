import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { pct } from "../../utils/helpers";
import { StatCard, Card } from "../../components/common/Card";
import ProgressRing from "../../components/common/ProgressRing";
import ProgressBar from "../../components/common/ProgressBar";
import Badge from "../../components/common/Badge";
import studentService from "../../services/studentService";

export const Dashboard = () => {
  const [student, setStudent] = useState(null);
  const [recentCredits, setRecentCredits] = useState([]);

  useEffect(() => {
    studentService.getStudentProfile().then(setStudent);
    studentService.getMyCredits().then(setRecentCredits);
  }, []);

  if (!student) return null;

  const p = pct(student.credits, student.required);
  const cats = { Technical: 32, Social: 16, Cultural: 8, Industry: 16 };

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: C.text }}>Good morning, {student.name} 👋</div>
        <div style={{ fontSize: 13, color: C.textSub, marginTop: 2 }}>
          Semester {student.semester} · Division {student.div} · Group {student.group} · Mentor: Prof. Meera Nair
        </div>
      </div>
      {p < 50 && (
        <div
          style={{
            background: "#FFF1F2",
            border: "1px solid #FECDD3",
            borderRadius: 10,
            padding: "12px 16px",
            marginBottom: 20,
            fontSize: 13,
            color: "#9F1239",
          }}
        >
          ⚠ You are below 50% of your credit target. Participate in more activities to stay on track.
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard
          icon="🏅"
          label="Credits Earned"
          value={student.credits}
          sub={`of ${student.required} required`}
          color={C.primary}
        />
        <StatCard icon="📋" label="Pending Review" value={2} sub="awaiting mentor" color={C.warning} />
        <StatCard icon="📅" label="Registered Events" value={1} sub="upcoming" color={C.success} />
        <StatCard
          icon="📊"
          label="Completion"
          value={`${p}%`}
          sub={p >= 75 ? "On track" : p >= 50 ? "Moderate" : "At risk"}
          color={p >= 75 ? C.success : p >= 50 ? C.warning : C.danger}
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>Credit Progress</div>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <ProgressRing pct={p} size={100} stroke={10} color={p >= 75 ? C.success : p >= 50 ? C.warning : C.danger} />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div style={{ fontSize: 18, fontWeight: 800, color: C.text }}>{p}%</div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              {Object.entries(cats).map(([k, v]) => (
                <div key={k} style={{ marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                    <span style={{ color: C.textSub }}>{k}</span>
                    <span style={{ fontWeight: 600 }}>{v} cr</span>
                  </div>
                  <ProgressBar value={v} max={40} />
                </div>
              ))}
            </div>
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>Recent Activity</div>
          {recentCredits.slice(0, 5).map((a, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "8px 0",
                borderBottom: i < 4 ? `1px solid ${C.border}` : "none",
              }}
            >
              <div>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.text }}>{a.activity}</div>
                <div style={{ fontSize: 11, color: C.textSub }}>
                  {a.type} · {a.date}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 700, color: C.primary, fontSize: 13 }}>+{a.credits}</span>
                <Badge status={a.status} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
