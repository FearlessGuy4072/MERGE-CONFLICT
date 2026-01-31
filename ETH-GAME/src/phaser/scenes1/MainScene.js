import Phaser from "phaser";

export default class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  preload() {
    // You can load your assets here later
    // this.load.image("logo", "/assets/logo.png");
  }

  create() {
    this.add.text(30, 30, "ETH GAME (PHASER)", {
      fontSize: "28px",
      color: "#00ffc8",
      fontStyle: "bold",
    });

    this.add.text(30, 70, "Running inside React ✅", {
      fontSize: "18px",
      color: "#ffffff",
    });
  }

  update() {}
}
