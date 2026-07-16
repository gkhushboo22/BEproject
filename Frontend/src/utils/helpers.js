export const pct = (a, b) => Math.round((a / b) * 100);

export const statusColor = (s) => ({
  approved: { bg: "#ECFDF5", text: "#065F46", label: "Approved" },
  pending: { bg: "#FFFBEB", text: "#92400E", label: "Pending" },
  rejected: { bg: "#FFF1F2", text: "#9F1239", label: "Rejected" },
  mentor_review: { bg: "#EEF2FF", text: "#3730A3", label: "Mentor Review" },
  "on track": { bg: "#ECFDF5", text: "#065F46", label: "On Track" },
  "at risk": { bg: "#FFFBEB", text: "#92400E", label: "At Risk" },
  critical: { bg: "#FFF1F2", text: "#9F1239", label: "Critical" },
}[s] || { bg: "#F4F4F5", text: "#52525B", label: s });

export const confColor = (c) => c >= 80 ? "#10B981" : c >= 60 ? "#F59E0B" : "#F43F5E";
