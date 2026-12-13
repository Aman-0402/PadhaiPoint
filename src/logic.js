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
