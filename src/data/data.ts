// -----------------------------
// Dummy Data for AI Agents
// -----------------------------
export const aiAgents = [
  { agent: "English Bot v2", calls: 120, avgResponse: 2.3, completion: 92, satisfaction: 4.7, errors: 5 },
  { agent: "Hindi Bot v1", calls: 95, avgResponse: 2.8, completion: 88, satisfaction: 4.4, errors: 8 },
  { agent: "WhatsApp Bot", calls: 110, avgResponse: 2.1, completion: 90, satisfaction: 4.6, errors: 6 },
  { agent: "Phone Bot", calls: 80, avgResponse: 3.0, completion: 85, satisfaction: 4.2, errors: 10 },
];

export const callTrends = [
  { day: "Mon", calls: 50 },
  { day: "Tue", calls: 65 },
  { day: "Wed", calls: 58 },
  { day: "Thu", calls: 70 },
  { day: "Fri", calls: 62 },
  { day: "Sat", calls: 45 },
  { day: "Sun", calls: 30 },
];


// -----------------------------
// Dummy Data
// -----------------------------
export const callDetails = [
  {
    id: "C-90241",
    user: "Usha K",
    timestamp: "2025-09-07 10:42",
    duration: "03:12",
    channel: "WhatsApp",
    status: "Completed",
    sentiment: "Positive",
    language: "English",
    transcript: "Hello, I need help with accessibility features."
  },
  {
    id: "C-90240",
    user: "Ravi P",
    timestamp: "2025-09-07 10:35",
    duration: "01:47",
    channel: "Phone",
    status: "Dropped",
    sentiment: "Neutral",
    language: "Hindi",
    transcript: "The call dropped before I could explain the issue."
  },
  {
    id: "C-90239",
    user: "Asha S",
    timestamp: "2025-09-07 10:31",
    duration: "05:09",
    channel: "Web",
    status: "Completed",
    sentiment: "Positive",
    language: "Kannada",
    transcript: "I successfully used the voice navigation to access the service."
  },
  {
    id: "C-90238",
    user: "Imran K",
    timestamp: "2025-09-07 10:20",
    duration: "00:56",
    channel: "Phone",
    status: "Missed",
    sentiment: "Negative",
    language: "English",
    transcript: "No one answered the call."
  },
  {
    id: "C-90237",
    user: "Priya V",
    timestamp: "2025-09-07 10:14",
    duration: "02:33",
    channel: "Web",
    status: "Completed",
    sentiment: "Neutral",
    language: "English",
    transcript: "The voice bot answered my query."
  },
];


// -----------------------------
// Dummy Data
// -----------------------------
export const feedbackList = [
  {
    id: "F-001",
    user: "Ananya M",
    callId: "C-90241",
    timestamp: "2025-09-07 11:12",
    rating: 5,
    feedback: "Very smooth call experience and clear answers.",
  },
  {
    id: "F-002",
    user: "Rahul K",
    callId: "C-90239",
    timestamp: "2025-09-07 10:44",
    rating: 3,
    feedback: "The response was okay, but could be faster.",
  },
  {
    id: "F-003",
    user: "Fatima S",
    callId: "C-90238",
    timestamp: "2025-09-07 10:25",
    rating: 2,
    feedback: "My call was missed and I got no follow-up.",
  },
];


// -----------------------------
// Dummy Live Calls
// -----------------------------
export const liveCalls = [
  { id: "LC-101", agent: "English Bot v2", channel: "Phone", status: "Ongoing", user: "Rahul S", duration: "01:23" },
  { id: "LC-102", agent: "WhatsApp Bot", channel: "WhatsApp", status: "Ongoing", user: "Anjali P", duration: "02:11" },
  { id: "LC-103", agent: "Hindi Bot v1", channel: "Web", status: "Connecting", user: "Mohammed K", duration: "--" },
];


// -----------------------------
// Dummy Data
// -----------------------------
export const kpis = {
  totalCalls: 1240,
  avgDurationSec: 198, // 3m 18s
  completionRate: 0.82,
  activeChannels: 3,
};

export const callsByDay = [
  { day: "Mon", calls: 150 },
  { day: "Tue", calls: 220 },
  { day: "Wed", calls: 180 },
  { day: "Thu", calls: 260 },
  { day: "Fri", calls: 300 },
  { day: "Sat", calls: 90 },
  { day: "Sun", calls: 40 },
];

export const channels = [
  { name: "Web", value: 520 },
  { name: "WhatsApp", value: 420 },
  { name: "Phone", value: 300 },
];

export const sentiments = [
  { label: "Positive", value: 640 },
  { label: "Neutral", value: 420 },
  { label: "Negative", value: 180 },
];

export const recentCalls = [
  {
    id: "C-90241",
    user: "Usha K",
    timestamp: "2025-09-07 10:42",
    duration: "03:12",
    channel: "WhatsApp",
    status: "Completed",
    sentiment: "Positive",
    language: "English",
  },
  {
    id: "C-90240",
    user: "Ravi P",
    timestamp: "2025-09-07 10:35",
    duration: "01:47",
    channel: "Phone",
    status: "Dropped",
    sentiment: "Neutral",
    language: "Hindi",
  },
  {
    id: "C-90239",
    user: "Asha S",
    timestamp: "2025-09-07 10:31",
    duration: "05:09",
    channel: "Web",
    status: "Completed",
    sentiment: "Positive",
    language: "Kannada",
  },
  {
    id: "C-90238",
    user: "Imran K",
    timestamp: "2025-09-07 10:20",
    duration: "00:56",
    channel: "Phone",
    status: "Missed",
    sentiment: "Negative",
    language: "English",
  },
  {
    id: "C-90237",
    user: "Priya V",
    timestamp: "2025-09-07 10:14",
    duration: "02:33",
    channel: "Web",
    status: "Completed",
    sentiment: "Neutral",
    language: "English",
  },
];