export const SERVICE_CATEGORIES = [
  "Cleaning",
  "Plumbing",
  "Electrical",
  "AC Maintenance",
  "Moving",
  "Painting",
  "Handyman",
  "Carpentry",
] as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
