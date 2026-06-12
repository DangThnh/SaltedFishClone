class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }

    preload() {
        this.load.setPath('assets/images/');
        this.load.image('bg', 'bg.PNG');
        this.load.image('mob_1', 'mob_1.png');
        this.load.image('fireball', 'fireball.png');
        
        // Tải nhanh 12 Tướng
        for (let i = 1; i <= 12; i++) {
            this.load.image(`hero_${i}`, `hero_${i}.png`);
        }
    }
    create() { this.scene.start('GameScene'); }
}