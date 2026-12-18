"use client";

function saveBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadCsv(rows, filename, columns) {
  const records = Array.isArray(rows) ? rows : [];
  const keys = columns || Object.keys(records[0] || {});
  const escape = (value) => {
    const text = String(value ?? "");
    const safeText = /^[\t\r ]*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  };
  const csv = [
    keys.map((key) => escape(key.label || key.key || key)).join(","),
    ...records.map((row) =>
      keys
        .map((column) => {
          const key = column.key || column;
          const value = typeof column.value === "function" ? column.value(row) : row[key];
          return escape(value);
        })
        .join(",")
    ),
  ].join("\r\n");
  saveBlob(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }), filename);
}

function pdfEscape(value) {
  return String(value ?? "")
    .replace(/₹/g, "INR ")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

export function downloadReceiptPdf(title, details, filename) {
  const lines = [
    "finUnique",
    title,
    "",
    ...details.map(([label, value]) => `${label}: ${value ?? "—"}`),
    "",
    "Keep this receipt for your records.",
  ];
  const pages = [];
  for (let index = 0; index < lines.length; index += 28) pages.push(lines.slice(index, index + 28));
  const objects = ["<< /Type /Catalog /Pages 2 0 R >>", ""];
  const pageIds = pages.map((_, index) => 4 + index * 2);
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pages.length} >>`;
  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  pages.forEach((pageLines, index) => {
    const pageId = 4 + index * 2;
    const contentId = pageId + 1;
    const commands = ["BT", "/F1 12 Tf", "50 790 Td"];
    pageLines.forEach((line, lineIndex) => {
      if (lineIndex) commands.push("0 -24 Td");
      if (index === 0 && lineIndex === 0) commands.push("/F1 16 Tf");
      else if (index === 0 && lineIndex === 1) commands.push("/F1 12 Tf");
      commands.push(`(${pdfEscape(line)}) Tj`);
    });
    commands.push("ET");
    const stream = commands.join("\n");
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentId} 0 R >>`);
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
  });
  let document = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(document.length);
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = document.length;
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) {
    document += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  saveBlob(new Blob([document], { type: "application/pdf" }), filename);
}
