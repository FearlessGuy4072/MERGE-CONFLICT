import Phaser from "phaser";
import MainScene from "./scenes1/MainScene";

export const createPhaserGame = (parentId) => {
  return new Phaser.Game({
    type: Phaser.AUTO,
    parent: parentId, // Mount into React div
    width: 1280,
    height: 720,
    backgroundColor: "#05060f",

    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },

    scene: [MainScene],
  });
};
