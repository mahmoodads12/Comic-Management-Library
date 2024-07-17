import React from "react";
import { Worker, Viewer, SpecialZoomLevel } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import styles from "../styles/PdfViewer.module.css";
import Link from "next/link"; // Import für den Link

const workerUrl = `https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`;

const PdfViewer = ({ fileUrl, onClose, comicId }) => {
  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  return (
    <div className={styles.pdfViewerContainer}>
      <button className={styles.closeButton} onClick={onClose}>
        Close
      </button>
      <div className={styles.pdfViewer}>
        <Worker workerUrl={workerUrl}>
          <Viewer
            fileUrl={fileUrl}
            plugins={[defaultLayoutPluginInstance]}
            defaultScale={SpecialZoomLevel.PageWidth}
            className="transparent-border"
          />
        </Worker>
      </div>
    </div>
  );
};

export default PdfViewer;
