const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

async function saveExportedFile(paper, format = 'pdf') {
  const fileName = `paper_${Date.now()}.${format}`;
  const filePath = path.join(__dirname, '../exports', fileName);

  if (format === 'pdf') {
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(filePath));
    doc.fontSize(16).text(paper.title || 'Research Paper', { align: 'center' });
    doc.moveDown();
    for (const section in paper) {
      if (section !== 'title') {
        doc.fontSize(14).text(section, { underline: true });
        doc.fontSize(12).text(paper[section]);
        doc.moveDown();
      }
    }
    doc.end();
  } else {
    // DOCX support can be added here
    fs.writeFileSync(filePath, JSON.stringify(paper, null, 2));
  }
  return filePath;
}

module.exports = { saveExportedFile };
