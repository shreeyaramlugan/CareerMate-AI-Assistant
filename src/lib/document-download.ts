export async function downloadPDF(text: string, filename: string) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  pdf.setFont("helvetica", "normal"); pdf.setFontSize(11);
  let y = 22;
  for (const raw of text.split("\n")) {
    const heading = /^#{1,3}\s/.test(raw);
    const line = raw.replace(/^#{1,6}\s*/, "").replace(/\*\*/g, "").replace(/^[-*]\s/, "• ");
    pdf.setFont("helvetica", heading ? "bold" : "normal");
    pdf.setFontSize(heading ? 14 : 11);
    const lines: string[] = pdf.splitTextToSize(line || " ", 170);
    for (const part of lines) { if (y > 274) { pdf.addPage(); y = 22; } pdf.text(part, 20, y); y += heading ? 7 : 5.5; }
    y += heading ? 2 : 1;
  }
  pdf.save(filename);
}
