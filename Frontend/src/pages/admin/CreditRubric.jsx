import React, { useState, useEffect } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import Modal from "../../components/common/Modal";
import studentService from "../../services/studentService";
import { useToast } from "../../hooks/useToast";

export const CreditRubric = () => {
  const { showToast } = useToast();
  const [rules, setRules] = useState([]);
  const [edit, setEdit] = useState(null);
  const [val, setVal] = useState({ min: "", max: "", rate: "" });

  const loadRules = async () => {
    const data = await studentService.getRubricRules();
    setRules(data);
  };

  useEffect(() => {
    loadRules();
  }, []);

  const handleSave = async () => {
    await studentService.updateRubricRule(edit.category, val);
    await loadRules();
    showToast("Rule updated successfully");
    setEdit(null);
  };

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 6 }}>
        Credit Rubric
      </div>
      <div style={{ fontSize: 13, color: C.textSub, marginBottom: 20 }}>
        Configure the min/max limits and credit conversion rules across categories.
      </div>
      <Card>
        <Table
          cols={["Category", "Conversion Rate", "Min Required", "Max Allowed", "Actions"]}
          rows={rules.map((r) => ({
            cat: r.category,
            rate: r.rate,
            min: `${r.min} cr`,
            max: `${r.max} cr`,
            act: (
              <button
                onClick={() => {
                  setEdit(r);
                  setVal({ min: r.min, max: r.max, rate: r.rate });
                }}
                style={{
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: `1px solid ${C.border}`,
                  background: "#fff",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
            ),
          }))}
        />
      </Card>

      {edit && (
        <Modal title={`Edit Rubric: ${edit.category}`} onClose={() => setEdit(null)}>
          {["min", "max", "rate"].map((k) => (
            <div key={k} style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: C.textSub, display: "block", marginBottom: 5 }}>
                {k === "min" ? "MIN REQUIRED CREDITS" : k === "max" ? "MAX ALLOWED CREDITS" : "CONVERSION RATE (CREDITS/UNIT)"}
              </label>
              <input
                value={val[k]}
                onChange={(e) => setVal((p) => ({ ...p, [k]: e.target.value }))}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: 8,
                  border: `1px solid ${C.border}`,
                  fontSize: 13,
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>
          ))}
          <button
            onClick={handleSave}
            style={{
              width: "100%",
              padding: 11,
              borderRadius: 10,
              border: "none",
              background: C.primary,
              color: "#fff",
              fontWeight: 700,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Save Changes
          </button>
        </Modal>
      )}
    </div>
  );
};

export default CreditRubric;
