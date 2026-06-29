import React from "react";
import { MdCloudUpload } from "react-icons/md";

export default function UploadMedicalImage() {
  return (
    <div
      style={{
        background: "#0F172A",
        borderRadius: "20px",
        padding: "25px",
        boxShadow: "0 10px 30px rgba(0,0,0,.25)",
      }}
    >
      <h2
        style={{
          color: "white",
          marginBottom: "20px",
        }}
      >
        Upload Medical Image
      </h2>

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "2px dashed #3B82F6",
          borderRadius: "18px",
          height: "250px",
          cursor: "pointer",
          color: "#CBD5E1",
        }}
      >
        <MdCloudUpload
          size={70}
          color="#3B82F6"
        />

        <h3>Drag & Drop Image</h3>

        <p>
          X-Ray • MRI • CT Scan • PNG • JPG
        </p>

        <input
          type="file"
          accept="image/*"
          style={{ display: "none" }}
        />
      </label>
    </div>
  );
}