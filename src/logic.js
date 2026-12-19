export const batchesFor = (batches, course) => batches.filter((b) => b.course === course);

export const whatsappUrl = (phone, text) =>
  `https://wa.me/${phone ? `91${phone}` : ""}?text=${encodeURIComponent(text)}`;

export function enquiryMessage(centre, { student, course, batch, note }) {
  return [
    `Admission enquiry for ${centre}`,
    `Student: ${student.trim()}`,
    `Course: ${course}`,
    `Batch: ${batch}`,
    note.trim() && `Question: ${note.trim()}`,
  ].filter(Boolean).join("\n");
}

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** "Mon, Wed, Fri" or "Mon to Sat" as a list of days. */
export function daysOf(text) {
  const range = text.match(/^(\w{3}) to (\w{3})$/);
  if (range) return WEEK.slice(WEEK.indexOf(range[1]), WEEK.indexOf(range[2]) + 1);
  return text.split(",").map((d) => d.trim()).filter((d) => WEEK.includes(d));
}

/** How many of the chosen options are right. */
export const score = (questions, chosen) => questions.filter((q, i) => chosen[i] === q.answer).length;

export const scoreMessage = (centre, { student, subject, marks, total }) =>
  [`Practice test result for ${centre}`, `Student: ${student.trim()}`, `Subject: ${subject}`, `Score: ${marks} out of ${total}`, "Please tell me about a demo class."].join("\n");
