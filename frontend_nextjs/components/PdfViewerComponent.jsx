import React, { useEffect } from "react";
import PSPDFKit from "pspdfkit";

const PdfViewerComponent = ({ pdfUrl, onClose }) => {
  useEffect(() => {
    (async function () {
      const container = await PSPDFKit.load({
        container: "#pspdfkit",
        document: pdfUrl, // Beispiel: 'https://example.com/path-to-your-pdf.pdf'
        baseUrl: `${window.location.protocol}//${window.location.host}/`,
      });

      return () => PSPDFKit.unload(container);
    })();
  }, [pdfUrl]);

  return (
    <div style={{ width: "100%", height: "100vh", overflow: "auto" }}>
      <button onClick={onCore}>Schließen</button>
      <div id="pspdfkit" style={{ height: "100vh" }} />
    </div>
  );
};

export default PdfViewerComponent;
