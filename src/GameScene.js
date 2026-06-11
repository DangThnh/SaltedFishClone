class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        // Vẽ Background
        if (this.textures.exists('bg')) {
            this.add.image(270, 480, 'bg').setDisplaySize(540, 960).setDepth(0);
        } else {
            this.cameras.main.setBackgroundColor('#2c3e50');
        }

        // =======================================================
        // 1. TỪ ĐIỂN BỂ TƯỚNG (THE HERO DATABASE)
        // Lưu trữ chỉ số gốc và mô tả kỹ năng của 12 Tướng MVP
        // =======================================================
        this.HERO_DB = {
            "hero_1":  { id: "hero_1", name: "Lữ Bố", class: "warrior", rarity: "red", baseAtk: 150, baseHp: 1000, desc: "Tâm Ma: Máu dưới 30% tăng bạo kích, hút máu." },
            "hero_2":  { id: "hero_2", name: "Trương Phi", class: "tank", rarity: "epic", baseAtk: 80, baseHp: 1500, desc: "Tăng giáp bản thân, xác suất debuff địch khi bị đánh." },
            "hero_3":  { id: "hero_3", name: "Tư Mã Ý", class: "mage", rarity: "red", baseAtk: 120, baseHp: 800, desc: "Tích lũy sát thương vô hạn sau mỗi lượt." },
            "hero_4":  { id: "hero_4", name: "Chu Du", class: "mage", rarity: "red", baseAtk: 130, baseHp: 750, desc: "Thiêu đốt toàn đội hình địch (DoT)." },
            "hero_5":  { id: "hero_5", name: "Quan Vũ", class: "assassin", rarity: "red", baseAtk: 180, baseHp: 850, desc: "Chém mục tiêu máu thấp nhất. Giết được hồi Nộ." },
            "hero_6":  { id: "hero_6", name: "Tôn Sách", class: "assassin", rarity: "red", baseAtk: 160, baseHp: 900, desc: "Xuyên giáp, chuyên trị Tanker." },
            "hero_7":  { id: "hero_7", name: "Gia Cát Lượng", class: "cc", rarity: "red", baseAtk: 90, baseHp: 800, desc: "Ngẫu nhiên Đóng Băng, Choáng, Câm Lặng toàn địch." },
            "hero_8":  { id: "hero_8", name: "Quách Gia", class: "cc", rarity: "epic", baseAtk: 85, baseHp: 750, desc: "Khi bị đánh/chết có tỷ lệ Đóng Băng toàn địch 2 lượt." },
            "hero_9":  { id: "hero_9", name: "Thái Văn Cơ", class: "cc", rarity: "epic", baseAtk: 70, baseHp: 800, desc: "Đánh thường có 50% đóng băng hàng trước." },
            "hero_10": { id: "hero_10", name: "Hoa Đà", class: "support", rarity: "red", baseAtk: 60, baseHp: 950, desc: "Hồi máu toàn đội theo ATK, buff giáp khi nguy kịch." },
            "hero_11": { id: "hero_11", name: "Chân Cơ", class: "support", rarity: "red", baseAtk: 65, baseHp: 900, desc: "Hồi máu và Giải hiệu ứng khống chế cho chủ lực." },
            "hero_12": { id: "hero_12", name: "Điêu Thuyền", class: "support", rarity: "epic", baseAtk: 50, baseHp: 850, desc: "Đánh thường/Nộ trừ Nộ Khí của địch." }
        };

        // =======================================================
        // 2. TRẠNG THÁI NGƯỜI CHƠI (PLAYER STATE)
        // =======================================================
        this.player = {
            stage: 1,           // Ải hiện tại
            stageProgress: 0,   // Tiến trình ải (0 đến 4 là quái, 5 là Boss)
            gameState: 'advancing', // Trạng thái: 'advancing' (Tự động leo tháp), 'stuck' (Kẹt ải, đánh quái farm vàng)
            gold: 0,
            chestPoints: 0,
            
            // Danh sách ID Tướng đã sở hữu (Bắt đầu với 5 tướng mặc định của cậu)
            ownedHeroes: ["hero_2", "hero_3", "hero_5", "hero_7", "hero_10"],
            
            // Đội hình xuất trận thực tế (Các Object tướng có lưu Level, Nộ, Máu)
            lineup: [
                { id: "hero_2", level: 1, energy: 0, hp: this.HERO_DB["hero_2"].baseHp, maxHp: this.HERO_DB["hero_2"].baseHp }, // Tank - Hàng trước
                { id: "hero_5", level: 1, energy: 0, hp: this.HERO_DB["hero_5"].baseHp, maxHp: this.HERO_DB["hero_5"].baseHp }, // Quan Vũ - Hàng trước
                { id: "hero_3", level: 1, energy: 0, hp: this.HERO_DB["hero_3"].baseHp, maxHp: this.HERO_DB["hero_3"].baseHp }, // Sima Yi - Hàng sau
                { id: "hero_7", level: 1, energy: 0, hp: this.HERO_DB["hero_7"].baseHp, maxHp: this.HERO_DB["hero_7"].baseHp }, // Zhuge Liang - Hàng sau
                { id: "hero_10", level: 1, energy: 0, hp: this.HERO_DB["hero_10"].baseHp, maxHp: this.HERO_DB["hero_10"].baseHp } // Hua Tuo - Hàng sau
            ]
        };

        // =======================================================
        // 3. KHỞI TẠO GIAO DIỆN (UI SKELETON)
        // =======================================================
        this.createUI();
    }

    createUI() {
        // --- NỬA TRÊN: CHIẾN ĐẤU (BATTLE ZONE) ---
        this.stageText = this.add.text(270, 30, `ẢI ${this.player.stage} - Lính (${this.player.stageProgress}/5)`, { 
            font: 'bold 20px Arial', fill: '#fff', stroke: '#000', strokeThickness: 3 
        }).setOrigin(0.5);

        this.stateText = this.add.text(270, 60, this.player.gameState === 'advancing' ? ">> ĐANG LEO ẢI <<" : "|| ĐANG TREO MÁY CÀY VÀNG ||", { 
            font: 'bold 16px Arial', fill: this.player.gameState === 'advancing' ? '#2ecc71' : '#e74c3c' 
        }).setOrigin(0.5);

        // --- KHU VỰC QUÁI VẬT (MONSTER ZONE) ---
        this.spawnMonster();

        // --- KHU VỰC TƯỚNG (HERO ZONE) ---
        this.heroVisuals = []; // Lưu lại Sprite của Tướng để làm hoạt ảnh lao lên chém
        this.renderLineupUI();

        // --- KHU VỰC CHẠM TAY HỖ TRỢ (CLICKER) ---
        // Vùng tương tác trong suốt bao phủ nửa trên
        this.clickArea = this.add.rectangle(270, 250, 540, 300, 0x000000, 0.01).setInteractive({ useHandCursor: true });
        this.clickArea.on('pointerdown', this.onPlayerClick, this);

        // --- NỬA DƯỚI: MENU CHỨC NĂNG ---
        let bottomPanel = this.add.rectangle(270, 800, 540, 320, 0x111111, 0.9).setStrokeStyle(4, 0x34495e);
        this.goldText = this.add.text(40, 660, `Vàng: ${this.player.gold}`, { font: 'bold 18px Arial', fill: '#f1c40f' });
        this.chestText = this.add.text(350, 660, `Rương: 0`, { font: 'bold 18px Arial', fill: '#bdc3c7' });

        this.createMenuButton(135, 750, "ĐỘI HÌNH");
        this.createMenuButton(405, 750, "MỞ RƯƠNG");
        this.createMenuButton(135, 850, "TƯỚNG LĨNH");
        this.createMenuButton(405, 850, "CỬA HÀNG");

        // --- BẬT CÔNG TẮC ĐÁNH TỰ ĐỘNG (1.5 giây / 1 Turn) ---
        this.time.addEvent({
            delay: 1500,
            callback: this.executeAutoBattle,
            callbackScope: this,
            loop: true
        });
    }

    renderLineupUI() {
        const positions = [
            { x: 180, y: 400 }, { x: 360, y: 400 }, // Kéo hàng trước xuống Y=400
            { x: 90,  y: 500 }, { x: 270, y: 500 }, { x: 450, y: 500 } // Hàng sau Y=500
        ];

        this.player.lineup.forEach((hero, index) => {
            let dbInfo = this.HERO_DB[hero.id];
            let sprite;
            
            if (this.textures.exists(hero.id)) {
                sprite = this.add.sprite(positions[index].x, positions[index].y, hero.id).setDisplaySize(80, 80).setDepth(10);
            } else {
                sprite = this.add.rectangle(positions[index].x, positions[index].y, 60, 60, 0x3498db).setDepth(10);
            }

            this.add.text(positions[index].x, positions[index].y + 50, dbInfo.name, { font: '12px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(11);
            
            let energyBg = this.add.rectangle(positions[index].x, positions[index].y + 65, 60, 8, 0x333333).setDepth(11);
            let energyFill = this.add.rectangle(positions[index].x - 30, positions[index].y + 65, (hero.energy/100)*60, 8, 0xf1c40f).setOrigin(0, 0.5).setDepth(12);

            // Lưu lại Sprite và Thanh Nộ để Update lúc đánh
            this.heroVisuals.push({ id: hero.id, sprite: sprite, originalY: positions[index].y, energyFill: energyFill });
        });
    }

    // =======================================================
    // HỆ THỐNG QUÁI VẬT & BOSS (TÁI CHẾ TƯỚNG)
    // =======================================================
    spawnMonster() {
        // Xóa quái cũ nếu có
        if (this.monsterSprite) this.monsterSprite.destroy();
        if (this.monsterHpBar) this.monsterHpBar.destroy();
        if (this.monsterHpBg) this.monsterHpBg.destroy();

        let isBoss = this.player.stageProgress >= 5;
        
        if (isBoss) {
            // Lấy 1 tướng ngẫu nhiên làm Boss (Ví dụ Lữ Bố - hero_1)
            let bossId = "hero_1"; 
            let bossDb = this.HERO_DB[bossId];
            
            this.currentMonster = {
                name: "BOSS " + bossDb.name,
                isBoss: true,
                maxHp: bossDb.baseHp * this.player.stage * 10, // Boss máu x10
                hp: bossDb.baseHp * this.player.stage * 10
            };
            
            // Vẽ Boss bự hơn, nhuộm đỏ
            this.monsterSprite = this.add.sprite(270, 200, bossId).setDisplaySize(120, 120).setTint(0xff5555).setDepth(5);
        } else {
            // Quái tép riu
            this.currentMonster = {
                name: "Lính Lác",
                isBoss: false,
                maxHp: 500 * this.player.stage,
                hp: 500 * this.player.stage
            };
            
            this.monsterSprite = this.add.sprite(270, 200, 'mob_1').setDisplaySize(80, 80).setDepth(5);
        }

        // Thanh máu Quái vật
        this.monsterHpBg = this.add.rectangle(270, 130, 200, 15, 0x333333).setDepth(5);
        this.monsterHpBar = this.add.rectangle(170, 130, 200, 15, 0xe74c3c).setOrigin(0, 0.5).setDepth(6);
        
        // Cập nhật Text
        this.stageText.setText(isBoss ? `ẢI ${this.player.stage} - BOSS` : `ẢI ${this.player.stage} - Lính (${this.player.stageProgress}/5)`);
    }

    // =======================================================
    // VÒNG LẶP AUTO BATTLE VÀ TÍCH NỘ
    // =======================================================
    executeAutoBattle() {
        if (!this.currentMonster || this.currentMonster.hp <= 0) return;

        let totalDamage = 0;

        // Quét từng tướng trên sân
        this.heroVisuals.forEach(visual => {
            let heroState = this.player.lineup.find(h => h.id === visual.id);
            let heroDb = this.HERO_DB[visual.id];
            
            // Tính sát thương cơ bản (Level x BaseAtk)
            let dmg = heroDb.baseAtk * heroState.level;

            // 1. TÍCH NỘ KHÍ (+25 / lượt)
            heroState.energy += 25;

            // 2. NẾU ĐẦY NỘ -> TUNG CHIÊU
            if (heroState.energy >= 100) {
                dmg *= 3; // Tạm thời x3 sát thương
                heroState.energy = 0; // Reset nộ
                
                // Hiệu ứng chớp lóa cho Tướng tung chiêu
                visual.sprite.setTint(0xf1c40f);
                this.time.delayedCall(200, () => visual.sprite.clearTint());
                
                // Ở Giai đoạn 3, ta sẽ gọi Skill Đặc Biệt ở đây!
            }

            totalDamage += dmg;

            // 3. HOẠT ẢNH TƯỚNG NHÀO LÊN ĐÁNH VÀ UPDATE THANH NỘ
            this.tweens.add({ targets: visual.sprite, y: visual.originalY - 20, yoyo: true, duration: 150 });
            this.tweens.add({ targets: visual.energyFill, width: (heroState.energy/100) * 60, duration: 200 });
        });

        // 4. TRỪ MÁU QUÁI VÀ BẮN CHỮ SÁT THƯƠNG
        this.currentMonster.hp -= totalDamage;
        this.updateMonsterHpBar();
        this.showDamageText(270, 200, totalDamage);

        // Hiệu ứng Quái bị giật
        this.tweens.add({ targets: this.monsterSprite, y: 190, yoyo: true, duration: 50 });
        this.monsterSprite.setTint(0xffffff);
        this.time.delayedCall(100, () => this.monsterSprite.clearTint());

        // Kiểm tra quái chết
        this.checkMonsterDeath();
    }

    // =======================================================
    // CHẠM TAY TRỢ CHIẾN (CLICKER)
    // =======================================================
    onPlayerClick(pointer) {
        if (!this.currentMonster || this.currentMonster.hp <= 0) return;

        // Bấm tay gây sát thương bằng Tổng sát thương đội hình (Để leo nhanh)
        let clickDmg = 100 * this.player.stage; 
        this.currentMonster.hp -= clickDmg;
        this.updateMonsterHpBar();

        this.showDamageText(pointer.x, pointer.y - 30, clickDmg, true); // true = Đổi màu chữ Click
        this.checkMonsterDeath();
    }

    // =======================================================
    // TIỆN ÍCH: THANH MÁU VÀ CHỮ SÁT THƯƠNG (FLOATING TEXT)
    // =======================================================
    updateMonsterHpBar() {
        let hpRatio = Math.max(0, this.currentMonster.hp / this.currentMonster.maxHp);
        this.tweens.add({ targets: this.monsterHpBar, width: 200 * hpRatio, duration: 100 });
    }

    showDamageText(x, y, dmg, isClick = false) {
        // Tối ưu hóa: Thay vì dùng Text thường, nếu có BitmapText sẽ nhẹ hơn. Tạm thời dùng Text thường.
        let color = isClick ? '#f1c40f' : '#e74c3c'; // Click màu vàng, Auto màu đỏ
        let txt = this.add.text(x, y, `-${dmg}`, { font: 'bold 28px Impact', fill: color, stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
        
        this.tweens.add({
            targets: txt, y: y - 60, alpha: 0, duration: 600,
            onComplete: () => txt.destroy()
        });
    }

    // =======================================================
    // QUÁI CHẾT VÀ TĂNG ẢI
    // =======================================================
    checkMonsterDeath() {
        if (this.currentMonster.hp <= 0) {
            if (this.player.isBossStage) {
                // Thắng Boss -> Lên Ải mới
                this.player.stage++;
                this.player.stageProgress = 0;
            } else {
                // Thắng Lính -> Tăng tiến độ
                this.player.stageProgress++;
            }

            // Nhận tiền
            this.player.gold += this.player.stage * 10;
            this.goldText.setText(`Vàng: ${this.player.gold}`);

            // Cập nhật quái mới
            this.spawnMonster();
        }
    }

    createMenuButton(x, y, text) {
        let btn = this.add.rectangle(x, y, 200, 60, 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(2, 0x2c3e50);
        this.add.text(x, y, text, { font: 'bold 20px Arial', fill: '#ecf0f1' }).setOrigin(0.5);
        btn.on('pointerdown', () => {
            this.tweens.add({ targets: btn, scale: 0.9, yoyo: true, duration: 50 });
        });
    }
}