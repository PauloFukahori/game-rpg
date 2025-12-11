// Sistema de Batalha por Turnos - Estilo Pokémon Fire Red

class BattleSystem {
    constructor(player, mob) {
        this.player = player;
        this.mob = mob;
        
        this.turn = 0;
        this.phase = 'player'; // 'player' ou 'enemy'
        this.isAnimating = false;
        this.battleEnded = false;
        
        // Elementos DOM
        this.battleScreen = document.getElementById('battle-screen');
        this.mapScreen = document.getElementById('map-screen');
        
        this.playerHpBar = document.getElementById('player-hp-bar');
        this.playerMpBar = document.getElementById('player-mp-bar');
        this.enemyHpBar = document.getElementById('enemy-hp-bar');
        
        this.playerHpText = document.getElementById('player-hp-text');
        this.playerMpText = document.getElementById('player-mp-text');
        this.enemyHpText = document.getElementById('enemy-hp-text');
        
        this.playerName = document.getElementById('player-name');
        this.playerLevel = document.getElementById('player-level');
        this.enemyName = document.getElementById('enemy-name');
        
        this.battleLog = document.getElementById('battle-log');
        this.skillsContainer = document.getElementById('skills-container');
        this.actionsContainer = document.getElementById('actions-container');
        
        // Callbacks
        this.onBattleEnd = null;
    }
    
    start() {
        // Mostrar tela de batalha
        this.mapScreen.style.display = 'none';
        this.battleScreen.style.display = 'block';
        
        // Inicializar renderizador de batalha
        if (typeof battleRenderer !== 'undefined') {
            battleRenderer.initialize();
            battleRenderer.setBattleground('grass'); // Pode ser dinâmico baseado no mapa
            battleRenderer.renderPlayerSprite(this.player.classId);
            battleRenderer.renderEnemySprite(this.mob.id);
        }
        
        // Inicializar UI
        this.updateUI();
        this.setupActions();
        
        // Mensagem inicial
        this.addLog(`Um ${this.mob.name} selvagem apareceu!`);
        this.addLog('O que você vai fazer?');
        
        // Determinar quem ataca primeiro
        if (this.player.spd >= this.mob.spd) {
            this.phase = 'player';
            this.enablePlayerActions();
        } else {
            this.phase = 'enemy';
            this.addLog(`${this.mob.name} é mais rápido e ataca primeiro!`);
            setTimeout(() => this.enemyTurn(), 1500);
        }
    }
    
    setupActions() {
        // Limpar containers
        this.skillsContainer.innerHTML = '';
        this.actionsContainer.innerHTML = '';
        
        // Botões de ação principal
        const attackBtn = this.createButton('Atacar', () => this.showSkills());
        const itemBtn = this.createButton('Item', () => this.showItems());
        const runBtn = this.createButton('Fugir', () => this.attemptRun());
        
        this.actionsContainer.appendChild(attackBtn);
        this.actionsContainer.appendChild(itemBtn);
        this.actionsContainer.appendChild(runBtn);
    }
    
    showSkills() {
        this.skillsContainer.innerHTML = '';
        
        // Mostrar todas as skills do player
        this.player.skills.forEach(skillId => {
            const skill = SKILLS[skillId];
            if (skill) {
                const skillBtn = this.createButton(
                    `${skill.name} (${skill.mpCost} MP)`,
                    () => this.useSkill(skillId)
                );
                
                // Desabilitar se não tiver MP
                if (this.player.mp < skill.mpCost) {
                    skillBtn.disabled = true;
                    skillBtn.style.opacity = '0.5';
                }
                
                this.skillsContainer.appendChild(skillBtn);
            }
        });
        
        // Botão voltar
        const backBtn = this.createButton('Voltar', () => {
            this.skillsContainer.innerHTML = '';
        });
        this.skillsContainer.appendChild(backBtn);
    }
    
    showItems() {
        this.skillsContainer.innerHTML = '';
        
        // Filtrar apenas consumíveis
        const consumables = this.player.inventory.filter(invItem => {
            const item = ITEMS_DATA[invItem.id];
            return item && item.type === 'consumable';
        });
        
        if (consumables.length === 0) {
            this.addLog('Você não tem itens consumíveis!');
            return;
        }
        
        consumables.forEach(invItem => {
            const item = ITEMS_DATA[invItem.id];
            const itemBtn = this.createButton(
                `${item.name} (${invItem.quantity})`,
                () => this.useItem(invItem.id)
            );
            this.skillsContainer.appendChild(itemBtn);
        });
        
        // Botão voltar
        const backBtn = this.createButton('Voltar', () => {
            this.skillsContainer.innerHTML = '';
        });
        this.skillsContainer.appendChild(backBtn);
    }
    
    useSkill(skillId) {
        if (this.isAnimating || this.phase !== 'player') return;
        
        const skill = SKILLS[skillId];
        if (!skill) return;
        
        // Verificar MP
        if (this.player.mp < skill.mpCost) {
            this.addLog('MP insuficiente!');
            return;
        }
        
        this.disablePlayerActions();
        this.isAnimating = true;
        this.skillsContainer.innerHTML = '';
        
        // Consumir MP
        this.player.mp -= skill.mpCost;
        
        // Verificar HP cost (Ataque Selvagem)
        if (skill.effect && skill.effect.type === 'hp_cost') {
            this.player.hp -= skill.effect.value;
            this.addLog(`${this.player.name} sacrificou ${skill.effect.value} HP!`);
        }
        
        this.addLog(`${this.player.name} usou ${skill.name}!`);
        
        setTimeout(() => {
            if (skill.damageType === 'heal') {
                // Cura
                const healAmount = Math.abs(skill.damage);
                const healed = this.player.heal(healAmount);
                this.addLog(`${this.player.name} recuperou ${healed} HP!`);
                
                // Animações
                if (typeof battleRenderer !== 'undefined') {
                    battleRenderer.animateHeal(true);
                    battleRenderer.showHealNumber(healed, true);
                }
            } else {
                // Ataque
                const damage = calculateDamage(this.player, this.mob, skillId);
                
                // Animação de ataque do player
                if (typeof battleRenderer !== 'undefined') {
                    battleRenderer.animateAttack(true);
                }
                
                if (damage === 0) {
                    this.addLog(`${this.mob.name} desviou do ataque!`);
                } else {
                    this.mob.takeDamage(damage);
                    this.addLog(`${this.mob.name} recebeu ${damage} de dano!`);
                    
                    // Animações de dano no inimigo
                    if (typeof battleRenderer !== 'undefined') {
                        const isCritical = damage > skill.damage * 1.5;
                        battleRenderer.animateDamage(false);
                        battleRenderer.showDamageNumber(damage, false, isCritical);
                    }
                    
                    // Aplicar efeitos
                    applySkillEffect(this.player, this.mob, skillId, damage);
                }
            }
            
            this.updateUI();
            
            // Verificar se mob morreu
            if (!this.mob.isAlive()) {
                setTimeout(() => this.endBattle(true), 1000);
            } else {
                setTimeout(() => {
                    this.isAnimating = false;
                    this.enemyTurn();
                }, 1000);
            }
        }, 800);
    }
    
    useItem(itemId) {
        if (this.isAnimating) return;
        
        this.disablePlayerActions();
        this.isAnimating = true;
        this.skillsContainer.innerHTML = '';
        
        const result = this.player.useItem(itemId);
        this.addLog(result.message);
        this.updateUI();
        
        setTimeout(() => {
            this.isAnimating = false;
            this.enemyTurn();
        }, 1000);
    }
    
    attemptRun() {
        if (this.isAnimating) return;
        
        // Boss não pode fugir
        if (this.mob.type === 'boss') {
            this.addLog('Você não pode fugir de um boss!');
            return;
        }
        
        this.disablePlayerActions();
        this.isAnimating = true;
        
        // Chance de fuga baseada em velocidade
        const escapeChance = Math.min(90, 50 + (this.player.spd - this.mob.spd) * 5);
        
        if (Math.random() * 100 < escapeChance) {
            this.addLog('Você fugiu com sucesso!');
            setTimeout(() => this.endBattle(false), 1500);
        } else {
            this.addLog('Não conseguiu fugir!');
            setTimeout(() => {
                this.isAnimating = false;
                this.enemyTurn();
            }, 1500);
        }
    }
    
    enemyTurn() {
        if (this.battleEnded) return;
        
        this.phase = 'enemy';
        this.isAnimating = true;
        
        // Atualizar status effects do mob
        this.mob.updateStatusEffects();
        
        // AI escolhe skill
        const skillId = this.mob.chooseSkill();
        const skill = SKILLS[skillId];
        
        this.addLog(`${this.mob.name} está preparando um ataque...`);
        
        setTimeout(() => {
            this.mob.mp -= skill.mpCost;
            this.addLog(`${this.mob.name} usou ${skill.name}!`);
            
            setTimeout(() => {
                const damage = calculateDamage(this.mob, this.player, skillId);
                
                // Animação de ataque do inimigo
                if (typeof battleRenderer !== 'undefined') {
                    battleRenderer.animateAttack(false);
                }
                
                if (damage === 0) {
                    this.addLog(`Você desviou do ataque!`);
                } else {
                    this.player.takeDamage(damage);
                    this.addLog(`Você recebeu ${damage} de dano!`);
                    
                    // Animações de dano no player
                    if (typeof battleRenderer !== 'undefined') {
                        const isCritical = damage > 20;
                        battleRenderer.animateDamage(true);
                        battleRenderer.showDamageNumber(damage, true, isCritical);
                    }
                    
                    // Aplicar efeitos
                    applySkillEffect(this.mob, this.player, skillId, damage);
                }
                
                this.updateUI();
                
                // Verificar se player morreu
                if (!this.player.isAlive()) {
                    setTimeout(() => this.endBattle(false, true), 1000);
                } else {
                    // Atualizar status effects do player
                    this.player.updateStatusEffects();
                    
                    setTimeout(() => {
                        this.turn++;
                        this.phase = 'player';
                        this.isAnimating = false;
                        this.enablePlayerActions();
                        this.addLog('Sua vez! O que você vai fazer?');
                    }, 1000);
                }
            }, 800);
        }, 1200);
    }
    
    endBattle(victory, playerDied = false) {
        this.battleEnded = true;
        this.disablePlayerActions();
        
        if (playerDied) {
            this.addLog('Você foi derrotado...');
            this.addLog('Game Over!');
            
            setTimeout(() => {
                // Voltar para tela inicial ou checkpoint
                if (this.onBattleEnd) {
                    this.onBattleEnd({ victory: false, playerDied: true });
                }
            }, 2000);
            
        } else if (victory) {
            this.addLog(`Você derrotou ${this.mob.name}!`);
            
            // Recompensas
            const xpGained = this.mob.rewards.xp;
            const goldGained = this.mob.rewards.gold;
            
            this.player.gainXP(xpGained);
            this.player.gainGold(goldGained);
            
            this.addLog(`+${xpGained} XP`);
            this.addLog(`+${goldGained} Gold`);
            
            // Item reward (se houver)
            if (this.mob.rewards.item) {
                const itemId = this.mob.rewards.item;
                this.player.addToInventory(itemId, 1);
                const item = ITEMS_DATA[itemId];
                this.addLog(`Você obteve ${item.name}!`);
            }
            
            this.updateUI();
            
            setTimeout(() => {
                if (this.onBattleEnd) {
                    this.onBattleEnd({ victory: true, rewards: this.mob.rewards });
                }
            }, 3000);
            
        } else {
            // Fugiu
            setTimeout(() => {
                if (this.onBattleEnd) {
                    this.onBattleEnd({ victory: false, escaped: true });
                }
            }, 500);
        }
    }
    
    updateUI() {
        // Player stats
        this.playerName.textContent = this.player.name;
        this.playerLevel.textContent = `Lv.${this.player.level}`;
        this.playerHpText.textContent = `${this.player.hp}/${this.player.maxHp}`;
        this.playerMpText.textContent = `${this.player.mp}/${this.player.maxMp}`;
        
        updateBar(this.player.hp, this.player.maxHp, this.playerHpBar);
        updateBar(this.player.mp, this.player.maxMp, this.playerMpBar);
        
        // Enemy stats
        this.enemyName.textContent = this.mob.name;
        this.enemyHpText.textContent = `${this.mob.hp}/${this.mob.maxHp}`;
        
        updateBar(this.mob.hp, this.mob.maxHp, this.enemyHpBar);
    }
    
    addLog(message) {
        addToLog(message, this.battleLog);
    }
    
    createButton(text, onClick) {
        const button = document.createElement('button');
        button.textContent = text;
        button.classList.add('battle-button');
        button.addEventListener('click', onClick);
        return button;
    }
    
    enablePlayerActions() {
        const buttons = this.actionsContainer.querySelectorAll('button');
        buttons.forEach(btn => btn.disabled = false);
    }
    
    disablePlayerActions() {
        const buttons = this.actionsContainer.querySelectorAll('button');
        buttons.forEach(btn => btn.disabled = true);
    }
}
