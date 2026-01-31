import { useEffect, useRef } from "react";
import Phaser from "phaser";
import MainScene from "../phaser/scenes1/MainScene";

export default function PhaserGame() {
  const gameRef = useRef(null);

  useEffect(() => {
    if (gameRef.current) return;

    gameRef.current = new Phaser.Game({
      type: Phaser.AUTO,
      parent: "phaser-container",
      width: 1280,
      height: 720,
      backgroundColor: "#05060f",
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [MainScene],
    });

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return <div id="phaser-container" style={{ width: "100%", height: "100vh" }} />;
}
