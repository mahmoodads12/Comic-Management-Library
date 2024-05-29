import React, { useEffect } from "react";
import PSPDFKit from "pspdfkit";

const PdfViewer = ({ fileUrl, onClose, comicId }) => {
  useEffect(() => {
    const loadPdf = async () => {
      try {
        const container = await PSPDFKit.load({
          container: "#pspdfkit-container",
          document: fileUrl,
          baseUrl: `${window.location.protocol}//${window.location.host}/`,
        });

        return () => PSPDFKit.unload(container);
      } catch (error) {
        console.error("Error loading the PDF document:", error);
      }
    };

    loadPdf();

    // Cleanup function
    return () => {
      PSPDFKit && PSPDFKit.unload("#pspdfkit-container");
    };
  }, [fileUrl]);

  return (
    <div style={{ width: "100%", height: "100vh", overflow: "auto" }}>
      <button onClick={onClose}>Schließen</button>
      <div id="pspdfkit-container" style={{ height: "100vh" }} />
    </div>
  );
};

export default PdfViewer;
