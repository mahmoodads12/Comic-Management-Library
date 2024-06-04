import { PDFDocument } from "pdf-lib";
import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";

class PdfConverter {
  constructor(pdfPath, outputFolder) {
    this.pdfPath = pdfPath;
    this.outputFolder = outputFolder;
  }

  async convert() {
    try {
      if (!fs.existsSync(this.outputFolder)) {
        fs.mkdirSync(this.outputFolder, { recursive: true });
      }

      const existingPdfBytes = fs.readFileSync(this.pdfPath);
      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      const numPages = pdfDoc.getPageCount();

      const browser = await puppeteer.launch();
      const page = await browser.newPage();

      for (let i = 0; i < numPages; i++) {
        const [copiedPage] = await pdfDoc.copyPages(pdfDoc, [i]);
        const pdfBytes = await PDFDocument.create().then((pdf) => {
          pdf.addPage(copiedPage);
          return pdf.save();
        });

        const pdfBuffer = Buffer.from(pdfBytes);

        const outputPdfPath = path.join(this.outputFolder, `page-${i + 1}.pdf`);
        fs.writeFileSync(outputPdfPath, pdfBuffer);

        const outputImagePath = path.join(
          this.outputFolder,
          `page-${i + 1}.png`
        );
        await page.goto(`file://${outputPdfPath}`);
        await page.screenshot({ path: outputImagePath });
        fs.unlinkSync(outputPdfPath); // Delete the temporary PDF file
      }

      await browser.close();
    } catch (error) {
      throw new Error(`Failed to convert PDF: ${error.message}`);
    }
  }
}

export default PdfConverter;
