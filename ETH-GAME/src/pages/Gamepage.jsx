import PhaserGame from "../components/PhaserGame";
import { useNavigate } from "react-router-dom";

export default function GamePage() {
  const navigate = useNavigate();

  return (
    <div style={{ position: "relative" }}>
      <PhaserGame />

      {/* ✅ Back Button */}
      <button
        onClick={() => navigate("/")}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          padding: "12px 18px",
          borderRadius: "14px",
          border: "1px solid rgba(255,0,200,0.5)",
          background: "rgba(0,0,0,0.6)",
          color: "white",
          fontWeight: "800",
          cursor: "pointer",
          boxShadow: "0 0 20px rgba(255,0,200,0.2)",
        }}
      >
        ⬅ SHOP
      </button>
    </div>
  );
}
