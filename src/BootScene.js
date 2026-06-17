class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }

    preload() {

         let width = this.cameras.main.width;
        let height = this.cameras.main.height;

        // Màu nền lúc loading (Màu tối)
        this.cameras.main.setBackgroundColor('#1a1a1a');

        // 1. Chữ "ĐANG TẢI..." ở giữa màn hình
        let loadingText = this.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'ĐANG TẢI...',
            style: { font: 'bold 20px Arial', fill: '#ffffff' }
        }).setOrigin(0.5, 0.5);

        // 2. Chữ hiển thị phần trăm (Ví dụ: 50%)
        let percentText = this.make.text({
            x: width / 2,
            y: height / 2,
            text: '0%',
            style: { font: 'bold 18px Arial', fill: '#f1c40f' }
        }).setOrigin(0.5, 0.5);

        // 3. Khung viền ngoài của thanh Loading
        let progressBox = this.add.graphics();
        progressBox.lineStyle(4, 0x8b5a2b, 1); // Viền màu vàng đồng
        progressBox.strokeRect(width / 2 - 160, height / 2 - 20, 320, 40);

        // 4. Thanh chạy bên trong
        let progressBar = this.add.graphics();

        // ==========================================
        // CÁC SỰ KIỆN TẢI TÀI NGUYÊN CỦA PHASER
        // ==========================================

        // Lắng nghe sự kiện mỗi khi tải xong 1 file
        this.load.on('progress', function (value) {
            // Cập nhật số %
            percentText.setText(parseInt(value * 100) + '%');
            
            // Vẽ độ dài thanh chạy màu xanh lá theo giá trị value (từ 0.0 đến 1.0)
            progressBar.clear();
            progressBar.fillStyle(0x2ecc71, 1);
            progressBar.fillRect(width / 2 - 156, height / 2 - 16, 312 * value, 32);
        });

        // Lắng nghe sự kiện khi tải xong toàn bộ
        this.load.on('complete', function () {
            // Dọn dẹp sạch sẽ màn hình loading trước khi vào game
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            percentText.destroy();
        });

        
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