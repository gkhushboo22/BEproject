import { MOCK } from "../data/mockData";

export const studentService = {
  getStudentProfile: async (roll = "CE21001") => {
    return MOCK.students.find((s) => s.roll === roll) || MOCK.students[0];
  },

  getMyCredits: async () => {
    return [...MOCK.myCredits];
  },

  getAllStudents: async () => {
    return [...MOCK.students];
  },

  getStudentsInGroup: async (groupId = 1) => {
    return MOCK.students.filter((s) => s.group === groupId);
  },

  getSubmissions: async () => {
    return [...MOCK.submissions];
  },

  reviewSubmission: async (id, action, customCredits = null) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        MOCK.submissions = MOCK.submissions.map((s) => {
          if (s.id === id) {
            const finalStatus = action === "approve" ? "approved" : "rejected";
            const finalCredits = customCredits !== null ? parseInt(customCredits) : s.proposedCredits;

            // If approved, add it to student's myCredits
            if (action === "approve") {
              const categoryMap = { Course: "Technical", Internship: "Industry", "External Event": "Technical" };
              MOCK.myCredits.push({
                activity: s.activity,
                type: s.type,
                category: categoryMap[s.type] || "Technical",
                date: s.date,
                credits: finalCredits,
                status: "approved",
              });

              // Add to student's overall credits
              MOCK.students = MOCK.students.map((st) =>
                st.name === s.student ? { ...st, credits: st.credits + finalCredits } : st
              );
            }

            return { ...s, status: finalStatus, proposedCredits: finalCredits };
          }
          return s;
        });
        resolve({ success: true });
      }, 200);
    });
  },
};
export default studentService;
