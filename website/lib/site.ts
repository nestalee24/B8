// Public site configuration. Everything here ships to the browser: no secrets.
export const site = {
  name: "B8",
  fullName: "B8 — Building Infinity",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  bookingUrl: process.env.NEXT_PUBLIC_GHL_BOOKING_URL || "",
  receptionistBookingUrl:
    process.env.NEXT_PUBLIC_GHL_RECEPTIONIST_BOOKING_URL || process.env.NEXT_PUBLIC_GHL_BOOKING_URL || "",
  // US #2: the AI Receptionist demo line, e.g. "+1 (512) 555-0134". Empty until bought.
  demoLine: process.env.NEXT_PUBLIC_DEMO_LINE || "",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@example.com",
  founding: { placesTotal: 2, auditPrice: 500, sprintPrice: 2500 },
};

export const prices = {
  audit: 1000,
  sprint: 4000,
  run: 2000,
  receptionistSetup: 750,
  receptionistMonthly: 397,
};

export function telHref(display: string) {
  return "tel:" + display.replace(/[^\d+]/g, "");
}
