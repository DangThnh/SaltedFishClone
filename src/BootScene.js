class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }

    preload() {
        this.load.setPath('assets/images/');
        this.load.image('bg', 'bg.PNG');
        this.load.image('mob_1', 'mob_1.png');
        this.load.image('mob_2', 'mob_2.png'); // Quái 2
        this.load.image('mob_3', 'mob_3.png'); // Quái 3
        this.load.image('fireball', 'fireball.png');

        this.load.image('chest_bronze', 'chest_bronze.png');
        this.load.image('chest_silver', 'chest_silver.png');
        this.load.image('chest_gold', 'chest_gold.png');
        this.load.image('chest_platinum', 'chest_platinum.png');
        
        // Tải nhanh 12 Tướng
        for (let i = 1; i <= 12; i++) {
            this.load.image(`hero_${i}`, `hero_${i}.png`);
        }
    }
    create() { this.scene.start('GameScene'); }
}