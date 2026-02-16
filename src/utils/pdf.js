const encoder = new TextEncoder();

function byteLength(str) {
  return encoder.encode(str).length;
}

function escapePdfString(value) {
  return String(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

/**
 * Creates a simple, valid single-page PDF (Helvetica) with a title + lines.
 * Returns PDF bytes suitable for `new Blob([bytes], { type: "application/pdf" })`.
 */
export function createSimplePdfBytes({ title, lines }) {
  const safeTitle = escapePdfString(title ?? "Document");
  const safeLines = (lines ?? []).map(escapePdfString);

  const streamLines = [
    "BT",
    "/F1 18 Tf",
    "50 760 Td",
    `(${safeTitle}) Tj`,
    "/F1 12 Tf",
    "0 -26 Td",
    ...safeLines.flatMap((line) => [`(${line}) Tj`, "0 -16 Td"]),
    "ET",
  ];

  const streamContent = `${streamLines.join("\n")}\n`;
  const streamLength = byteLength(streamContent);

  const objects = {
    1: `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
    2: `2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n`,
    3: `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`,
    4: `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`,
    5: `5 0 obj\n<< /Length ${streamLength} >>\nstream\n${streamContent}endstream\nendobj\n`,
  };

  const header = `%PDF-1.4\n`;

  const offsets = {};
  let cursor = byteLength(header);
  const bodyParts = [header];

  for (const objNum of [1, 2, 3, 4, 5]) {
    offsets[objNum] = cursor;
    const part = objects[objNum];
    bodyParts.push(part);
    cursor += byteLength(part);
  }

  const xrefOffset = cursor;

  const xrefLines = ["xref", "0 6", "0000000000 65535 f "];
  for (const objNum of [1, 2, 3, 4, 5]) {
    xrefLines.push(`${String(offsets[objNum]).padStart(10, "0")} 00000 n `);
  }
  const xref = `${xrefLines.join("\n")}\n`;

  const trailer =
    `trailer\n` +
    `<< /Size 6 /Root 1 0 R >>\n` +
    `startxref\n` +
    `${xrefOffset}\n` +
    `%%EOF\n`;

  const pdf = bodyParts.join("") + xref + trailer;
  return encoder.encode(pdf);
}

