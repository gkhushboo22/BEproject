import React, { useState, useEffect } from "react";
import { C } from "../../utils/colors";
import { pct } from "../../utils/helpers";
import { Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import Modal from "../../components/common/Modal";
import ProgressBar from "../../components/common/ProgressBar";
import Badge from "../../components/common/Badge";
import studentService from "../../services/studentService";

export const GroupStudents = () => {
  const [students, setStudents] = useState([]);
  const [sel, setSel] = useState(null);
  const [selCredits, setSelCredits] = useState([]);

  useEffect(() => {
    studentService.getAllStudents().then(setStudents);
  }, []);

  const handleRowClick = async (r) => {
    // Row contains string representations. Let's find the student object by roll
    const roll = Object.values(r)[1]; // roll is index 1
    const found = students.find((s) => s.roll === roll);
    if (found) {
      setSel(found);
      const credits = await studentService.getMyCredits(); // Mock load credits
      setSelCredits(credits);
    }
  };

  const getStatus = (s) => {
    const p = pct(s.credits, s.required);
    return p >= 75 ? "on track" : p >= 50 ? "at risk" : "critical";
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 20 }}>My Group</div>
      <Card>
        <Table
          cols={["Name", "Roll No", "Division", "Credits", "Progress", "Status"]}
          rows={students.map((s) => ({
            name: s.name,
            roll: s.roll,
            div: s.div,
            credits: `${s.credits}/${s.required}`,
            bar: (
              <div style={{ width: 100 }}>
                <ProgressBar value={s.credits} max={s.required} />
              </div>
            ),
            status: <Badge status={getStatus(s)} />,
          }))}
          onRow={handleRowClick}
        />
      </Card>

      {sel && (
        <Modal title={sel.name} onClose={() => setSel(null)}>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 13, color: C.textSub }}>
              Roll: {sel.roll} · Div {sel.div} · Group {sel.group}
            </div>
            <div style={{ marginTop: 12 }}>
              <ProgressBar value={sel.credits} max={sel.required} height={8} />
              <div style={{ fontSize: 13, color: C.textSub, marginTop: 4 }}>
                {sel.credits} of {sel.required} credits ({pct(sel.credits, sel.required)}%)
              </div>
            </div>
          </div>
          <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Activities</div>
          <div style={{ maxHeight: "200px", overflowY: "auto" }}>
            {selCredits.map((c, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "7px 0",
                  borderBottom: `1px solid ${C.border}`,
                  fontSize: 13,
                }}
              >
                <span>{c.activity}</span>
                <span style={{ color: C.primary, fontWeight: 600 }}>+{c.credits}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
};

export default GroupStudents;
