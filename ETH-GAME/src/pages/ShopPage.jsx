import RewardHub from "../components/RewardHub";
import { useNavigate } from "react-router-dom";

export default function ShopPage() {
  const navigate = useNavigate();

  return (
    <div style={{ position: "relative" }}>
      <RewardHub />

      {/* ✅ Play Button */}
      <button
        onClick={() => navigate("/game")}
        style={{
          position: "absolute",
          bottom: 30,
          right: 30,
          padding: "14px 22px",
          borderRadius: "16px",
          border: "1px solid rgba(0,255,200,0.5)",
          background: "rgba(0,0,0,0.6)",
          color: "white",
          fontWeight: "800",
          cursor: "pointer",
          boxShadow: "0 0 20px rgba(0,255,200,0.2)",
        }}
      >
        ▶ PLAY GAME
      </button>
    </div>
  );
}

