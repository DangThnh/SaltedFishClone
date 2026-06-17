class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

   create() {
        if (this.textures.exists('bg')) {
            this.add.image(270, 480, 'bg').setDisplaySize(540, 960).setDepth(0);
        } else {
            this.cameras.main.setBackgroundColor('#2c3e50');
        }

        // =======================================================
        // 1. TỪ ĐIỂN TƯỚNG (HERO DATABASE)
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
        // 2. HỆ THỐNG LOAD GAME
        // =======================================================
        let savedData = localStorage.getItem('saltedHeroesSave');

        let defaultPlayerState = {
            currentStage: 1,           
            stageProgress: 0,   
            isBossStage: false,
            gameState: 'advancing', 
            gold: 10000,
            chestPoints: 0,
            chests: { bronze: 20, silver: 5, gold: 2, platinum: 1 },
            advanceStones: 50, 
            ownedHeroes: [
                { 
                    id: "hero_2", name: "Trương Phi", level: 1, energy: 0, shards: 15, goldSpent: 0,
                    equipment: {
                        weapon: { name: "Xà Mâu 🪓", level: 1, rarity: "common", atk: 15 },
                        helmet: { name: "Mũ Sắt 👑", level: 1, rarity: "common", hp: 50 },
                        armor:  { name: "Giáp Da 🛡️", level: 1, rarity: "common", def: 5 },
                        boots:  { name: "Giày Vải 🥾", level: 1, rarity: "common", hp: 30 }
                    }
                },
                { 
                    id: "hero_5", name: "Quan Vũ", level: 1, energy: 0, shards: 0, goldSpent: 0,
                    equipment: {
                        weapon: { name: "Thanh Long Đao 🪓", level: 1, rarity: "common", atk: 25 },
                        helmet: { name: "Khăn Vải 👑", level: 1, rarity: "common", hp: 40 },
                        armor:  { name: "Thanh Y 🛡️", level: 1, rarity: "common", def: 4 },
                        boots:  { name: "Giày Thô 🥾", level: 1, rarity: "common", hp: 25 }
                    }
                },
                { 
                    id: "hero_3", name: "Tư Mã Ý", level: 1, energy: 0, shards: 0, goldSpent: 0,
                    equipment: {
                        weapon: { name: "Quạt Lông Vũ 🪓", level: 1, rarity: "common", atk: 20 },
                        helmet: { name: "Mũ Vải 👑", level: 1, rarity: "common", hp: 30 },
                        armor:  { name: "Hắc Bào 🛡️", level: 1, rarity: "common", def: 3 },
                        boots:  { name: "Hài Thêu 🥾", level: 1, rarity: "common", hp: 20 }
                    }
                },
                { 
                    id: "hero_7", name: "Gia Cát Lượng", level: 1, energy: 0, shards: 0, goldSpent: 0,
                    equipment: {
                        weapon: { name: "Quạt Bát Quái 🪓", level: 1, rarity: "common", atk: 18 },
                        helmet: { name: "Khăn Luân Cân 👑", level: 1, rarity: "common", hp: 35 },
                        armor:  { name: "Bát Quái Bào 🛡️", level: 1, rarity: "common", def: 3 },
                        boots:  { name: "Hài Vải 🥾", level: 1, rarity: "common", hp: 22 }
                    }
                },
                { 
                    id: "hero_10", name: "Hoa Đà", level: 1, energy: 0, shards: 0, goldSpent: 0,
                    equipment: {
                        weapon: { name: "Trượng Gỗ 🪓", level: 1, rarity: "common", atk: 12 },
                        helmet: { name: "Nón Lá 👑", level: 1, rarity: "common", hp: 45 },
                        armor:  { name: "Bố Y 🛡️", level: 1, rarity: "common", def: 4 },
                        boots:  { name: "Thảo Hài 🥾", level: 1, rarity: "common", hp: 28 }
                    }
                }
            ],
            lineup: ["hero_2", "hero_5", "hero_3", "hero_7", "hero_10"]
        };

        if (savedData) {
            try {
                let parsedData = JSON.parse(savedData);
                this.playerData = Object.assign({}, defaultPlayerState, parsedData);
                console.log("🟢 [HỆ THỐNG]: Nạp thành công tiến trình cũ!");
            } catch (e) {
                console.error("🔴 [HỆ THỐNG]: Bản Save bị lỗi. Khởi tạo lại từ đầu!");
                this.playerData = defaultPlayerState;
            }
        } else {
            console.log("🟢 [HỆ THỐNG]: Không có bản Save cũ. Tạo nhân vật mới!");
            this.playerData = defaultPlayerState;
        }

        // Vá dữ liệu
        this.playerData.ownedHeroes.forEach(hero => {
            if (!hero.equipment) {
                hero.equipment = {
                    weapon: { name: "Binh Khí Thô 🪓", level: 1, rarity: "common", atk: 15 },
                    helmet: { name: "Mũ Sắt Thô 👑", level: 1, rarity: "common", hp: 50 },
                    armor:  { name: "Giáp Da Thô 🛡️", level: 1, rarity: "common", def: 5 },
                    boots:  { name: "Giày Thô 🥾", level: 1, rarity: "common", hp: 30 }
                };
            }
            if (hero.shards === undefined) hero.shards = 0;
            if (hero.goldSpent === undefined) hero.goldSpent = 0;
            if (hero.stars === undefined) hero.stars = 0; 
        });

        // Set maxHp ban đầu nếu chưa có để tránh lỗi hiển thị thanh máu
        this.playerData.ownedHeroes.forEach(hero => {
            let db = this.HERO_DB[hero.id];
            if (db) {
                hero.maxHp = db.baseHp * hero.level;
                if (hero.hp === undefined) hero.hp = hero.maxHp;
            }
        });

        this.equipmentTypes = ['weapon', 'hat', 'clothes', 'belt', 'shoes', 'ring', 'bracelet', 'necklace', 'jade', 'amulet', 'mirror', 'seal'];

        this.CHEST_DB = {
            bronze:   { name: "Rương Đồng",      color: '#cd7f32', points: 1,  rates: { epic: 0.05, red: 0.01 } },
            silver:   { name: "Rương Bạc",       color: '#c0c0c0', points: 5,  rates: { epic: 0.15, red: 0.05 } },
            gold:     { name: "Rương Vàng",      color: '#f1c40f', points: 10, rates: { epic: 0.40, red: 0.10 } },
            platinum: { name: "Bạch Kim",        color: '#e5e4e2', points: 50, rates: { epic: 0.70, red: 0.30 } } 
        };
        
        this.heroPool = { epic: [], red: [] };
        for (let key in this.HERO_DB) {
            let hero = this.HERO_DB[key];
            if (hero.rarity === 'epic') this.heroPool.epic.push(hero.id);
            if (hero.rarity === 'red') this.heroPool.red.push(hero.id);
        }

        this.simaYiBuffCount = 0;
        this.isPopupOpen = false;
        this.heroVisuals = []; // Khởi tạo mảng trống trước khi vẽ bất kỳ thứ gì

        // =======================================================
        // SẮP XẾP LUỒNG DỰNG ĐỒ HỌA TUẦN TỰ TRÁNH LỖI UNDEFINED
        // =======================================================
        this.createUI();          // 1. Tạo giao diện và các biến chữ (stageText, stateText...)
        this.spawnMonster();      // 2. Tạo quái vật (Hàm này an tâm sử dụng stageText vì đã được tạo ở bước 1)
        this.renderLineupUI();    // 3. Vẽ đội hình tướng

        // =======================================================
        // --- THÊM: KHỞI TẠO HỒ CHỨA TÁI SỬ DỤNG CHỮ NỔI (OBJECT POOLING) ---
        // =======================================================
        this.damageTextPool = this.add.group();
        this.skillTextPool = this.add.group();
        // =======================================================

        // BỘ ĐẾM AUTO BATTLE
        this.battleTimer = this.time.addEvent({
            delay: 1500,
            callback: () => { this.executeAutoBattle(); }, 
            loop: true
        });

        // BỘ ĐẾM QUÁI TẤN CÔNG
        this.monsterAttackTimer = this.time.addEvent({
            delay: 2500,
            callback: () => { this.executeMonsterAttack(); }, 
            loop: true
        });

        // AUTO-SAVE MỖI 5 GIÂY 
        this.time.addEvent({
            delay: 5000, 
            callback: () => { this.saveGame(); }, 
            loop: true
        });

        if (this.cache.audio.exists('bgm_theme')) {
            let currentBgm = this.sound.get('bgm_theme');
            if (!currentBgm) {
                this.sound.play('bgm_theme', { loop: true, volume: 0.5 }); // volume 0.5 để nhạc nhỏ vừa đủ nghe
            }
        }

         this.sfx = {
            fireball: this.cache.audio.exists('sfx_fireball') ? this.sound.add('sfx_fireball') : null,
            hitMonster: this.cache.audio.exists('sfx_hit_monster') ? this.sound.add('sfx_hit_monster') : null,
            atkNormal: this.cache.audio.exists('sfx_atk_normal') ? this.sound.add('sfx_atk_normal') : null,
            atkCrit: this.cache.audio.exists('sfx_atk_crit') ? this.sound.add('sfx_atk_crit') : null,
            skill: this.cache.audio.exists('sfx_skill') ? this.sound.add('sfx_skill') : null,

             // --- THÊM 3 BIẾN ÂM THANH MỚI VÀO ĐÂY ---
            monsterDie: this.cache.audio.exists('sfx_monster_die') ? this.sound.add('sfx_monster_die') : null,
            heroDie: this.cache.audio.exists('sfx_hero_die') ? this.sound.add('sfx_hero_die') : null,
            gameoverAfk: this.cache.audio.exists('sfx_gameover_afk') ? this.sound.add('sfx_gameover_afk') : null
        
        };
    }

    // =======================================================
    // UI CỐT LÕI
    // =======================================================
    createUI() {
        // Tạo biến chữ hiển thị Ải trước tiên
        this.stageText = this.add.text(270, 40, `ẢI ${this.playerData.currentStage} - Lính (${this.playerData.stageProgress}/5)`, { 
            font: 'bold 24px Arial', fill: '#fff', stroke: '#000', strokeThickness: 4 
        }).setOrigin(0.5);

        this.stateText = this.add.text(270, 70, this.playerData.gameState === 'advancing' ? ">> ĐANG LEO ẢI <<" : "|| ĐANG TREO MÁY ||", { 
            font: 'bold 16px Arial', fill: this.playerData.gameState === 'advancing' ? '#2ecc71' : '#e74c3c' 
        }).setOrigin(0.5);

        // Nút khiêu chiến Boss
        this.bossBtn = this.add.rectangle(270, 150, 180, 45, 0xd32f2f).setStrokeStyle(2, 0xffffff).setInteractive({ useHandCursor: true }).setDepth(10).setVisible(false);
        this.bossBtnText = this.add.text(270, 150, 'KHIÊU CHIẾN BOSS', { font: 'bold 14px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(11).setVisible(false);
        this.bossBtn.on('pointerdown', () => this.challengeBoss());

        // VÙNG CLICKER (BẤM ĐỂ ĐÁNH QUÁI)
        this.clickArea = this.add.rectangle(270, 320, 540, 540, 0x000000, 0.01).setInteractive({ useHandCursor: true });
        this.clickArea.on('pointerdown', this.onPlayerClick, this);

        // --- KHU VỰC DƯỚI: MENU CHỨC NĂNG ---
        let bottomPanel = this.add.rectangle(270, 800, 540, 320, 0x111111, 0.9).setStrokeStyle(4, 0x34495e);
        this.goldText = this.add.text(40, 660, `Vàng: ${this.playerData.gold}`, { font: 'bold 18px Arial', fill: '#f1c40f' });
        this.chestPointText = this.add.text(280, 660, `Đá Đột Phá: ${this.playerData.advanceStones || 0} 💎`, { font: 'bold 18px Arial', fill: '#3498db' });

        // LIÊN KẾT 4 NÚT MENU VỚI 4 POPUP ĐỘC LẬP
        this.createMenuButton(135, 750, "ĐỘI HÌNH", () => this.showLineupPopup());
        this.createMenuButton(405, 750, "MỞ RƯƠNG", () => this.showChestPopup());
        this.createMenuButton(135, 850, "TƯỚNG LĨNH", () => this.showHeroManagerPopup());
        this.createMenuButton(405, 850, "CỬA HÀNG", () => this.showShopPopup());
    }

   createMenuButton(x, y, text, callback = null) {
        let btn = this.add.rectangle(x, y, 200, 55, 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(2, 0x2c3e50);
        this.add.text(x, y, text, { font: 'bold 18px Arial', fill: '#ecf0f1' }).setOrigin(0.5);
        btn.on('pointerdown', () => {
            if (this.isPopupOpen) return; // Nếu đang mở popup khác thì cấm bấm
            this.tweens.add({ targets: btn, scale: 0.9, yoyo: true, duration: 50 });
            if (callback) callback(); // Kích hoạt popup
        });
    }

    renderLineupUI() {
        if (this.heroVisuals && this.heroVisuals.length > 0) {
            this.heroVisuals.forEach(v => {
                if (v.sprite) v.sprite.destroy();
                if (v.nameText) v.nameText.destroy();
                if (v.hpBg) v.hpBg.destroy();
                if (v.hpFill) v.hpFill.destroy();
                if (v.energyBg) v.energyBg.destroy();
                if (v.energyFill) v.energyFill.destroy();
            });
        }
        this.heroVisuals = [];

        const positions = [
            { x: 180, y: 350 }, { x: 360, y: 350 }, // Hàng trước
            { x: 90,  y: 410 }, { x: 270, y: 410 }, { x: 450, y: 410 } // Hàng sau
        ];

        this.playerData.lineup.forEach((heroId, index) => {
            if (!heroId) return;

            let heroState = this.playerData.ownedHeroes.find(h => h.id === heroId);
            let dbInfo = this.HERO_DB[heroId];
            
            let sprite;
            if (this.textures.exists(heroId)) {
                sprite = this.add.sprite(positions[index].x, positions[index].y, heroId).setDisplaySize(80, 80).setDepth(10);
            } else {
                sprite = this.add.rectangle(positions[index].x, positions[index].y, 60, 60, 0x3498db).setDepth(10);
            }

            // Gán biến cho Text để lưu trữ
            let nameText = this.add.text(positions[index].x, positions[index].y + 40, dbInfo.name, { font: 'bold 11px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(11);
            
            let hpBg = this.add.rectangle(positions[index].x, positions[index].y + 53, 60, 6, 0x333333).setDepth(11);
            let hpFill = this.add.rectangle(positions[index].x - 30, positions[index].y + 53, (heroState.hp / heroState.maxHp) * 60, 6, 0x2ecc71).setOrigin(0, 0.5).setDepth(12);

            let energyBg = this.add.rectangle(positions[index].x, positions[index].y + 61, 60, 6, 0x333333).setDepth(11);
            let energyFill = this.add.rectangle(positions[index].x - 30, positions[index].y + 61, (heroState.energy/100)*60, 6, 0xf1c40f).setOrigin(0, 0.5).setDepth(12);

            // Đưa tất cả các đối tượng vào mảng để quản lý dọn dẹp sau này
            this.heroVisuals.push({ 
                id: heroId, 
                sprite: sprite, 
                nameText: nameText, // Đã thêm
                hpBg: hpBg,         // Đã thêm
                hpFill: hpFill, 
                energyBg: energyBg, // Đã thêm
                energyFill: energyFill,
                originalY: positions[index].y 
            });
        });
    }

  // =======================================================
    // TẠO KẺ ĐỊCH (BOSS THEO TIẾN TRÌNH & CREEP LÍNH)
    // =======================================================
    spawnMonster() {
        // DỌN DẸP SÂN KHẤU CŨ
        if (this.enemyVisuals && this.enemyVisuals.length > 0) {
            this.enemyVisuals.forEach(v => {
                if (v.sprite) { this.tweens.killTweensOf(v.sprite); v.sprite.destroy(); }
                if (v.hpBg) v.hpBg.destroy();
                if (v.hpFill) v.hpFill.destroy();
                if (v.hpText) v.hpText.destroy();
                if (v.nameTxt) v.nameTxt.destroy();
            });
        }
        this.enemyVisuals = [];
        this.enemyLineup = []; // Mảng chứa dữ liệu phe địch

        let isBoss = this.playerData.stageProgress >= 5;
        this.playerData.isBossStage = isBoss;

        if (isBoss) {
            // TÌM BOSS (TƯỚNG CHƯA MỞ KHÓA HOẶC RANDOM)
            let bossId = null;
            // Danh sách 12 ID Tướng
            const allHeroIds = Object.keys(this.HERO_DB); 
            // Tìm các tướng MÀ NGƯỜI CHƠI CHƯA CÓ
            let lockedHeroes = allHeroIds.filter(id => !this.playerData.ownedHeroes.some(h => h.id === id));

            if (lockedHeroes.length > 0) {
                // Nếu vẫn còn tướng chưa mở khóa, bốc con đầu tiên ra làm Boss
                bossId = lockedHeroes[0];
            } else {
                // Từ màn 8 trở đi (đã mở full 12 tướng), bốc ngẫu nhiên 1 trong 12 con
                bossId = allHeroIds[Phaser.Math.Between(0, allHeroIds.length - 1)];
            }

            let bossDb = this.HERO_DB[bossId];
            
            // THÊM BOSS VÀO MẢNG ĐỊCH
            this.enemyLineup.push({
                id: bossId,
                name: "BOSS " + bossDb.name,
                isBoss: true,
                isStunned: false,
                energy: 0,
                maxHp: bossDb.baseHp * this.playerData.currentStage * 8, // Boss máu x8
                hp: bossDb.baseHp * this.playerData.currentStage * 8,
                atk: bossDb.baseAtk * this.playerData.currentStage * 1.5 // Công dựa theo bộ chỉ số gốc của tướng
            });

            // THÊM 1 ĐẾN 3 CON CREEP BẢO VỆ BOSS
            let numCreeps = Phaser.Math.Between(1, 3);
            for (let i = 0; i < numCreeps; i++) {
                this.enemyLineup.push({
                    id: `mob_${Phaser.Math.Between(1, 3)}`,
                    name: "Hộ Vệ",
                    isBoss: false,
                    isStunned: false,
                    energy: 0,
                    maxHp: 400 * this.playerData.currentStage,
                    hp: 400 * this.playerData.currentStage,
                    atk: 10 * this.playerData.currentStage
                });
            }

        } else {
            // ẢI LÍNH THƯỜNG (Chỉ có 1 con lính để người chơi cày vàng cho lẹ)
            this.enemyLineup.push({
                id: `mob_${Phaser.Math.Between(1, 3)}`,
                name: "Lính Lác",
                isBoss: false,
                isStunned: false,
                energy: 0,
                maxHp: 300 * this.playerData.currentStage,
                hp: 300 * this.playerData.currentStage,
                atk: 10 * this.playerData.currentStage
            });
        }

        // VẼ PHE ĐỊCH LÊN SÀN ĐẤU (CHIA TỌA ĐỘ)
        // Nếu là Boss Stage (Có từ 2-4 con), ta sẽ vẽ Boss ở giữa, Creep rải xung quanh
        const enemyPositions = [
            { x: 270, y: 170, scale: 2.0 }, // Vị trí 0 (Dành cho Boss hoặc Quái đơn)
            { x: 150, y: 180, scale: 0.8 }, // Vị trí 1 (Creep trái)
            { x: 390, y: 180, scale: 0.8 }, // Vị trí 2 (Creep phải)
            { x: 270, y: 270, scale: 0.8 }  // Vị trí 3 (Creep trước mặt)
        ];

        this.enemyLineup.forEach((enemy, index) => {
            let pos = enemyPositions[index];
            let sprite;

             let baseSize = 60;
            let displaySize = baseSize * pos.scale;
            
            if (this.textures.exists(enemy.id)) {
                // Boss là Tướng thì nhuộm màu Tím đen cho ngầu
                sprite = this.add.sprite(pos.x, pos.y, enemy.id).setDisplaySize(80 * pos.scale, 80 * pos.scale).setTint(enemy.isBoss ? 0xff88ff : 0xffffff).setDepth(5);
            } else {
                sprite = this.add.rectangle(pos.x, pos.y, 60 * pos.scale, 60 * pos.scale, enemy.isBoss ? 0x9b59b6 : 0x888888).setDepth(5);
            }

             let offsetY = enemy.isBoss ? 75 : 45; 

            let hpBg = this.add.rectangle(pos.x, pos.y - offsetY, 60, 6, 0x333333).setDepth(5);
            let hpFill = this.add.rectangle(pos.x - 30, pos.y - offsetY, 60, 6, 0xe74c3c).setOrigin(0, 0.5).setDepth(6);
            let hpText = this.add.text(pos.x, pos.y - offsetY, `${enemy.hp}/${enemy.maxHp}`, { font: 'bold 9px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(7);
            let nameTxt = this.add.text(pos.x, pos.y - (offsetY + 15), enemy.name, { font: 'bold 12px Arial', fill: enemy.isBoss ? '#ff5555' : '#aaaaaa', stroke: '#000', strokeThickness: 2 }).setOrigin(0.5).setDepth(7);

            this.enemyVisuals.push({
                enemyId: enemy.id,
                sprite: sprite,
                hpBg: hpBg,
                hpFill: hpFill,
                hpText: hpText,
                nameTxt: nameTxt,
                originalY: pos.y
            });
        });

        this.stageText.setText(isBoss ? `ẢI ${this.playerData.currentStage} - ĐẠI CHIẾN BOSS` : `ẢI ${this.playerData.currentStage} - Lính (${this.playerData.stageProgress}/5)`);
    }

    // =======================================================
    // AUTO BATTLE & ULTIMATE SKILL
    // =======================================================
  executeAutoBattle() {
        // Lấy danh sách kẻ địch còn sống
        let aliveEnemies = this.enemyLineup.filter(e => e.hp > 0);
        if (aliveEnemies.length === 0 || this.isPopupOpen) return;

        let isUltimateTriggered = false; 

        this.heroVisuals.forEach(visual => {
            let heroState = this.playerData.ownedHeroes.find(h => h.id === visual.id);
            let heroDb = this.HERO_DB[visual.id];
            if (!heroState || heroState.hp <= 0) return;

            // Xác định mục tiêu đánh thường: Luôn ưu tiên đánh lính trước, hết lính mới đánh Boss
            let aliveCreeps = aliveEnemies.filter(e => !e.isBoss);
            let defaultTarget = aliveCreeps.length > 0 ? aliveCreeps[0] : aliveEnemies.find(e => e.isBoss);
            
            // Tìm đồ họa của mục tiêu
            let targetVisual = this.enemyVisuals.find(v => v.enemyId === defaultTarget.id);

            let realAtk = (heroDb.baseAtk * heroState.level);
            if (heroState.equipment && heroState.equipment.weapon) {
                realAtk += heroState.equipment.weapon.atk;
            }

            heroState.energy += 25; 

            if (heroState.energy >= 100) {
                heroState.energy = 0; 
                this.castHeroUltimate(heroState, visual, realAtk, aliveEnemies);
                isUltimateTriggered = true;
            } else {
                // --- ĐÁNH THƯỜNG VÀO MỤC TIÊU ĐỊNH SẴN ---
                if (defaultTarget.hp > 0) {
                    defaultTarget.hp -= realAtk;
                    this.updateEnemyHpVisual(targetVisual, defaultTarget);

                    // --- THÊM TIẾNG: Đánh thường (Phập!) ---
                    if (this.sfx.atkNormal) this.sfx.atkNormal.play();

                    this.tweens.add({ targets: visual.sprite, y: visual.originalY - 20, yoyo: true, duration: 150 });
                    this.showDamageText(targetVisual.sprite.x, targetVisual.sprite.y, realAtk);
                    
                    this.tweens.add({ targets: targetVisual.sprite, y: targetVisual.originalY - 10, yoyo: true, duration: 50 });
                    targetVisual.sprite.setTint(0xff0000);
                    this.time.delayedCall(100, () => targetVisual.sprite.clearTint());
                }
            }

            this.tweens.add({ targets: visual.energyFill, width: (heroState.energy/100) * 60, duration: 200 });
        });

        if (isUltimateTriggered) {
            this.cameras.main.shake(150, 0.015);
            this.cameras.main.flash(100, 255, 255, 255, 0.2); 
        }

        this.checkMonsterDeath();
    }

    castHeroUltimate(heroState, visual, baseDmg, aliveEnemies) {
        let finalDmg = baseDmg;
        let skillName = "";
        let color = "#ffffff";
        let isAoE = false; // Phân biệt đánh lan hay đánh đơn

        // Tìm mục tiêu mặc định như trên
        let aliveCreeps = aliveEnemies.filter(e => !e.isBoss);
        let defaultTarget = aliveCreeps.length > 0 ? aliveCreeps[0] : aliveEnemies.find(e => e.isBoss);
        let ultimateTarget = defaultTarget;

        this.simaYiBuffCount++;

        switch (heroState.id) {
            case "hero_2": // TRƯƠNG PHI (Đánh đơn)
                skillName = "GA TRỜI SẤM SÉT"; finalDmg = baseDmg * 2; heroState.isDefBuffed = 3; color = "#ff9800";
                break;
            
            case "hero_3": // TƯ MÃ Ý (ĐÁNH LAN AOE)
                let multiplier = 3 + (this.simaYiBuffCount * 0.15); 
                skillName = "U MINH QUỶ HỎA"; finalDmg = Math.floor(baseDmg * multiplier); color = "#9c27b0";
                isAoE = true; // Bật cờ đánh lan
                break;
            
            case "hero_5": // QUAN VŨ (NHẤT KÍCH VÀO MÁU THẤP NHẤT)
                skillName = "THANH LONG TIỄN"; finalDmg = baseDmg * 4; color = "#ff3333";
                // Tìm con quái có máu thấp nhất
                ultimateTarget = aliveEnemies.reduce((min, curr) => (curr.hp < min.hp ? curr : min));
                
                if (ultimateTarget.hp - finalDmg <= 0) {
                    heroState.energy = 100;
                    this.time.delayedCall(400, () => this.showFloatingSkillText(visual.sprite.x, visual.sprite.y - 40, "RESET NỘ!", "#ffeb3b"));
                }
                break;
            
            case "hero_7": // GIA CÁT LƯỢNG (ĐÁNH LAN + CHOÁNG AOE)
                skillName = "KỲ MÔN ĐỘN GIÁP"; finalDmg = baseDmg * 1.5; color = "#2196f3";
                isAoE = true;
                break;
            
            case "hero_10": // HOA ĐÀ (BƠM MÁU KHÔNG GÂY DAME)
                skillName = "MỘC DIỆP SINH CƠ"; finalDmg = 0; color = "#2ecc71";
                this.healWholeTeam(Math.floor(baseDmg * 1.5));
                break;
        }

        this.showFloatingSkillText(visual.sprite.x, visual.sprite.y - 50, `${this.HERO_DB[heroState.id].name}: ${skillName}!`, color);
        this.tweens.add({ targets: visual.sprite, y: visual.originalY - 40, yoyo: true, duration: 150 });

        if (finalDmg > 0) {

             // --- THÊM TIẾNG: Tung Skill (Vận công / Nổ lớn) ---
            if (this.sfx.skill) this.sfx.skill.play();
            
            // --- THÊM TIẾNG: Quái trúng đòn nộ kêu thảm thiết ---
            if (this.sfx.hitMonster) this.sfx.hitMonster.play();
            
            if (isAoE) {
                // TUNG CHIÊU VÀO TẤT CẢ KẺ ĐỊCH
                aliveEnemies.forEach(enemy => {
                    enemy.hp -= finalDmg;
                    
                    // Gia Cát Lượng gây choáng 40%
                    if (heroState.id === "hero_7" && Math.random() < 0.4) {
                        enemy.isStunned = true;
                        let eVis = this.enemyVisuals.find(v => v.enemyId === enemy.id);
                        if(eVis) this.showDamageText(eVis.sprite.x, eVis.sprite.y - 40, "💫 CHOÁNG!", false, "#2196f3");
                    }

                    this.applyDamageToEnemy(enemy, finalDmg);
                });
            } else {
                // TUNG CHIÊU VÀO MỤC TIÊU CHỈ ĐỊNH
                ultimateTarget.hp -= finalDmg;
                this.applyDamageToEnemy(ultimateTarget, finalDmg);
            }
            this.cameras.main.shake(100, 0.01);
        }
    }

    // Hàm tiện ích: Cập nhật máu và giật hình 1 kẻ địch
    applyDamageToEnemy(enemy, dmg) {
        let eVis = this.enemyVisuals.find(v => v.enemyId === enemy.id);
        if (eVis) {
            this.updateEnemyHpVisual(eVis, enemy);
            this.showDamageText(eVis.sprite.x, eVis.sprite.y, dmg);
            this.tweens.add({ targets: eVis.sprite, y: eVis.originalY - 10, yoyo: true, duration: 50 });
        }
    }

     // Cập nhật thanh máu cho Mảng Kẻ địch
   updateEnemyHpVisual(visual, enemyData) {
        let hpRatio = Math.max(0, enemyData.hp / enemyData.maxHp);
        
        // Kiểm tra xem thanh máu có còn tồn tại trên màn hình không rồi mới Tween
        if (visual.hpFill && visual.hpFill.active) {
            this.tweens.add({ targets: visual.hpFill, width: 60 * hpRatio, duration: 100 });
        }
        
        // Kiểm tra xem dòng Text máu có còn tồn tại không rồi mới SetText
        if (visual.hpText && visual.hpText.active) {
            visual.hpText.setText(`${Math.max(0, Math.floor(enemyData.hp))}/${enemyData.maxHp}`);
        }
    }

    healWholeTeam(amount) {
        this.heroVisuals.forEach(visual => {
            let heroState = this.playerData.ownedHeroes.find(h => h.id === visual.id);
            if (!heroState || heroState.hp <= 0) return; 

            heroState.hp = Math.min(heroState.maxHp, heroState.hp + amount);
            let hpRatio = heroState.hp / heroState.maxHp;
            this.tweens.add({ targets: visual.hpFill, width: 60 * hpRatio, duration: 200 });

            this.showDamageText(visual.sprite.x, visual.sprite.y, `+${amount}`, false, '#2ecc71');
        });
    }

    // =======================================================
    // QUÁI VẬT PHẢN CÔNG
    // =======================================================
   executeMonsterAttack() {
        let aliveEnemies = this.enemyLineup.filter(e => e.hp > 0);
        if (aliveEnemies.length === 0 || this.isPopupOpen) return;

        // Cho từng con địch đang sống đánh vào team mình
        aliveEnemies.forEach(enemy => {
            if (enemy.isStunned) {
                enemy.isStunned = false; // Mất 1 lượt
                return;
            }

            let targetHeroId = this.playerData.lineup[Math.random() > 0.5 ? 0 : 1];
            let targetHero = this.playerData.ownedHeroes.find(h => h.id === targetHeroId);
            let targetVisual = this.heroVisuals.find(v => v.id === targetHeroId);

            if (!targetHero || targetHero.hp <= 0) {
                let aliveHeroes = this.playerData.ownedHeroes.filter(h => h.hp > 0 && this.playerData.lineup.includes(h.id));
                if (aliveHeroes.length === 0) return; 
                targetHero = aliveHeroes[Math.floor(Math.random() * aliveHeroes.length)];
                targetVisual = this.heroVisuals.find(v => v.id === targetHero.id);
            }

            let dmg = enemy.atk; 
            if (targetHero.id === "hero_2" && targetHero.isDefBuffed > 0) {
                dmg = Math.floor(dmg * 0.5);
                targetHero.isDefBuffed--;
            }

            targetHero.hp = Math.max(0, targetHero.hp - dmg);
            
             if (targetHero.hp === 0) {
            if (this.sfx.heroDie) this.sfx.heroDie.play();
            
            // (Tùy chọn) Làm đen thui ảnh con tướng đã chết cho bi đát
            if (targetVisual.sprite) targetVisual.sprite.setTint(0x333333);
        }

            let hpRatio = targetHero.hp / targetHero.maxHp;
            this.tweens.add({ targets: targetVisual.hpFill, width: 60 * hpRatio, duration: 200 });

            targetHero.energy = Math.min(100, targetHero.energy + 5);
            this.tweens.add({ targets: targetVisual.energyFill, width: (targetHero.energy/100) * 60, duration: 200 });

            let eVis = this.enemyVisuals.find(v => v.enemyId === enemy.id);
            if (eVis) this.tweens.add({ targets: eVis.sprite, y: eVis.originalY + 20, yoyo: true, duration: 150 });
            
            this.showDamageText(targetVisual.sprite.x, targetVisual.sprite.y, dmg, false, '#ff3333');
        });

        this.checkPlayerTeamDeath();
    }

    checkPlayerTeamDeath() {
        let isAllDead = true;
        this.playerData.lineup.forEach(hId => {
            if (!hId) return;
            let hero = this.playerData.ownedHeroes.find(h => h.id === hId);
            if (hero && hero.hp > 0) isAllDead = false;
        });

        if (isAllDead) {
            console.log("💀 ĐỘI HÌNH ĐÃ DIỆT VONG! RƠI VÀO TRẠNG THÁI KẸT ẢI!");
            
            if (this.sfx.gameoverAfk) this.sfx.gameoverAfk.play();

            this.playerData.gameState = 'stuck';
            this.stateText.setText("|| ĐANG TREO MÁY ||").setFill('#e74c3c');
            
            this.bossBtn.setVisible(true);
            this.bossBtnText.setVisible(true);

            this.playerData.lineup.forEach((hId, index) => {
                if (!hId) return;
                let hero = this.playerData.ownedHeroes.find(h => h.id === hId);
                hero.hp = this.HERO_DB[hero.id].baseHp;
                hero.energy = 0;
                let visual = this.heroVisuals[index];
                if (visual) {
                    visual.hpFill.width = 60;
                    visual.energyFill.width = 0;
                }
            });
            this.playerData.stageProgress = 0; 
            this.spawnMonster();
        }
    }

    challengeBoss() {
        this.bossBtn.setVisible(false);
        this.bossBtnText.setVisible(false);
        this.playerData.gameState = 'advancing';
        this.stateText.setText(">> ĐANG LEO ẢI <<").setFill('#2ecc71');
        
        this.playerData.stageProgress = 5; 
        this.spawnMonster();
    }

    // =======================================================
    // CLICKER HỖ TRỢ BẮN CẦU LỬA
    // =======================================================
    onPlayerClick(pointer) {
        let aliveEnemies = this.enemyLineup.filter(e => e.hp > 0);
        if (aliveEnemies.length === 0 || this.isPopupOpen) return;

        // Bắn vào con lính đầu tiên, nếu hết lính thì bắn Boss
        let aliveCreeps = aliveEnemies.filter(e => !e.isBoss);
        let target = aliveCreeps.length > 0 ? aliveCreeps[0] : aliveEnemies.find(e => e.isBoss);
        let targetVisual = this.enemyVisuals.find(v => v.enemyId === target.id);

        let clickDmg = 100 * this.playerData.currentStage; 

        let fireball;
        if (this.textures.exists('fireball')) {
            fireball = this.add.sprite(pointer.x, pointer.y, 'fireball').setDisplaySize(40, 60).setDepth(20);
            fireball.rotation = Phaser.Math.Angle.Between(pointer.x, pointer.y, targetVisual.sprite.x, targetVisual.sprite.y) + Math.PI / 2;
        } else {
            fireball = this.add.ellipse(pointer.x, pointer.y, 12, 30, 0xff5722).setStrokeStyle(2, 0xffff00).setDepth(20);
            fireball.rotation = Phaser.Math.Angle.Between(pointer.x, pointer.y, targetVisual.sprite.x, targetVisual.sprite.y) + Math.PI / 2;
        }

// --- THÊM TIẾNG: Bắn cầu lửa ngay lúc click ---
        if (this.sfx.fireball) this.sfx.fireball.play();

        let distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, targetVisual.sprite.x, targetVisual.sprite.y);
        let dynamicDuration = distance / 1.8;

        this.tweens.add({
            targets: fireball, x: targetVisual.sprite.x, y: targetVisual.sprite.y, duration: dynamicDuration, ease: 'Linear', 
            onComplete: () => {
                fireball.destroy();
                if (target.hp <= 0) return; 

                // --- THÊM TIẾNG: Quái bị trúng đạn kêu lên ---
                if (this.sfx.hitMonster) this.sfx.hitMonster.play();

                target.hp -= clickDmg;
                this.updateEnemyHpVisual(targetVisual, target);

                this.tweens.add({ targets: targetVisual.sprite, y: targetVisual.originalY - 10, yoyo: true, duration: 50 });
                this.showDamageText(targetVisual.sprite.x + Phaser.Math.Between(-20, 20), targetVisual.originalY - 20, clickDmg, true);

                this.checkMonsterDeath();
            }
        });
    }

    updateMonsterHpBar() {
        if (!this.currentMonster) return;
        let hpRatio = Math.max(0, this.currentMonster.hp / this.currentMonster.maxHp);
        this.tweens.add({ targets: this.monsterHpBar, width: 200 * hpRatio, duration: 100 });
        if (this.monsterHpText) this.monsterHpText.setText(`${Math.max(0, this.currentMonster.hp)}/${this.currentMonster.maxHp}`);
    }

   checkMonsterDeath() {
        // Kiểm tra xem phe địch còn ai sống không
        let aliveEnemies = this.enemyLineup.filter(e => e.hp > 0);
        
        // Cập nhật lại thanh máu hoặc xóa hình những con đã chết trong turn vừa rồi
        this.enemyLineup.forEach((enemy, index) => {
            let visual = this.enemyVisuals[index];
            if (enemy.hp <= 0 && visual.sprite.visible) {

                 if (this.sfx.monsterDie) this.sfx.monsterDie.play();

                visual.sprite.setVisible(false);
                visual.hpBg.setVisible(false);
                visual.hpFill.setVisible(false);
                visual.hpText.setVisible(false);
                visual.nameTxt.setVisible(false);
            }
        });

        // NẾU CHƯA CHẾT HẾT -> Không làm gì cả, tiếp tục đánh
        if (aliveEnemies.length > 0) return;

        // --- TẤT CẢ ĐÃ CHẾT -> CHUYỂN ẢI VÀ NHẬN THƯỞNG ---
        if (this.playerData.isBossStage) {
            
            // TÌM XEM CON BOSS VỪA ĐÁNH LÀ CON TƯỚNG NÀO
            let defeatedBoss = this.enemyLineup.find(e => e.isBoss);
            if (defeatedBoss) {
                // Kiểm tra xem đã sở hữu nó chưa
                let hasOwned = this.playerData.ownedHeroes.find(h => h.id === defeatedBoss.id);
                if (!hasOwned) {
                    let dbInfo = this.HERO_DB[defeatedBoss.id];
                    // THU PHỤC TƯỚNG MỚI! (Gắn sẵn bộ đồ Thô cấp 1)
                    this.playerData.ownedHeroes.push({
                        id: defeatedBoss.id, level: 1, energy: 0, hp: dbInfo.baseHp, maxHp: dbInfo.baseHp, shards: 0, goldSpent: 0,
                        equipment: {
                            weapon: { name: "Binh Khí Thô 🪓", level: 1, rarity: "common", atk: 15 },
                            helmet: { name: "Mũ Sắt Thô 👑", level: 1, rarity: "common", hp: 50 },
                            armor:  { name: "Giáp Da Thô 🛡️", level: 1, rarity: "common", def: 5 },
                            boots:  { name: "Giày Thô 🥾", level: 1, rarity: "common", hp: 30 }
                        }
                    });
                    this.showFloatingSkillText(270, 300, `THU PHỤC TƯỚNG: ${dbInfo.name}! 🎉`, "#ffeb3b");
                    console.log(`Đã mở khóa Tướng mới: ${dbInfo.name}`);
                }
            }

            this.playerData.currentStage++; 
            this.playerData.stageProgress = 0;
            this.playerData.gameState = 'advancing';
            if (this.stateText) this.stateText.setText(">> ĐANG LEO ẢI <<").setFill('#2ecc71');
        } else {
            this.playerData.stageProgress++;
        }

        // Nhận tiền thưởng
        this.playerData.gold += this.playerData.currentStage * 15;
        this.goldText.setText(`Vàng: ${this.playerData.gold} 💰`);

        // BƠM ĐẦY MÁU TEAM KHI SANG ẢI MỚI
        this.playerData.lineup.forEach((heroId, index) => {
            if (!heroId) return;
            let heroState = this.playerData.ownedHeroes.find(h => h.id === heroId);
            if (heroState) {
                heroState.hp = this.HERO_DB[heroId].baseHp * heroState.level * (1 + (heroState.stars||0)*0.5); 
                let visual = this.heroVisuals[index];
                if (visual && visual.hpFill) {
                    this.tweens.add({ targets: visual.hpFill, width: 60, duration: 200 });

                     if (visual.sprite) visual.sprite.clearTint(); 

                }
            }
        });

        this.saveGame();
        
        // Gọi trận đấu mới
        this.time.delayedCall(800, () => this.spawnMonster());
    }

   recalculateCombatPower() {
        let teamAtk = 0;
        let teamHp = 0;

        // Quét qua 5 vị trí trong Đội hình xuất trận
        this.playerData.lineup.forEach(heroId => {
            if (!heroId) return;

            let heroState = this.playerData.ownedHeroes.find(h => h.id === heroId);
            let heroDb = this.HERO_DB[heroId];

            if (heroState) {
                // Sức mạnh gốc của tướng theo Level
                let starMultiplier = 1 + (heroState.stars * 0.5); // 1 sao = x1.5, 5 sao = x3.5 công lực!
                
                let heroAtk = heroDb.baseAtk * heroState.level * starMultiplier;
                let heroHp = heroDb.baseHp * heroState.level * starMultiplier;

                // Cộng dồn chỉ số từ 4 món trang bị cố định của con Tướng đó!
                if (heroState.equipment) {
                    for (let slot in heroState.equipment) {
                        let gear = heroState.equipment[slot];
                        if (slot === 'weapon') heroAtk += gear.atk;
                        if (slot === 'helmet' || slot === 'boots') heroHp += gear.hp;
                    }
                }

                teamAtk += heroAtk;
                teamHp += heroHp;
            }
        });

        // Công thức quy đổi lực chiến
        this.playerData.combatPower = Math.floor(teamAtk * 5 + teamHp * 1);
        if (this.cpText) {
            this.cpText.setText(`LỰC CHIẾN: ${this.playerData.combatPower}`);
        }
    }

    // =======================================================
    // GIAI ĐOẠN 4: UI MỞ RƯƠNG GACHA
    // =======================================================
    createChestPanel() {
        this.chestTexts = {};
        let startX = 80;
        
        ['bronze', 'silver', 'gold', 'platinum'].forEach((type, index) => {
            let cx = startX + (index * 125);
            let cy = 740;
            
            if (this.textures.exists(`chest_${type}`)) {
                this.add.sprite(cx, cy, `chest_${type}`).setDisplaySize(64, 64);
            } else {
                this.add.rectangle(cx, cy, 60, 60, 0x555555); 
            }
            
            this.add.text(cx, cy - 45, this.CHEST_DB[type].name, { font: 'bold 12px Arial', fill: this.CHEST_DB[type].color }).setOrigin(0.5);
            this.chestTexts[type] = this.add.text(cx, cy + 40, `SL: ${this.playerData.chests[type]}`, { font: 'bold 16px Arial', fill: '#fff' }).setOrigin(0.5);

            let btnOpen1 = this.add.rectangle(cx, cy + 80, 80, 30, 0x2ecc71).setInteractive({ useHandCursor: true });
            this.add.text(cx, cy + 80, 'Mở 1', { font: 'bold 14px Arial', fill: '#fff' }).setOrigin(0.5);
            btnOpen1.on('pointerdown', () => this.openChests(type, 1));

            let btnOpen10 = this.add.rectangle(cx, cy + 120, 80, 30, 0xe74c3c).setInteractive({ useHandCursor: true });
            this.add.text(cx, cy + 120, 'Mở Nhiều', { font: 'bold 14px Arial', fill: '#fff' }).setOrigin(0.5);
            btnOpen10.on('pointerdown', () => {
                let amountToOpen = Math.min(10, this.playerData.chests[type]); 
                if (amountToOpen > 0) this.openChests(type, amountToOpen);
            });
        });
    }

    openChests(type, amount) {
        //if (this.isPopupOpen || this.playerData.chests[type] < amount) return;
// Kiểm tra xem số lượng rương trong túi có đủ để mở hay không
        if (this.playerData.chests[type] < amount) {
            // Phát hiệu ứng chữ nổi cảnh báo
            this.showFloatingSkillText(270, 480, `THIẾU RƯƠNG ${this.CHEST_DB[type].name.toUpperCase()}! ❌`, "#ff3333");
            return; // Dừng lại luôn, không cho trừ rương hay mở quà!
        }

        this.playerData.chests[type] -= amount;
        this.chestTexts[type].setText(`SL: ${this.playerData.chests[type]}`);
        
        let rates = this.CHEST_DB[type].rates;
        let pointsGained = this.CHEST_DB[type].points * amount;
        
        this.playerData.chestPoints += pointsGained;
        this.chestPointText.setText(`ĐIỂM RƯƠNG: ${this.playerData.chestPoints} 🏆`);

        let lootSummary = { gold: 0, heroes: {} };

        for (let i = 0; i < amount; i++) {
            let rand = Math.random();
            let selectedRarity = null;

            if (rand <= rates.red) selectedRarity = 'red';
            else if (rand <= rates.red + rates.epic) selectedRarity = 'epic';

            if (selectedRarity) {
                let pool = this.heroPool[selectedRarity];
                let wonHeroId = pool[Math.floor(Math.random() * pool.length)];
                
                if (!lootSummary.heroes[wonHeroId]) lootSummary.heroes[wonHeroId] = 0;
                lootSummary.heroes[wonHeroId] += 10;
            } else {
                lootSummary.gold += Phaser.Math.Between(100, 300);
            }
        }

        for (let heroId in lootSummary.heroes) {
            let shardsGained = lootSummary.heroes[heroId];
            let existingHero = this.playerData.ownedHeroes.find(h => h.id === heroId);
            
            if (existingHero) {
                existingHero.shards += shardsGained;
            } else {
                let dbInfo = this.HERO_DB[heroId];


                  this.playerData.ownedHeroes.push({
                    id: heroId, 
                    level: 1, 
                    energy: 0, 
                    hp: dbInfo.baseHp, 
                    maxHp: dbInfo.baseHp, 
                    shards: shardsGained - 10,
                    goldSpent: 0,
                    equipment: {
                        weapon: { name: "Binh Khí Thô 🪓", level: 1, rarity: "common", atk: 15 },
                        helmet: { name: "Mũ Sắt Thô 👑", level: 1, rarity: "common", hp: 50 },
                        armor:  { name: "Giáp Da Thô 🛡️", level: 1, rarity: "common", def: 5 },
                        boots:  { name: "Giày Thô 🥾", level: 1, rarity: "common", hp: 30 }
                    }
                });
                this.showFloatingSkillText(270, 300, `CHIÊU MỘ THÀNH CÔNG: ${dbInfo.name}! 🎉`, "#ffeb3b");
            }
        }

        this.playerData.gold += lootSummary.gold;
        this.goldText.setText(`VÀNG: ${this.playerData.gold} 💰`);

        this.showLootPopup(amount, type, pointsGained, lootSummary);
    }

    showLootPopup(amount, type, pointsGained, lootSummary) {
        this.isPopupOpen = true; 
        let popup = this.add.container(0, 0).setDepth(700);

        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 480, 500, 0x111111).setStrokeStyle(4, 0xf1c40f);
        let title = this.add.text(270, 260, `MỞ ${amount} ${this.CHEST_DB[type].name.toUpperCase()}`, { font: 'bold 28px Arial', fill: '#f1c40f' }).setOrigin(0.5);
        let ptsText = this.add.text(270, 300, `+${pointsGained} Điểm Sự Kiện`, { font: 'bold 18px Arial', fill: '#2ecc71' }).setOrigin(0.5);
        
        popup.add([bgMask, board, title, ptsText]);

        let startY = 350;
        
        if (lootSummary.gold > 0) {
            popup.add(this.add.text(270, startY, `Nhận được: ${lootSummary.gold} Vàng 💰`, { font: '20px Arial', fill: '#fff' }).setOrigin(0.5));
            startY += 40;
        }

        let row = 0; let col = 0;
        for (let heroId in lootSummary.heroes) {
            let heroInfo = this.HERO_DB[heroId];
            let shards = lootSummary.heroes[heroId];
            let color = heroInfo.rarity === 'red' ? '#ff3333' : '#9c27b0';
            
            let hText = this.add.text(120 + (col * 300), startY + (row * 30), `${heroInfo.name} x${shards} Mảnh`, { font: 'bold 18px Arial', fill: color }).setOrigin(0.5);
            popup.add(hText);

            row++;
            if (row > 4) { row = 0; col++; } 
        }

        if (Object.keys(lootSummary.heroes).length === 0) {
            popup.add(this.add.text(270, startY + 50, `(Xui quá! Toàn rác, không rớt Tướng nào)`, { font: 'italic 16px Arial', fill: '#888' }).setOrigin(0.5));
        }

        let closeBtn = this.add.rectangle(270, 680, 150, 45, 0xe74c3c).setInteractive({ useHandCursor: true });
        let closeText = this.add.text(270, 680, 'XÁC NHẬN', { font: 'bold 18px Arial', fill: '#fff' }).setOrigin(0.5);
        
        closeBtn.on('pointerdown', () => {
            this.isPopupOpen = false; 
            popup.destroy();
        });
        
        popup.add([closeBtn, closeText]);
    }

    // =======================================================
    // CÁC HÀM TIỆN ÍCH HIỂN THỊ CHỮ NỔI (ĐÃ ĐƯỢC TÍCH HỢP OBJECT POOLING)
    // =======================================================

    // Hiển thị sát thương đỏ/vàng khi đánh trúng (Tái chế 100%)
    showDamageText(x, y, dmg, isClick = false, customColor = null) {
        let color = customColor ? customColor : (isClick ? '#f1c40f' : '#e74c3c'); 

        // 1. Tìm 1 đối tượng text đang "CHẾT" (đang ẩn) trong hồ chứa để hồi sinh
        let txt = this.damageTextPool.getFirstDead(false);

        if (!txt) {
            // Nếu hồ hết chỗ, tạo mới 1 đối tượng và nạp vào hồ (Chỉ tạo thêm khi thực sự thiếu)
            txt = this.add.text(0, 0, '', { font: 'bold 26px Impact', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
            this.damageTextPool.add(txt);
        }

        // 2. HỒI SINH đối tượng và gán chỉ số/tọa độ mới
        txt.setPosition(x, y);
        txt.setText(`-${dmg}`);
        txt.setColor(color);
        txt.setAlpha(1);
        txt.setActive(true);
        txt.setVisible(true);

        // 3. Chạy hoạt ảnh bay lên rồi TẮT HIỂN THỊ (Không Destroy)
        this.tweens.add({
            targets: txt,
            y: y - 60,
            alpha: 0,
            duration: 600,
            onComplete: () => {
                // CHỈ TẮT HOẠT ĐỘNG VÀ ẨN ĐI ĐỂ LẦN SAU DÙNG TIẾP (RECYCLE)
                txt.setActive(false);
                txt.setVisible(false);
            }
        });
    }

    // Hiển thị tên kỹ năng bay lơ lửng khi Tướng tung Nộ (Tái chế 100%)
    showFloatingSkillText(x, y, text, color) {
        // Tìm đối tượng chết trong hồ
        let txt = this.skillTextPool.getFirstDead(false);

        if (!txt) {
            txt = this.add.text(0, 0, '', { font: 'bold 18px Arial', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
            this.skillTextPool.add(txt);
        }

        // Hồi sinh và tái sử dụng
        txt.setPosition(x, y);
        txt.setText(text);
        txt.setColor(color);
        txt.setAlpha(1);
        txt.setActive(true);
        txt.setVisible(true);

        this.tweens.add({ 
            targets: txt, 
            y: y - 80, 
            alpha: 0, 
            duration: 1200, 
            onComplete: () => {
                // TẮT HOẠT ĐỘNG VÀ ẨN ĐI (RECYCLE)
                txt.setActive(false);
                txt.setVisible(false);
            } 
        });
    }

    saveGame() {
        let saveData = JSON.stringify(this.playerData);
        localStorage.setItem('saltedHeroesSave', saveData);
        console.log("💾 [HỆ THỐNG]: Đã Auto-save tiến trình game.");
    }

    // =======================================================
    // 8. POPUP QUẢN LÝ TƯỚNG LĨNH & NÂNG CẤP NHANH (REBIRTH)
    // =======================================================
   // =======================================================
    // 8. HỆ THỐNG POPUP ĐỘC LẬP (MENU CHỨC NĂNG 2.0)
    // =======================================================

    // --- POPUP 1: QUẢN LÝ TƯỚNG LĨNH (MẶC ĐỒ, LÊN CẤP, TÁI SINH) ---
   // =======================================================
    // 8. POPUP QUẢN LÝ TƯỚNG LĨNH (BẢN TỰ PHÒNG THỦ KHÔNG THỂ LỖI)
    // =======================================================
   // =======================================================
    // 8. POPUP TƯỚNG LĨNH (BẢN MỚI: PHÂN TRANG BẰNG MŨI TÊN CHẮC CHẮN 100%)
    // =======================================================
    showHeroManagerPopup() {
        if (this.isPopupOpen) return;
        this.isPopupOpen = true;

        let popup = this.add.container(0, 0).setDepth(600);
        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 500, 650, 0x2c3e50).setStrokeStyle(4, 0x1abc9c);
        popup.add([bgMask, board]);

        let selectedHero = this.playerData.ownedHeroes[0];

        // --- HỆ THỐNG PHÂN TRANG (PAGINATION) ---
        let itemsPerPage = 5; // Hiển thị tối đa 5 tướng mỗi trang
        let currentPage = 0;
        let totalPages = Math.ceil(this.playerData.ownedHeroes.length / itemsPerPage);

        let listContainer = this.add.container(0, 0);
        popup.add(listContainer);

        const drawHeroList = () => {
            listContainer.removeAll(true);
            
            // Lấy danh sách tướng sẽ vẽ cho Trang Hiện Tại
            let startIndex = currentPage * itemsPerPage;
            let endIndex = Math.min(startIndex + itemsPerPage, this.playerData.ownedHeroes.length);
            let pageHeroes = this.playerData.ownedHeroes.slice(startIndex, endIndex);

            pageHeroes.forEach((hero, index) => {
                let dbInfo = this.HERO_DB[hero.id];
                let isSelected = hero.id === selectedHero.id;
                
                // Trải đều 5 ô tướng từ trên xuống dưới (Kẹp giữa 2 mũi tên)
                let py = 240 + (index * 80); 
                
                let btn = this.add.rectangle(85, py, 90, 60, isSelected ? 0x1abc9c : 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(2, 0xffffff);
                let nameTxt = this.add.text(85, py, dbInfo.name, { font: 'bold 11px Arial', fill: '#fff', align: 'center', wordWrap: { width: 85 } }).setOrigin(0.5);

                btn.on('pointerdown', () => {
                    selectedHero = hero;
                    drawHeroList();
                    drawCenterHeroInfo();
                });
                
                listContainer.add([btn, nameTxt]);
            });

            // VẼ MŨI TÊN LÊN/XUỐNG VÀ HIỂN THỊ SỐ TRANG
            let pageText = this.add.text(85, 175, `${currentPage + 1} / ${totalPages}`, { font: 'bold 12px Arial', fill: '#f1c40f' }).setOrigin(0.5);
            listContainer.add(pageText);

            if (currentPage > 0) {
                let upBtn = this.add.triangle(85, 195, 0, 10, 10, -5, 20, 10, 0xff9800).setInteractive({ useHandCursor: true });
                upBtn.on('pointerdown', () => {
                    currentPage--;
                    drawHeroList();
                });
                listContainer.add(upBtn);
            }

            if (currentPage < totalPages - 1) {
                let downBtn = this.add.triangle(85, 645, 0, -10, 10, 5, 20, -10, 0xff9800).setInteractive({ useHandCursor: true });
                downBtn.on('pointerdown', () => {
                    currentPage++;
                    drawHeroList();
                });
                listContainer.add(downBtn);
            }
        };

        // ... (GIỮ NGUYÊN TOÀN BỘ PHẦN DRAW CENTER HERO CỦA CẬU BÊN DƯỚI) ...
        let infoContainer = this.add.container(0, 0);
        popup.add(infoContainer);

        const drawCenterHeroInfo = () => {
            infoContainer.removeAll(true);
            let dbInfo = this.HERO_DB[selectedHero.id];

            let portrait = this.add.sprite(220, 280, selectedHero.id).setDisplaySize(110, 110);
            
            let starsText = "⭐".repeat(selectedHero.stars || 0);
            let nameTxt = this.add.text(220, 355, `${dbInfo.name} ${starsText}\nLevel: ${selectedHero.level}`, { 
                font: 'bold 16px Arial', fill: '#f1c40f', align: 'center' 
            }).setOrigin(0.5);
            infoContainer.add([portrait, nameTxt]);

            let gearSlots = ['weapon', 'helmet', 'armor', 'boots'];
            let gearNames = { weapon: 'VŨ KHÍ ⚔️', helmet: 'MŨ 👑', armor: 'GIÁP 🛡️', boots: 'GIÀY 🥾' };
            
            gearSlots.forEach((slot, index) => {
                let py = 210 + (index * 85);
                let gear = selectedHero.equipment[slot];

                let gearBox = this.add.rectangle(390, py, 140, 70, 0x34495e).setStrokeStyle(2, 0xffeb3b);
                let gearLabel = this.add.text(390, py - 20, gearNames[slot], { font: 'bold 11px Arial', fill: '#bdc3c7' }).setOrigin(0.5);
                let gearLevel = this.add.text(390, py, `Lv.${gear.level}`, { font: 'bold 14px Arial', fill: '#fff' }).setOrigin(0.5);
                
                let statName = slot === 'weapon' ? 'Công' : (slot === 'armor' ? 'Thủ' : 'Máu');
                let statVal = slot === 'weapon' ? gear.atk : (slot === 'armor' ? gear.def : gear.hp);
                let gearStat = this.add.text(390, py + 18, `${statName}: +${statVal}`, { font: '11px Arial', fill: '#2ecc71' }).setOrigin(0.5);

                infoContainer.add([gearBox, gearLabel, gearLevel, gearStat]);
            });

            // NÚT ĐỘT PHÁ TĂNG SAO
            let shardCosts = [10, 20, 30, 50, 100]; 
            let goldCosts = [1000, 2000, 4000, 8000, 15000]; 
            let curStar = selectedHero.stars || 0;

            let starBtnColor = (selectedHero.shards >= shardCosts[curStar] && this.playerData.gold >= goldCosts[curStar]) ? 0xe74c3c : 0x7f8c8d;
            let starBtnText = curStar >= 5 ? "TỐI ĐA SAO" : `TĂNG SAO: ${selectedHero.shards}/${shardCosts[curStar]} mảnh tướng`;

            let starBtn = this.add.rectangle(230, 440, 180, 40, curStar >= 5 ? 0x7f8c8d : starBtnColor).setInteractive({ useHandCursor: true });
            let starLabel = this.add.text(230, 440, starBtnText, { font: 'bold 13px Arial', fill: '#fff' }).setOrigin(0.5);

            if (curStar < 5) {
                let goldCostTxt = this.add.text(230, 465, `Tốn: ${goldCosts[curStar]} vàng`, { font: 'bold 11px Arial', fill: '#f1c40f' }).setOrigin(0.5);
                infoContainer.add(goldCostTxt);
            }

            starBtn.on('pointerdown', () => {
                if (curStar >= 5) return;
                let reqShards = shardCosts[curStar];
                let reqGold = goldCosts[curStar];

                if (selectedHero.shards >= reqShards && this.playerData.gold >= reqGold) {
                    this.playerData.gold -= reqGold;
                    selectedHero.shards -= reqShards;
                    selectedHero.stars = curStar + 1;
                    selectedHero.goldSpent += reqGold; 

                    this.goldText.setText(`Vàng: ${this.playerData.gold}`);
                    this.recalculateCombatPower();
                    this.saveGame();
                    
                    this.showFloatingSkillText(220, 280, "TĂNG SAO THÀNH CÔNG! ⭐", "#ffeb3b");
                    drawCenterHeroInfo(); 
                } else {
                    this.showFloatingSkillText(220, 280, "THIẾU VÀNG HOẶC MẢNH! ❌", "#ff3333");
                }
            });

            let lvlUpBtn = this.add.rectangle(230, 510, 180, 40, 0xf1c40f).setInteractive({ useHandCursor: true });
            let lvlUpText = this.add.text(230, 510, `LÊN CẤP: ${selectedHero.level * 150} 💰`, { font: 'bold 13px Arial', fill: '#111' }).setOrigin(0.5);
            lvlUpBtn.on('pointerdown', () => {
                let cost = selectedHero.level * 150;
                if (this.playerData.gold >= cost) {
                    this.playerData.gold -= cost;
                    selectedHero.level++;
                    selectedHero.goldSpent += cost;
                    this.goldText.setText(`Vàng: ${this.playerData.gold}`);
                    this.recalculateCombatPower();
                    this.saveGame();
                    drawCenterHeroInfo();
                } else {
                    this.showFloatingSkillText(230, 500, "THIẾU VÀNG!", "#ff0000");
                }
            });

            let upgradeBtn = this.add.rectangle(230, 570, 180, 40, 0x4caf50).setInteractive({ useHandCursor: true });
            let upgradeText = this.add.text(230, 570, 'NÂNG NHANH ĐỒ', { font: 'bold 15px Arial', fill: '#fff' }).setOrigin(0.5);
            upgradeBtn.on('pointerdown', () => {
                this.upgradeHeroGearOneClick(selectedHero);
                drawCenterHeroInfo();
            });

            let rebirthBtn = this.add.rectangle(230, 630, 180, 40, 0x9b59b6).setInteractive({ useHandCursor: true });
            let rebirthText = this.add.text(230, 630, '♻️ TÁI SINH TƯỚNG', { font: 'bold 15px Arial', fill: '#fff' }).setOrigin(0.5);
            rebirthBtn.on('pointerdown', () => {
                this.rebirthHero(selectedHero);
                drawCenterHeroInfo();
                drawHeroList();
            });

            let rColors = this.rarityColors || { common: '#ffffff', uncommon: '#4caf50', rare: '#2196f3', epic: '#9c27b0', legendary: '#ff9800', mythic: '#f44336' };
            let rNames = this.rarityNames || { common: 'Thường', uncommon: 'Ưu Tú', rare: 'Hiếm', epic: 'Ưu Việt', legendary: 'Huyền Thoại', mythic: 'Thần Thoại' };

            let skillBox = this.add.rectangle(390, 580, 140, 140, 0x111111).setStrokeStyle(2, 0x1abc9c);
            let skillTitle = this.add.text(390, 520, "CHIÊU THỨC", { font: 'bold 12px Arial', fill: '#1abc9c' }).setOrigin(0.5);
            
            let rarityColorHex = rColors[dbInfo.rarity];
            let skillRarity = this.add.text(390, 542, `Phẩm: ${rNames[dbInfo.rarity]}`, { font: 'bold 11px Arial', fill: rarityColorHex }).setOrigin(0.5);
            let skillDesc = this.add.text(328, 560, dbInfo.desc, { font: '10px Arial', fill: '#ffffff', lineSpacing: 3, wordWrap: { width: 125 } });

            infoContainer.add([starBtn, starLabel, upgradeBtn, upgradeText, rebirthBtn, rebirthText, lvlUpBtn, lvlUpText, skillBox, skillTitle, skillRarity, skillDesc]);
        };

        drawHeroList();
        drawCenterHeroInfo();

        let closeBtn = this.add.rectangle(270, 750, 150, 45, 0xe74c3c).setInteractive({ useHandCursor: true });
        let closeText = this.add.text(270, 750, 'XÁC NHẬN', { font: 'bold 18px Arial', fill: '#fff' }).setOrigin(0.5);
        closeBtn.on('pointerdown', () => {
            this.isPopupOpen = false;
            this.recalculateCombatPower();
            popup.destroy();
        });
        popup.add([closeBtn, closeText]);
    }

    upgradeHeroGearOneClick(hero) {
        let gearSlots = ['weapon', 'helmet', 'armor', 'boots'];
        let updated = false;

        for (let i = 0; i < 50; i++) {
            let lowestGear = gearSlots.reduce((prev, curr) => {
                return (hero.equipment[curr].level < hero.equipment[prev].level) ? curr : prev;
            });

            let gear = hero.equipment[lowestGear];
            let cost = gear.level * 50;

            if (gear.level < hero.level && this.playerData.gold >= cost) {
                this.playerData.gold -= cost;
                hero.goldSpent += cost;
                gear.level++;
                
                if (lowestGear === 'weapon') gear.atk += 15;
                if (lowestGear === 'helmet') gear.hp += 60;
                if (lowestGear === 'armor') gear.def += 5;
                if (lowestGear === 'boots') gear.hp += 40;

                updated = true;
            } else {
                break;
            }
        }

        if (updated) {
            this.goldText.setText(`Vàng: ${this.playerData.gold}`);
            this.recalculateCombatPower();
            this.saveGame();
        }
    }

    rebirthHero(hero) {
          if (hero.level <= 1 && hero.equipment.weapon.level <= 1 && (!hero.stars || hero.stars === 0)) return;

        this.playerData.gold += hero.goldSpent;
        hero.goldSpent = 0;
        hero.level = 1;
        hero.energy = 0;
        hero.stars = 0; // <-- ĐÃ THÊM: Đưa số sao về 0

        let gearSlots = ['weapon', 'helmet', 'armor', 'boots'];
        gearSlots.forEach(slot => {
            hero.equipment[slot].level = 1;
            if (slot === 'weapon') hero.equipment[slot].atk = 15;
            if (slot === 'helmet') hero.equipment[slot].hp = 50;
            if (slot === 'armor') hero.equipment[slot].def = 5;
            if (slot === 'boots') hero.equipment[slot].hp = 30;
        });

        this.goldText.setText(`Vàng: ${this.playerData.gold}`);
        this.recalculateCombatPower();
        this.saveGame();
    }

    // --- POPUP 2: MỞ RƯƠNG GACHA KIỂU MỚI (CHỈ HIỆN KHI BẤM NÚT) ---
    showChestPopup() {
        if (this.isPopupOpen) return;
        this.isPopupOpen = true;

        let popup = this.add.container(0, 0).setDepth(600);
        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 500, 600, 0x1a1c1a).setStrokeStyle(4, 0x2196f3);
        popup.add([bgMask, board]);

        let title = this.add.text(270, 220, "HÒM RƯƠNG PHONG PHÚ", { font: 'bold 24px Arial', fill: '#2196f3' }).setOrigin(0.5);
        popup.add(title);

        this.chestTexts = {};
        let startX = 135;
        let startY = 320;

        ['bronze', 'silver', 'gold', 'platinum'].forEach((type, index) => {
            let col = index % 2;
            let row = Math.floor(index / 2);
            
            let cx = startX + (col * 270);
            let cy = startY + (row * 180);

            let chestSprite = this.add.sprite(cx, cy, `chest_${type}`).setDisplaySize(80, 80);
            let label = this.add.text(cx, cy - 60, this.CHEST_DB[type].name, { font: 'bold 14px Arial', fill: this.CHEST_DB[type].color }).setOrigin(0.5);
            this.chestTexts[type] = this.add.text(cx, cy + 50, `SL: ${this.playerData.chests[type]}`, { font: 'bold 14px Arial', fill: '#fff' }).setOrigin(0.5);

            let btnOpen1 = this.add.rectangle(cx - 50, cy + 85, 80, 30, 0x2ecc71).setInteractive({ useHandCursor: true });
            let t1 = this.add.text(cx - 50, cy + 85, 'Mở 1', { font: 'bold 12px Arial', fill: '#fff' }).setOrigin(0.5);
            btnOpen1.on('pointerdown', () => {
                this.openChests(type, 1);
                this.chestTexts[type].setText(`SL: ${this.playerData.chests[type]}`);
            });

            let btnOpen10 = this.add.rectangle(cx + 50, cy + 85, 80, 30, 0xe74c3c).setInteractive({ useHandCursor: true });
            let t10 = this.add.text(cx + 50, cy + 85, 'Mở 10', { font: 'bold 12px Arial', fill: '#fff' }).setOrigin(0.5);
            btnOpen10.on('pointerdown', () => {
                let amt = Math.min(10, this.playerData.chests[type]);
                if (amt > 0) {
                    this.openChests(type, amt);
                    this.chestTexts[type].setText(`SL: ${this.playerData.chests[type]}`);
                }
            });

            popup.add([chestSprite, label, this.chestTexts[type], btnOpen1, t1, btnOpen10, t10]);
        });

        let closeBtn = this.add.rectangle(270, 740, 150, 45, 0xe74c3c).setInteractive({ useHandCursor: true });
        let closeText = this.add.text(270, 740, 'XÁC NHẬN', { font: 'bold 18px Arial', fill: '#fff' }).setOrigin(0.5);
        closeBtn.on('pointerdown', () => {
            this.isPopupOpen = false;
            popup.destroy();
        });
        popup.add([closeBtn, closeText]);
    }

    // --- POPUP 3: CỬA HÀNG TIỆM TẠP HÓA ---
    showShopPopup() {
        if (this.isPopupOpen) return;
        this.isPopupOpen = true;

        let popup = this.add.container(0, 0).setDepth(600);
        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 500, 600, 0x1a1c1a).setStrokeStyle(4, 0xf1c40f);
        popup.add([bgMask, board]);

        let title = this.add.text(270, 220, "TIỆM TẠP HÓA CÁ MUỐI", { font: 'bold 24px Arial', fill: '#f1c40f' }).setOrigin(0.5);
        popup.add(title);

        const shopItems = [
            { type: 'chest', id: 'bronze', name: 'Rương Đồng', cost: 200, img: 'chest_bronze' },
            { type: 'chest', id: 'silver', name: 'Rương Bạc', cost: 800, img: 'chest_silver' },
            { type: 'chest', id: 'gold', name: 'Rương Vàng', cost: 3000, img: 'chest_gold' },
            { type: 'stone', id: 'advance', name: '10x Đá Đột Phá', cost: 1000, img: 'particle' } 
        ];

        shopItems.forEach((item, index) => {
            let py = 280 + (index * 110);
            let card = this.add.rectangle(270, py, 420, 90, 0x34495e).setStrokeStyle(2, 0xffffff);
            
            let iconImg;
            if (this.textures.exists(item.img)) {
                iconImg = this.add.image(110, py, item.img).setDisplaySize(60, 60);
            } else {
                iconImg = this.add.rectangle(110, py, 50, 50, 0x222222);
            }

            let nameTxt = this.add.text(170, py - 15, item.name, { font: 'bold 16px Arial', fill: '#fff' });
            let costTxt = this.add.text(170, py + 15, `Giá: ${item.cost} 💰`, { font: '14px Arial', fill: '#f1c40f' });

            let buyBtn = this.add.rectangle(400, py, 100, 40, 0xe67e22).setInteractive({ useHandCursor: true });
            let buyTxt = this.add.text(400, py, 'MUA', { font: 'bold 16px Arial', fill: '#fff' }).setOrigin(0.5);

            buyBtn.on('pointerdown', () => {
                if (this.playerData.gold >= item.cost) {
                    this.playerData.gold -= item.cost;
                    this.goldText.setText(`Vàng: ${this.playerData.gold}`);

                    if (item.type === 'chest') {
                        this.playerData.chests[item.id]++;
                    } else {
                        this.playerData.advanceStones += 10;
                        this.chestPointText.setText(`Đá Đột Phá: ${this.playerData.advanceStones} 💎`);
                    }

                    this.saveGame();
                    this.showFloatingSkillText(270, py, "MUA THÀNH CÔNG! 🎉", "#2ecc71");
                } else {
                    this.showFloatingSkillText(270, py, "THIẾU VÀNG! ❌", "#ff3333");
                }
            });

            popup.add([card, iconImg, nameTxt, costTxt, buyBtn, buyTxt]);
        });

        let closeBtn = this.add.rectangle(270, 740, 150, 45, 0xe74c3c).setInteractive({ useHandCursor: true });
        let closeText = this.add.text(270, 740, 'HỒI CUNG', { font: 'bold 18px Arial', fill: '#fff' }).setOrigin(0.5);
        closeBtn.on('pointerdown', () => {
            this.isPopupOpen = false;
            popup.destroy();
        });
        popup.add([closeBtn, closeText]);
    }

    // --- POPUP 4: TRẬN PHÁP ĐỘI HÌNH (CẤM TRÙNG LẶP) ---
   showLineupPopup() {
        if (this.isPopupOpen) return;
        this.isPopupOpen = true;

        let popup = this.add.container(0, 0).setDepth(600);
        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 500, 650, 0x1a1c1a).setStrokeStyle(4, 0x2ecc71);
        popup.add([bgMask, board]);

        let title = this.add.text(270, 210, "ĐỘI HÌNH XUẤT TRẬN", { font: 'bold 24px Arial', fill: '#2ecc71' }).setOrigin(0.5);
        popup.add(title);

        let selectedSlotIndex = null; 

        let slotsContainer = this.add.container(0, 0);
        popup.add(slotsContainer);

        const drawSlotList = () => {
            slotsContainer.removeAll(true);
            const positions = [
                { x: 180, y: 300, name: "Tiền Tuyến 1" }, 
                { x: 360, y: 300, name: "Tiền Tuyến 2" }, 
                { x: 100, y: 400, name: "Hậu Phương 3" }, 
                { x: 270, y: 400, name: "Hậu Phương 4" }, 
                { x: 450, y: 400, name: "Hậu Phương 5" }
            ];

            this.playerData.lineup.forEach((heroId, index) => {
                let pos = positions[index];
                let isSelected = selectedSlotIndex === index;
                
                // 1. Vẽ khung gỗ nền TRƯỚC
                let bgBox = this.add.rectangle(pos.x, pos.y, 80, 80, isSelected ? 0x2ecc71 : 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(2, 0xffffff);
                slotsContainer.add(bgBox);

                // 2. Vẽ ảnh Tướng ĐÈ LÊN TRÊN khung gỗ
                if (heroId && this.textures.exists(heroId)) {
                    let img = this.add.image(pos.x, pos.y, heroId).setDisplaySize(60, 60);
                    slotsContainer.add(img);
                }

                // 3. Vẽ chữ tên Tướng nổi lên trên cùng
                let labelTxt = heroId ? this.HERO_DB[heroId].name : "Trống";
                let txt = this.add.text(pos.x, pos.y + 50, labelTxt, { font: 'bold 11px Arial', fill: '#fff' }).setOrigin(0.5);
                slotsContainer.add(txt);
                
                bgBox.on('pointerdown', () => {
                    selectedSlotIndex = index;
                    drawSlotList();
                    drawAvailableHeroes();
                });
            });
        };

        let listContainer = this.add.container(0, 0);
        popup.add(listContainer);

       const drawAvailableHeroes = () => {
            listContainer.removeAll(true);
            if (selectedSlotIndex === null) {
                listContainer.add(this.add.text(270, 560, "(Hãy chọn 1 Slot trận pháp ở trên)", { font: 'italic 16px Arial', fill: '#888' }).setOrigin(0.5));
                return;
            }

            this.playerData.ownedHeroes.forEach((hero, index) => {
                let dbInfo = this.HERO_DB[hero.id];
                
                // --- TOÁN HỌC LƯỚI ĐA CỘT: Xếp tối đa 4 tướng trên 1 hàng dọc ---
                let col = index % 4; // Chia dư cho 4 để tính cột (Từ 0 đến 3)
                let row = Math.floor(index / 4); // Chia lấy nguyên để tính hàng (Tự động xuống hàng)
                
                let px = 105 + (col * 110); // Căn lề trái 105, mỗi ô cách nhau 110px
                let py = 530 + (row * 85);  // Đẩy nhẹ lên trên, mỗi hàng cách nhau 85px

                // 1. Vẽ khung nút gỗ trước
                let btn = this.add.rectangle(px, py, 95, 75, 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(1, 0xffffff);
                listContainer.add(btn);

                // 2. Vẽ ảnh tướng đè lên trên nút gỗ
                if (this.textures.exists(hero.id)) {
                    let img = this.add.image(px, py - 10, hero.id).setDisplaySize(45, 45);
                    listContainer.add(img);
                }

                // 3. Vẽ chữ tên tướng
                let txt = this.add.text(px, py + 24, dbInfo.name, { font: 'bold 10px Arial', fill: '#fff' }).setOrigin(0.5);
                listContainer.add(txt);

                btn.on('pointerdown', () => {
                    let alreadyInLineupIndex = this.playerData.lineup.indexOf(hero.id);
                    if (alreadyInLineupIndex !== -1) {
                        this.playerData.lineup[alreadyInLineupIndex] = this.playerData.lineup[selectedSlotIndex];
                    }
                    this.playerData.lineup[selectedSlotIndex] = hero.id;

                    this.recalculateCombatPower();
                    this.saveGame();
                    
                    selectedSlotIndex = null; 
                    drawSlotList();
                    drawAvailableHeroes();
                });
            });
        };

        drawSlotList();
        drawAvailableHeroes();

        let closeBtn = this.add.rectangle(270, 740, 150, 45, 0xe74c3c).setInteractive({ useHandCursor: true });
        let closeText = this.add.text(270, 740, 'XÁC NHẬN', { font: 'bold 18px Arial', fill: '#fff' }).setOrigin(0.5);
        closeBtn.on('pointerdown', () => {
            this.isPopupOpen = false;
            this.renderLineupUI(); // KHÔI PHỤC VẼ LẠI ĐỘI HÌNH ĐỒ HỌA MỚI NGOÀI MÀN HÌNH CHÍNH!
            popup.destroy();
        });
        popup.add([closeBtn, closeText]);
    }
}