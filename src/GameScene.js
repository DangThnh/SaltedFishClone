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
        // 1. DATABASE TƯỚNG (THE HERO DATABASE)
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
        // 2. STATE: TRẠNG THÁI NGƯỜI CHƠI (CORE STATE)
        // =======================================================
        this.player = {
            stage: 1,           
            stageProgress: 0,   
            isBossStage: false,
            gameState: 'advancing', // 'advancing' (đang leo ải), 'stuck' (kẹt ải treo máy)
            gold: 0,
            chestPoints: 0,
            ownedHeroes: ["hero_2", "hero_3", "hero_5", "hero_7", "hero_10"],
            lineup: [
                { id: "hero_2", level: 1, energy: 0, hp: 1500, maxHp: 1500, isDefBuffed: 0 }, // Trương Phi (Hàng trước)
                { id: "hero_5", level: 1, energy: 0, hp: 850, maxHp: 850 },   // Quan Vũ (Hàng trước)
                { id: "hero_3", level: 1, energy: 0, hp: 800, maxHp: 800 },   // Tư Mã Ý (Hàng sau)
                { id: "hero_7", level: 1, energy: 0, hp: 800, maxHp: 800 },   // Gia Cát Lượng (Hàng sau)
                { id: "hero_10", level: 1, energy: 0, hp: 950, maxHp: 950 }   // Hoa Đà (Hàng sau)
            ]
        };

        // Chỉ số tích lũy của Tư Mã Ý 
        this.simaYiBuffCount = 0;
        this.isPopupOpen = false;

        // --- QUẢN LÝ NHẠC NỀN CHÍNH ---
        if (this.sound.get('bgm_battle')) this.sound.stopByKey('bgm_battle');
        if (this.cache.audio.exists('bgm_main') && !this.sound.get('bgm_main')) {
            this.sound.play('bgm_main', { loop: true, volume: 0.4 });
        }

        // --- BỘ QUẢN LÝ ÂM THANH AN TOÀN (SAFE AUDIO MANAGER) ---
        this.sfx = {
            chop: this.cache.audio.exists('sfx_chop') ? this.sound.add('sfx_chop') : null,
            drop: this.cache.audio.exists('sfx_drop') ? this.sound.add('sfx_drop') : null,
            equip: this.cache.audio.exists('sfx_equip') ? this.sound.add('sfx_equip') : null,
            sell: this.cache.audio.exists('sfx_sell') ? this.sound.add('sfx_sell') : null,
            start: this.cache.audio.exists('battle_start') ? this.sound.add('battle_start') : null,
            hit: this.cache.audio.exists('hit_normal') ? this.sound.add('hit_normal') : null,
            crit: this.cache.audio.exists('hit_crit') ? this.sound.add('hit_crit') : null,
            dodge: this.cache.audio.exists('dodge') ? this.sound.add('dodge') : null,
            heal: this.cache.audio.exists('heal') ? this.sound.add('heal') : null,
            stun: this.cache.audio.exists('stun') ? this.sound.add('stun') : null,
            win: this.cache.audio.exists('win') ? this.sound.add('win') : null,
            lose: this.cache.audio.exists('lose') ? this.sound.add('lose') : null
        };

        // Dựng Giao diện
        this.createUI();

        // --- THIẾT LẬP CÁC BỘ ĐẾM THỜI GIAN AN TOÀN (ARROW FUNCTIONS) ---
        // Auto-Battle của Đội hình: Cứ mỗi 1.5 giây chém quái 1 lần
        this.battleTimer = this.time.addEvent({
            delay: 1500,
            callback: () => { this.executeAutoBattle(); }, 
            loop: true
        });

        // Quái vật tự động chém lại hàng tiền tuyến mỗi 2.5 giây
        this.monsterAttackTimer = this.time.addEvent({
            delay: 2500,
            callback: () => { this.executeMonsterAttack(); }, 
            loop: true
        });
    }

    createUI() {
        // Text thông tin ải (Góc trên cùng)
        this.stageText = this.add.text(270, 40, `ẢI ${this.player.stage} - Lính (${this.player.stageProgress}/5)`, { 
            font: 'bold 20px Arial', fill: '#fff', stroke: '#000', strokeThickness: 3 
        }).setOrigin(0.5).setDepth(10);

        this.stateText = this.add.text(270, 70, this.player.gameState === 'advancing' ? ">> ĐANG LEO ẢI <<" : "|| ĐANG TREO MÁY ||", { 
            font: 'bold 16px Arial', fill: this.player.gameState === 'advancing' ? '#2ecc71' : '#e74c3c' 
        }).setOrigin(0.5).setDepth(10);

        // --- KHỞI TẠO NÚT KHIÊU CHIẾN BOSS (Chỉ hiện khi bị Kẹt Ải) ---
        this.bossBtn = this.add.rectangle(270, 150, 180, 45, 0xd32f2f).setStrokeStyle(2, 0xffffff).setInteractive({ useHandCursor: true }).setDepth(10).setVisible(false);
        this.bossBtnText = this.add.text(270, 150, 'KHIÊU CHIẾN BOSS', { font: 'bold 14px Arial', fill: '#ffffff' }).setOrigin(0.5).setDepth(11).setVisible(false);
        this.bossBtn.on('pointerdown', () => this.challengeBoss());

        // Sinh Quái Vật
        this.spawnMonster();

        // Vẽ Đội hình 5 Tướng
        this.heroVisuals = []; 
        this.renderLineupUI();

        // VÙNG CLICKER TRỢ CHIẾN (Bấm tay phóng cầu lửa)
        this.clickArea = this.add.rectangle(270, 250, 540, 300, 0x000000, 0.01).setInteractive({ useHandCursor: true });
        this.clickArea.on('pointerdown', this.onPlayerClick, this);

        // MENU CHỨC NĂNG DƯỚI CÙNG
        let bottomPanel = this.add.rectangle(270, 800, 540, 320, 0x111111, 0.9).setStrokeStyle(4, 0x34495e);
        this.goldText = this.add.text(40, 660, `Vàng: ${this.player.gold}`, { font: 'bold 18px Arial', fill: '#f1c40f' });
        this.chestText = this.add.text(350, 660, `Rương: 0`, { font: 'bold 18px Arial', fill: '#bdc3c7' });

        this.createMenuButton(135, 750, "ĐỘI HÌNH");
        this.createMenuButton(405, 750, "MỞ RƯƠNG");
        this.createMenuButton(135, 850, "TƯỚNG LĨNH");
        this.createMenuButton(405, 850, "CỬA HÀNG");
    }

    renderLineupUI() {
        const positions = [
            { x: 180, y: 400 }, { x: 360, y: 400 }, 
            { x: 90,  y: 500 }, { x: 270, y: 500 }, { x: 450, y: 500 } 
        ];

        this.player.lineup.forEach((hero, index) => {
            let dbInfo = this.HERO_DB[hero.id];
            let sprite;
            
            if (this.textures.exists(hero.id)) {
                sprite = this.add.sprite(positions[index].x, positions[index].y, hero.id).setDisplaySize(80, 80).setDepth(10);
            } else {
                sprite = this.add.rectangle(positions[index].x, positions[index].y, 60, 60, 0x3498db).setDepth(10);
            }

            this.add.text(positions[index].x, positions[index].y + 40, dbInfo.name, { font: 'bold 11px Arial', fill: '#fff' }).setOrigin(0.5).setDepth(11);
            
            let hpBg = this.add.rectangle(positions[index].x, positions[index].y + 53, 60, 6, 0x333333).setDepth(11);
            let hpFill = this.add.rectangle(positions[index].x - 30, positions[index].y + 53, 60, 6, 0x2ecc71).setOrigin(0, 0.5).setDepth(12);

            let energyBg = this.add.rectangle(positions[index].x, positions[index].y + 61, 60, 6, 0x333333).setDepth(11);
            let energyFill = this.add.rectangle(positions[index].x - 30, positions[index].y + 61, (hero.energy/100)*60, 6, 0xf1c40f).setOrigin(0, 0.5).setDepth(12);

            this.heroVisuals.push({ 
                id: hero.id, 
                sprite: sprite, 
                originalY: positions[index].y, 
                hpFill: hpFill, 
                energyFill: energyFill 
            });
        });
    }

    // =======================================================
    // TẠO QUÁI VẬT & BOSS (ĐÃ ĐỒNG BỘ stage VÀ SỬA LỖI ĐẮT GIÁ)
    // =======================================================
    spawnMonster() {
        if (this.monsterSprite) {
            this.tweens.killTweensOf(this.monsterSprite);
            this.monsterSprite.destroy();
        }
        if (this.monsterHpBar) this.monsterHpBar.destroy();
        if (this.monsterHpBg) this.monsterHpBg.destroy();
        if (this.monsterHpText) this.monsterHpText.destroy();

        let isBoss = this.player.stageProgress >= 5;
        this.player.isBossStage = isBoss;

        if (isBoss) {
            let bossId = "hero_1"; 
            let bossDb = this.HERO_DB[bossId];
            
            this.currentMonster = {
                id: bossId,
                name: "BOSS " + bossDb.name,
                isBoss: true,
                maxHp: bossDb.baseHp * this.player.stage * 10,
                hp: bossDb.baseHp * this.player.stage * 10,
                atk: 35 * this.player.stage, // Đã fix: Thêm lực tấn công cho Boss
                isStunned: false
            };
            
            if (this.textures.exists(bossId)) {
                this.monsterSprite = this.add.sprite(270, 200, bossId).setDisplaySize(120, 120).setTint(0xff5555).setDepth(5);
            } else {
                this.monsterSprite = this.add.rectangle(270, 200, 100, 100, 0xff5555).setDepth(5);
            }
        } else {
            this.currentMonster = {
                id: "mob",
                name: "Lính Lác",
                isBoss: false,
                maxHp: 500 * this.player.stage,
                hp: 500 * this.player.stage,
                atk: 15 * this.player.stage, // Đã fix: Thêm lực tấn công cho Lính
                isStunned: false
            };
            
            if (this.textures.exists('mob_1')) {
                this.monsterSprite = this.add.sprite(270, 200, 'mob_1').setDisplaySize(80, 80).setDepth(5);
            } else {
                this.monsterSprite = this.add.rectangle(270, 200, 60, 60, 0x888888).setDepth(5);
            }
        }

        // Vẽ Thanh Máu của Quái vật
        this.monsterHpBg = this.add.rectangle(270, 130, 200, 15, 0x333333).setDepth(5);
        this.monsterHpBar = this.add.rectangle(170, 130, 200, 15, 0xe74c3c).setOrigin(0, 0.5).setDepth(6); 
        
        this.monsterHpText = this.add.text(270, 130, `${this.currentMonster.hp}/${this.currentMonster.maxHp}`, { 
            font: 'bold 11px Arial', fill: '#ffffff'
        }).setOrigin(0.5).setDepth(7);

        this.stageText.setText(isBoss ? `ẢI ${this.player.stage} - BOSS` : `ẢI ${this.player.stage} - Lính (${this.player.stageProgress}/5)`);
    }

    // =======================================================
    // CHIẾN ĐẤU TỰ ĐỘNG & TÍCH NỘ TƯỚNG (AUTO-BATTLE)
    // =======================================================
    executeAutoBattle() {
        if (!this.currentMonster || this.currentMonster.hp <= 0) return;

        let totalDamage = 0;
        let isUltimateTriggered = false; 

        this.heroVisuals.forEach(visual => {
            let heroState = this.player.lineup.find(h => h.id === visual.id);
            let heroDb = this.HERO_DB[visual.id];
            
            // Nếu chết thì dừng chém
            if (!heroState || heroState.hp <= 0 || isNaN(heroState.hp)) return;

            let dmg = heroDb.baseAtk * heroState.level;

            // Đòn đánh thường tích +25 nộ
            heroState.energy += 25;

            if (heroState.energy >= 100) {
                heroState.energy = 0; 
                this.castHeroUltimate(heroState, visual, dmg);
                isUltimateTriggered = true;
            } else {
                // ĐÁNH THƯỜNG
                this.currentMonster.hp -= dmg;
                this.updateMonsterHpBar();
                this.tweens.add({ targets: visual.sprite, y: visual.originalY - 20, yoyo: true, duration: 150 });
                this.showDamageText(this.monsterSprite.x, this.monsterSprite.y, dmg);
            }

            this.tweens.add({ targets: visual.energyFill, width: (heroState.energy/100) * 60, duration: 200 });
        });

        this.checkMonsterDeath();
    }

    // XỬ LÝ 5 KỸ NĂNG CHỦ ĐỘNG (ULTIMATES)
    castHeroUltimate(heroState, visual, baseDmg) {
        let finalDmg = baseDmg;
        let skillName = "";
        let color = "#ffffff";

        this.simaYiBuffCount++;

        switch (heroState.id) {
            case "hero_2": // TRƯƠNG PHI
                skillName = "GA TRỜI SẤM SÉT";
                finalDmg = baseDmg * 2;
                heroState.isDefBuffed = 3; 
                color = "#ff9800";
                this.showDamageText(visual.sprite.x, visual.sprite.y - 40, "GIÁP ⬆", "#3498db");
                break;

            case "hero_3": // TƯ MÃ Ý
                skillName = "U MINH QUỶ HỎA";
                let multiplier = 3 + (this.simaYiBuffCount * 0.15); 
                finalDmg = Math.floor(baseDmg * multiplier);
                color = "#9c27b0";
                break;

            case "hero_5": // QUAN VŨ (NHẤT KÍCH TẤT SÁT)
                skillName = "THANH LONG TIỄN";
                finalDmg = baseDmg * 4;
                color = "#ff3333";
                
                if (this.currentMonster.hp - finalDmg <= 0) {
                    heroState.energy = 100; // Reset nộ ngay lập tức
                    this.time.delayedCall(400, () => {
                        this.showDamageText(visual.sprite.x, visual.sprite.y - 40, "RESET NỘ!", "#ffeb3b");
                    });
                }
                break;

            case "hero_7": // GIA CÁT LƯỢNG
                skillName = "KỲ MÔN ĐỘN GIÁP";
                finalDmg = baseDmg * 2;
                color = "#2196f3";
                if (Math.random() < 0.4) {
                    this.currentMonster.isStunned = true;
                    this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "💫 CHOÁNG!", "#2196f3");
                }
                break;

            case "hero_10": // HOA ĐÀ (BƠM MÁU)
                skillName = "MỘC DIỆP SINH CƠ";
                finalDmg = 0;
                color = "#2ecc71";
                
                let healAmount = Math.floor(baseDmg * 1.5);
                this.healWholeTeam(healAmount);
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
            let heroState = this.player.lineup.find(h => h.id === visual.id);
            if (!heroState || heroState.hp <= 0) return; 

            heroState.hp = Math.min(heroState.maxHp, heroState.hp + amount);
            
            let hpRatio = heroState.hp / heroState.maxHp;
            this.tweens.add({ targets: visual.hpFill, width: 60 * hpRatio, duration: 200 });

            this.showDamageText(visual.sprite.x, visual.sprite.y, `+${amount}`, false, '#2ecc71');
        });
    }

    // =======================================================
    // QUÁI VẬT PHẢN CÔNG (ĐÃ CHỐNG LỖI CHẾT BẤT TỬ)
    // =======================================================
    executeMonsterAttack() {
        if (!this.currentMonster || this.currentMonster.hp <= 0) return;

        if (this.currentMonster.isStunned) {
            this.currentMonster.isStunned = false;
            this.showDamageText(this.monsterSprite.x, this.monsterSprite.y - 40, "MẤT LƯỢT!", "#aaa");
            return;
        }

        // Random gõ đầu 1 trong 2 con hàng trước (Trương Phi - 0, Quan Vũ - 1)
        let targetIndex = Math.random() > 0.5 ? 0 : 1;
        let targetHero = this.player.lineup[targetIndex];
        let targetVisual = this.heroVisuals[targetIndex];

        // Nếu hàng tiền tuyến chết hết, gõ hàng sau
        if (this.player.lineup[0].hp <= 0 && this.player.lineup[1].hp <= 0) {
            targetIndex = Phaser.Math.Between(2, 4);
            targetHero = this.player.lineup[targetIndex];
            targetVisual = this.heroVisuals[targetIndex];
        }

        if (!targetHero || targetHero.hp <= 0 || isNaN(targetHero.hp)) return; 

        let dmg = this.currentMonster.atk; // Atk đã được fix an toàn, không bao giờ ra NaN
        
        if (targetHero.id === "hero_2" && targetHero.isDefBuffed > 0) {
            dmg = Math.floor(dmg * 0.5);
            targetHero.isDefBuffed--;
        }

        targetHero.hp = Math.max(0, targetHero.hp - dmg);
        
        let hpRatio = targetHero.hp / targetHero.maxHp;
        this.tweens.add({ targets: targetVisual.hpFill, width: 60 * hpRatio, duration: 200 });

        // Chịu đòn tăng +5 nộ khí
        targetHero.energy = Math.min(100, targetHero.energy + 5);
        this.tweens.add({ targets: targetVisual.energyFill, width: (targetHero.energy/100) * 60, duration: 200 });

        this.tweens.add({ targets: this.monsterSprite, y: 220, yoyo: true, duration: 150 });
        this.showDamageText(targetVisual.sprite.x, targetVisual.sprite.y, dmg, false, '#ff3333');

        this.checkPlayerTeamDeath();
    }

    checkPlayerTeamDeath() {
        let isAllDead = true;
        this.player.lineup.forEach(h => {
            if (h.hp > 0) isAllDead = false;
        });

        if (isAllDead) {
            console.log("💀 ĐỘI HÌNH ĐÃ DIỆT VONG! RƠI VÀO TRẠNG THÁI KẸT ẢI!");
            
            this.player.gameState = 'stuck';
            this.stateText.setText("|| ĐANG TREO MÁY ||").setFill('#e74c3c');
            
            // Hiện nút khiêu chiến lại Boss
            this.bossBtn.setVisible(true);
            this.bossBtnText.setVisible(true);

            // Hồi sinh lại toàn bộ team để treo máy tiếp kiếm tiền
            this.player.lineup.forEach((h, index) => {
                h.hp = this.HERO_DB[h.id].baseHp;
                h.energy = 0;
                let visual = this.heroVisuals[index];
                visual.hpFill.width = 60;
                visual.energyFill.width = 0;
            });
            this.player.stageProgress = 0; 
            this.spawnMonster();
        }
    }

    // Bấm nút đỏ chủ động khiêu chiến lại Boss khi bị kẹt ải
    challengeBoss() {
        this.bossBtn.setVisible(false);
        this.bossBtnText.setVisible(false);
        this.player.gameState = 'advancing';
        this.stateText.setText(">> ĐANG LEO ẢI <<").setFill('#2ecc71');
        
        this.player.stageProgress = 5; // Tiến thẳng vào gặp Boss
        this.spawnMonster();
    }

    // =======================================================
    // CLICKER HỖ TRỢ BÁN CẦU LỬA
    // =======================================================
    onPlayerClick(pointer) {
        if (!this.currentMonster || this.currentMonster.hp <= 0) return;

        let targetMonsterId = this.player.stage + "_" + this.player.stageProgress;
        let clickDmg = 100 * this.player.stage; 

        let distance = Phaser.Math.Distance.Between(pointer.x, pointer.y, 270, 200);
        let angleRad = Phaser.Math.Angle.Between(pointer.x, pointer.y, 270, 200);

        let fireball;
        if (this.textures.exists('fireball')) {
            fireball = this.add.sprite(pointer.x, pointer.y, 'fireball').setDisplaySize(40, 60).setDepth(20);
            fireball.rotation = angleRad + Math.PI / 2; 
        } else {
            fireball = this.add.ellipse(pointer.x, pointer.y, 12, 30, 0xff5722).setStrokeStyle(2, 0xffff00).setDepth(20);
            fireball.rotation = angleRad + Math.PI / 2;
        }

        let bulletSpeed = 1.8; 
        let dynamicDuration = distance / bulletSpeed;

        this.tweens.add({
            targets: fireball,
            x: 270,
            y: 200,
            duration: dynamicDuration, 
            ease: 'Linear', 
            onComplete: () => {
                fireball.destroy();

                let currentMonsterId = this.player.stage + "_" + this.player.stageProgress;
                if (!this.currentMonster || this.currentMonster.hp <= 0 || targetMonsterId !== currentMonsterId) {
                    return; 
                }

                this.currentMonster.hp -= clickDmg;
                this.updateMonsterHpBar();

                this.tweens.add({ targets: this.monsterSprite, y: this.monsterSprite.y - 10, yoyo: true, duration: 50 });

                let txt = this.add.text(270 + Phaser.Math.Between(-35, 35), 180, `-${clickDmg}`, { 
                    font: 'bold 24px Impact', fill: '#e74c3c', stroke: '#fff', strokeThickness: 2 
                }).setOrigin(0.5).setDepth(50);
                
                this.tweens.add({ targets: txt, y: txt.y - 50, alpha: 0, duration: 600, onComplete: () => txt.destroy() });

                this.checkMonsterDeath();
            }
        });
    }

    // =======================================================
    // TIỆN ÍCH HIỂN THỊ
    // =======================================================
    updateMonsterHpBar() {
        if (!this.currentMonster) return;
        let hpRatio = Math.max(0, this.currentMonster.hp / this.currentMonster.maxHp);
        this.tweens.add({ targets: this.monsterHpBar, width: 200 * hpRatio, duration: 100 });
        
        if (this.monsterHpText) {
            this.monsterHpText.setText(`${Math.max(0, this.currentMonster.hp)}/${this.currentMonster.maxHp}`);
        }
    }

    showDamageText(x, y, dmg, isClick = false, customColor = null) {
        let color = customColor ? customColor : (isClick ? '#f1c40f' : '#e74c3c'); 
        let txt = this.add.text(x, y, `-${dmg}`, { font: 'bold 26px Impact', fill: color, stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: txt, y: y - 60, alpha: 0, duration: 600, onComplete: () => txt.destroy() });
    }

    showFloatingSkillText(x, y, text, color) {
        let txt = this.add.text(x, y, text, { font: 'bold 18px Arial', fill: color, stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setDepth(50);
        this.tweens.add({ targets: txt, y: y - 80, alpha: 0, duration: 1200, onComplete: () => txt.destroy() });
    }

    checkMonsterDeath() {
        if (this.currentMonster.hp <= 0) {
            if (this.monsterSprite) this.monsterSprite.setVisible(false);
            if (this.monsterHpText) this.monsterHpText.setVisible(false);

            if (this.player.isBossStage) {
                // Thắng Boss -> Lên Ải
                this.player.stage++;
                this.player.stageProgress = 0;
            } else {
                this.player.stageProgress++;
            }

            this.player.gold += this.player.stage * 10;
            this.goldText.setText(`Vàng: ${this.player.gold}`);

            this.time.delayedCall(500, () => this.spawnMonster());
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