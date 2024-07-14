import { PDFDocument } from "pdf-lib"; // Importiere die PDF-lib Bibliothek, um mit PDF-Dateien zu arbeiten
import puppeteer from "puppeteer"; // Importiere Puppeteer, um Browser-Aktionen zu automatisieren
import path from "path"; // Importiere path, um mit Dateipfaden zu arbeiten
import fs from "fs"; // Importiere fs, um mit dem Dateisystem zu arbeiten

// Definiere die PdfConverter Klasse
class PdfConverter {
  constructor(pdfPath, outputFolder) {
    this.pdfPath = pdfPath; // Pfad zur Eingabe-PDF
    this.outputFolder = outputFolder; // Ausgabeordner für die konvertierten Dateien
  }

  // Methode zum Konvertieren der PDF
  async convert() {
    try {
      // Überprüfe, ob der Ausgabeordner existiert, erstelle ihn andernfalls
      if (!fs.existsSync(this.outputFolder)) {
        fs.mkdirSync(this.outputFolder, { recursive: true });
      }

      // Lese die bestehende PDF-Datei
      const existingPdfBytes = fs.readFileSync(this.pdfPath);
      // Lade die PDF-Daten
      const pdfDoc = await PDFDocument.load(existingPdfBytes);
      // Erhalte die Seitenanzahl der PDF
      const numPages = pdfDoc.getPageCount();

      // Starte einen neuen Puppeteer Browser
      const browser = await puppeteer.launch();
      // Öffne eine neue Seite im Browser
      const page = await browser.newPage();

      // Iteriere durch alle Seiten der PDF
      for (let i = 0; i < numPages; i++) {
        // Kopiere die aktuelle Seite der PDF
        const [copiedPage] = await pdfDoc.copyPages(pdfDoc, [i]);
        // Erstelle eine neue PDF mit der kopierten Seite
        const pdfBytes = await PDFDocument.create().then((pdf) => {
          pdf.addPage(copiedPage);
          return pdf.save();
        });

        // Erstelle einen Puffer aus den PDF-Bytes
        const pdfBuffer = Buffer.from(pdfBytes);

        // Definiere den Pfad für die temporäre PDF-Datei
        const outputPdfPath = path.join(this.outputFolder, `page-${i + 1}.pdf`);
        // Schreibe die temporäre PDF-Datei
        fs.writeFileSync(outputPdfPath, pdfBuffer);

        // Definiere den Pfad für das Ausgabe-Bild
        const outputImagePath = path.join(
          this.outputFolder,
          `page-${i + 1}.png`
        );
        // Navigiere zur temporären PDF-Datei und mache einen Screenshot
        await page.goto(`file://${outputPdfPath}`);
        await page.screenshot({ path: outputImagePath });
        // Lösche die temporäre PDF-Datei
        fs.unlinkSync(outputPdfPath);
      }

      // Schließe den Puppeteer Browser
      await browser.close();
    } catch (error) {
      // Werfe einen Fehler, falls die Konvertierung fehlschlägt
      throw new Error(`Failed to convert PDF: ${error.message}`);
    }
  }
}

export default PdfConverter; // Exportiere die PdfConverter Klasse
