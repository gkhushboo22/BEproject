import { MOCK } from "../data/mockData";

export const eventService = {
  getEvents: async () => {
    return [...MOCK.events];
  },

  registerForEvent: async (eventId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        MOCK.events = MOCK.events.map((e) =>
          e.id === eventId ? { ...e, registered: true } : e
        );
        resolve({ success: true });
      }, 200);
    });
  },

  createEvent: async (eventData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newEvent = {
          id: MOCK.pendingEvents.length + 1,
          name: eventData.name,
          org: eventData.venue || "College Venue", // Venue mapped to org/details
          date: eventData.date,
          category: eventData.category,
          credits: parseInt(eventData.credits) || 0,
          participants: parseInt(eventData.maxP) || 0,
          dept: eventData.eligibility === "dept" ? "Computer Engineering" : eventData.eligibility === "year" ? "Third Year only" : "All Departments",
        };
        MOCK.pendingEvents.push(newEvent);
        resolve(newEvent);
      }, 300);
    });
  },

  getPendingEvents: async () => {
    return [...MOCK.pendingEvents];
  },

  approveEvent: async (eventId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const eventIndex = MOCK.pendingEvents.findIndex((e) => e.id === eventId);
        if (eventIndex > -1) {
          const approvedEvent = {
            ...MOCK.pendingEvents[eventIndex],
            id: MOCK.events.length + 1,
            status: "approved",
            registered: false,
          };
          MOCK.events.push(approvedEvent);
          MOCK.pendingEvents = MOCK.pendingEvents.filter((e) => e.id !== eventId);
        }
        resolve({ success: true });
      }, 200);
    });
  },

  rejectEvent: async (eventId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        MOCK.pendingEvents = MOCK.pendingEvents.filter((e) => e.id !== eventId);
        resolve({ success: true });
      }, 200);
    });
  },
};
export default eventService;
