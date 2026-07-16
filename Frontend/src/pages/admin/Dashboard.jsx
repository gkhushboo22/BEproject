import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { StatCard, Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import AnalyticsChart from "../../components/charts/AnalyticsChart";
import analyticsService from "../../services/analyticsService";

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  useEffect(() => {
    analyticsService.getSystemStats().then(setStats);
    analyticsService.getDepartmentComparisons().then(setDepartments);
    analyticsService.getAuditLogs().then(setAuditLogs);
  }, []);

  if (!stats) return null;

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>
        System Overview
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="🎓" label="Total Students" value={stats.totalStudents} color={C.primary} />
        <StatCard icon="👩‍🏫" label="Active Mentors" value={stats.activeMentors} color={C.success} />
        <StatCard icon="📅" label="Active Events" value={stats.activeEvents} color={C.warning} />
        <StatCard icon="📈" label="Global Avg Credits" value={stats.avgCredits} sub="target 100" color={C.primary} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            Department Comparison
          </div>
          <AnalyticsChart
            data={departments.map(([dept, avg, count]) => ({
              label: dept,
              value: avg,
              max: 100,
              subText: `${count} students · avg ${avg} cr`,
            }))}
          />
        </Card>
        <Card>
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 16 }}>
            System Audit Log (Recent)
          </div>
          <Table
            cols={["User", "Action", "Timestamp"]}
            rows={auditLogs.slice(0, 5).map((log) => ({
              user: log.user,
              action: log.action,
              time: log.time,
            }))}
          />
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
