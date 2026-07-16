import { MOCK } from "../data/mockData";

export const analyticsService = {
  getDepartmentStats: async () => {
    return {
      totalStudents: 118,
      avgCredits: 61,
      atRiskStudents: 26,
      pendingApprovals: MOCK.pendingEvents.length,
    };
  },

  getDivisionStats: async () => {
    return [
      { div: "Division A", avg: 68, students: 60, atRisk: 8 },
      { div: "Division B", avg: 54, students: 58, atRisk: 18 },
    ];
  },

  getCategorySplit: async () => {
    return [
      { label: "Technical", value: 42, color: "#4F46E5" },
      { label: "Social", value: 22, color: "#10B981" },
      { label: "Industry", value: 20, color: "#F59E0B" },
      { label: "Cultural", value: 16, color: "#7C3AED" },
    ];
  },

  getDepartmentComparison: async () => {
    return [
      { dept: "Computer Engineering", avg: 72, students: 480 },
      { dept: "Mechanical", avg: 58, students: 390 },
      { dept: "Electronics", avg: 65, students: 420 },
      { dept: "Civil", avg: 49, students: 350 },
    ];
  },

  getSystemOverview: async () => {
    return {
      totalStudents: "2,340",
      creditsAwarded: "18,240",
      activeEvents: MOCK.events.length + 7, // mock dynamic events + baseline
      pendingVerifications: MOCK.submissions.filter((s) => s.status === "mentor_review").length + 30,
    };
  },
};
export default analyticsService;
