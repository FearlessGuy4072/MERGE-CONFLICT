import GameScene from './GameScene.js';
import InteriorScene from './InteriorScene.js';

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#0b0f1a',

  physics: {
    default: 'arcade',
    arcade: {
      debug: false
    }
  },

  scene: [GameScene, InteriorScene],
};

new Phaser.Game(config);
