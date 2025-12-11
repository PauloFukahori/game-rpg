// Utilitários gerais para o jogo

// Calcular dano de uma habilidade
function calculateDamage(attacker, target, skillId) {
    const skill = SKILLS[skillId];
    if (!skill) return 0;
    
    let baseDamage = 0;
    
    // Tipo de dano
    if (skill.damageType === 'physical') {
        baseDamage = attacker.atk + skill.damage - target.def;
    } else if (skill.damageType === 'magic') {
        baseDamage = attacker.atk + skill.damage - Math.floor(target.def * 0.5);
    } else if (skill.damageType === 'heal') {
        return Math.abs(skill.damage); // Retorna valor positivo de cura
    }
    
    // Verificar efeito especial
    let finalDamage = Math.max(1, baseDamage);
    
    // Crítico
    if (skill.effect && skill.effect.type === 'crit_chance') {
        const critChance = skill.effect.value || 0;
        if (Math.random() * 100 < critChance) {
            finalDamage = Math.floor(finalDamage * 1.5);
            console.log('CRÍTICO!');
        }
    }
    
    // Chaos (Bater Cabeça)
    if (skill.effect && skill.effect.type === 'chaos') {
        if (Math.random() * 100 < skill.effect.missChance) {
            return 0; // Errou!
        }
        if (Math.random() * 100 < skill.effect.critChance) {
            finalDamage = Math.floor(finalDamage * 2);
            console.log('CRÍTICO CAÓTICO!');
        }
    }
    
    // Double hit
    if (skill.effect && skill.effect.type === 'double_hit') {
        finalDamage = finalDamage * 2;
    }
    
    return finalDamage;
}

// Aplicar efeitos de habilidade
function applySkillEffect(attacker, target, skillId, damage) {
    const skill = SKILLS[skillId];
    if (!skill || !skill.effect) return;
    
    const effect = skill.effect;
    
    switch (effect.type) {
        case 'poison':
            target.statusEffects.push({
                type: 'poison',
                value: effect.value,
                duration: effect.duration
            });
            break;
            
        case 'atk_buff':
        case 'def_buff':
            attacker.statusEffects.push({
                type: effect.type,
                value: effect.value,
                duration: effect.duration
            });
            break;
            
        case 'shield':
            attacker.statusEffects.push({
                type: 'shield',
                value: effect.value,
                duration: effect.duration
            });
            break;
            
        case 'debuff':
            target.statusEffects.push({
                type: 'debuff',
                atk: effect.atk || 0,
                def: effect.def || 0,
                duration: effect.duration
            });
            break;
            
        case 'lifesteal':
            const lifeSteal = Math.floor(damage * (effect.value / 100));
            attacker.heal(lifeSteal);
            console.log(`${attacker.name} drenou ${lifeSteal} HP!`);
            break;
            
        case 'summon_attack':
            // Ataque extra do esqueleto
            const extraDamage = effect.value;
            target.takeDamage(extraDamage);
            console.log(`O esqueleto atacou causando ${extraDamage} de dano!`);
            break;
            
        case 'steal_gold':
            if (target.rewards && target.rewards.gold) {
                const stolenGold = Math.floor(target.rewards.gold * (effect.value / 100));
                attacker.gold += stolenGold;
                console.log(`Roubou ${stolenGold} Gold!`);
            }
            break;
            
        case 'hp_cost':
            attacker.hp -= effect.value;
            console.log(`${attacker.name} sacrificou ${effect.value} HP!`);
            break;
    }
}

// Gerar mob aleatório baseado na tabela de encontros
function generateRandomMob(encounterZone) {
    const encounterTable = ENCOUNTER_TABLES[encounterZone];
    if (!encounterTable) return null;
    
    // Calcular peso total
    let totalWeight = 0;
    const mobWeights = [];
    
    encounterTable.mobs.forEach(mobId => {
        const mobData = MOBS_DATA[mobId];
        if (mobData) {
            totalWeight += mobData.encounterWeight;
            mobWeights.push({
                id: mobId,
                weight: totalWeight
            });
        }
    });
    
    // Escolher mob aleatório baseado no peso
    const random = Math.random() * totalWeight;
    for (let i = 0; i < mobWeights.length; i++) {
        if (random <= mobWeights[i].weight) {
            return new Mob(mobWeights[i].id);
        }
    }
    
    // Fallback
    return new Mob(encounterTable.mobs[0]);
}

// Verificar se deve ocorrer um encontro
function checkForEncounter(map, x, y) {
    if (!map.encounterZones || !map.encounterZones[y] || !map.encounterZones[y][x]) {
        return false;
    }
    
    const isEncounterZone = map.encounterZones[y][x] === 1;
    if (!isEncounterZone) return false;
    
    const encounterTable = ENCOUNTER_TABLES[map.encounterZone];
    if (!encounterTable) return false;
    
    // Chance de encontro
    const encounterChance = encounterTable.encounterRate;
    return Math.random() * 100 < encounterChance;
}

// Verificar colisão
function checkCollision(map, x, y) {
    if (x < 0 || y < 0 || y >= map.collision.length || x >= map.collision[0].length) {
        return true; // Fora do mapa
    }
    
    return map.collision[y][x] === 1;
}

// Atualizar barra de vida/mana
function updateBar(current, max, barElement) {
    const percentage = (current / max) * 100;
    barElement.style.width = percentage + '%';
    
    // Mudar cor baseado na porcentagem
    if (percentage > 50) {
        barElement.style.backgroundColor = '#4CAF50';
    } else if (percentage > 25) {
        barElement.style.backgroundColor = '#FFC107';
    } else {
        barElement.style.backgroundColor = '#F44336';
    }
}

// Adicionar mensagem ao log
function addToLog(message, logElement) {
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.classList.add('log-message');
    logElement.appendChild(messageDiv);
    
    // Scroll para o final
    logElement.scrollTop = logElement.scrollHeight;
    
    // Limitar número de mensagens
    while (logElement.children.length > 50) {
        logElement.removeChild(logElement.firstChild);
    }
}

// Formatar número com separador de milhares
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Desenhar sprite no canvas (placeholder para imagens)
function drawSprite(ctx, sprite, x, y, size) {
    // Por enquanto, desenhar um quadrado colorido
    // Quando as imagens estiverem prontas, usar ctx.drawImage()
    
    ctx.fillStyle = getColorFromSprite(sprite);
    ctx.fillRect(x, y, size, size);
    
    // Adicionar borda
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, size, size);
}

// Obter cor baseada no sprite (placeholder)
function getColorFromSprite(sprite) {
    const colorMap = {
        'warrior': '#FF6B6B',
        'archer': '#4ECDC4',
        'rogue': '#95E1D3',
        'cleric': '#FFE66D',
        'barbarian': '#C44569',
        'mage': '#9B59B6',
        'paladin': '#F39C12',
        'necromancer': '#2C3E50',
        'slime': '#27AE60',
        'wolf': '#7F8C8D',
        'goblin': '#E67E22',
        'skeleton': '#BDC3C7',
        'orc': '#8E44AD',
        'hellhound': '#E74C3C',
        'harpy': '#3498DB',
        'dragon': '#C0392B',
        'lich': '#34495E'
    };
    
    for (let key in colorMap) {
        if (sprite.includes(key)) {
            return colorMap[key];
        }
    }
    
    return '#95A5A6'; // Cor padrão
}

// Salvar jogo no localStorage
function saveGame(player) {
    const saveData = {
        classId: player.classId,
        level: player.level,
        xp: player.xp,
        hp: player.hp,
        mp: player.mp,
        gold: player.gold,
        inventory: player.inventory,
        equipment: player.equipment,
        x: player.x,
        y: player.y,
        baseAtk: player.baseAtk,
        baseDef: player.baseDef,
        maxHp: player.maxHp,
        maxMp: player.maxMp
    };
    
    localStorage.setItem('rpgSaveData', JSON.stringify(saveData));
    console.log('Jogo salvo!');
}

// Carregar jogo do localStorage
function loadGame() {
    const saveData = localStorage.getItem('rpgSaveData');
    if (!saveData) return null;
    
    try {
        const data = JSON.parse(saveData);
        const player = new Player(data.classId);
        
        // Restaurar dados
        player.level = data.level;
        player.xp = data.xp;
        player.hp = data.hp;
        player.mp = data.mp;
        player.gold = data.gold;
        player.inventory = data.inventory;
        player.equipment = data.equipment;
        player.x = data.x;
        player.y = data.y;
        player.baseAtk = data.baseAtk;
        player.baseDef = data.baseDef;
        player.maxHp = data.maxHp;
        player.maxMp = data.maxMp;
        
        console.log('Jogo carregado!');
        return player;
    } catch (error) {
        console.error('Erro ao carregar jogo:', error);
        return null;
    }
}

// Deletar save
function deleteSave() {
    localStorage.removeItem('rpgSaveData');
    console.log('Save deletado!');
}

// Checar se existe save
function hasSaveData() {
    return localStorage.getItem('rpgSaveData') !== null;
}
