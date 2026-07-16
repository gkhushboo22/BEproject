import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { StatCard, Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import studentService from "../../services/studentService";
import { useToast } from "../../hooks/useToast";

export const MyCredits = () => {
  const { showToast } = useToast();
  const [creditsList, setCreditsList] = useState([]);

  useEffect(() => {
    studentService.getMyCredits().then(setCreditsList);
  }, []);

  const approvedCredits = creditsList
    .filter((c) => c.status === "approved")
    .reduce((a, c) => a + c.credits, 0);

  const pendingCredits = creditsList
    .filter((c) => c.status === "pending")
    .reduce((a, c) => a + c.credits, 0);

  const handleExport = () => {
    showToast("Exporting credit report...");
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>My Credits</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="✅" label="Approved Credits" value={approvedCredits} sub="of 100 required" color={C.success} />
        <StatCard icon="⏳" label="Pending" value={pendingCredits} sub="awaiting review" color={C.warning} />
        <StatCard icon="❌" label="Rejected" value={0} color={C.danger} />
      </div>
      <Card>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>All Activities</div>
          <button
            onClick={handleExport}
            style={{
              padding: "7px 14px",
              borderRadius: 8,
              border: `1px solid ${C.border}`,
              background: "#fff",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            ↓ Export
          </button>
        </div>
        <Table
          cols={["Activity", "Type", "Category", "Date", "Credits", "Status"]}
          rows={creditsList.map((c) => ({
            activity: c.activity,
            type: c.type,
            category: c.category,
            date: c.date,
            credits: <b style={{ color: C.primary }}>+{c.credits}</b>,
            status: <Badge status={c.status} />,
          }))}
        />
      </Card>
    </div>
  );
};

export default MyCredits;
