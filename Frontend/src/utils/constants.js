export const roleConfig = {
  student: { label: "Student", icon: "🎓", color: "#4F46E5", bg: "#EEF2FF" },
  mentor: { label: "Faculty Mentor", icon: "👨‍🏫", color: "#7C3AED", bg: "#F5F3FF" },
  hod: { label: "HOD", icon: "🏛️", color: "#0EA5E9", bg: "#F0F9FF" },
  committee: { label: "Committee", icon: "📋", color: "#10B981", bg: "#ECFDF5" },
  admin: { label: "Admin", icon: "⚙️", color: "#F59E0B", bg: "#FFFBEB" },
};

export const navItems = {
  student: [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "events", icon: "📅", label: "Events" },
    { id: "upload", icon: "upload", label: "Upload Certificate" }, // we will adapt to routes
    { id: "credits", icon: "🏅", label: "My Credits" },
  ],
  mentor: [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "group", icon: "👥", label: "My Group" },
    { id: "review", icon: "📋", label: "Review Queue" },
    { id: "analytics", icon: "📊", label: "Analytics" },
  ],
  hod: [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "approval", icon: "✓", label: "Event Approval" },
    { id: "analytics", icon: "📊", label: "Department Analytics" },
    { id: "escalations", icon: "⚡", label: "Escalations" },
  ],
  committee: [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "create", icon: "＋", label: "Create Event" },
    { id: "events", icon: "📅", label: "My Events" },
  ],
  admin: [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "rubric", icon: "📐", label: "Credit Rubric" },
    { id: "structure", icon: "🏗", label: "Dept Structure" },
    { id: "audit", icon: "🔍", label: "Audit Log" },
  ],
};
