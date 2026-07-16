import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { StatCard, Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import Badge from "../../components/common/Badge";
import { eventService } from "../../services/eventService";

export const Dashboard = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    eventService.getEvents().then(setEvents);
  }, []);

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>My Events</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>
        <StatCard icon="📝" label="Draft" value={1} color={C.textSub} />
        <StatCard icon="⏳" label="Pending Approval" value={2} color={C.warning} />
        <StatCard icon="✅" label="Approved" value={3} color={C.success} />
        <StatCard icon="🏁" label="Completed" value={5} color={C.primary} />
      </div>
      <Card>
        <Table
          cols={["Event", "Date", "Category", "Status", "Registered"]}
          rows={events.map((e) => ({
            name: e.name,
            date: e.date,
            cat: e.category,
            status: <Badge status={e.status} />,
            reg: e.participants,
          }))}
        />
      </Card>
    </div>
  );
};

export default Dashboard;
