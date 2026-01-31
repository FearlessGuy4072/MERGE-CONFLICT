export default class GameScene extends Phaser.Scene {

  constructor() {
    super('GameScene');
  }

  preload() {
    // map
    this.load.tilemapTiledJSON('citymap', 'assets/citymap1.tmj');
    this.load.image('groundTiles', 'assets/ground.png');

    // player sprites
    this.load.spritesheet('player-idle', 'assets/player_idle.png', {
      frameWidth: 32,
      frameHeight: 48
    });

    this.load.spritesheet('player-run', 'assets/player_run.png', {
      frameWidth: 32,
      frameHeight: 48
    });
  }

  create() {
    /* ---------- MAP ---------- */
    const map = this.make.tilemap({ key: 'citymap' });
    const tileset = map.addTilesetImage('ground', 'groundTiles');

    this.groundLayer = map.createLayer('ground', tileset, 0, 0);
    this.wallLayer   = map.createLayer('Walls', tileset, 0, 0);
    this.decorLayer  = map.createLayer('Decor', tileset, 0, 0);
    this.entryLayer  = map.createLayer('entry', tileset, 0, 0);

    this.decorLayer.setDepth(20);
    this.entryLayer.setVisible(false);

    /* ---------- WALL COLLISION ---------- */
    this.wallLayer.setCollisionByProperty({ collides: true });

    /* ---------- ANIMATIONS ---------- */
    this.anims.create({
      key: 'player-idle',
      frames: this.anims.generateFrameNumbers('player-idle', {
        start: 0,
        end: this.textures.get('player-idle').frameTotal - 1
      }),
      frameRate: 6,
      repeat: -1
    });

    this.anims.create({
      key: 'player-run',
      frames: this.anims.generateFrameNumbers('player-run', {
        start: 0,
        end: this.textures.get('player-run').frameTotal - 1
      }),
      frameRate: 12,
      repeat: -1
    });

    /* ---------- PLAYER ---------- */
    this.player = this.physics.add.sprite(
      map.widthInPixels / 2,
      map.heightInPixels / 2,
      'player-idle'
    );
    
    this.player.setDepth(10);
    this.player.play('player-idle');

    /* ---------- PLAYER ↔ WALL COLLIDER ---------- */
    this.physics.add.collider(this.player, this.wallLayer);

    /* ---------- CAMERA ---------- */
    this.cameras.main.setBounds(
      0,
      0,
      map.widthInPixels,
      map.heightInPixels
    );

    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setZoom(1.5);

    /* ---------- INPUT ---------- */
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('W,A,S,D');

    /* ---------- ENTRY STATE ---------- */
    this.isTransitioning = false;

    console.log('✅ GameScene ready');
  }

  update() {
    const speed = 200;
    let vx = 0;
    let vy = 0;
    let isMoving = false;

    // horizontal
    if (this.cursors.left.isDown || this.keys.A.isDown) {
      vx = -speed;
      isMoving = true;
      this.player.setFlipX(true);
    }
    else if (this.cursors.right.isDown || this.keys.D.isDown) {
      vx = speed;
      isMoving = true;
      this.player.setFlipX(false);
    }

    // vertical
    if (this.cursors.up.isDown || this.keys.W.isDown) {
      vy = -speed;
      isMoving = true;
    }
    else if (this.cursors.down.isDown || this.keys.S.isDown) {
      vy = speed;
      isMoving = true;
    }

    this.player.setVelocity(vx, vy);
    this.player.body.velocity.normalize().scale(speed);

    // animations
    if (isMoving) {
      if (this.player.anims.currentAnim?.key !== 'player-run') {
        this.player.play('player-run', true);
      }
    } else {
      if (this.player.anims.currentAnim?.key !== 'player-idle') {
        this.player.play('player-idle', true);
      }
    }

    /* ---------- ENTRY CHECK ---------- */
    const entryTile = this.entryLayer.getTileAtWorldXY(
      this.player.x,
      this.player.y
    );

    if (entryTile && entryTile.properties.enter) {
      this.enterBuilding(entryTile.properties.target);
    }
  }

  /* ---------- ENTRY HANDLER ---------- */
  enterBuilding(target) {
    if (this.isTransitioning) return;
    this.isTransitioning = true;

    this.cameras.main.fadeOut(300);

    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start('InteriorScene', {
        buildingId: target
      });
    });
  }
}
