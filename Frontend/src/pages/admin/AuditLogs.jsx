import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import analyticsService from "../../services/analyticsService";

export const AuditLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    analyticsService.getAuditLogs().then(setLogs);
  }, []);

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 6 }}>System Audit Log</div>
      <div style={{ fontSize: 13, color: C.textSub, marginBottom: 20 }}>
        Real-time chronological log of administrative and academic events in the system.
      </div>
      <Card>
        <Table
          cols={["Log ID", "Triggered By", "Action Event", "Execution Date/Time", "Status"]}
          rows={logs.map((l) => ({
            id: `#${l.id}`,
            user: <b>{l.user}</b>,
            action: l.action,
            time: l.time,
            status: (
              <span
                style={{
                  fontSize: 11,
                  background: "#ECFDF5",
                  color: "#047857",
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                Success
              </span>
            ),
          }))}
        />
      </Card>
    </div>
  );
};

export default AuditLogs;
