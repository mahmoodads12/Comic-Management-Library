import React from "react";
import PDFViewer from "pdf-viewer-reactjs";

const PdfViewer = ({ fileUrl, onClose, comicId }) => (
  <div style={{ position: "relative", width: "100%", height: "100vh" }}>
    <button
      style={{ position: "absolute", top: 10, right: 10, zIndex: 1000 }}
      onClick={onClose}
    >
      Close
    </button>
    <PDFViewer
      document={{
        url: fileUrl,
      }}
      css="customViewer"
      canvasCss="customCanvas"
    />
  </div>
);

export default PdfViewer;
