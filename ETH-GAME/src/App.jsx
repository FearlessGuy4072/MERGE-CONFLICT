import { Routes, Route } from "react-router-dom";
import ShopPage from "./pages/ShopPage";
import GamePage from "./pages/Gamepage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ShopPage />} />
      <Route path="/game" element={<GamePage />} />
    </Routes>
  );
}
