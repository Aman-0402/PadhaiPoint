import assert from "node:assert/strict";
import { test } from "node:test";
import { batchesFor, enquiryMessage, whatsappUrl, daysOf, score, scoreMessage } from "../src/logic.js";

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

test("batch days", () => {
  assert.deepEqual(daysOf("Mon, Wed, Fri"), ["Mon", "Wed", "Fri"]);
  assert.deepEqual(daysOf("Mon to Sat"), ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);
  assert.deepEqual(daysOf("Sat, Sun"), ["Sat", "Sun"]);
});

test("practice test marking and message", () => {
  const qs = [{ answer: 1 }, { answer: 0 }, { answer: 2 }];
  assert.equal(score(qs, [1, 0, 1]), 2);
  assert.equal(score(qs, []), 0);
  assert.match(scoreMessage("PadhaiPoint", { student: " Anu ", subject: "Maths", marks: 4, total: 5 }), /Student: Anu\nSubject: Maths\nScore: 4 out of 5/);
});
