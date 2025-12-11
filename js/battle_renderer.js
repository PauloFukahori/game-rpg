// Sistema de Renderização Aprimorado para Batalhas
class BattleRenderer {
    constructor() {
        this.battleArena = null;
        this.playerSpriteEl = null;
        this.enemySpriteEl = null;
        this.currentBattleground = 'default';
    }

    initialize() {
        this.battleArena = document.querySelector('.battle-arena');
        this.playerSpriteEl = document.getElementById('player-sprite');
        this.enemySpriteEl = document.getElementById('enemy-sprite');
    }

    setBattleground(terrainType = 'grass') {
        if (!this.battleArena) return;
        
        const bgPath = IMAGE_PATHS.battlegrounds[terrainType] || IMAGE_PATHS.battlegrounds.default;
        this.currentBattleground = terrainType;
        
        // Definir imagem de fundo
        this.battleArena.style.backgroundImage = `url('${bgPath}')`;
        this.battleArena.style.backgroundSize = 'cover';
        this.battleArena.style.backgroundPosition = 'center';
        this.battleArena.style.backgroundRepeat = 'no-repeat';
    }

    renderPlayerSprite(classId) {
        if (!this.playerSpriteEl) return;
        
        const spritePath = IMAGE_PATHS.classes[classId];
        if (spritePath) {
            this.playerSpriteEl.innerHTML = `
                <img src="${spritePath}" 
                     alt="Player" 
                     class="sprite-img player-sprite-img"
                     onerror="this.style.display='none'">
            `;
        }
    }

    renderEnemySprite(mobId) {
        if (!this.enemySpriteEl) return;
        
        const spritePath = IMAGE_PATHS.enemies[mobId];
        if (spritePath) {
            this.enemySpriteEl.innerHTML = `
                <img src="${spritePath}" 
                     alt="Enemy" 
                     class="sprite-img enemy-sprite-img"
                     onerror="this.style.display='none'">
            `;
        }
    }

    animateAttack(isPlayer = true) {
        const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
        if (!sprite) return;

        sprite.classList.add('attack-animation');
        setTimeout(() => {
            sprite.classList.remove('attack-animation');
        }, 500);
    }

    animateDamage(isPlayer = true) {
        const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
        if (!sprite) return;

        sprite.classList.add('damage-animation');
        setTimeout(() => {
            sprite.classList.remove('damage-animation');
        }, 500);
    }

    animateHeal(isPlayer = true) {
        const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
        if (!sprite) return;

        sprite.classList.add('heal-animation');
        setTimeout(() => {
            sprite.classList.remove('heal-animation');
        }, 800);
    }

    showDamageNumber(damage, isPlayer = true, isCritical = false) {
        const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
        if (!sprite) return;

        const damageEl = document.createElement('div');
        damageEl.className = `damage-number ${isCritical ? 'critical' : ''}`;
        damageEl.textContent = isCritical ? `${damage}!` : damage;
        
        sprite.appendChild(damageEl);
        
        setTimeout(() => {
            damageEl.remove();
        }, 1000);
    }

    showHealNumber(heal, isPlayer = true) {
        const sprite = isPlayer ? this.playerSpriteEl : this.enemySpriteEl;
        if (!sprite) return;

        const healEl = document.createElement('div');
        healEl.className = 'heal-number';
        healEl.textContent = `+${heal}`;
        
        sprite.appendChild(healEl);
        
        setTimeout(() => {
            healEl.remove();
        }, 1000);
    }

    clearBattleground() {
        if (this.battleArena) {
            this.battleArena.style.backgroundImage = '';
        }
        if (this.playerSpriteEl) {
            this.playerSpriteEl.innerHTML = '';
        }
        if (this.enemySpriteEl) {
            this.enemySpriteEl.innerHTML = '';
        }
    }
}

// Instância global do renderizador
const battleRenderer = new BattleRenderer();
