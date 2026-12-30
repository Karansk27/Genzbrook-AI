import assert from "node:assert/strict";
import { test } from "node:test";
import { fieldErrors, formSchemas, todayIso } from "../lib/validation/forms";

const project = {
  name: "Test Person", email: "Test@Example.com", consent: "on", company: "Example Co", industry: "Healthcare",
  service: "AI Agents", message: "We need help answering appointment enquiries.",
};

test("a complete project enquiry is accepted and the email is lowercased", () => {
  const result = formSchemas.project.safeParse(project);
  assert.ok(result.success);
  assert.equal(result.data.email, "test@example.com");
});

test("consent is required", () => {
  const { consent, ...rest } = project;
  void consent;
  const result = formSchemas.project.safeParse(rest);
  assert.ok(!result.success);
  assert.ok(fieldErrors(result.error).consent);
});

test("bad email and short description are reported per field", () => {
  const result = formSchemas.project.safeParse({ ...project, email: "nope", message: "short" });
  assert.ok(!result.success);
  const errors = fieldErrors(result.error);
  assert.ok(errors.email);
  assert.ok(errors.message);
});

test("consultation dates cannot be in the past", () => {
  const base = { name: "Test Person", email: "a@example.com", consent: "on", company: "Example Co", preferredTime: "Morning", topic: "Discuss an automation idea" };
  assert.ok(!formSchemas.consultation.safeParse({ ...base, preferredDate: "2000-01-01" }).success);
  assert.ok(formSchemas.consultation.safeParse({ ...base, preferredDate: todayIso() }).success);
});

test("newsletter needs email and consent", () => {
  assert.ok(!formSchemas.newsletter.safeParse({ email: "a@example.com" }).success);
  assert.ok(formSchemas.newsletter.safeParse({ email: "a@example.com", consent: "on" }).success);
});
