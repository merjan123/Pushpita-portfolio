import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = { name: "A Recruiter", email: "hr@example.com", subject: "Role", message: "Hello" };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("requires full name, email, subject and message", () => {
    for (const key of ["name", "email", "subject", "message"] as const) {
      expect(contactSchema.safeParse({ ...valid, [key]: "  " }).success).toBe(false);
    }
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});
