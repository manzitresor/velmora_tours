import { describe, expect, it } from "vitest";
import { inquirySchema } from "./schema";

const valid = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  message: "We would love a gorilla trek in June.",
};

describe("inquirySchema", () => {
  it("accepts a valid inquiry", () => {
    expect(inquirySchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a bad email and a short message", () => {
    expect(inquirySchema.safeParse({ ...valid, email: "nope" }).success).toBe(false);
    expect(inquirySchema.safeParse({ ...valid, message: "hi" }).success).toBe(false);
  });
});
