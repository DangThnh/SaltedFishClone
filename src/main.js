const config = {
    type: Phaser.AUTO,
    width: 540,
    height: 960,
    backgroundColor: '#2c3e50', // Màu tối theo GDD
    parent: 'game-container',
    scene: [BootScene, GameScene],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};
const game = new Phaser.Game(config);