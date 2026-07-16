import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { StatCard, Card } from "../../components/common/Card";
import CreditChart from "../../components/charts/CreditChart";
import AnalyticsChart from "../../components/charts/AnalyticsChart";
import analyticsService from "../../services/analyticsService";

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [divisions, setDivisions] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    analyticsService.getDepartmentStats().then(setStats);
    analyticsService.getDivisionStats().then(setDivisions);
    analyticsService.getCategorySplit().then(setCategories);
  }, []);

  if (!stats) return null;

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>
        Department — Computer Engineering
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="👨‍🎓" label="Total Students" value={stats.totalStudents} color={C.primary} />
        <StatCard icon="📊" label="Dept Avg Credits" value={stats.avgCredits} sub="of 100 required" color={C.success} />
        <StatCard icon="⚠" label="At Risk Students" value={stats.atRiskStudents} sub="below 50%" color={C.danger} />
        <StatCard icon="📅" label="Pending Approvals" value={stats.pendingApprovals} sub="events waiting" color={C.warning} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Division-wise Comparison
          </div>
          <AnalyticsChart
            data={divisions.map((d) => ({
              label: d.div,
              value: d.avg,
              max: 100,
              subText: `${d.atRisk} at risk · avg ${d.avg} cr`,
            }))}
          />
          <div
            style={{
              marginTop: 16,
              padding: 12,
              background: "#FFFBEB",
              borderRadius: 8,
              fontSize: 13,
              color: "#92400E",
            }}
          >
            📈 At current pace, ~78% of students will meet the 100-credit requirement by graduation.
          </div>
        </Card>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Credit Category Split
          </div>
          <CreditChart data={categories} />
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
