import { useState } from "react";
import {
  MdCloudUpload,
  MdCheckCircle,
  MdImage,
  MdZoomIn,
  MdInvertColors,
  MdGridOn,
  MdOutlineBiotech,
  MdRefresh,
} from "react-icons/md";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_SCANS = [
  {
    name: "CXR-2026-Pneumonia-Consolidation.png",
    type: "Chest Radiograph (PA View)",
    finding: "Patchy consolidation in right lower lobe consistent with acute pneumonia. No pneumothorax.",
    confidence: "94.6%",
    tag: "Pneumonia Infiltrate",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "CXR-2026-Cardiomegaly-View.png",
    type: "Chest Radiograph (AP View)",
    finding: "Enlarged cardiac silhouette with cardiothoracic ratio > 0.55. Prominent pulmonary vasculature.",
    confidence: "91.8%",
    tag: "Cardiomegaly / CAD",
    url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "CXR-2026-Normal-Control.png",
    type: "Chest Radiograph (PA View)",
    finding: "Clear lung parenchyma bilaterally. Normal cardiac silhouette. Costophrenic angles sharp.",
    confidence: "98.2%",
    tag: "Normal CXR",
    url: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=600&q=80",
  },
];

export default function UploadMedicalImage() {
  const [dragging, setDragging] = useState(false);
  const [uploaded, setUploaded] = useState(null);
  const [activeModality, setActiveModality] = useState("CXR");
  const [showAiOverlay, setShowAiOverlay] = useState(true);
  const [inverted, setInverted] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleFile = (file) => {
    if (file && file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setUploaded({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + " KB",
        url,
        type: `${activeModality} Radiograph`,
        finding: "AI Analysis: Region of Interest (ROI) segmented. Attending radiologist correlation required.",
        confidence: "93.4%",
        tag: "Uploaded Study",
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleChange = (e) => handleFile(e.target.files[0]);

  const loadSample = (sample) => {
    setUploaded({
      name: sample.name,
      size: "248.5 KB",
      url: sample.url,
      type: sample.type,
      finding: sample.finding,
      confidence: sample.confidence,
      tag: sample.tag,
    });
  };

  const cycleZoom = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.4 : prev === 1.4 ? 1.8 : 1));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="card"
      style={{
        padding: "var(--space-8)",
        border: "1px solid var(--border-default)",
        boxShadow: "var(--shadow-md)",
        position: "relative",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between"
        style={{ marginBottom: "var(--space-5)", flexWrap: "wrap", gap: 12 }}
      >
        <div className="flex items-center gap-3">
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "var(--radius-md)",
              background: "rgba(99,102,241,0.12)",
              border: "1px solid rgba(99,102,241,0.25)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(99,102,241,0.15)",
            }}
          >
            <MdImage size={24} color="var(--brand-secondary)" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>
                PACS Diagnostic Radiology Station
              </h3>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "2px 7px",
                  borderRadius: "var(--radius-full)",
                  background: "rgba(16,185,129,0.12)",
                  color: "var(--success)",
                  border: "1px solid rgba(16,185,129,0.25)",
                }}
              >
                DICOM 3.0
              </span>
            </div>
            <p style={{ fontSize: 12, color: "var(--text-tertiary)", marginTop: 2 }}>
              High-resolution computer vision lesion segmentation
            </p>
          </div>
        </div>

        {/* Modality Selector */}
        <div
          style={{
            display: "flex",
            background: "rgba(255,255,255,0.03)",
            borderRadius: "var(--radius-sm)",
            padding: 3,
            border: "1px solid var(--border-subtle)",
          }}
        >
          {["CXR", "CT Lung", "MRI Brain", "Ultrasound"].map((mod) => (
            <button
              key={mod}
              onClick={() => setActiveModality(mod)}
              style={{
                padding: "4px 10px",
                fontSize: 11,
                fontWeight: 600,
                borderRadius: "var(--radius-xs)",
                background: activeModality === mod ? "var(--brand-secondary)" : "transparent",
                color: activeModality === mod ? "#fff" : "var(--text-tertiary)",
                transition: "all var(--transition-fast)",
              }}
            >
              {mod}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {uploaded ? (
          <motion.div
            key="uploaded"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
          >
            {/* PACS Radiology Viewer Canvas */}
            <div
              style={{
                position: "relative",
                height: 250,
                borderRadius: "var(--radius-md)",
                overflow: "hidden",
                background: "#000",
                border: "1px solid var(--border-default)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src={uploaded.url}
                alt="Medical Scan"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: inverted ? "invert(1) contrast(1.3)" : "contrast(1.15)",
                  transform: `scale(${zoomLevel})`,
                  transition: "transform 0.25s ease, filter 0.2s ease",
                }}
              />

              {/* AI Detection ROI Bounding Box Overlay */}
              {showAiOverlay && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    position: "absolute",
                    top: "35%",
                    right: "22%",
                    width: 110,
                    height: 90,
                    border: "2px dashed var(--brand-primary)",
                    borderRadius: 6,
                    background: "rgba(14,165,233,0.15)",
                    boxShadow: "0 0 16px rgba(14,165,233,0.4)",
                    pointerEvents: "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      background: "var(--brand-primary)",
                      color: "#fff",
                      padding: "1px 5px",
                      borderRadius: 3,
                      alignSelf: "flex-start",
                    }}
                  >
                    ROI: {uploaded.confidence}
                  </span>
                  <span
                    style={{
                      fontSize: 8,
                      fontWeight: 700,
                      color: "var(--brand-primary-light)",
                      textAlign: "right",
                    }}
                  >
                    RLL Infiltrate
                  </span>
                </motion.div>
              )}

              {/* Top PACS Overlay Metadata */}
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  left: 10,
                  fontSize: 10,
                  fontFamily: "monospace",
                  color: "rgba(255,255,255,0.75)",
                  background: "rgba(0,0,0,0.5)",
                  padding: "2px 6px",
                  borderRadius: 4,
                }}
              >
                MOD: {activeModality} · W/L: 1200/ -600 · ZOOM: {zoomLevel}x
              </div>

              {/* Viewer Control Overlay Bar */}
              <div
                style={{
                  position: "absolute",
                  bottom: 8,
                  right: 10,
                  display: "flex",
                  gap: 6,
                  background: "rgba(6,12,24,0.75)",
                  padding: 4,
                  borderRadius: "var(--radius-sm)",
                  backdropFilter: "blur(6px)",
                }}
              >
                <button
                  type="button"
                  onClick={cycleZoom}
                  title="Cycle Zoom (1x, 1.4x, 1.8x)"
                  style={{
                    padding: "4px 8px",
                    borderRadius: "var(--radius-xs)",
                    background: zoomLevel > 1 ? "var(--brand-primary)" : "rgba(255,255,255,0.08)",
                    color: "#fff",
                    fontSize: 11,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  <MdZoomIn size={14} /> {zoomLevel}x
                </button>
                <button
                  type="button"
                  onClick={() => setInverted((prev) => !prev)}
                  title="Invert Greyscale"
                  style={{
                    padding: "4px 8px",
                    borderRadius: "var(--radius-xs)",
                    background: inverted ? "var(--brand-secondary)" : "rgba(255,255,255,0.08)",
                    color: "#fff",
                    fontSize: 11,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  <MdInvertColors size={14} /> Invert
                </button>
                <button
                  type="button"
                  onClick={() => setShowAiOverlay((prev) => !prev)}
                  title="Toggle AI Region of Interest (ROI) Heatmap"
                  style={{
                    padding: "4px 8px",
                    borderRadius: "var(--radius-xs)",
                    background: showAiOverlay ? "var(--success)" : "rgba(255,255,255,0.08)",
                    color: "#fff",
                    fontSize: 11,
                    display: "flex",
                    alignItems: "center",
                    gap: 3,
                  }}
                >
                  <MdGridOn size={14} /> AI Heatmap
                </button>
              </div>
            </div>

            {/* Scan Metadata & AI Diagnostic Finding */}
            <div
              style={{
                padding: "12px 14px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
                <div className="flex items-center gap-2">
                  <MdCheckCircle size={16} color="var(--success)" />
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--text-primary)" }}>
                    {uploaded.name}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--brand-primary)",
                    background: "rgba(14,165,233,0.1)",
                    padding: "2px 7px",
                    borderRadius: "var(--radius-full)",
                  }}
                >
                  {uploaded.tag}
                </span>
              </div>
              <div className="flex items-start gap-2" style={{ marginTop: 6 }}>
                <MdOutlineBiotech size={16} color="var(--brand-secondary)" style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  <strong style={{ color: "var(--text-primary)" }}>Radiology AI Impression:</strong>{" "}
                  {uploaded.finding}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>
                Study Size: {uploaded.size} · DICOM Grayscale 16-bit
              </span>
              <button
                onClick={() => setUploaded(null)}
                className="btn btn-ghost btn-sm flex items-center gap-1"
                style={{ fontSize: 12, color: "var(--danger)" }}
              >
                <MdRefresh size={14} /> Clear Scan
              </button>
            </div>
          </motion.div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
            {/* Dropzone */}
            <motion.label
              key="dropzone"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "var(--space-3)",
                border: `2px dashed ${dragging ? "var(--brand-primary)" : "var(--border-default)"}`,
                borderRadius: "var(--radius-lg)",
                minHeight: 180,
                cursor: "pointer",
                background: dragging ? "rgba(14,165,233,0.06)" : "rgba(255,255,255,0.015)",
                transition: "all var(--transition-base)",
                textAlign: "center",
                padding: "var(--space-6)",
              }}
            >
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: "var(--radius-xl)",
                  background: dragging ? "rgba(14,165,233,0.15)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${dragging ? "rgba(14,165,233,0.3)" : "var(--border-subtle)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <MdCloudUpload size={28} color={dragging ? "var(--brand-primary)" : "var(--text-tertiary)"} />
              </div>

              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 2 }}>
                  {dragging ? "Release image to begin PACS ingestion" : "Drag & Drop DICOM or Radiological Image"}
                </p>
                <p style={{ fontSize: 12, color: "var(--text-tertiary)" }}>
                  or <span style={{ color: "var(--brand-primary)", fontWeight: 600 }}>browse clinical files</span>
                </p>
              </div>

              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
                {["Chest X-Ray", "CT Pulmonary", "MRI Neuro", "DICOM (.dcm)", "PNG / JPG"].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "2px 8px",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid var(--border-subtle)",
                      borderRadius: "var(--radius-full)",
                      fontSize: 10,
                      fontWeight: 600,
                      color: "var(--text-tertiary)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleChange} />
            </motion.label>

            {/* Instant Hospital Clinical Study Samples */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--text-tertiary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  marginBottom: 8,
                }}
              >
                1-Click Hospital Imaging Samples:
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {SAMPLE_SCANS.map((sample) => (
                  <button
                    key={sample.name}
                    type="button"
                    onClick={() => loadSample(sample)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "var(--radius-sm)",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-subtle)",
                      color: "var(--text-secondary)",
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(99,102,241,0.12)";
                      e.currentTarget.style.borderColor = "var(--brand-secondary)";
                      e.currentTarget.style.color = "var(--text-primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                      e.currentTarget.style.borderColor = "var(--border-subtle)";
                      e.currentTarget.style.color = "var(--text-secondary)";
                    }}
                  >
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "var(--brand-secondary)",
                      }}
                    />
                    {sample.tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
