import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import { eventService } from "../../services/eventService";
import { useToast } from "../../hooks/useToast";

export const EventApproval = () => {
  const { showToast } = useToast();
  const [events, setEvents] = useState([]);

  const loadEvents = async () => {
    const data = await eventService.getPendingEvents();
    setEvents(data);
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleAction = async (id, action) => {
    if (action === "approve") {
      await eventService.approveEvent(id);
      showToast("Event approved");
    } else {
      await eventService.rejectEvent(id);
      showToast("Event rejected");
    }
    await loadEvents();
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>
        Event Approvals
      </div>
      {events.length === 0 ? (
        <Card style={{ textAlign: "center", padding: 48 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
          <div style={{ fontWeight: 600, color: C.text }}>All caught up</div>
          <div style={{ fontSize: 13, color: C.textSub, marginTop: 4 }}>
            No events pending your review
          </div>
        </Card>
      ) : (
        events.map((e) => (
          <Card key={e.id} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: 15, color: C.text, marginBottom: 4 }}>
                  {e.name}
                </div>
                <div style={{ fontSize: 12, color: C.textSub, marginBottom: 2 }}>
                  Organized by {e.org} · {e.date} · {e.participants} participants expected
                </div>
                <div style={{ fontSize: 12, color: C.textSub }}>
                  {e.dept} · Proposed: +{e.credits} credits
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <button
                  onClick={() => handleAction(e.id, "approve")}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: "none",
                    background: C.success,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  Approve
                </button>
                <button
                  onClick={() => handleAction(e.id, "reject")}
                  style={{
                    padding: "8px 16px",
                    borderRadius: 8,
                    border: `1px solid ${C.border}`,
                    background: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: "pointer",
                    color: C.danger,
                    transition: "all 0.15s ease",
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
};

export default EventApproval;
