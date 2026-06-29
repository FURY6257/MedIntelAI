import PredictionForm from "../components/prediction/PredictionForm";
import UploadMedicalImage from "../components/prediction/UploadMedicalImage";
import PredictionResult from "../components/prediction/PredictionResult";
import DiseaseProbabilityChart from "../components/prediction/DiseaseProbabilityChart";
import { useState } from "react";


export default function Prediction() {
    const [prediction, setPrediction] = useState(null);
  return (
    <div
      style={{
        padding: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "25px",
      }}
    >
      <h1
        style={{
          color: "white",
          fontSize: "38px",
          marginBottom: "10px",
        }}
      >
        AI Disease Prediction
      </h1>

      {/* Top Section */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: "25px",
        }}
      >
        <PredictionForm onPredict={setPrediction} />
        <PredictionResult prediction={prediction} />
      </div>

      {/* Upload */}
      <UploadMedicalImage />

      {/* Chart */}
      <DiseaseProbabilityChart />
    </div>
  );
}