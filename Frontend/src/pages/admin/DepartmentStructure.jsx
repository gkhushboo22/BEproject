import React, { useEffect, useState } from "react";
import { C } from "../../utils/colors";
import { Card } from "../../components/common/Card";
import Table from "../../components/common/Table";
import analyticsService from "../../services/analyticsService";

export const DepartmentStructure = () => {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    // Reusing the department list data
    analyticsService.getDepartmentComparisons().then((comparisons) => {
      // Map department data to details structure
      const list = comparisons.map(([name, avg, count]) => {
        const hods = {
          "Computer Engineering": "Dr. Rajesh Patil",
          "Mechanical Engineering": "Dr. Sunil More",
          "Civil Engineering": "Dr. Anil Shinde",
          "Electrical Engineering": "Dr. V. K. Desai",
        };
        const codes = {
          "Computer Engineering": "CO",
          "Mechanical Engineering": "ME",
          "Civil Engineering": "CE",
          "Electrical Engineering": "EE",
        };
        return {
          name,
          code: codes[name] || "GEN",
          hod: hods[name] || "TBD",
          divisions: "Div A, Div B",
          count,
        };
      });
      setDepartments(list);
    });
  }, []);

  return (
    <div>
      <div style={{ fontWeight: 700, fontSize: 20, color: C.text, marginBottom: 6 }}>
        Department Structure
      </div>
      <div style={{ fontSize: 13, color: C.textSub, marginBottom: 20 }}>
        Manage academic departments, divisions, and assigned HODs.
      </div>
      <Card>
        <Table
          cols={["Department Name", "Code", "Assigned HOD", "Divisions", "Students Enrolled"]}
          rows={departments.map((d) => ({
            name: <b>{d.name}</b>,
            code: d.code,
            hod: d.hod,
            divs: d.divisions,
            count: d.count,
          }))}
        />
      </Card>
    </div>
  );
};

export default DepartmentStructure;
