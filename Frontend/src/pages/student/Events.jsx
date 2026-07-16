import React, { useState, useEffect } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import { eventService } from "../../services/eventService";
import { useToast } from "../../hooks/useToast";

export const Events = () => {
  const { showToast } = useToast();
  const [tab, setTab] = useState("browse");
  const [cat, setCat] = useState("All");
  const [events, setEvents] = useState([]);

  const cats = ["All", "Technical", "Cultural", "Sports", "Social"];
  const catColor = { Technical: "#4F46E5", Cultural: "#7C3AED", Sports: "#10B981", Social: "#F59E0B" };

  useEffect(() => {
    eventService.getEvents().then(setEvents);
  }, []);

  const handleRegister = async (eventId, eventName) => {
    await eventService.registerForEvent(eventId);
    const updated = await eventService.getEvents();
    setEvents(updated);
    showToast("Registered for " + eventName);
  };

  const filtered = events.filter(
    (e) => e.status === "approved" && (cat === "All" || e.category === cat)
  );

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>Events</div>
      <div
        style={{
          display: "flex",
          gap: 8,
          marginBottom: 20,
          background: "#F4F4F5",
          borderRadius: 10,
          padding: 4,
          width: "fit-content",
        }}
      >
        {["browse", "registered"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: "7px 16px",
              borderRadius: 7,
              border: "none",
              cursor: "pointer",
              background: tab === t ? "#fff" : "transparent",
              fontWeight: tab === t ? 700 : 500,
              fontSize: 13,
              color: tab === t ? C.text : C.textSub,
              boxShadow: tab === t ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
            }}
          >
            {t === "browse" ? "Browse Events" : "My Registrations"}
          </button>
        ))}
      </div>

      {tab === "browse" && (
        <>
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  border: `1px solid ${cat === c ? C.primary : C.border}`,
                  background: cat === c ? C.primaryLight : "#fff",
                  color: cat === c ? C.primary : C.textSub,
                  fontWeight: cat === c ? 600 : 400,
                  fontSize: 12,
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {filtered.map((e) => (
              <Card key={e.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: catColor[e.category] || C.primary,
                      background: (catColor[e.category] || C.primary) + "18",
                      padding: "3px 8px",
                      borderRadius: 999,
                    }}
                  >
                    {e.category}
                  </span>
                  <span style={{ fontWeight: 700, color: C.primary, fontSize: 14 }}>
                    +{e.credits} cr
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 4 }}>
                  {e.name}
                </div>
                <div style={{ fontSize: 12, color: C.textSub, marginBottom: 4 }}>📍 {e.org}</div>
                <div style={{ fontSize: 12, color: C.textSub, marginBottom: 16 }}>
                  📅 {e.date} · {e.participants} seats
                </div>
                <button
                  onClick={() => !e.registered && handleRegister(e.id, e.name)}
                  disabled={e.registered}
                  style={{
                    width: "100%",
                    padding: "8px 0",
                    borderRadius: 8,
                    border: "none",
                    background: e.registered ? C.success : C.primary,
                    color: "#fff",
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: e.registered ? "default" : "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {e.registered ? "✓ Registered" : "Register"}
                </button>
              </Card>
            ))}
          </div>
        </>
      )}

      {tab === "registered" && (
        <Card style={{ maxWidth: 480, margin: "0 auto" }}>
          <div style={{ textAlign: "center", padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📱</div>
            <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 4 }}>
              National Hackathon 2025
            </div>
            <div style={{ fontSize: 13, color: C.textSub, marginBottom: 20 }}>
              Scan this QR at the venue to mark attendance
            </div>
            <div
              style={{
                width: 150,
                height: 150,
                background: "#F4F4F5",
                borderRadius: 12,
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: `2px dashed ${C.border}`,
                fontSize: 12,
                color: C.textSub,
              }}
            >
              QR Code
            </div>
            <div style={{ marginTop: 16 }}>
              <Badge status="approved" />
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Events;
