import { test } from "node:test";
import assert from "node:assert/strict";
import { draftStatus } from "../scripts/status.mjs";

test("an action that was only announced is a claim, a delivered one is scored", () => {
  assert.equal(draftStatus({ type: "A", kind: "organize", announced_only: true }), "claim");
  assert.equal(draftStatus({ type: "A", kind: "formal", announced_only: false }), "unverified");
  assert.equal(draftStatus({ type: "A", kind: "resource" }), "unverified");
});

test("announced_only does not touch words or showing up; funeral remarks stay excluded", () => {
  assert.equal(draftStatus({ type: "W", announced_only: true }), "unverified");
  assert.equal(draftStatus({ type: "P", announced_only: true }), "unverified");
  assert.equal(draftStatus({ type: "W", funeral: true }), "excluded");
});
