import assert from "node:assert/strict";
import { test } from "node:test";
import { batchesFor, enquiryMessage, whatsappUrl } from "../src/logic.js";

test("batchesFor returns only that course", () => {
  const batches = [{ course: "a", name: "1" }, { course: "b", name: "2" }];
  assert.deepEqual(batchesFor(batches, "b").map((b) => b.name), ["2"]);
});

test("enquiry message leaves out an empty question", () => {
  assert.equal(
    enquiryMessage("PadhaiPoint", { student: " Ravi ", course: "JEE", batch: "Target batch", note: " " }),
    "Admission enquiry for PadhaiPoint\nStudent: Ravi\nCourse: JEE\nBatch: Target batch",
  );
  assert.equal(whatsappUrl("9000012345", "a b"), "https://wa.me/919000012345?text=a%20b");
});
