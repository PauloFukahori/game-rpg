// ===== CLASSE PLAYER =====
class Player {
    constructor(classId) {
        const classData = CLASSES_DATA[classId];
        if (!classData) {
            throw new Error(`Classe ${classId} não encontrada!`);
        }

        this.classId = classId;
        this.name = classData.name;
        this.sprite = classData.sprite;
        
        // Stats base
        this.level = 1;
        this.xp = 0;
        this.xpToNextLevel = 100;
        
        this.maxHp = classData.stats.hp;
        this.hp = this.maxHp;
        this.maxMp = classData.stats.mp;
        this.mp = this.maxMp;
        
        this.baseAtk = classData.stats.atk;
        this.baseDef = classData.stats.def;
        this.baseSpd = classData.stats.spd;
        this.luck = classData.stats.luck;
        
        // Atributos temporários de equipamentos
        this.equipmentAtk = 0;
        this.equipmentDef = 0;
        this.equipmentHp = 0;
        this.equipmentMp = 0;
        this.equipmentSpd = 0;
        
        // Skills
        this.skills = [...classData.skills];
        this.growthRate = classData.growthRate;
        
        // Inventário e equipamentos
        this.gold = 100;
        this.inventory = [...INITIAL_INVENTORY];
        this.equipment = {
            weapon: null,
            armor: null,
            accessory: null
        };
        
        // Posição no mapa
        this.x = 5;
        this.y = 5;
        this.direction = 'down'; // up, down, left, right
        
        // Estados temporários (buffs/debuffs)
        this.statusEffects = [];
    }
    
    // Atributos calculados com equipamentos
    get atk() {
        let total = this.baseAtk + this.equipmentAtk;
        // Aplicar buffs/debuffs
        this.statusEffects.forEach(effect => {
            if (effect.type === 'atk_buff') total += effect.value;
            if (effect.type === 'debuff' && effect.atk) total += effect.atk;
        });
        return Math.max(1, total);
    }
    
    get def() {
        let total = this.baseDef + this.equipmentDef;
        this.statusEffects.forEach(effect => {
            if (effect.type === 'def_buff') total += effect.value;
            if (effect.type === 'debuff' && effect.def) total += effect.def;
        });
        return Math.max(0, total);
    }
    
    get spd() {
        return this.baseSpd + this.equipmentSpd;
    }
    
    // Level up
    levelUp() {
        this.level++;
        
        // Aumentar stats baseado no growth rate
        this.maxHp += Math.floor(this.growthRate.hp);
        this.maxMp += Math.floor(this.growthRate.mp);
        this.baseAtk += this.growthRate.atk;
        this.baseDef += this.growthRate.def;
        this.baseSpd += this.growthRate.spd;
        
        // Restaurar HP e MP
        this.hp = this.maxHp;
        this.mp = this.maxMp;
        
        // Calcular XP para próximo nível
        this.xpToNextLevel = Math.floor(100 * Math.pow(1.5, this.level - 1));
        
        console.log(`Level UP! Agora você é nível ${this.level}!`);
    }
    
    // Ganhar XP
    gainXP(amount) {
        this.xp += amount;
        console.log(`+${amount} XP`);
        
        while (this.xp >= this.xpToNextLevel) {
            this.xp -= this.xpToNextLevel;
            this.levelUp();
        }
    }
    
    // Ganhar Gold
    gainGold(amount) {
        this.gold += amount;
        console.log(`+${amount} Gold`);
    }
    
    // Usar item
    useItem(itemId) {
        const invItem = this.inventory.find(i => i.id === itemId);
        if (!invItem || invItem.quantity <= 0) {
            return { success: false, message: 'Item não encontrado no inventário' };
        }
        
        const item = ITEMS_DATA[itemId];
        if (!item) {
            return { success: false, message: 'Item inválido' };
        }
        
        if (item.type === 'consumable') {
            const effect = item.effect;
            let message = '';
            
            switch (effect.type) {
                case 'heal_hp':
                    const healedHp = Math.min(effect.value, this.maxHp - this.hp);
                    this.hp += healedHp;
                    message = `Restaurou ${healedHp} HP!`;
                    break;
                    
                case 'heal_mp':
                    const healedMp = Math.min(effect.value, this.maxMp - this.mp);
                    this.mp += healedMp;
                    message = `Restaurou ${healedMp} MP!`;
                    break;
                    
                case 'full_restore':
                    this.hp = this.maxHp;
                    this.mp = this.maxMp;
                    message = 'HP e MP completamente restaurados!';
                    break;
            }
            
            // Reduzir quantidade
            invItem.quantity--;
            if (invItem.quantity <= 0) {
                this.inventory = this.inventory.filter(i => i.id !== itemId);
            }
            
            return { success: true, message };
        }
        
        return { success: false, message: 'Item não pode ser usado desta forma' };
    }
    
    // Equipar item
    equipItem(itemId, slot) {
        const item = ITEMS_DATA[itemId];
        if (!item) return { success: false, message: 'Item inválido' };
        
        // Verificar se o item está no inventário
        const invItem = this.inventory.find(i => i.id === itemId);
        if (!invItem) return { success: false, message: 'Item não está no inventário' };
        
        // Desequipar item atual
        if (this.equipment[slot]) {
            this.addToInventory(this.equipment[slot], 1);
            this.removeEquipmentStats(this.equipment[slot]);
        }
        
        // Equipar novo item
        this.equipment[slot] = itemId;
        this.addEquipmentStats(itemId);
        
        // Remover do inventário
        invItem.quantity--;
        if (invItem.quantity <= 0) {
            this.inventory = this.inventory.filter(i => i.id !== itemId);
        }
        
        return { success: true, message: `${item.name} equipado!` };
    }
    
    // Adicionar stats de equipamento
    addEquipmentStats(itemId) {
        const item = ITEMS_DATA[itemId];
        if (item && item.stats) {
            if (item.stats.atk) this.equipmentAtk += item.stats.atk;
            if (item.stats.def) this.equipmentDef += item.stats.def;
            if (item.stats.hp) this.equipmentHp += item.stats.hp;
            if (item.stats.mp) this.equipmentMp += item.stats.mp;
            if (item.stats.spd) this.equipmentSpd += item.stats.spd;
        }
    }
    
    // Remover stats de equipamento
    removeEquipmentStats(itemId) {
        const item = ITEMS_DATA[itemId];
        if (item && item.stats) {
            if (item.stats.atk) this.equipmentAtk -= item.stats.atk;
            if (item.stats.def) this.equipmentDef -= item.stats.def;
            if (item.stats.hp) this.equipmentHp -= item.stats.hp;
            if (item.stats.mp) this.equipmentMp -= item.stats.mp;
            if (item.stats.spd) this.equipmentSpd -= item.stats.spd;
        }
    }
    
    // Adicionar item ao inventário
    addToInventory(itemId, quantity = 1) {
        const item = ITEMS_DATA[itemId];
        if (!item) return false;
        
        if (item.stackable) {
            const existingItem = this.inventory.find(i => i.id === itemId);
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                this.inventory.push({ id: itemId, quantity });
            }
        } else {
            this.inventory.push({ id: itemId, quantity: 1 });
        }
        
        return true;
    }
    
    // Atualizar status effects
    updateStatusEffects() {
        this.statusEffects = this.statusEffects.filter(effect => {
            if (effect.duration !== undefined) {
                effect.duration--;
                return effect.duration > 0;
            }
            return true;
        });
    }
    
    // Receber dano
    takeDamage(damage) {
        // Verificar shield
        const shield = this.statusEffects.find(e => e.type === 'shield');
        if (shield) {
            if (shield.value >= damage) {
                shield.value -= damage;
                damage = 0;
            } else {
                damage -= shield.value;
                shield.value = 0;
                shield.duration = 0;
            }
        }
        
        this.hp -= damage;
        if (this.hp < 0) this.hp = 0;
        return damage;
    }
    
    // Curar
    heal(amount) {
        const healed = Math.min(amount, this.maxHp - this.hp);
        this.hp += healed;
        return healed;
    }
    
    // Está vivo?
    isAlive() {
        return this.hp > 0;
    }
}

// ===== CLASSE MOB (INIMIGOS) =====
class Mob {
    constructor(mobId) {
        const mobData = MOBS_DATA[mobId];
        if (!mobData) {
            throw new Error(`Mob ${mobId} não encontrado!`);
        }
        
        this.id = mobId;
        this.name = mobData.name;
        this.type = mobData.type;
        this.sprite = mobData.sprite;
        
        this.maxHp = mobData.stats.hp;
        this.hp = this.maxHp;
        this.maxMp = mobData.stats.mp;
        this.mp = this.maxMp;
        
        this.atk = mobData.stats.atk;
        this.def = mobData.stats.def;
        this.spd = mobData.stats.spd;
        
        this.skills = [...mobData.skills];
        this.rewards = { ...mobData.rewards };
        
        // Estados temporários
        this.statusEffects = [];
    }
    
    // Escolher skill aleatória
    chooseSkill() {
        // AI simples: 70% ataque básico, 30% skill especial
        if (this.skills.length > 1 && Math.random() > 0.7) {
            const specialSkills = this.skills.filter(s => s !== 'ataque_basico');
            if (specialSkills.length > 0) {
                const randomSkill = specialSkills[Math.floor(Math.random() * specialSkills.length)];
                const skill = SKILLS[randomSkill];
                
                // Verificar se tem MP suficiente
                if (skill && this.mp >= skill.mpCost) {
                    return randomSkill;
                }
            }
        }
        
        return 'ataque_basico';
    }
    
    // Receber dano
    takeDamage(damage) {
        this.hp -= damage;
        if (this.hp < 0) this.hp = 0;
        return damage;
    }
    
    // Atualizar status effects
    updateStatusEffects() {
        // Aplicar poison
        const poison = this.statusEffects.find(e => e.type === 'poison');
        if (poison) {
            this.takeDamage(poison.value);
        }
        
        this.statusEffects = this.statusEffects.filter(effect => {
            if (effect.duration !== undefined) {
                effect.duration--;
                return effect.duration > 0;
            }
            return true;
        });
    }
    
    // Está vivo?
    isAlive() {
        return this.hp > 0;
    }
}