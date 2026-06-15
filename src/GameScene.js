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
        this.clickArea = this.add.rectangle(270, 250, 540, 300, 0x000000, 0.01).setInteractive({ useHandCursor: true });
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
            { x: 180, y: 400 }, { x: 360, y: 400 }, // Hàng trước
            { x: 90,  y: 500 }, { x: 270, y: 500 }, { x: 450, y: 500 } // Hàng sau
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

    spawnMonster() {
        if (this.monsterSprite) {
            this.tweens.killTweensOf(this.monsterSprite);
            this.monsterSprite.destroy();
        }
        if (this.monsterHpBar) this.monsterHpBar.destroy();
        if (this.monsterHpBg) this.monsterHpBg.destroy();
        if (this.monsterHpText) this.monsterHpText.destroy();

        let isBoss = this.playerData.stageProgress >= 5;
        this.playerData.isBossStage = isBoss;

        if (isBoss) {
            let bossId = "hero_1"; 
            let bossDb = this.HERO_DB[bossId];
            
            this.currentMonster = {
                id: bossId, name: "BOSS " + bossDb.name, isBoss: true, isStunned: false,
                maxHp: bossDb.baseHp * 10 * this.playerData.currentStage,
                hp: bossDb.baseHp * 10 * this.playerData.currentStage,
                atk: 35 * this.playerData.currentStage 
            };
            
            if (this.textures.exists(bossId)) {
                this.monsterSprite = this.add.sprite(270, 200, bossId).setDisplaySize(120, 120).setTint(0xff5555).setDepth(5);
            } else {
                this.monsterSprite = this.add.rectangle(270, 200, 100, 100, 0xff5555).setDepth(5);
            }
        } else {
            this.currentMonster = {
                id: "mob", name: "Lính Lác", isBoss: false, isStunned: false,
                maxHp: 500 * this.playerData.currentStage,
                hp: 500 * this.playerData.currentStage,
                atk: 15 * this.playerData.currentStage
            };
            
            if (this.textures.exists('mob_1')) {
                this.monsterSprite = this.add.sprite(270, 200, 'mob_1').setDisplaySize(80, 80).setDepth(5);
            } else {
                this.monsterSprite = this.add.rectangle(270, 200, 60, 60, 0x888888).setDepth(5);
            }
        }

        this.monsterHpBg = this.add.rectangle(270, 130, 200, 15, 0x333333).setDepth(5);
        this.monsterHpBar = this.add.rectangle(170, 130, 200, 15, 0xe74c3c).setOrigin(0, 0.5).setDepth(6); 
        this.monsterHpText = this.add.text(270, 130, `${this.currentMonster.hp}/${this.currentMonster.maxHp}`, { font: 'bold 11px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(7);
        this.stageText.setText(isBoss ? `ẢI ${this.playerData.currentStage} - BOSS` : `ẢI ${this.playerData.currentStage} - Lính (${this.playerData.stageProgress}/5)`);
    }

    // =======================================================
    // AUTO BATTLE & ULTIMATE SKILL
    // =======================================================
   executeAutoBattle() {
        if (!this.currentMonster || this.currentMonster.hp <= 0 || this.isPopupOpen) return;

           // --- ĐÃ THÊM: HIỆU ỨNG THIÊU ĐỐT CỦA CHU DU (DoT) ---
        if (this.currentMonster.isBurning && this.currentMonster.isBurning > 0) {
            let dotDmg = Math.floor(this.currentMonster.maxHp * 0.05); // Trừ 5% máu tối đa quái mỗi hiệp
            this.currentMonster.hp -= dotDmg;
            this.currentMonster.isBurning--;
            
            this.updateMonsterHpBar();
            this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 80, `${dotDmg} 🔥`, false, '#ff5722');
        }

        let totalDamage = 0;
        let isUltimateTriggered = false; 

        this.heroVisuals.forEach(visual => {
            let heroState = this.playerData.ownedHeroes.find(h => h.id === visual.id);
            let heroDb = this.HERO_DB[visual.id];
            if (!heroState || heroState.hp <= 0) return;

            // SÁT THƯƠNG THỰC TẾ = (Công Gốc Tướng * Level) + Công của riêng Vũ Khí con tướng đó!
             let realAtk = (heroDb.baseAtk * heroState.level);
            if (heroState.equipment && heroState.equipment.weapon) {
                realAtk += heroState.equipment.weapon.atk;
            }
            
            heroState.energy += 25; 

            if (heroState.energy >= 100) {
                heroState.energy = 0; 
                this.castHeroUltimate(heroState, visual, realAtk); // Truyền Công thực tế vào đây!
                isUltimateTriggered = true;
            } else {
                this.currentMonster.hp -= realAtk;
                this.updateMonsterHpBar();
                this.tweens.add({ targets: visual.sprite, y: visual.originalY - 20, yoyo: true, duration: 150 });
            }

            this.tweens.add({ targets: visual.energyFill, width: (heroState.energy/100) * 60, duration: 200 });
            totalDamage += realAtk;
        });

        if (totalDamage > 0) {
            let txt = this.add.text(270, 200, `-${totalDamage}`, { font: 'bold 26px Impact', fill: '#f1c40f', stroke: '#000', strokeThickness: 3 }).setOrigin(0.5);
            this.tweens.add({ targets: txt, y: txt.y - 50, alpha: 0, duration: 800, onComplete: () => txt.destroy() });
            
            this.tweens.add({ targets: this.monsterSprite, y: 190, yoyo: true, duration: 50 });
            this.monsterSprite.setTint(0xff0000);
            this.time.delayedCall(100, () => this.monsterSprite.clearTint());
        }

        if (isUltimateTriggered) {
            this.cameras.main.shake(150, 0.015);
            this.cameras.main.flash(100, 255, 255, 255, 0.2); 
        }

        this.checkMonsterDeath();
    }

   castHeroUltimate(heroState, visual, baseDmg) {
        let finalDmg = baseDmg;
        let skillName = "";
        let color = "#ffffff";

        // Tích lũy linh khí cho Tư Mã Ý mỗi khi có người ra chiêu
        this.simaYiBuffCount++;

        switch (heroState.id) {
            case "hero_1": // LỮ BỐ (TÂM MA LẬT KÈO)
                skillName = "TÂM MA PHÁP DIỆT";
                // Nếu máu dưới 30%, sát thương tăng x4 và hút máu 50%!
                let isTamMa = (heroState.hp / heroState.maxHp) < 0.3;
                if (isTamMa) {
                    finalDmg = baseDmg * 4;
                    color = "#ff1111"; // Màu đỏ máu rực lửa
                    this.showFloatingSkillText(visual.sprite.x, visual.sprite.y - 70, "HÓA ĐIÊN TÂM MA! 😈", "#ff1111");
                    
                    // Hút máu 50% sát thương gây ra
                    let heal = Math.floor(finalDmg * 0.5);
                    heroState.hp = Math.min(heroState.maxHp, heroState.hp + heal);
                    this.showDamageText(visual.sprite.x, visual.sprite.y, `+${heal} HP`, false, '#2ecc71');
                } else {
                    finalDmg = baseDmg * 2;
                    color = "#ff5555";
                }
                break;

            case "hero_2": // TRƯƠNG PHI (HUYỀN THOẠI HÚ GIÁP)
                skillName = "GA TRỜI SẤM SÉT"; 
                finalDmg = baseDmg * 2; 
                heroState.isDefBuffed = 3; // Buff giáp trong 3 hiệp
                color = "#ff9800";
                this.showDamageText(visual.sprite.x, visual.sprite.y - 40, "GIÁP ⬆", "#3498db");
                break;

            case "hero_3": // TƯ MÃ Ý (PHÁP SƯ VÔ HẠN TÍCH LŨY)
                skillName = "U MINH QUỶ HỎA"; 
                let multiplier = 3 + (this.simaYiBuffCount * 0.15); // x3 + 15% mỗi lần có người tung chiêu
                finalDmg = Math.floor(baseDmg * multiplier); 
                color = "#9c27b0";
                break;

            case "hero_4": // CHU DU (HỎA THIÊU TOÀN DIỆN - DoT)
                skillName = "HỎA THIÊU XÍCH BÍCH";
                finalDmg = baseDmg * 2;
                color = "#ff5722";
                // Áp dụng thiêu đốt lên quái vật trong 3 hiệp (DoT)
                this.currentMonster.isBurning = 3;
                this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "THIÊU ĐỐT! 🔥", "#ff5722");
                break;

            case "hero_5": // QUAN VŨ (NHẤT KÍCH TẤT SÁT - RESET NỘ)
                skillName = "THANH LONG TIỄN"; 
                finalDmg = baseDmg * 4; 
                color = "#ff3333";
                if (this.currentMonster.hp - finalDmg <= 0) {
                    heroState.energy = 100;
                    this.time.delayedCall(400, () => {
                        this.showDamageText(visual.sprite.x, visual.sprite.y - 40, "RESET NỘ!", "#ffeb3b");
                    });
                }
                break;

            case "hero_6": // TÔN SÁCH (SÁT THỦ XUYÊN GIÁP)
                skillName = "BÁ VƯƠNG KÍCH";
                // Sát thương x3.5, hoàn toàn bỏ qua phòng thủ của Quái/Boss!
                finalDmg = Math.floor(baseDmg * 3.5) + this.currentMonster.def; 
                color = "#e74c3c";
                this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "XUYÊN THỦ! 🛡️❌", "#e74c3c");
                break;

            case "hero_7": // GIA CÁT LƯỢNG (THẦN KHỐNG CHẾ)
                skillName = "KỲ MÔN ĐỘN GIÁP"; 
                finalDmg = baseDmg * 2; 
                color = "#2196f3";
                if (Math.random() < 0.4) {
                    this.currentMonster.isStunned = true;
                    this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "💫 CHOÁNG!", "#2196f3");
                }
                break;

            case "hero_8": // QUÁCH GIA (PHÁP SƯ ĐÓNG BĂNG)
                skillName = "DI KẾ ĐỊNH LIÊU ĐÔNG";
                finalDmg = baseDmg * 2.5;
                color = "#00bcd4";
                if (Math.random() < 0.4) {
                    this.currentMonster.isStunned = true;
                    this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "❄️ ĐÓNG BĂNG!", "#00bcd4");
                }
                break;

            case "hero_9": // THÁI VĂN CƠ (KHỐNG CHẾ ĐƠN CỰC MẠNH)
                skillName = "HỒ GIA THẬP BÁT ĐIỆP";
                finalDmg = baseDmg * 2;
                color = "#00e5ff";
                if (Math.random() < 0.5) { // 50% Đóng băng quái
                    this.currentMonster.isStunned = true;
                    this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "❄️ ĐÓNG BĂNG!", "#00e5ff");
                }
                break;

            case "hero_10": // HOA ĐÀ (THẦN Y HỒI MÁU TOÀN ĐỘI)
                skillName = "MỘC DIỆP SINH CƠ"; 
                finalDmg = 0; 
                color = "#2ecc71";
                this.healWholeTeam(Math.floor(baseDmg * 1.5));
                break;

            case "hero_11": // CHÂN CƠ (HỒI MÁU VÀ GIẢI KHỐNG CHO CHỦ LỰC)
                skillName = "KINH HỒNG VŨ";
                finalDmg = 0;
                color = "#e91e63";
                
                // Tìm tướng có Công (ATK) cao nhất hiện tại trong đội hình để buff máu
                let targetHero = null;
                let maxAtk = -1;
                this.playerData.lineup.forEach(hId => {
                    if (!hId) return;
                    let hState = this.playerData.ownedHeroes.find(h => h.id === hId);
                    if (hState && hState.hp > 0) {
                        let realAtk = this.HERO_DB[hId].baseAtk * hState.level;
                        if (realAtk > maxAtk) {
                            maxAtk = realAtk;
                            targetHero = hState;
                        }
                    }
                });

                if (targetHero) {
                    let heal = Math.floor(baseDmg * 2.5); // Bơm máu x2.5 cực mạnh cho chủ lực
                    targetHero.hp = Math.min(targetHero.maxHp, targetHero.hp + heal);
                    
                    // Cập nhật thanh máu UI tướng chủ lực
                    let visual = this.heroVisuals.find(v => v.id === targetHero.id);
                    if (visual) {
                        this.tweens.add({ targets: visual.hpFill, width: 60 * (targetHero.hp / targetHero.maxHp), duration: 200 });
                        this.showDamageText(visual.sprite.x, visual.sprite.y, `+${heal} HP`, false, '#2ecc71');
                    }
                }
                break;

            case "hero_12": // ĐIÊU THUYỀN (GIẢM CÔNG ĐỊCH)
                skillName = "BẾ NGUYỆT TRẢM";
                finalDmg = baseDmg * 2.5;
                color = "#ff4081";
                // Giảm 30% công quái vật trong 3 hiệp
                this.currentMonster.isAtkDebuffed = 3;
                this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "CÔNG ⬇", "#ff4081");
                break;
        }

        this.showFloatingSkillText(visual.sprite.x, visual.sprite.y - 50, `${this.HERO_DB[heroState.id].name}: ${skillName}!`, color);

        if (finalDmg > 0) {
            this.currentMonster.hp -= finalDmg;
            this.updateMonsterHpBar();
            this.showDamageText(this.monsterSprite.x, this.monsterSprite.y, finalDmg);
            this.tweens.add({ targets: this.monsterSprite, y: 190, yoyo: true, duration: 80 });
            this.cameras.main.shake(100, 0.01);
        }

        this.tweens.add({ targets: visual.sprite, y: visual.originalY - 40, yoyo: true, duration: 150 });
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
        if (!this.currentMonster || this.currentMonster.hp <= 0 || this.isPopupOpen) return;

        if (this.currentMonster.isStunned) {
            this.currentMonster.isStunned = false;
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

        // --- ĐÃ THÊM: KHẤU TRỪ SÁT THƯƠNG GIẢM CÔNG CỦA ĐIÊU THUYỀN ---
        let dmg = this.currentMonster.atk; 
        if (this.currentMonster.isAtkDebuffed && this.currentMonster.isAtkDebuffed > 0) {
            dmg = Math.floor(dmg * 0.7); // Giảm 30% sát thương quái gây ra
            this.currentMonster.isAtkDebuffed--;
        }
        
        if (targetHero.id === "hero_2" && targetHero.isDefBuffed > 0) {
            dmg = Math.floor(dmg * 0.5);
            targetHero.isDefBuffed--;
        }

        targetHero.hp = Math.max(0, targetHero.hp - dmg);
        
        let hpRatio = targetHero.hp / targetHero.maxHp;
        this.tweens.add({ targets: targetVisual.hpFill, width: 60 * hpRatio, duration: 200 });

        targetHero.energy = Math.min(100, targetHero.energy + 5);
        this.tweens.add({ targets: targetVisual.energyFill, width: (targetHero.energy/100) * 60, duration: 200 });

        this.tweens.add({ targets: this.monsterSprite, y: 220, yoyo: true, duration: 150 });
        
        this.showDamageText(targetVisual.sprite.x, targetVisual.sprite.y, dmg, false, '#ff3333');

        // --- ĐÃ THÊM: NỘI TẠI QUÁCH GIA (BỊ CẮN CÓ 30% ĐÓNG BĂNG ĐỊCH) ---
        if (targetHero.id === "hero_8" && Math.random() < 0.3) {
            this.currentMonster.isStunned = true;
            this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "❄️ BĂNG PHONG!", "#00bcd4");
        }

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
        if (!this.currentMonster || this.currentMonster.hp <= 0 || this.isPopupOpen) return;

        let clickDmg = 100 * this.playerData.currentStage; 
        let distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, 270, 200);
        let angleRad = Phaser.Math.Angle.Between(pointer.x, pointer.y, 270, 200);

        let fireball = this.add.ellipse(pointer.x, pointer.y, 12, 30, 0xff5722).setStrokeStyle(2, 0xffff00).setDepth(20);
        fireball.rotation = angleRad + Math.PI / 2;

        let dynamicDuration = distance / 1.8;

        this.tweens.add({
            targets: fireball, x: 270, y: 200, duration: dynamicDuration, ease: 'Linear', 
            onComplete: () => {
                fireball.destroy();
                let currentMonsterId = this.playerData.currentStage + "_" + this.playerData.stageProgress;
                if (!this.currentMonster || this.currentMonster.hp <= 0) return; 

                this.currentMonster.hp -= clickDmg;
                this.updateMonsterHpBar();

                this.tweens.add({ targets: this.monsterSprite, y: this.monsterSprite.y - 10, yoyo: true, duration: 50 });

                this.showDamageText(270 + Phaser.Math.Between(-35, 35), 180, clickDmg, true);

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
        if (this.currentMonster.hp <= 0) {
            
            if (this.monsterSprite) this.monsterSprite.setVisible(false);
            if (this.monsterHpText) this.monsterHpText.setVisible(false);

            if (this.playerData.isBossStage) {
                this.playerData.currentStage++; 
                this.playerData.stageProgress = 0;
                
                this.playerData.gameState = 'advancing';
                this.stateText.setText(">> ĐANG LEO ẢI <<").setFill('#2ecc71');
            } else {
                this.playerData.stageProgress++;
            }

            this.playerData.gold += this.playerData.currentStage * 10;
            this.goldText.setText(`VÀNG: ${this.playerData.gold}`);

            this.playerData.lineup.forEach((heroId, index) => {
                if (!heroId) return;
                let heroState = this.playerData.ownedHeroes.find(h => h.id === heroId);
                if (heroState) {
                    heroState.hp = this.HERO_DB[heroId].baseHp; 
                    let visual = this.heroVisuals[index];
                    if (visual && visual.hpFill) {
                        this.tweens.add({ targets: visual.hpFill, width: 60, duration: 200 });
                    }
                }
            });
            
            this.time.delayedCall(500, () => this.spawnMonster());
        }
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
                let heroAtk = heroDb.baseAtk * heroState.level;
                let heroHp = heroDb.baseHp * heroState.level;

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
    // TIỆN ÍCH HIỂN THỊ
    // =======================================================
    showDamageText(x, y, dmg, isClick = false, customColor = null) {
        let color = customColor ? customColor : (isClick ? '#f1c40f' : '#e74c3c'); 
        let txt = this.add.text(x, y, `-${dmg}`, { font: 'bold 26px Impact', fill: color, stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: txt, y: y - 60, alpha: 0, duration: 600, onComplete: () => txt.destroy() });
    }

    showFloatingSkillText(x, y, text, color) {
        let txt = this.add.text(x, y, text, { font: 'bold 18px Arial', fill: color, stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: txt, y: y - 80, alpha: 0, duration: 1200, onComplete: () => txt.destroy() });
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
    showHeroManagerPopup() {
        if (this.isPopupOpen) return;
        this.isPopupOpen = true;

        let popup = this.add.container(0, 0).setDepth(600);
        let bgMask = this.add.rectangle(270, 480, 540, 960, 0x000000, 0.85).setInteractive();
        let board = this.add.rectangle(270, 480, 500, 650, 0x2c3e50).setStrokeStyle(4, 0x1abc9c);
        
        popup.add([bgMask, board]);

        let selectedHero = this.playerData.ownedHeroes[0];

        let listContainer = this.add.container(0, 0);
        popup.add(listContainer);

        const drawHeroList = () => {
            listContainer.removeAll(true);
            this.playerData.ownedHeroes.forEach((hero, index) => {
                let dbInfo = this.HERO_DB[hero.id];
                let isSelected = hero.id === selectedHero.id;
                
                let btn = this.add.rectangle(85, 200 + (index * 75), 90, 55, isSelected ? 0x1abc9c : 0x34495e).setInteractive({ useHandCursor: true }).setStrokeStyle(2, 0xffffff);
                let nameTxt = this.add.text(85, 200 + (index * 75), dbInfo.name, { font: 'bold 11px Arial', fill: '#fff' }).setOrigin(0.5);
                
                btn.on('pointerdown', () => {
                    selectedHero = hero;
                    drawHeroList();
                    drawCenterHeroInfo();
                });
                listContainer.add([btn, nameTxt]);
            });
        };

        let infoContainer = this.add.container(0, 0);
        popup.add(infoContainer);

        const drawCenterHeroInfo = () => {
            infoContainer.removeAll(true);
            let dbInfo = this.HERO_DB[selectedHero.id];

            let portrait = this.add.sprite(220, 320, selectedHero.id).setDisplaySize(120, 120);
            let nameTxt = this.add.text(220, 400, `${dbInfo.name}\nLevel: ${selectedHero.level}`, { font: 'bold 18px Arial', fill: '#f1c40f', align: 'center' }).setOrigin(0.5);
            infoContainer.add([portrait, nameTxt]);

            // Vẽ 4 ô trang bị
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

            // NÚT NÂNG CẤP NHANH ĐỒ
            let upgradeBtn = this.add.rectangle(230, 510, 180, 45, 0x4caf50).setInteractive({ useHandCursor: true });
            let upgradeText = this.add.text(230, 510, 'NÂNG NHANH ĐỒ', { font: 'bold 16px Arial', fill: '#fff' }).setOrigin(0.5);
            upgradeBtn.on('pointerdown', () => {
                this.upgradeHeroGearOneClick(selectedHero);
                drawCenterHeroInfo();
            });

            // NÚT LÊN CẤP TƯỚNG
            let lvlUpBtn = this.add.rectangle(230, 570, 180, 45, 0xf1c40f).setInteractive({ useHandCursor: true });
            let lvlUpText = this.add.text(230, 570, `LÊN CẤP: ${selectedHero.level * 150} 💰`, { font: 'bold 14px Arial', fill: '#111' }).setOrigin(0.5);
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

            // NÚT TÁI SINH HOÀN VÀNG
            let rebirthBtn = this.add.rectangle(230, 630, 180, 45, 0x9b59b6).setInteractive({ useHandCursor: true });
            let rebirthText = this.add.text(230, 630, '♻️ TÁI SINH TƯỚNG', { font: 'bold 16px Arial', fill: '#fff' }).setOrigin(0.5);
            rebirthBtn.on('pointerdown', () => {
                this.rebirthHero(selectedHero);
                drawCenterHeroInfo();
                drawHeroList();
            });

            // --- BẢN TỰ PHÒNG THỦ TRÁNH LỖI PHÂN RÃ CACHE CỦA TRÌNH DUYỆT ---
            let rColors = this.rarityColors || { common: '#ffffff', uncommon: '#4caf50', rare: '#2196f3', epic: '#9c27b0', legendary: '#ff9800', mythic: '#f44336' };
            let rNames = this.rarityNames || { common: 'Thường', uncommon: 'Ưu Tú', rare: 'Hiếm', epic: 'Ưu Việt', legendary: 'Huyền Thoại', mythic: 'Thần Thoại' };

            // BẢNG CHIÊU THỨC DƯỚI BÊN PHẢI (Y=580, X=390)
            let skillBox = this.add.rectangle(390, 580, 140, 140, 0x111111).setStrokeStyle(2, 0x1abc9c);
            let skillTitle = this.add.text(390, 520, "CHIÊU THỨC", { font: 'bold 12px Arial', fill: '#1abc9c' }).setOrigin(0.5);
            
            let rarityColorHex = rColors[dbInfo.rarity];
            let skillRarity = this.add.text(390, 542, `Phẩm: ${rNames[dbInfo.rarity]}`, { 
                font: 'bold 11px Arial', 
                fill: rarityColorHex 
            }).setOrigin(0.5);

            let skillDesc = this.add.text(328, 560, dbInfo.desc, { 
                font: '10px Arial', 
                fill: '#ffffff', 
                lineSpacing: 3, 
                wordWrap: { width: 125 } 
            });

            infoContainer.add([upgradeBtn, upgradeText, rebirthBtn, rebirthText, lvlUpBtn, lvlUpText, skillBox, skillTitle, skillRarity, skillDesc]);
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
        if (hero.level <= 1 && hero.equipment.weapon.level <= 1) return;

        this.playerData.gold += hero.goldSpent;
        hero.goldSpent = 0;
        hero.level = 1;
        hero.energy = 0;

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