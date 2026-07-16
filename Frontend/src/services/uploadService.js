import { MOCK } from "../data/mockData";

export const uploadService = {
  submitCertificate: async (studentName, type, form) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let proposedCredits = 2;
        let aiType = type;

        if (type === "Course" && form.duration) {
          const dur = parseInt(form.duration) || 0;
          proposedCredits = dur <= 2 ? 1 : dur <= 8 ? 2 : 3;
        } else if (type === "External Event") {
          proposedCredits = form.level === "International" ? 5 : form.level === "National" ? 5 : form.level === "State" ? 4 : 2;
        } else if (type === "Internship") {
          proposedCredits = 4; // Mock default
        }

        const newSubmission = {
          id: MOCK.submissions.length + 1,
          student: studentName || "Aditya Sharma",
          activity: form.name || form.org || "External Activity",
          type: type,
          aiType: aiType,
          duration: form.duration ? `${form.duration} weeks` : undefined,
          platform: form.platform || undefined,
          org: form.org || undefined,
          confidence: Math.floor(Math.random() * (95 - 65 + 1)) + 65, // Random confidence between 65% and 95%
          proposedCredits: proposedCredits,
          status: "mentor_review",
          date: new Date().toISOString().split("T")[0],
        };

        MOCK.submissions.push(newSubmission);
        resolve(newSubmission);
      }, 300);
    });
  },
};
export default uploadService;
