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

        this.load.setPath('assets/audio/');
        
        // Nhạc nền (Tùy chọn)
        this.load.audio('bgm_theme', 'bgm_theme.mp3');   
       // this.load.audio('bgm_battle', 'bgm_battle.mp3');
        
        this.load.audio('sfx_fireball', 'fireball.mp3');   // Tiếng bắn cầu lửa (Vút!)
        this.load.audio('sfx_hit_monster', 'monster_hit.mp3'); // Tiếng quái vật rống lên khi bị trúng đòn
        this.load.audio('sfx_atk_normal', 'atk_normal.mp3');   // Tiếng chém thường (Phập!)
        this.load.audio('sfx_atk_crit', 'atk_crit.mp3');       // Tiếng chém bạo kích/nặng (Bùm!)
        this.load.audio('sfx_skill', 'skill_cast.mp3');        // Tiếng vận công/tung chiêu nộ (Swoosh!)
        this.load.audio('sfx_monster_die', 'monster_die.mp3');
        this.load.audio('sfx_hero_die', 'hero_die.mp3');
        this.load.audio('sfx_gameover_afk', 'gameover_afk.mp3');

    }
    create() { this.scene.start('GameScene'); }
}